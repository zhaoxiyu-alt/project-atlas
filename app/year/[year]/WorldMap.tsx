import Image from "next/image";
import { countries1492 } from "@/data/years/1492";

type Props = {
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
};

export default function WorldMap({
  selectedCountry,
  onSelectCountry,
}: Props) {
  return (
    <div className="relative rounded-2xl border bg-slate-50 overflow-hidden">
      <div className="mb-4">
        <h2 className="text-xl font-bold">
          🌍 World Map
        </h2>

        <p className="text-sm text-slate-500">
          Click a country to explore its history
        </p>
      </div>

      <div className="relative w-full">
        <Image
          src="/maps/world.svg"
          alt="World Map"
          width={1600}
          height={800}
          className="w-full h-auto"
        />

        {Object.entries(countries1492).map(
          ([name, country]) => (
            <div key={name}>
              <button
                onClick={() =>
                  onSelectCountry(
                    selectedCountry === name
                      ? ""
                      : name
                  )
                }
                className={`
          absolute
          -translate-x-1/2
          -translate-y-1/2
          h-2.5
          w-2.5
          rounded-full
          border-2
          border-white
          shadow-lg
          ${selectedCountry === name
                    ? "bg-red-600"
                    : "bg-red-500"
                  }
        `}
                style={{
                  left: country.x,
                  top: country.y,
                }}
              />

              {selectedCountry === name && (
                <div
                  className="
            absolute
            -translate-x-1/2
            -translate-y-full
            rounded-md
            bg-white
            px-2
            py-1
            text-sm
            shadow
          "
                  style={{
                    left: country.x,
                    top: country.y,
                  }}
                >
                  {name}
                </div>
              )}
            </div>
          )
        )}
      </div>

    </div>
  );
}