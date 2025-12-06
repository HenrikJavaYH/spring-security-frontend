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

  // For editing todos inline
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editTitle, setEditTitle] = useState("")
  const [editDesc, setEditDesc] = useState("")

  // ------------------------------
  // Load todos
  // ------------------------------
  async function loadTodos() {
    setLoading(true)
    setError(null)
    const res = await apiFetch("/todos")

    if (!res) {
      setError("Network error")
      setLoading(false)
      return
    }
    if (res.status === 401) {
      setError("Not logged in")
      setLoading(false)
      return
    }

    try {
      const data = await res.json()
      setTodos(data)
    } catch {
      setError("Failed to parse todos")
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadTodos()
  }, [])

  // ------------------------------
  // Create todo
  // ------------------------------
  async function createTodo() {
    if (title.trim() === "") return

    const res = await apiFetch("/todos", {
      method: "POST",
      body: JSON.stringify({ title, description }),
    })

    if (!res || !res.ok) {
      alert("Error creating todo")
      return
    }

    setTitle("")
    setDescription("")
    loadTodos()
  }

  // ------------------------------
  // Start editing todo
  // ------------------------------
  function startEdit(todo: Todo) {
    setEditingId(todo.id)
    setEditTitle(todo.title)
    setEditDesc(todo.description ?? "")
  }

  // ------------------------------
  // Save edited todo (UPDATE)
  // ------------------------------
  async function saveEdit(id: string) {
    const res = await apiFetch(`/todos/${id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: editTitle,
        description: editDesc,
        completed: todos.find(t => t.id === id)?.completed ?? false,
      }),
    })

    if (!res || !res.ok) {
      alert("Error updating todo")
      return
    }

    setEditingId(null)
    loadTodos()
  }

  // ------------------------------
  // Toggle completed
  // ------------------------------
  async function toggleTodo(todo: Todo) {
    const res = await apiFetch(`/todos/${todo.id}`, {
      method: "PUT",
      body: JSON.stringify({
        title: todo.title,
        description: todo.description,
        completed: !todo.completed,
      }),
    })

    if (!res || !res.ok) {
      alert("Error updating todo")
      return
    }

    loadTodos()
  }

  // ------------------------------
  // Delete todo
  // ------------------------------
  async function deleteTodo(id: string) {
    const res = await apiFetch(`/todos/${id}`, { method: "DELETE" })

    if (!res || !res.ok) {
      alert("Error deleting todo")
      return
    } alert("Todo deleted")
      
      
    

    loadTodos()
  }

  if (loading) return <p>Loading...</p>

  return (
    <div className="max-w-xl mx-auto p-4 flex flex-col gap-6">

      <h1 className="text-2xl font-bold">Your Todos</h1>

      {/* Create Todo */}
      <div className="flex flex-col gap-2 border p-4 rounded bg-white shadow">
        <input
          placeholder="Todo title"
          className="border p-2 rounded bg-white text-black"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          placeholder="Description (optional)"
          className="border p-2 rounded bg-white text-black"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <button
          className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded"
          onClick={createTodo}
        >
          Add Todo
        </button>
      </div>

      {/* List Todos */}
      <ul className="flex flex-col gap-3">
        {todos.map((todo) => (
          <li key={todo.id} className="border p-4 bg-black rounded shadow text-white">

            {/* If editing this todo */}
            {editingId === todo.id ? (
              <div className="flex flex-col gap-2">
                <input
                  className="border p-2 rounded"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                />
                <textarea
                  className="border p-2 rounded"
                  value={editDesc}
                  onChange={(e) => setEditDesc(e.target.value)}
                />
                <div className="flex gap-2">
                  <button
                    onClick={() => saveEdit(todo.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Save
                  </button>
                  <button
                    onClick={() => setEditingId(null)}
                    className="bg-gray-400 text-white px-3 py-1 rounded"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            ) : (
              /* Normal view */
              <div className="flex justify-between items-start">
                <div>
                  <p className={todo.completed ? "line-through font-semibold" : "font-semibold"}>
                    {todo.title}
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
                    className="text-sm bg-yellow-500 text-white px-2 rounded"
                    onClick={() => startEdit(todo)}
                  >
                    Edit
                  </button>

                  <button
                    className="text-sm bg-red-500 text-white px-2 rounded"
                    onClick={() => deleteTodo(todo.id)}
                  >
                    X
                  </button>
                </div>
              </div>
            )}
          </li>
        ))}
      </ul>

      {error && <p className="text-red-600">{error}</p>}
    </div>
  )
}