import { cn } from "@/lib/utils";

import { getStatusCount, statusTabs } from "./orders-data";
import { Order, OrderStatus } from "./order";

// A row of status buttons with the number of orders.
// The parent keeps the selected tab and filters the orders.
type OrderStatusTabsProps = {
  orders: Order[];
  selectedTab: OrderStatus | "all";
  onTabChange: (tab: OrderStatus | "all") => void;
};

const OrderStatusTabs = ({ orders, selectedTab, onTabChange }: OrderStatusTabsProps) => {

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {statusTabs.map((tab) => (
        <button
          key={tab}
          type="button"
          onClick={() => onTabChange(tab)}
          className={cn(
            "min-h-10 shrink-0 rounded-full border px-4 text-sm font-bold capitalize transition-colors",
            tab === selectedTab
              ? "border-primary bg-primary text-primary-foreground"
              : "border-border bg-card text-text-secondary hover:bg-section",
          )}
        >
          {tab} ({getStatusCount(orders, tab)})
        </button>
      ))}
    </div>
  );
};

export default OrderStatusTabs;