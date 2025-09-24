"use client";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-r from-green-600 via-emerald-500 to-teal-500 text-white p-6">
      <h1 className="text-5xl font-extrabold mb-6 text-center drop-shadow-xl">
        🌍 Global Climate Action
      </h1>
      <p className="text-lg max-w-2xl text-center mb-8">
        An international initiative to fight climate change. Join hands with
        leaders, innovators, and communities worldwide to create a sustainable
        future.
      </p>
      <Link
        href="/action"
        className="px-6 py-3 bg-white text-green-700 font-semibold rounded-2xl shadow-lg hover:bg-gray-200 transition"
      >
        Take Action Now 🌱
      </Link>
    </main>
  );
}
