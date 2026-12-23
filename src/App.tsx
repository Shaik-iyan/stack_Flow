import Sidebar from "./components/layout/Sidebar";
function App() {
  return (
    <div className="bg-black">
      <div className="flex min-h-screen">
      <Sidebar />
      </div>
      <main className=" ">
        
          <h1>Inventory Dashboard</h1>
        
      </main>
    </div>
    
  );
}

export default App;