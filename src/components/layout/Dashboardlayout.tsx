import Sidebar from "./Sidebar";
import Header from "./Header";
function DashboardLayout() {
  return (
    <div className="flex min-h-screen bg-black">

      {/* Sidebar */}
      <Sidebar />

      {/* Main section */}
      <div className="flex-1 flex flex-col">

        {/* Header */}
        <Header />

        {/* Page content */}
        <main className="flex-1 p-6">
          {/* Dashboard content will come here */}
        </main>

      </div>
    </div>
  );
}

export default DashboardLayout;