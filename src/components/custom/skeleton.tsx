import {

  TableCell,
  TableRow,
} from "../ui/table";
export const SalesTableSkeleton = () => {
  return (
    <TableRow  className="animate-pulse">
      <TableCell>
        <div className="h-8 bg-gray-200 rounded-md w-full"></div>
      </TableCell>

      <TableCell className="hidden sm:table-cell">
        <div className="h-8 bg-gray-200 rounded-md w-full"></div>
      </TableCell>

      <TableCell>
        <div className="h-8 bg-gray-200 rounded-md w-16"></div>
      </TableCell>

      <TableCell>
        <div className="h-8 bg-gray-200 rounded-md w-24"></div>
      </TableCell>
    </TableRow>
  );
};
