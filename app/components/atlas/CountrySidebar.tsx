"use client";

import { useState } from "react";
import type { CountryHistory } from "@/types/year";

type Props = {
    countryName: string;
    country: CountryHistory;
};

export default function CountrySidebar({
    countryName,
    country,
}: Props) {
    const [expandedSections, setExpandedSections] = useState<string[]>([
        country.sections[0]?.title ?? "",
    ]);

    function toggle(title: string) {
        setExpandedSections((prev) =>
            prev.includes(title)
                ? prev.filter((item) => item !== title)
                : [...prev, title]
        );
    }

    return (
        <aside className="sticky top-24 h-fit overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">

            {/* Header */}

            <div className="border-b border-slate-200 p-8">

                <div className="flex items-center gap-4">

                    <span className="text-4xl">🌍</span>

                    <div>

                        <h2 className="text-3xl font-black">
                            {countryName}
                        </h2>

                        <p className="mt-1 text-slate-500">
                            Historical Profile
                        </p>

                    </div>

                </div>

            </div>

            {/* Overview */}

            <div className="border-b border-slate-200 p-6">

                <h3 className="mb-3 text-lg font-bold">
                    Overview
                </h3>

                <p className="leading-7 text-slate-600">
                    {country.overview}
                </p>

            </div>

            {/* Sections */}

            <div className="space-y-4 p-6">

                {country.sections.map((section) => {

                    const open =
                        expandedSections.includes(section.title);

                    return (

                        <div
                            key={section.title}
                            className="overflow-hidden rounded-2xl border border-slate-200"
                        >

                            <button
                                type="button"
                                onClick={() => toggle(section.title)}
                                className="flex w-full items-center justify-between bg-slate-50 px-5 py-4 transition hover:bg-slate-100"
                            >

                                <span className="font-semibold">
                                    {section.title}
                                </span>

                                <span className="text-xl">
                                    {open ? "−" : "+"}
                                </span>

                            </button>

                            {open && (

                                <div className="px-5 py-5 leading-8 text-slate-700">

                                    {section.content}

                                </div>

                            )}

                        </div>

                    );

                })}

            </div>

            {/* People */}

            {country.people.length > 0 && (

                <div className="border-t border-slate-200 p-6">

                    <h3 className="mb-4 text-lg font-bold">
                        Important People
                    </h3>

                    <div className="space-y-3">

                        {country.people.map((person) => (

                            <div
                                key={person.name}
                                className="rounded-xl bg-slate-50 p-4"
                            >

                                <div className="font-semibold">
                                    {person.name}
                                </div>

                                <div className="text-sm text-blue-600">
                                    {person.title}
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            )}

            {/* Events */}

            {country.events.length > 0 && (

                <div className="border-t border-slate-200 p-6">

                    <h3 className="mb-4 text-lg font-bold">
                        Major Events
                    </h3>

                    <div className="space-y-3">

                        {country.events.map((event) => (

                            <div
                                key={event.title}
                                className="rounded-xl bg-slate-50 p-4"
                            >

                                <div className="font-semibold">
                                    {event.title}
                                </div>

                                <div className="mt-1 text-sm text-slate-500">
                                    {event.location}
                                </div>

                            </div>

                        ))}

                    </div>

                </div>

            )}

        </aside>
    );
}