"use client";

import { useState } from "react";
import { SearchX } from "lucide-react";
import EmptyState from "@/app/(public)/browse/_components/EmptyState";
import OrderStatusTabs from "./OrderStatusTabs";
import OrdersTable from "./OrdersTable";
import OrderCard from "./OrderCard";
import type { Order, OrderStatus } from "./order";

// Holds the active status tab and shows only the orders that match it.
const OrdersList = ({ orders }: { orders: Order[] }) => {
  const [selectedTab, setSelectedTab] = useState<OrderStatus | "all">("all");

  const filteredOrders =
    selectedTab === "all"
      ? orders
      : orders.filter((order) => order.orderStatus === selectedTab);

  return (
    <>
      <OrderStatusTabs
        orders={orders}
        selectedTab={selectedTab}
        onTabChange={setSelectedTab}
      />

      {filteredOrders.length > 0 ? (
        <>
          {/* Desktop: table (hidden below "lg") */}
          <OrdersTable orders={filteredOrders} />

          {/* Mobile and tablet: cards (hidden from "lg") */}
          <div className="grid gap-3 lg:hidden">
            {filteredOrders.map((order) => (
              <OrderCard key={order._id} order={order} />
            ))}
          </div>

          <p className="text-sm text-text-secondary">
            Showing {filteredOrders.length} of {orders.length} orders
          </p>
        </>
      ) : (
        <EmptyState
          icon={<SearchX className="h-12 w-12 text-gray-400" />}
          title={orders.length === 0 ? "No orders yet" : "No orders found"}
          text={
            orders.length === 0
              ? "Your orders will appear here."
              : `No ${selectedTab.toLowerCase()} orders.`
          }
        />
      )}
    </>
  );
};

export default OrdersList;
