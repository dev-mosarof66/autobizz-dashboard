"use client";
import { Filter } from "lucide-react";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { IoCalendarNumber } from "react-icons/io5";
import { FaDollarSign } from "react-icons/fa6";
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";
import { Button } from "../ui/button";
import { cn } from "@/lib/utils";
import { filterSalesData } from "@/actions";
import { useData } from "@/hooks/context";

const FilterComponent = ({ token }: { token: string }) => {
  const [showFilterMenu, setShowFilterMenu] = useState<boolean>(false);
  const [filterOption, setFilterOption] = useState<string | null>(null);
  const { params, setParams, setPagination, setSales, setTotalSales } =
    useData();

  const activeStyle = "bg-blue-100 border-blue-500 text-blue-700 shadow-sm";

  const handleSubmit = async () => {
    const res = await filterSalesData(token, params);
    console.log("filtered data : ", res);
    setPagination(res.pagination);
    setSales(res.results.Sales);
    setTotalSales(res.results.TotalSales);
    setShowFilterMenu(false);
    setFilterOption(null);
    setParams({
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
  };

  return (
    <div className="w-full pt-4">
      {/* Header */}
      <div className="w-full flex items-center justify-between">
        <h1 className="font-bold text-xl xs:text-2xl">Sales Dashboard</h1>

        {/* Filter Button */}
        <div
          onClick={() => {
            setShowFilterMenu((prev) => !prev);
            setFilterOption(null);
          }}
          className={cn(
            "flex items-center gap-2 px-2 py-2 border rounded-lg cursor-pointer select-none hover:bg-gray-100 transition-all",
            showFilterMenu && activeStyle
          )}
        >
          <Filter className="w-5 h-5" />
          <p className="hidden sm:block font-medium">Filters</p>
        </div>
      </div>

      {showFilterMenu && (
        <div className="border p-2 rounded-md shadow-sm mt-2">
          {/* Filter Menu */}
          <AnimatePresence>
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
            >
              <div className="w-full p-4">
                <ul className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm text-gray-700">
                  {/* DATE */}
                  <li
                    onClick={() => setFilterOption("date")}
                    className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
                    hover:bg-gray-100
                    ${filterOption === "date" ? activeStyle : ""}
                  `}
                  >
                    <IoCalendarNumber className="w-4 h-4" /> By Date
                  </li>

                  {/* PRICE */}
                  <li
                    onClick={() => setFilterOption("price")}
                    className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
                    hover:bg-gray-100
                    ${filterOption === "price" ? activeStyle : ""}
                  `}
                  >
                    <FaDollarSign className="w-4 h-4" /> By Price
                  </li>

                  {/* EMAIL */}
                  <li
                    onClick={() => setFilterOption("email")}
                    className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
                    hover:bg-gray-100
                    ${filterOption === "email" ? activeStyle : ""}
                  `}
                  >
                    <MdEmail className="w-4 h-4" /> By Email
                  </li>

                  {/* PHONE */}
                  <li
                    onClick={() => setFilterOption("phone")}
                    className={`
                    flex items-center gap-2 px-3 py-2 rounded-lg border cursor-pointer transition-all
                    hover:bg-gray-100
                    ${filterOption === "phone" ? activeStyle : ""}
                  `}
                  >
                    <FaPhoneAlt className="w-4 h-4" /> By Phone
                  </li>
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Filter Sections */}
          <div>
            {filterOption === "date" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl border bg-white"
              >
                <h2 className="font-semibold mb-3 text-gray-800">
                  Filter by Date
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="date"
                    value={params.startDate}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        startDate: e.target.value,
                      })
                    }
                    className="p-3 border rounded-lg bg-gray-50"
                  />
                  <input
                    type="date"
                    value={params.endDate}
                    onChange={(e) =>
                      setParams({
                        ...params,
                        endDate: e.target.value,
                      })
                    }
                    className="p-3 border rounded-lg bg-gray-50"
                  />
                </div>
              </motion.div>
            )}
            {filterOption === "price" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl border bg-white"
              >
                <h2 className="font-semibold mb-3 text-gray-800">
                  Filter by Price
                </h2>
                <input
                  type="number"
                  value={params.priceMin}
                  onChange={(e) =>
                    setParams({
                      ...params,
                      priceMin: e.target.value,
                    })
                  }
                  className="p-3 border rounded-lg w-full bg-gray-50"
                  placeholder="Enter minimum price"
                />
              </motion.div>
            )}
            {filterOption === "email" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl border bg-white"
              >
                <h2 className="font-semibold mb-3 text-gray-800">
                  Filter by Email
                </h2>
                <input
                  type="email"
                  value={params.email}
                  onChange={(e) =>
                    setParams({
                      ...params,
                      email: e.target.value,
                    })
                  }
                  className="p-3 border rounded-lg w-full bg-gray-50"
                  placeholder="customer@example.com"
                />
              </motion.div>
            )}
            {filterOption === "phone" && (
              <motion.div
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-5 rounded-xl border bg-white"
              >
                <h2 className="font-semibold mb-3 text-gray-800">
                  Filter by Phone
                </h2>
                <input
                  type="text"
                  value={params.phone}
                  onChange={(e) =>
                    setParams({
                      ...params,
                      phone: e.target.value,
                    })
                  }
                  className="p-3 border rounded-lg w-full bg-gray-50"
                  placeholder="+1 234 567 890"
                />
              </motion.div>
            )}
          </div>
          {filterOption && (
            <div
              onClick={handleSubmit}
              className="w-full  items-center justify-center pt-4 hidden"
            >
              <Button className="w-full max-w-xs bg-blue-600 hover:bg-blue-700 text-white shadow-sm active:scale-95 cursor-pointer transition-all duration-300 delay-75">
                Apply Filter
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default FilterComponent;
