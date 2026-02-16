import { ChevronRightIcon, EllipsisHorizontalIcon } from '@heroicons/react/16/solid';
export default function PortfolioCard() {
  return (
    <div className="bg-[#F7F8F7] rounded-xl p-1 shadow-sm w-full h-full">
 
      <div className="flex justify-between items-center py-4 px-3">
        <h2 className="text-[16px] font-[600]">My Portfolio</h2>

        <button className="flex items-center gap-2 bg-[#fff] hover:bg-gray-200 text-sm px-4 h-[28px] py-2 rounded-full font-medium">
          Go to Portfolio
          <ChevronRightIcon className="w-4 h-4" />
        </button>
      </div>
    <div className="bg-white rounded-lg py-6 px-4 h-[285px]">
   
      <div className="grid grid-cols-3 gap-6  mb-6">
       
        <div className="flex items-start justify-between">
            <div>
                <img src="bitcoin.png" alt="BTC" className="w-8 h-8" />
                <p className="mt-3 font-semibold text-[16px] text-[#151514]">BTC <span className="text-[#878980] text-[14px] font-[400]">Bitcoin</span></p>
            </div>
            <div>
                <EllipsisHorizontalIcon className="w-5 h-5 text-gray-400  cursor-pointer" />
            </div>
        </div>

       
        <div className="flex items-start justify-between">
                <div>
                    <img src="coint.png" alt="USDT" className="w-8 h-8" />
                    <p className="mt-3 font-semibold text-[16px] text-[#151514]">USDT <span className="text-[#878980] text-[14px] font-[400]">Tether</span></p>
                </div>
                <div>
                    <EllipsisHorizontalIcon className="w-5 h-5 text-gray-400  cursor-pointer" />
                </div>
        </div>

   
         <div className="flex items-start justify-between">
                <div>
                    <img src="coind.png" alt="USDT" className="w-8 h-8" />
                    <p className="mt-3 font-semibold text-[16px] text-[#151514]">DASH <span className="text-[#878980] text-[14px] font-[400]">Dash</span></p>
                    </div>
            <div>
                <EllipsisHorizontalIcon className="w-5 h-5 text-gray-400  cursor-pointer" />
            </div>
        </div>

      </div>

      <div className="mb-7">
        <p className="text-[14px] text-[#878980] font-[400] mt-3">Assets distribution</p>

        <div className="h-3 w-full bg-gray-100 rounded-full overflow-hidden flex mt-5">
          <div className="bg-[#F7931A] w-[81%] rounded-md" />
          <div className="bg-[#1BA27A] w-[12%] rounded-md" />
          <div className="bg-[#167AE0] w-[7%] rounded-md" />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
        <div className="h-full border-s-2 px-3 border-dashed  border-[#F7931A] flex items-start justify-between gap-3">
          <div>
            <p className="font-semibold text-[12px] text-[#151514]">BTC </p>
            <p className="text-[#878980] text-[12px] mt-3">$467.325</p>
          </div>
          <span className="text-[#878980] text-[12px]">81%</span>
        </div>

        {/* USDT */}
        <div className="h-full border-s-2 px-3 border-dashed  border-[#1BA27A] flex items-start justify-between gap-3">
          {/* <div className="h-full border-r-2 border-dashed  border-[#1BA27A] flex justify-between items-start" /> */}
          <div>
            <p className="font-semibold text-[12px] text-[#151514]">USDT</p>
            <p className="text-[#878980] text-[12px] mt-3">$467.325</p>
          </div>
           <span className="text-[#878980] text-[12px]">12%</span>
        </div>

        {/* DASH */}
        <div className="h-full border-s-2 px-3 border-dashed  border-[#167AE0] flex items-start justify-between gap-3">
          {/* <div className="h-full border-r-2 border-dashed  border-[#167AE0]" /> */}
          <div>
            <p className="font-semibold text-[12px] text-[#151514]">DASH </p>
            <p className="text-[#878980] text-[12px] mt-3">$467.325</p>
          </div>
           <span className="text-[#878980] text-[12px]">7%</span>
        </div>
      </div>
      </div>
    </div>
  );
}
