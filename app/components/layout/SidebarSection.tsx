"use client";

import SidebarItem, { UNIFIED_SIDEBAR_ROUTES } from "./SidebarItem";

type SidebarSectionProps = {
  activePage?: string;
};

export default function SidebarSection({ activePage }: SidebarSectionProps) {
  return (
    <nav className="space-y-0.5" aria-label="Primary Navigation">
      {UNIFIED_SIDEBAR_ROUTES.map((item) => (
        <SidebarItem
          key={item.href}
          label={item.label}
          href={item.href}
          activePage={activePage}
        />
      ))}
    </nav>
  );
}
