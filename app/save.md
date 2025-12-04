'use client'

import { useEffect, useState } from "react"
import { apiFetch } from "../_utils/apiFetch"

interface Todo {
  id: string
  title: string
  description: string
  completed: boolean
}

export default function TodosPage() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load todos from backend
  async function loadTodos() {
    setLoading(true)
    const res = await apiFetch("/todos")

    if (res.status === 401) {
      setError("Not logged in")
      setLoading(false)
      return
    }

    const data = await res.json()
    setTodos(data)
    setLoading(false)
  }

  useEffect(() => {
  let isMounted = true

  const run = async () => {
    setLoading(true)

    try {
      const res = await apiFetch("/todos")

      if (!res.ok) {
        if (isMounted) setError("Not logged in")
        return
      }

      const data = await res.json()
      if (isMounted) setTodos(data)

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    } catch (err) {
      if (isMounted) setError("Network error")
    } finally {
      if (isMounted) setLoading(false)
    }
  }

  run()

  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  async function loadTodos() {
  setLoading(true)

  const res = await apiFetch("/todos")
  const data = await res.json()

  setTodos(data)
  setLoading(false)
}


  return () => {
    isMounted = false
  }
}, [])


  // Create new todo
  async function createTodo() {
    const res = await apiFetch("/todos", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    })

    if (!res.ok) {
      alert("Error creating todo")
      return
    }

    setTitle("")
    setDescription("")
    loadTodos()
  }

  // Delete
  async function deleteTodo(id: string) {
    await apiFetch(`/todos/${id}`, { method: "DELETE" })
    loadTodos()
  }

  // Toggle completed
  async function toggleTodo(todo: Todo) {
    await apiFetch(`/todos/${todo.id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: todo.title,
        description: todo.description,
        completed: !todo.completed,
      }),
    })
    loadTodos()
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="max-w-xl mx-auto p-4 flex flex-col gap-4">
      <h1 className="text-xl font-bold">Your Todos</h1>

      {/* Create Form */}
      <div className="flex flex-col gap-2 border p-4 rounded bg-gray-100">
        <input
          placeholder="Title"
          className="border p-2 rounded"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          placeholder="Description"
          className="border p-2 rounded"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button className="bg-blue-500 text-white p-2 rounded" onClick={createTodo}>
          Add Todo
        </button>
      </div>

      {/* List */}
      <ul className="flex flex-col gap-2">
        {todos.map((todo) => (
          <li key={todo.id} className="border p-3 rounded flex justify-between items-center">
            <div>
              <p className={todo.completed ? "line-through" : ""}>
                <strong>{todo.title}</strong>
              </p>
              <p className="text-sm">{todo.description}</p>
            </div>

            <div className="flex gap-2">
              <button
                className="text-sm bg-green-500 text-white px-2 rounded"
                onClick={() => toggleTodo(todo)}
              >
                {todo.completed ? "Undo" : "Done"}
              </button>

              <button
                className="text-sm bg-red-500 text-white px-2 rounded"
                onClick={() => deleteTodo(todo.id)}
              >
                X
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
