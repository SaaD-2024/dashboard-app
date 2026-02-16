
import React from 'react';
import { ChevronRightIcon } from '@heroicons/react/16/solid';
export default function OverviewCard() {
  return (
    <div className="bg-gradient-to-br from-[#8FD24C] to-[#7FFF7F] p-1 rounded-xl w-full">
      <h3 className="text-base font-[600] text-[#151514] ps-3 py-4">Overview</h3>
      <div className="bg-white rounded-xl h-[285px]">
        <div className="py-6 px-5">
        <div className="flex justify-between items-start ">
          <div>
            <p className="text-[32px] font-bold leading-[40px]">150</p>
            <p className="text-[#878980] text-[14px] mt-2">Transactions</p>
          </div>

          <div className="bg-[#F7F8F7] w-[64px] h-[72px] rounded-xl flex items-center justify-center ">
            <div>
                <p className="text-[24px] font-semibold text-center">3</p>
                <p className="text-[#878980] text-[12px]">Wallets</p>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <p className="text-[32px] text-[#151514]  font-bold">
            $46,200<span className="text-[#878980] text-[24px] font-semibold">.90</span>
          </p>
          <p className="text-[#878980] text-[14px] mt-1 font-medium">Current balance</p>
        </div>
        </div>

        <div className="flex items-center justify-between border-t py-4 px-5">
          <div className="flex items-center gap-1">
            <p className="text-[14px] text-[#151514] font-medium">
              4,620.91 <span className="text-[#878980]">USDT</span>
            </p>
            <span className="flex items-center mt-1 text-[11px] bg-[#EBFFEB] text-[#41B83D] px-2 py-0.5 rounded-full font-medium">
              <img src="Icon.svg" alt="Arrow Up" className="w-2 h-2 mr-1 inline-block" />
               12%
            </span>
          </div>

          <button className="bg-[#151514] text-white px-5 py-2 rounded-full font-medium hover:opacity-90 transition flex items-center justify-center">
            <div className="text-[14px] pb-1">Buy</div>
            <ChevronRightIcon className="w-5 h-5 ms-1 " />
          </button>
        </div>
      </div>
    </div>
  );
}
