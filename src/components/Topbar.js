import { PlusIcon, BellIcon, MoonIcon, ChevronDownIcon, Bars3Icon, } from "@heroicons/react/24/outline";
import { useState } from "react";
import { useLocation } from "react-router-dom";
export default function Topbar({ toggleDrawer }) {
  const icons = [PlusIcon, MoonIcon,BellIcon ];
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const [selected, setSelected] = useState({
    label: "USD",
    flag: "/group.png",
  });

  const options = [
    { label: "USD", flag: "/group.png" },
    { label: "EUR", flag: "/eu.png" },
  ];
   const routeTitles = {
    "/": "Dashboard",
    "/portfolio": "Portfolio",
    "/markets": "Markets",
    "/transactions": "Transactions",
    "/news": "News",
    "/calculator": "Calculator",
  };
   const title = routeTitles[location.pathname] || "Dashboard";
  return (
    <header className="block sm:flex items-center justify-between bg-white sticky top-0 z-10 px-6 py-4">
      <div className="flex items-center gap-3">   
        <button onClick={toggleDrawer} className="lg:hidden block">
          <Bars3Icon className="h-9 w-9 text-[#878980]"/>
        </button>
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
   

      <div className="flex md:items-center md:justify-between md:mt-0 mt-4 justify-end gap-3">
        {/* <select className="border rounded-full px-2 py-1 text-sm">
          <option>
            <img src="group.png" alt="US Flag" className="inline-block w-4 h-4" />
            <span>USD</span>
          </option>
        </select> */}
        <div className="relative w-24 text-sm">
          {/* Selected */}
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between w-full border rounded-full px-2 py-1 bg-white"
          >
            <div className="flex items-center gap-2">
              <img src={selected.flag} alt={`${selected.label} flag`} className="w-4 h-4" />
              {selected.label}
            </div>
            <ChevronDownIcon className="w-4 h-4 text-[#878980]" />
          </button>

          {/* Dropdown */}
          {open && (
            <div className="absolute mt-2 w-full bg-white border rounded-xl shadow-md z-20">
              {options.map((opt) => (
                <div
                  key={opt.label}
                  onClick={() => {
                    setSelected(opt);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 cursor-pointer rounded-lg"
                >
                  <img src={opt.flag} alt={`${opt.label} flag`} className="w-4 h-4" />
                  {opt.label}
                </div>
              ))}
            </div>
          )}
        </div>
        
       {icons.map((Icon, index) => (
          <div
            key={index}
            className="w-[32px] h-[32px] border-[1px] border-[#EAEBE8] rounded-full flex items-center justify-center"
          >
            <Icon className="w-[16px] h-[16px] text-[#151514]" />
          </div>
        ))}
        <div className="w-[32px] h-[32px] bg-gray-200 rounded-full" >
          <img
            src="https://images.unsplash.com/photo-1502685104226-ee32379fefbe?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8dXNlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&w=500&q=60"
            alt="User Avatar"
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </div>
    </header>
  );
}
