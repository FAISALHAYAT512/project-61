"use client";
import Link from "next/link";

const initiatives = [
  {
    title: "Renewable Energy",
    img: "https://picsum.photos/id/1041/600/400",
    desc: "Supporting global transition to solar, wind, and hydro power.",
  },
  {
    title: "Reforestation",
    img: "https://picsum.photos/id/1056/600/400",
    desc: "Planting trees worldwide to restore ecosystems and reduce carbon.",
  },
  {
    title: "Green Innovation",
    img: "https://picsum.photos/id/1062/600/400",
    desc: "Encouraging eco-friendly technologies and sustainable industries.",
  },
];

export default function ActionPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h2 className="text-4xl font-bold text-center text-green-700 mb-10">
        🌱 Global Initiatives
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {initiatives.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition"
          >
            <img
              src={item.img}
              alt={item.title}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <h3 className="text-2xl font-semibold text-green-600">
                {item.title}
              </h3>
              <p className="text-gray-600 mt-2">{item.desc}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-center mt-10">
        <Link
          href="/"
          className="px-6 py-3 bg-green-600 text-white font-semibold rounded-2xl shadow-md hover:bg-green-700 transition"
        >
          ⬅️ Back to Home
        </Link>
      </div>
    </main>
  );
}
