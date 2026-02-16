
import { AdjustmentsVerticalIcon,ViewColumnsIcon, HomeIcon,MagnifyingGlassIcon, CalculatorIcon, NewspaperIcon, CurrencyDollarIcon, ScaleIcon,Cog6ToothIcon, XMarkIcon } from "@heroicons/react/24/outline";
import { Link,useLocation } from "react-router-dom";
export default function Sidebar({ open, closeDrawer }) {
  const location = useLocation();
  const menuItems = [
    { label: "Dashboard", icon: HomeIcon , path: "/"},
    { label: "Portfolio", icon: AdjustmentsVerticalIcon, path: "/portfolio"},
    { label: "Markets", icon: ScaleIcon , path: "/markets"},
    { label: "Transactions", icon: CurrencyDollarIcon, path: "/transactions"},
    { label: "News", icon: NewspaperIcon, path: "/news"},
    { label: "Calculator", icon: CalculatorIcon, path: "/calculator"},
  ];
  
  return (
    <>
    <aside  className={`fixed top-0 left-0 lg:h-[100vh] h-screen w-64 bg-[#F7F8F7] z-50 p-4 transform transition-transform duration-300
        ${open ? "translate-x-0" : "-translate-x-full"}
        lg:translate-x-0 lg:static lg:block flex flex-col justify-between
      `}>
      <div className="flex items-center justify-between">
        <img src="logo.png" className="w-28" alt="Logo" />
         <div className="lg:block hidden">
        <ViewColumnsIcon className="w-5 h-5 text-[#878980] mt-2" />
        </div>
        <button className="lg:hidden block" onClick={closeDrawer}>
        <XMarkIcon className="w-5 h-5 text-[#878980] mt-2" />
        </button>
      </div>
      <div className="my-8 relative w-full">
          <div className="absolute left-3 top-1/2 transform -translate-y-1/2 text-[#878980]">
            <MagnifyingGlassIcon className="w-4 h-4" />
          </div>
          <input
            type="text"
            placeholder="Search"
            className="w-full px-8 p py-2 rounded-lg border  text-sm focus:outline-none focus:ring-1 focus:ring-[#878980]"
          />
          <button className="absolute right-2 top-1/2 transform -translate-y-1/2 flex items-center justify-center  bg-[#F0F0EF] w-[25px] h-[25px] rounded-md">
            <span>/</span>
          </button>
          </div>
        <nav className="space-y-3 mt-2">
            {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <Link
                key={item.label}
                to={item.path}
                className={`px-4 py-2 rounded-lg cursor-pointer flex items-center gap-3
                  ${isActive ? "bg-[#EAEBE8] font-bold text-[14px] text-[#151514]" : "hover:bg-[#EAEBE8] text-[14px] hover:text-[#151514] text-[#878980] hover:font-medium"}
                `}
              >
                <div to={item.path} className="flex items-center gap-3">
                  <item.icon className="h-5 w-5" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>

        <div className="mt-auto px-4 flex items-center gap-2 text-[#878980] text-[14px]">
          <Link to="/settings" className="flex items-center gap-2 hover:text-[#151514] hover:font-medium">
           <Cog6ToothIcon className="h-5 w-5" />
          Settings
          </Link>
        </div>
    </aside>
   </>
  );
}
