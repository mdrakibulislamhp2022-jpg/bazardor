const BN_DIGITS = "০১২৩৪৫৬৭৮৯";

// ইংরেজি সংখ্যা -> বাংলা সংখ্যা
export function toBn(value: number | string): string {
  return String(value).replace(/\d/g, (d) => BN_DIGITS[Number(d)]);
}

// দাম: ১,৮৫০ টাকা
export function formatPrice(n: number): string {
  return toBn(n.toLocaleString("en-US")) + " টাকা";
}

// ইউনিট: kg -> প্রতি কেজি
export function unitLabel(unit: string): string {
  const u = unit.toLowerCase().trim();
  const map: Record<string, string> = {
    kg: "প্রতি কেজি",
    litre: "প্রতি লিটার",
    liter: "প্রতি লিটার",
    l: "প্রতি লিটার",
    dozen: "প্রতি ডজন",
    doz: "প্রতি ডজন",
    piece: "প্রতি পিস",
    pcs: "প্রতি পিস",
    pc: "প্রতি পিস",
    hali: "প্রতি হালি",
  };
  return map[u] ?? `প্রতি ${unit}`;
}

// পরিবর্তনের ব্যাজ: ▲ ২.১% / ▼ ২.৯% / —০.০%
export function changeInfo(pct: number) {
  const abs = toBn(Math.abs(pct).toFixed(1));
  if (pct > 0) {
    return { text: `▲ ${abs}%`, color: "text-green-600 bg-green-100", dir: "up" as const };
  }
  if (pct < 0) {
    return { text: `▼ ${abs}%`, color: "text-red-600 bg-red-100", dir: "down" as const };
  }
  return { text: `—${abs}%`, color: "text-gray-600 bg-gray-100", dir: "flat" as const };
}

// আজকের তারিখ বাংলায়
export function banglaDate(): string {
  return new Date().toLocaleDateString("bn-BD", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}