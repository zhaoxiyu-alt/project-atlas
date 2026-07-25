
"use client";

import { useState } from "react";
import type { CountriesData, World } from "@/types/year";
import WorldMap from "./WorldMap";

type Props = {
  world: World;
  countries: CountriesData;
};

export default function RegionViewer({ world, countries }: Props) {
  const [selectedCountry, setSelectedCountry] = useState("Spain");
  const [expandedSections, setExpandedSections] = useState<string[]>(["Government"]);

  const country = countries[selectedCountry];

  if (!country) {
    return (
      <section className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <h2 className="text-xl font-bold">Country Not Found</h2>
      </section>
    );
  }

  const toggle = (title: string) => {
    setExpandedSections((prev) =>
      prev.includes(title)
        ? prev.filter((x) => x !== title)
        : [...prev, title]
    );
  };

  return (
    <section className="grid gap-5 lg:grid-cols-[1.9fr_1fr]">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-200 px-5 py-3">
          <div>
            <h2 className="text-lg font-bold">World Map</h2>
            <p className="mt-0.5 text-xs text-slate-500">
              Select a country to explore
            </p>
          </div>

          <div className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-600">
            {selectedCountry}
          </div>
        </div>

        <div className="p-3">
          <div className="h-[540px] w-full">
            <WorldMap
              selectedCountry={selectedCountry}
              onSelectCountry={setSelectedCountry}
            />
          </div>
        </div>
      </div>

      <aside className="sticky top-20 h-fit overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-6 py-4">
          <div className="flex items-center gap-3">
            <span className="text-3xl">🌍</span>
            <div className="min-w-0">
              <h2 className="truncate text-[38px] font-black leading-none">
                {selectedCountry}
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Historical Profile
              </p>
            </div>
          </div>
        </div>

        <div className="border-b border-slate-200 px-6 py-5">
          <h3 className="mb-2 text-lg font-bold">Overview</h3>
          <p className="text-[15px] leading-6 text-slate-700">
            {country.overview}
          </p>
        </div>

        <div className="space-y-2 p-4">
          {country.sections.map((section) => {
            const open = expandedSections.includes(section.title);

            return (
              <div
                key={section.title}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <button
                  type="button"
                  onClick={() => toggle(section.title)}
                  className="flex w-full items-center justify-between bg-slate-50 px-4 py-3 text-left hover:bg-slate-100"
                >
                  <span className="text-sm font-semibold">
                    {section.title}
                  </span>
                  <span>{open ? "−" : "+"}</span>
                </button>

                {open && (
                  <div className="px-4 py-4 text-[15px] leading-6 text-slate-700">
                    {section.content}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </aside>
    </section>
  );
}
