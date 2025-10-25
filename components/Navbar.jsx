"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4">
      <div className="container mx-auto flex justify-between items-center">
        <Link href="/" className="font-bold text-xl">
          NewsPortal
        </Link>
        <div className="space-x-4">
          <Link href="/">Home</Link>
          <Link href="/category/business">Business</Link>
          <Link href="/category/technology">Technology</Link>
          <Link href="/category/sports">Sports</Link>
          <Link href="/category/health">Health</Link>
        </div>
      </div>
    </nav>
  );
}
