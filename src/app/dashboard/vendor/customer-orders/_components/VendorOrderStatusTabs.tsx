// Row of status pill buttons with order counts.
// The parent keeps the selected tab and filters the orders.
import { cn } from "@/lib/utils";
import {
  vendorStatusTabs,
  getVendorStatusCount,
} from "./vendor-orders-data";
import { VendorOrder, VendorOrderTab } from "./vendor-orders-data";

type VendorOrderStatusTabsProps = {
  orders: VendorOrder[];
  selectedTab: VendorOrderTab;
  onTabChange: (tab: VendorOrderTab) => void;
};

const VendorOrderStatusTabs = ({
  orders,
  selectedTab,
  onTabChange,
}: VendorOrderStatusTabsProps) => {

  return (
    <div className="flex gap-2 overflow-x-auto pb-1">
      {vendorStatusTabs.map((tab) => (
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
          {tab} ({getVendorStatusCount(orders, tab)})
        </button>
      ))}
    </div>
  );
};

export default VendorOrderStatusTabs;
