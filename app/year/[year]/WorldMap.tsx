import Image from "next/image";
import { countryMetadata } from "@/data/countries/metadata";

type Props = {
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
};

export default function WorldMap({
  selectedCountry,
  onSelectCountry,
}: Props) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-2xl bg-gradient-to-b from-slate-50 via-white to-slate-100">

      {/* Background */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#ffffff_0%,transparent_72%)] opacity-80" />

      {/* Map */}

      <div className="absolute inset-0 flex items-center justify-center">

        <Image
          src="/maps/world.svg"
          alt="World Map"
          width={2200}
          height={1100}
          priority
          draggable={false}
          className="
            h-full
            w-full
            scale-[1.22]
            object-contain
            select-none
            pointer-events-none
          "
        />

      </div>

      {/* Country Markers */}

      {Object.entries(countryMetadata).map(([name, country]) => {

        const active = selectedCountry === name;

        return (

          <button
            key={name}
            type="button"
            title={name}
            onClick={() => onSelectCountry(name)}
            style={{
              left: country.x,
              top: country.y,
            }}
            className={`
              group
              absolute
              -translate-x-1/2
              -translate-y-1/2
              transition-all
              duration-200
              ${active ? "z-30" : "z-10 hover:z-20"}
            `}
          >

            {/* Active Animation */}

            {active && (
              <>
                <span className="absolute left-1/2 top-1/2 h-10 w-10 -translate-x-1/2 -translate-y-1/2 animate-ping rounded-full bg-blue-500/20" />

                <span className="absolute left-1/2 top-1/2 h-7 w-7 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20" />
              </>
            )}

            {/* Marker */}

            <span
              className={`
                block
                rounded-full
                border-2
                border-white
                shadow-lg
                transition-all
                duration-200

                ${active
                  ? "h-5 w-5 scale-125 bg-blue-600"
                  : "h-4 w-4 bg-red-500 group-hover:h-5 group-hover:w-5 group-hover:bg-blue-500"
                }
              `}
            />

            {/* Tooltip */}

            <div
              className="
                pointer-events-none
                absolute
                left-1/2
                top-[-14px]
                hidden
                -translate-x-1/2
                -translate-y-full
                whitespace-nowrap
                rounded-lg
                bg-slate-900
                px-3
                py-1.5
                text-xs
                font-medium
                text-white
                shadow-xl
                group-hover:block
              "
            >
              {name}
            </div>

          </button>

        );

      })}

      {/* Legend */}

      <div className="absolute bottom-4 left-4 rounded-xl bg-white/90 px-4 py-3 text-sm shadow-lg backdrop-blur">

        <div className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
          Legend
        </div>

        <div className="flex items-center gap-2 text-slate-700">
          <span className="h-3 w-3 rounded-full bg-red-500" />
          Country
        </div>

        <div className="mt-2 flex items-center gap-2 text-slate-700">
          <span className="h-3 w-3 rounded-full bg-blue-600" />
          Selected
        </div>

      </div>

    </div>
  );
}