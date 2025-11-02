import * as XLSX from "xlsx";

export async function fetchSheetAsJson(url: string): Promise<Record<string, any>[]> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Failed to fetch Excel: ${res.status}`);
  const buf = await res.arrayBuffer();
  const wb = XLSX.read(buf, { type: "array" });
  const firstSheet = wb.SheetNames[0];
  const sheet = wb.Sheets[firstSheet];
  return XLSX.utils.sheet_to_json(sheet, { defval: null });
}

export function extractNumericSeries(rows: Record<string, any>[]) {
  if (!rows.length) return [] as { key: string; values: number[] }[];
  const keys = Object.keys(rows[0]);
  const numericKeys = keys.filter((k) => rows.some((r) => typeof r[k] === "number" && !isNaN(r[k])));
  return numericKeys.map((key) => ({ key, values: rows.map((r) => (typeof r[key] === "number" ? (r[key] as number) : NaN)).filter((v) => !isNaN(v)) }));
}
