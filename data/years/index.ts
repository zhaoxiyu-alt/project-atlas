import type { YearData } from "@/types/year";

import { year1453 } from "./1453";
import { year1492 } from "./1492";
import { year1776 } from "./1776";

export const years: Record<string, YearData> = {
  "1453": year1453,
  "1492": year1492,
  "1776": year1776,
};