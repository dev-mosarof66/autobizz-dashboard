"use client";
import { getSalesData } from "@/actions";
import { useData } from "@/hooks/context";
import { ReactNode, useEffect } from "react";

export const FetchSalesData = ({
  children,
  token,
}: {
  children: ReactNode;
  token: string;
}) => {
  const { setSales, setPagination, setTotalSales, params } = useData();
  useEffect(() => {
    const fetchSalesData = async () => {
      const res = await getSalesData(token, params);
      setPagination(res.pagination);
      setSales(res.results.Sales);
      setTotalSales(res.results.TotalSales);
    };
    fetchSalesData();
  }, [setPagination, setTotalSales, setSales, token, params]);
  return <div>{children}</div>;
};
