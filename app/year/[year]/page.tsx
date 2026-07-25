import Link from "next/link";
import RegionViewer from "./RegionViewer";
import TimelineEvents from "@/app/components/atlas/TimelineEvents";
import { years } from "@/data/years";
type Props = { params: Promise<{ year: string }> };
export default async function YearPage({ params }: Props) {
  const { year } = await params; const data = years[year];
  if (!data) return <main className="flex min-h-screen items-center justify-center bg-slate-100"><h1>No data for {year}</h1></main>;
  return (<main className="min-h-screen bg-slate-100">
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur"><div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-8"><Link href="/" className="text-blue-600">← Back</Link><div className="flex gap-6 text-sm font-semibold">{Object.keys(years).map(y => <Link key={y} href={`/year/${y}`} className={y === year ? "rounded-full bg-blue-600 px-4 py-2 text-white" : "text-slate-500 hover:text-slate-800"}>{y}</Link>)}</div><div className="w-16" /></div></header>
    <div className="mx-auto max-w-7xl px-8 pt-3 pb-8">
      <section className="mb-3"><div className="flex items-center gap-3"><span className="text-4xl">🌍</span><h1 className="text-[48px] font-black leading-none tracking-tight">{data.title}</h1><span className="rounded-full bg-blue-100 px-3 py-1.5 text-sm font-semibold text-blue-700">{data.era}</span></div><p className="mt-2 max-w-4xl text-[15px] leading-6 text-slate-600">{data.summary}</p></section>
      <RegionViewer world={data.world} countries={data.countries} />
      <section className="mt-6"><TimelineEvents events={data.keyEvents} /></section>
    </div></main>)
}
