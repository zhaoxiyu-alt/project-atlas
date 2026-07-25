\
"use client";

import { useEffect, useRef } from "react";

type Props = {
  selectedCountry: string;
  onSelectCountry: (country: string) => void;
};

const NAME_MAP: Record<string, string> = {
  CN: "China",
  US: "United States",
  ES: "Spain",
  FR: "France",
  GB: "United Kingdom",
  DE: "Germany",
  IT: "Italy",
  JP: "Japan",
  RU: "Russia",
  BR: "Brazil",
};

export default function InteractiveWorldMap({
  selectedCountry,
  onSelectCountry,
}: Props) {
  const ref = useRef<HTMLObjectElement>(null);

  useEffect(() => {
    const obj = ref.current;
    if (!obj) return;

    const onLoad = () => {
      const doc = obj.contentDocument;
      if (!doc) return;

      Object.entries(NAME_MAP).forEach(([id, name]) => {
        const el = doc.getElementById(id);
        if (!el) return;

        (el as SVGElement).style.cursor = "pointer";

        el.addEventListener("mouseenter", () => {
          (el as SVGElement).style.fill = "#60a5fa";
        });

        el.addEventListener("mouseleave", () => {
          if (selectedCountry !== name) {
            (el as SVGElement).style.fill = "";
          }
        });

        el.addEventListener("click", () => {
          onSelectCountry(name);
        });
      });
    };

    obj.addEventListener("load", onLoad);
    return () => obj.removeEventListener("load", onLoad);
  }, [onSelectCountry, selectedCountry]);

  return (
    <object
      ref={ref}
      data="/world.svg"
      type="image/svg+xml"
      className="h-full w-full"
    />
  );
}
