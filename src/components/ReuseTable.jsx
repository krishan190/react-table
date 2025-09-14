import React from "react";
import CommonTable from "./CommonTable";
import { tableData } from "../constant/mockData";

export default function RandomDataTable() {
  const columns = [
    { accessorKey: "client", header: "Client" },
    { accessorKey: "category", header: "Category" },
    { accessorKey: "lives", header: "Lives" },
    { accessorKey: "premium", header: "Premium" },
    { accessorKey: "tat", header: "TAT (Days)" },
    {
      accessorKey: "priority",
      header: "Priority",
      cell: (info) => {
        const value = info.getValue();
        const color =
          value === "High"
            ? "bg-red-500"
            : value === "Medium"
            ? "bg-yellow-500"
            : "bg-green-500";
        return (
          <span className={`px-2 py-1 rounded text-white ${color}`}>
            {value}
          </span>
        );
      },
    },
  ];

  return <CommonTable columns={columns} data={tableData} pageSize={20} />;
}
