import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
  <div>

  <div className="h-screen flex flex-col justify-center items-center text-sky-500">
    <Link href="/about">About</Link>
    <Link href="/product">Product</Link>
    <Link href="/login">Login</Link>
  </div>
    <div className=" h-screen flex flex-row justify-center items-center gap-4 bg-amber-950">
      <p>hello 0</p>
      <p>hello 1</p>
      <p>hello2</p>
    </div>
     <div className=" h-screen flex flex-row justify-center items-center gap-4 bg-amber-800">
      <p>hello 0</p>
      <p>hello 1</p>
      <p>hello2</p>
    </div>
  </div>
  );
}
