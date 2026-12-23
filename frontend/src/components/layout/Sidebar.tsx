import { NavLink } from "react-router-dom";
import {useState}from "react";
import {
  LayoutDashboard,
  Package,
  Warehouse,
  ShoppingCart,
  Truck,
  ChartNoAxesCombined,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Inventory", path: "/inventory", icon: Warehouse },
  { name: "Orders", path: "/orders", icon: ShoppingCart },
  { name: "Suppliers", path: "/suppliers", icon: Truck },
  { name: "Analytics", path: "/analytics", icon: ChartNoAxesCombined },
];

function Sidebar() {
  const[open,setOpen]=useState(false);
  return (
    // Sidebar: width, full height, column layout, background, text color, padding
    <aside className="w-64 min-h-screen bg-gray-950 text-orange-100 p-4 m-2 rounded-md flex flex-col">
      {/* Logo row: flex, center items, gap, bottom padding */}
      <div onClick={()=>setOpen(!open)} className="flex items-center gap-3 pb-6 cursor-pointer">
        <div className="bg-orange-500 text-black rounded-full w-8 h-8 flex items-center justify-center font-bold">

          I
        </div>
        <h2 className="text-orange-700">StockFlow</h2>
      </div>
    {open && (<>
      {/* Menu: take the remaining height, scroll if needed */}
      <nav className="h-full overflow-y-auto">
        {/* Space between links */}
        <ul className="items-start gap-2 flex flex-col">
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <li key={item.path}>
                <NavLink
                  to={item.path}
                  className={({ isActive }) =>
  `flex items-center gap-2 p-2 rounded-md transition-colors ${
    isActive
      ? "bg-orange-500 text-black hover:bg-orange-600"
      : "text-orange-100 hover:bg-orange-900"
  }`
}
                >
                  <Icon size={20} />
                  <span>{item.name}</span>
                </NavLink>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Profile: flex, gap, top border; make the "A" a circle */}
      <div className="flex items-center gap-2 pt-6 mt-6 border-t border-gray-500">
        <div className="text-black-700 bg-orange-500 rounded-full w-8 h-8 flex items-center justify-center">
          A
        </div>
        <div>
          <h4 className="text-white">Admin User</h4>
          <p className="text-gray-400">Administrator</p>
        </div>
      </div>
    </>
    )}
    </aside>
    
  );
}

export default Sidebar;