"use client";

import { useData } from "@/hooks/context";
import { Button } from "../ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const Pagination = () => {
  const [currentPage, setCurrentPage] = useState<number>(1);
  const { pagination, setParams } = useData();

  const handlePageNavigation = (forward: boolean) => {
    if (forward) {
      if (!pagination.after) return; 

      setParams((prev) => ({
        ...prev,
        after: pagination.after,
        before: "",
      }));

      setCurrentPage((prev) => prev + 1);
    } else {
      if (!pagination.before || currentPage === 1) return; 

      setParams((prev) => ({
        ...prev,
        before: pagination.before,
        after: "", 
      }));

      setCurrentPage((prev) => Math.max(prev - 1, 1));
    }
  };

  return (
    <div className="w-full max-w-md flex items-center justify-between pt-4">
      <Button
        onClick={() => handlePageNavigation(false)}
        disabled={currentPage === 1 || !pagination.before}
        variant="outline"
        size="icon-sm"
        className="border-2 border-blue-400 hover:border-blue-600 text-blue-700 active:scale-95 transition cursor-pointer"
      >
        <ChevronLeft />
      </Button>

      <p className="font-semibold bg-blue-100 text-blue-700 px-4 py-1 rounded-md">
        {currentPage}
      </p>

      <Button
        onClick={() => handlePageNavigation(true)}
        disabled={!pagination.after}
        variant="outline"
        size="icon-sm"
        className="border-2 border-blue-400 hover:border-blue-600 text-blue-700 active:scale-95 transition cursor-pointer"
      >
        <ChevronRight />
      </Button>
    </div>
  );
};

export default Pagination;
