"use client";
import SalesChart from "@/components/custom/SalesChart";
import SalesTable from "@/components/custom/SalesTable";
import Filters from "@/components/custom/Filter";

const DashboardView = ({ token }: { token: string }) => {

  return (
    <div className="w-full max-w-6xl mx-auto flex flex-col gap-4 p-3">
      <Filters token={token} />
      <SalesChart />
      <SalesTable  token={token} />
    </div>
  );
};

export default DashboardView;
