import Link from "next/link";
import RegionViewer from "./RegionViewer";
import { years } from "@/data/years";

type Props = {
  params: Promise<{
    year: string;
  }>;
};

export default async function YearPage({ params }: Props) {
  const { year } = await params;

  // 目前只有1492的数据
  const data = years[year];

  if (!data) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-3xl font-bold">
          No data for {year}
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-slate-100 py-16">
      <div className="max-w-5xl mx-auto mb-6">
        <Link
          href="/"
          className="text-blue-600 hover:underline"
        >
          ← Back to Timeline
        </Link>
      </div>
      <div className="max-w-5xl mx-auto bg-white rounded-2xl shadow-lg p-10">

        <h1 className="text-5xl font-bold mb-2">
          🌍 {data.title}
        </h1>

        <p className="text-xl text-blue-600 font-semibold mb-6">
          {data.era}
        </p>

        <p className="text-gray-700 leading-8 mb-10">
          {data.summary}
        </p>

        <RegionViewer world={data.world} />

        <h2 className="text-3xl font-bold mt-12 mb-6">
          📜 Key Events
        </h2>

        <ul className="list-disc ml-6 space-y-3">
          {data.keyEvents.map((event) => (
            <li key={event}>{event}</li>
          ))}
        </ul>
        <div className="flex justify-between mt-12 mb-8">
          {Number(year) > 1453 ? (
            <Link
              href={`/year/${Object.keys(years)[Object.keys(years).indexOf(year) - 1]}`}
              className="text-blue-600 hover:underline"
            >
              ← Previous Year
            </Link>
          ) : (
            <div />
          )}

          {Object.keys(years).indexOf(year) <
            Object.keys(years).length - 1 ? (
            <Link
              href={`/year/${Object.keys(years)[Object.keys(years).indexOf(year) + 1]}`}
              className="text-blue-600 hover:underline"
            >
              Next Year →
            </Link>
          ) : (
            <div />
          )}
        </div>
      </div>
    </main>
  );
}