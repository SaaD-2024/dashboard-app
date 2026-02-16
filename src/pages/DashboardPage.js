import OverviewCards from "../components/Dashboard/OverviewCards";
import Portfolio from "../components/Dashboard/Portfolio";
import Transactions from "../components/Dashboard/Transactions";
import ChartSection from "../components/Dashboard/ChartSection";
const DashboardPage = () => {
  return (
   <>
      <div className="grid grid-cols-1 2xl:grid-cols-9 lg:grid-cols-12 xxl:gap-6 lg:gap-4 gap-5 mb-6">
        <div className="2xl:col-span-2 lg:col-span-4">
        <OverviewCards />
        </div>

        <div className="2xl:col-span-4 lg:col-span-8">
        <Portfolio />
        </div>

        <div className="2xl:col-span-3 lg:col-span-12">
        <Transactions />
        </div>
      </div>
      <ChartSection />
   </>
  );
};

export default DashboardPage;