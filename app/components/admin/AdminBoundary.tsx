"use client";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
export default function AdminBoundary({ admin, listener }: { admin: ReactNode; listener: ReactNode }) {
  const pathname = usePathname();
  return pathname === "/admin" || pathname.startsWith("/admin/") ? admin : listener;
}
