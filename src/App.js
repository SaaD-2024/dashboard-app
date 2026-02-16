import { Routes as Router, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Topbar";
import DashboardPage from "./pages/DashboardPage";
import { useState } from "react";
export default function App() {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const toggleDrawer = () => setDrawerOpen(prev => !prev);
  const closeDrawer = () => setDrawerOpen(false);
  return (
    <>
      <div className="flex min-h-screen bg-[#EAEBE8]">
        <Sidebar open={drawerOpen} closeDrawer={closeDrawer} />
        <div className="flex-1 flex flex-col bg-white rounded-xl h-screen overflow-y-auto ">
          <Topbar toggleDrawer={toggleDrawer} />
          <main className="p-4 md:p-6 ">
            <Router>
              <Route path="/" element={<DashboardPage />} />
            </Router>
          </main>
        </div>
      </div>
    </>
  );
}
