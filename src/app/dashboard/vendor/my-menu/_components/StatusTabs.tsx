"use client";

import { cn } from "@/lib/utils";
import { MenuItemData } from "@/lib/types/menu-item";

type StatusTabsProps = {
  result: MenuItemData[];
  activeTab: string;
  onTabChange: (tab: string) => void;
};

// The status filter pills. The parent keeps the active tab and filters the cards.
export default function StatusTabs({ result, activeTab, onTabChange }: StatusTabsProps) {
  const statusTabs = [
    { label: "All", count: result.length },
    { label: "Approved", count: result.filter(item=>item.status==="Approved").length },
    { label: "Pending", count: result.filter(item=>item.status==="Pending").length },
    { label: "Rejected", count: result.filter(item=>item.status==="Rejected").length },
  ];

  return (
    // overflow-x-auto keeps the pills on one line on phones instead of wrapping badly.
    <div className="flex gap-2 overflow-x-auto pb-1">
      {statusTabs.map((tab) => (
        <button
          key={tab.label}
          type="button"
          onClick={() => onTabChange(tab.label)}
          className={cn(
            "shrink-0 rounded-full border px-4 py-2 text-sm font-semibold whitespace-nowrap transition-colors",
            activeTab === tab.label
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-foreground hover:bg-accent",
          )}
        >
          {tab.label} ({tab.count})
        </button>
      ))}
    </div>
  );
}
