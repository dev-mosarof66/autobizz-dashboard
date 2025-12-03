"use client";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import BarChartComponent from "./BarChart";
import { useEffect, useState } from "react";
import { useData } from "@/hooks/context";

const TotalSalesBarChart = () => {
  const [isMobile, setIsMobile] = useState<boolean>(false);
  const { TotalSales } = useData();

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) {
        setIsMobile(true);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <Card className="w-full overflow-hidden">
      <CardHeader>
        <CardTitle>Total Sales Overview</CardTitle>
        <CardDescription>Daily Total Sales</CardDescription>
      </CardHeader>
      {TotalSales.length > 0 ? (
        <BarChartComponent isMobile={isMobile} />
      ) : (
        <div className="w-full flex items-center justify-center h-32">
          <p>No Data Found</p>
        </div>
      )}
    </Card>
  );
};

export default TotalSalesBarChart;
