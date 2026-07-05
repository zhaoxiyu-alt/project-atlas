"use client";
import type { Person } from "@/types/year";
import type { World } from "@/types/year";
import { useState } from "react";
import WorldMap from "./WorldMap";
import type { Event } from "@/types/year";
import { countries1492 } from "@/data/years/1492";

type Props = {
  world: World;
};

export default function RegionViewer({ world }: Props) {
  const [selectedRegion, setSelectedRegion] = useState<
    "europe" | "asia" | "africa" | "americas"
  >("europe");


  const [selectedCountry, setSelectedCountry] =
    useState("");

  const [selectedPerson, setSelectedPerson] =
    useState<Person | null>(null);

  const [selectedEvent, setSelectedEvent] =
    useState<Event | null>(null);

  const region = world[selectedRegion];
  const countryData =
    selectedCountry
      ? countries1492[
      selectedCountry as keyof typeof countries1492
      ]
      : null;


  return (
    <div className="mt-12 grid grid-cols-[2fr_1fr] gap-8">

      <WorldMap
        selectedCountry={selectedCountry}
        onSelectCountry={setSelectedCountry}
      />
      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-6 text-3xl font-bold">
          📖 {selectedCountry || "Region"} Details
        </h2>
        {selectedCountry && (
          <div className="mb-6 rounded-xl bg-blue-50 p-4">
            <div className="text-sm text-slate-500">
              Selected Country
            </div>

            <div className="text-xl font-bold">
              🏳️ {selectedCountry}
            </div>
          </div>
        )}
        <div className="mb-8">
          <h3 className="mb-2 text-xl font-bold">
            📄 Summary
          </h3>

          <p className="leading-8">
            {countryData
              ? countryData.summary
              : region.summary}
          </p>
        </div>
        <div className="mt-8">
          <h3 className="mb-3 text-xl font-bold">
            👑 Major Powers
          </h3>

          <ul className="space-y-2">
            {(countryData?.powers ?? region.powers).map(
              (power) => (
                <li key={power}>
                  • {power}
                </li>
              )
            )}
          </ul>
        </div>

        <div className="mt-8">
          <h3 className="mb-3 text-xl font-bold">
            👤 Important People
          </h3>
          <div className="grid gap-3">
            {(countryData?.people ?? []).map((person) => (
              <div
                key={person}
                className="rounded-xl border bg-slate-50 p-4"
              >
                <div className="font-bold">
                  👤 {person}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8">
          <h3 className="mb-3 text-xl font-bold">
            📅 Major Events
          </h3>

          <div className="grid gap-3">
            {(countryData?.events ?? []).map((event) => (
              <div
                key={event}
                className="rounded-xl border bg-slate-50 p-4"
              >
                📅 {event}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div >
  );
}