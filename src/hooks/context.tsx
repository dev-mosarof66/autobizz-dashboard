"use client";
import { createContext, useState, ReactNode, useContext } from "react";
import {
  PaginationType,
  SaleType,
  TotalSaleType,
  SalesContextType,
  ParamsType,
} from "@/constants/constants";

export const SalesContext = createContext<SalesContextType | null>(null);

export const useData = () => {
  const context = useContext(SalesContext);

  if (!context) {
    throw new Error("useData must be used inside SalesProvider");
  }

  return context;
};

export const SalesProvider = ({ children }: { children: ReactNode }) => {
  const [Sales, setSales] = useState<SaleType[]>([]);
  const [TotalSales, setTotalSales] = useState<TotalSaleType[]>([]);
  const [pagination, setPagination] = useState<PaginationType>({
    after: "",
    before: "",
  });
  const [params, setParams] = useState<ParamsType>({
    startDate: "",
    endDate: "",
    priceMin: "",
    email: "",
    phone: "",
    sortBy: "",
    sortOrder: "",
    after: "",
    before: "",
  });

  return (
    <SalesContext.Provider
      value={{
        Sales,
        setSales,
        TotalSales,
        setTotalSales,
        pagination,
        setPagination,
        params,
        setParams,
      }}
    >
      {children}
    </SalesContext.Provider>
  );
};
