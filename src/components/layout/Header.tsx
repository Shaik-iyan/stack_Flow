
import { Search, Bell, ChevronDown } from "lucide-react";

function Header() {
  return (
    <header>
      
<div>
  <h1 className="text-2xl font-bold text-gray-900">
    Dashboard
  </h1>

  <p className="text-sm text-gray-500">
    Dashboard / Overview
  </p>
</div>


      
<div className="flex items-center gap-5">
  {/* Search */}
  <div className="flex items-center gap-2 border rounded-lg px-3 py-2">
    <Search size={18} />
    <input
      type="text"
      placeholder="Search..."
      className="outline-none"
    />
  </div>

  {/* Notifications */}
  <button>
    <Bell size={20} />
  </button>

  {/* Profile */}
  <div className="flex items-center gap-2">
    <div className="bg-orange-500 rounded-full w-9 h-9 flex items-center justify-center">
      A
    </div>

    <span>Admin User</span>
    <ChevronDown size={16} />
  </div>
</div>

    </header>
  );
}

export default Header;
