import type { TimelineEvent } from "@/types/year";

type Props = {
    events: TimelineEvent[];
};

export default function TimelineEvents({ events }: Props) {
    return (
        <section className="mt-10 rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <div className="mb-8 flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold">Major Events</h2>
                    <p className="mt-2 text-slate-500">
                        Significant historical events of this year.
                    </p>
                </div>

                <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-semibold text-blue-600">
                    {events.length} Events
                </span>
            </div>

            <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
                {events.map((event) => (
                    <article
                        key={event.title}
                        className="rounded-2xl border border-slate-200 bg-slate-50 p-6 transition hover:-translate-y-1 hover:shadow-lg"
                    >
                        <div className="mb-3 flex items-center justify-between">
                            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-blue-700">
                                {event.location}
                            </span>
                        </div>

                        <h3 className="text-xl font-bold leading-7">
                            {event.title}
                        </h3>

                        <p className="mt-4 leading-7 text-slate-600">
                            {event.description}
                        </p>
                    </article>
                ))}
            </div>
        </section>
    );
}