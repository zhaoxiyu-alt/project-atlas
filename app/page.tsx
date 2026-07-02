import Link from "next/link";

export default function HomePage() {
  const years = ["1453", "1492", "1776"];

  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center">
      <div className="bg-white p-12 rounded-2xl shadow-lg text-center">

        <h1 className="text-5xl font-bold mb-4">
          🌍 World History Atlas
        </h1>

        <p className="text-gray-600 mb-8">
          Explore world history through time
        </p>

        <div className="flex justify-center">
          <div className="flex items-center justify-center">
            {years.map((year, index) => (
              <div
                key={year}
                className="flex items-center"
              >
                <Link
                  href={`/year/${year}`}
                  className="rounded-3xl border-2 px-12 py-10 text-5xl font-bold hover:bg-blue-50"
                >
                  {year}
                </Link>

                {index < years.length - 1 && (
                  <div className="mx-6 h-1 w-24 bg-slate-300 rounded-full" />
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </main>
  );
}