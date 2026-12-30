"use client";

import { useState } from "react";
import { ClipboardList } from "lucide-react";
import EmptyState from "@/app/(public)/browse/_components/EmptyState";
import VendorOrderStatusTabs from "./VendorOrderStatusTabs";
import VendorOrdersTable from "./VendorOrdersTable";
import VendorOrderCard from "./VendorOrderCard";
import { VendorOrder, VendorOrderTab } from "./vendor-orders-data";

// Holds the active status tab and shows only the orders that match it.
const VendorOrdersList = ({ orders }: { orders: VendorOrder[] }) => {
  const [selectedTab, setSelectedTab] = useState<VendorOrderTab>("all");

  const filteredOrders =
    selectedTab === "all"
      ? orders
      : orders.filter((order) => order.orderStatus === selectedTab);

  return (
    <>
      <VendorOrderStatusTabs
        orders={orders}
        selectedTab={selectedTab}
        onTabChange={setSelectedTab}
      />

      {filteredOrders.length > 0 ? (
        <>
          {/* Desktop: table from lg, hidden below */}
          <VendorOrdersTable orders={filteredOrders} />

          {/* Mobile and tablet: cards */}
          <div className="grid gap-3 lg:hidden">
            {filteredOrders.map((order) => (
              <VendorOrderCard key={order._id} order={order} />
            ))}
          </div>

          <p className="text-sm text-text-secondary">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </>
      ) : (
        <EmptyState
          icon={<ClipboardList />}
          title={orders.length === 0 ? "No orders yet" : "No orders found"}
          text={
            orders.length === 0
              ? "Orders for your items will appear here."
              : `No ${selectedTab.toLowerCase()} orders.`
          }
        />
      )}
    </>
  );
};

export default VendorOrdersList;
