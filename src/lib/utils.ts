import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const formatPeriod = (period: string) => {
  const [start, end] = period.split(" - ");
  // If both dates are empty, return empty string
  if (!start && !end) return "";

  const startDate = start
    ? new Date(start).toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "";

  const endDate = end
    ? end === "Present"
      ? end
      : new Date(end).toLocaleString("en-US", {
          month: "long",
          year: "numeric",
        })
    : "";

  if (startDate && endDate) return `${startDate} - ${endDate}`;
  if (startDate) return startDate;
  return endDate;
};

export function portableTextToPlainText(blocks: any[] = []): string {
  return (
    blocks
      ?.map((block) =>
        block._type === "block"
          ? block.children?.map((child: any) => child.text).join("")
          : ""
      )
      .join(" ") ?? ""
  );
}
