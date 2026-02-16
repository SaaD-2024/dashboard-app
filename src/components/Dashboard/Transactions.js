
export default function Transactions() {
  const data = [
    {
      date: "12 Dec 2024",
      items: [
        {
          type: "receive",
          amount: "0.0200009 BTC",
          desc: "Received from 543643",
          time: "15:23",
        },
      ],
    },
    {
      date: "4 Dec 2024",
      items: [
        {
          type: "send",
          amount: "0.0200009 BTC",
          desc: "Sent to 543643",
          time: "12:23",
        },
      ],
    },
     {
      date: "5 Dec 2024",
      items: [
        {
          type: "send",
          amount: "0.0200009 BTC",
          desc: "Sent to 543643",
          time: "12:23",
        },
      ],
    },
  ];

  return (
    <div className="bg-[#F5F6F5] rounded-xl p-1 h-full">
      {/* Header */}
      <div className="flex justify-between items-center py-4 px-3">
        <h3 className="text-lg font-semibold">Transactions</h3>
        <div className="flex gap-5 text-sm font-medium text-gray-400">
          <span className="text-black">ALL</span>
          <span>SEND</span>
          <span>RECEIVE</span>
        </div>
      </div>

      <div className="bg-white rounded-xl ps-4 py-4 h-[285px] overflow-y-auto no-scrollbar">
        {data.map((group, i) => (
          <div key={i}>
            {/* Date Divider */}
            <div className="flex items-center gap-0 mb-4">
              <div className="px-4 py-1.5 border-2 border-dashed rounded-full text-sm text-[#151514] font-medium">
                {group.date}
              </div>
              <div className="flex-1 border-t-[1px] border-[#F0F0EF]" />
            </div>

            {/* Transactions */}
            {group.items.map((tx, idx) => (
              <div
                key={idx}
                className="flex justify-between items-start my-5 pr-4"
              >
                <div className="flex gap-4 items-start">
                  {/* Icon */}
                  <div>
                    {tx.type === "receive" ? (
                      <img src="downarrow.png" alt="Received" className="w-[32px] h-[32px]" />
                    ) : (
                      <img src="uparrow.png" alt="Sent" className="w-[32px] h-[32px]" />
                    )}
                  </div>

                  {/* Text */}
                  <div>
                    <p className="font-[500] text-[16px] text-[#151514]">{tx.amount}</p>
                    <p className="text-[#878980] text-[12px] mt-2">{tx.desc}</p>
                  </div>
                </div>

                <span className="text-gray-400 text-sm">{tx.time}</span>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}