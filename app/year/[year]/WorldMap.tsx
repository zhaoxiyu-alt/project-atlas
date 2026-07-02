import Image from "next/image";

export default function WorldMap() {
  return (
    <div className="rounded-2xl border bg-slate-50 overflow-hidden">
      <div className="mb-4">
        <h2 className="text-xl font-bold">
          🌍 World Map
        </h2>

        <p className="text-sm text-slate-500">
          Click a country to explore its history
        </p>
      </div><Image
        src="/maps/world.svg"
        alt="World Map"
        width={1600}
        height={800}
        className="w-full"
        priority
      />
    </div>
  );
}