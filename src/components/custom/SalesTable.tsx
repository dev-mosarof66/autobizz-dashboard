"use client";

import { useEffect, useState } from "react";
import { ArrowDown, ArrowUp, ChevronDown } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../ui/table";
import { sortSalesData } from "@/actions";
import { ParamsType, SaleType } from "@/constants/constants";
import { SalesTableSkeleton } from "./skeleton";
import Pagination from "./pagination";
import { useData } from "@/hooks/context";

interface SalesTableProps {
  token: string;
}

const SalesTable = ({ token }: SalesTableProps) => {
  const { Sales } = useData();
  const [sortByPrice, setSortByPrice] = useState<boolean | null>(null);
  const [sortByDate, setSortByDate] = useState<boolean | null>(null);
  const [sortedData, setSortedData] = useState<SaleType[]>(Sales);
  const [loading, setLoading] = useState(true);

  const handleSort = async (sortedBy: string, sortedValue: boolean | null) => {
    if (sortedBy === "price") {
      setSortByPrice(sortedValue);
      setSortByDate(null);
    } else {
      setSortByDate(sortedValue);
      setSortByPrice(null);
    }

    const params: ParamsType = {
      startDate: "",
      endDate: "",
      priceMin: "",
      email: "",
      phone: "",
      sortBy: sortedBy,
      sortOrder: sortedValue ? "asc" : "desc",
      after: "",
      before: "",
    };

    setLoading(true);
    const filteredData = await sortSalesData(token, params);
    setSortedData(filteredData.results.Sales);
    setLoading(false);
  };

  const activeSortStyle = "text-blue-600";

  useEffect(() => {
    const setSalesTableData = () => {
      setLoading(true);
      setSortedData(Sales);
      setLoading(false);
    };
    setSalesTableData()
  }, [Sales]);


  return (
    <div className="w-full min-h-screen flex flex-col items-center py-10 gap-10">
      <h1 className="text-2xl sm:text-4xl font-semibold text-gray-800">
        Sales Table
      </h1>

      <div className="w-full border rounded-lg shadow-md bg-white overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-blue-50 hover:bg-blue-100 transition">
              <TableHead className="font-semibold text-blue-900">
                Customer Email
              </TableHead>

              <TableHead className="hidden sm:table-cell font-semibold text-blue-900">
                Customer Phone
              </TableHead>

              {/* PRICE SORT */}
              <TableHead className="font-semibold text-blue-900">
                <div
                  className="flex items-center gap-1 cursor-pointer select-none"
                  onClick={() =>
                    handleSort(
                      "price",
                      sortByPrice === null ? true : !sortByPrice
                    )
                  }
                >
                  Price
                  <span className={sortByPrice !== null ? activeSortStyle : ""}>
                    {sortByPrice === null ? (
                      <ChevronDown size={17} />
                    ) : sortByPrice ? (
                      <ArrowUp size={17} />
                    ) : (
                      <ArrowDown size={17} />
                    )}
                  </span>
                </div>
              </TableHead>

              {/* DATE SORT */}
              <TableHead className="font-semibold text-blue-900">
                <div
                  className="flex items-center gap-1 cursor-pointer select-none"
                  onClick={() =>
                    handleSort("date", sortByDate === null ? true : !sortByDate)
                  }
                >
                  Date
                  <span className={sortByDate !== null ? activeSortStyle : ""}>
                    {sortByDate === null ? (
                      <ChevronDown size={17} />
                    ) : sortByDate ? (
                      <ArrowUp size={17} />
                    ) : (
                      <ArrowDown size={17} />
                    )}
                  </span>
                </div>
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              Array.from({ length: 12 }).map((_, index) => (
                <SalesTableSkeleton key={index} />
              ))
            ) : sortedData.length > 0 ? (
              sortedData.map((sale: SaleType, index: number) => (
                <TableRow
                  key={index}
                  className="hover:bg-blue-50 transition text-gray-700"
                >
                  <TableCell>{sale.customerEmail}</TableCell>

                  <TableCell className="hidden sm:table-cell">
                    {sale.customerPhone || "-"}
                  </TableCell>

                  <TableCell className="font-medium text-blue-700">
                    ${sale.price.toFixed(2)}
                  </TableCell>

                  <TableCell>
                    {new Date(sale.date)
                      .toLocaleDateString()
                      .replace(/\//g, " - ")}
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={4}
                  className="text-center h-40 text-gray-500"
                >
                  No Sales Data Available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      {/* PAGINATION */}
      <Pagination  />
    </div>
  );
};

export default SalesTable;
