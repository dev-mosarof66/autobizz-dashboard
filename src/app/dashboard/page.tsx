'use server'
import { getAuthToken } from "@/actions";
import { FetchSalesData } from "@/utils/fetch";
import DashboardView from "@/views/dashboard-view";

const DashboardPage = async () => {
  const token = await getAuthToken();

  if (!token.token) {
    return <div className="w-full h-screen flex items-center justify-center text-black">Please log in to view the dashboard.</div>;
  }

  return (
    <FetchSalesData token={token.token}>
      <DashboardView token={token.token} />
    </FetchSalesData>
  );
};

export default DashboardPage;
