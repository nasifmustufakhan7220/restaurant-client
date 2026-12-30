"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import type { MenuItemData } from "@/lib/types/menu-item";
import EmptyState from "@/app/(public)/browse/_components/EmptyState";
import StatusTabs from "./StatusTabs";
import MenuItemCard from "./MenuItemCard";

// Holds the active status tab and shows only the cards that match it.
export default function MenuItemsList({ result }: { result: MenuItemData[] }) {
  const [activeTab, setActiveTab] = useState("All");

  const filteredItems =
    activeTab === "All"
      ? result
      : result.filter((item) => item.status === activeTab);

  return (
    <>
      <StatusTabs
        result={result}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {filteredItems.length === 0 ? (
        <EmptyState
          icon={<SearchX className="h-12 w-12 text-gray-400" />}
          title="No items found"
          text={
            activeTab === "All"
              ? "You have not added any menu items yet."
              : `No ${activeTab.toLowerCase()} items.`
          }
        />
      ) : (
        <div className="grid auto-rows-fr grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {filteredItems.map((item) => (
            <MenuItemCard key={item._id} item={item} />
          ))}
        </div>
      )}
    </>
  );
}
