import * as actions from "@/actions";
import { redirect } from "next/navigation";

type Props = {
  children: React.ReactNode;
};


export const generateMetadata = async () => {
  return {
    title: "Sales Dashboard - Autobizz",
    description: "Dashboard page for Autobizz application",
  };
};

const DashboardLayout = async ({ children }: Props) => {
  const token = await actions.getAuthToken();
  if (!token.token) {
    redirect("/not-found");
  }
  return <div>{children}</div>;
};

export default DashboardLayout;
