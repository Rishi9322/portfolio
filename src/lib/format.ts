export function formatDate(iso: string, month: "short" | "long" = "short") {
  return new Date(iso).toLocaleDateString("en-IN", {
    day: "numeric",
    month,
    year: "numeric",
  });
}
