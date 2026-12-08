"use client";
import { usePathname } from "next/navigation";

export function ResetFinanceFiltersLink() {
  const pathname = usePathname();
  // A fresh document resets uncontrolled fields as well as the query string.
  return (
    <a href={pathname} className="button secondary">
      Reset filters
    </a>
  );
}
