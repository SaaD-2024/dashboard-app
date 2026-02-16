import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { ClockIcon, ChevronDownIcon, EyeIcon } from "@heroicons/react/24/outline";
import {useState} from "react";
const data = [
  { time: "00:00", value: 18000 },
  { time: "04:00", value: 15000 },
  { time: "08:00", value: 12000 },
  { time: "12:00", value: 17000 },
  { time: "16:00", value: 24000 },
  { time: "20:00", value: 30000 },
  { time: "24:00", value: 60000 },
];


const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload || !payload.length) return null;

  const value = payload[0].value;

  return (
    <div className="bg-white rounded-xl shadow-xl p-4 w-60 border border-gray-100">
      {/* Time */}
      <div className="flex items-center gap-1 text-[#878980] text-[12px] mb-3  border-b pb-2">
        <ClockIcon className="w-4 h-4 text-[#878980]" />
        <span>(12:00 – 16:00)</span>
      </div>
      {/* Price */}
      <div className="text-[14px] font-bold text-[#151514] mb-3">
        ${value.toLocaleString()}
      </div>

      {/* Growth */}
      <div className="flex items-center gap-2 bg-gray-100 rounded-xl px-3 py-2 w-fit">
        <div>
          {/* <ArrowUpIcon className="w-3 h-3 text-white" /> */}
          <img src="group40125.png" alt="Up" className="w-[12px] h-[12px]" />
        </div>
        <span className="font-semibold text-gray-800">16,90%</span>
        <span className="text-gray-500 text-sm">since last month</span>
      </div>
    </div>
  );
};
export default function ChartSection() {
   const [open, setOpen] = useState(false);
  const [selected, setSelected] = useState({
    label: "USD",
    flag: "/group.png",
  });

  const options = [
    { label: "USDT", flag: EyeIcon },
    // { label: "USDT", flag: EyeIcon },
  ];
  return (
    <div className="bg-[#F6F7F6] rounded-xl p-1 mt-6">
        <div className="flex justify-between items-center px-4 py-3">
          <h3 className="font-semibold text-lg">Chart</h3>

          <div className="flex items-center gap-4">
             <div className="relative w-auto text-sm">
          <button
            onClick={() => setOpen(!open)}
            className="flex items-center justify-between w-full border rounded-full px-2 py-1 bg-white"
          >
            <div className="flex items-center justify-between gap-2">
              
              <div className="border-r-[1.5px] border-[#878980] pe-2">
                <EyeIcon className="w-4 h-4 text-[#878980]" />
              </div>
              <span className="text-[#151514] font-semibold">{selected.label}</span>
            </div>
            <ChevronDownIcon className="w-4 h-4 ms-2 text-[#151514] font-semibold" />
          </button>
          {open && (
            <div className="absolute mt-2 w-full bg-white border rounded-xl shadow-md z-20">
              {options.map((opt) => (
                <div
                  key={opt.label}
                  onClick={() => {
                    setSelected(opt);
                    setOpen(false);
                  }}
                  className="flex items-center gap-2 px-3 py-2  hover:bg-gray-100 cursor-pointer rounded-lg"
                >
                  <div className="border-r-[1.5px] border-[#878980] pe-2">
                    <opt.flag className="w-4 h-4 text-[#878980]" />
                  </div>
                  <span className="text-[#151514] font-semibold">{opt.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

            <div className="flex gap-2 text-sm text-[#878980] font-medium">
              {["1D", "7D", "1M", "6M", "1Y", "All"].map((item) => (
                <button
                  key={item}
                  className={`px-3 py-1 rounded-full ${
                    item === "7D"
                      ? "bg-white text-black font-medium"
                      : "hover:text-black"
                  }`}
                >
                  {item}
                </button>
              ))}
            </div>
          </div>
        </div>
      <div className="bg-white rounded-xl p-4 h-[400px]">
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid
                vertical={false}
                stroke="#E5E7EB"
                strokeDasharray="4 4"
              />

              <XAxis
                dataKey="time"
                axisLine={false}
                tickLine={false}
                tick={{ fill: "#9CA3AF", fontSize: 12 }}
              />

              <YAxis
              domain={[0, 60000]}
              ticks={[0, 15000, 30000, 45000, 60000]}
              axisLine={false}
              tickLine={false}
              tick={{ fill: "#9CA3AF", fontSize: 12 }}
              tickFormatter={(value) => {
                if (value === 0) return "0";
                return `${value / 1000}k`;
              }}
/>

              <Tooltip
                content={<CustomTooltip />}
                cursor={{ stroke: "#E5E7EB", strokeWidth: 1 }}
              />

              <Line
                type="monotone"
                dataKey="value"
                stroke="#84CC16"
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}