import StatsCard from "../components/dashboard/StatsCard";

import {
  Package,
  Warehouse,
  ShoppingCart,
  AlertTriangle,
} from "lucide-react";

function Dashboard() {
  return (
    <div className="space-y-6">

      {/* Page heading */}
      <div>
        <h1 className="text-2xl font-bold text-gray-800">
          Dashboard Overview
        </h1>
        <p className="text-gray-500">
          Monitor your inventory and business performance.
        </p>
      </div>

      {/* Statistics grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">

        <StatsCard
          title="Total Products"
          value={1250}
          icon={Package}
          description="Products registered"
        />

        <StatsCard
          title="Total Inventory"
          value={8500}
          icon={Warehouse}
          description="Units currently in stock"
        />

        <StatsCard
          title="Total Orders"
          value={320}
          icon={ShoppingCart}
          description="Orders received"
        />

        <StatsCard
          title="Low Stock Items"
          value={18}
          icon={AlertTriangle}
          description="Products need restocking"
        />

      </div>

    </div>
  );
}

export default Dashboard;