import React from "react";
import { saveAs } from "file-saver";
import * as XLSX from "xlsx";

const ExcelExport = ({ data, fileName }) => {
  const updatedData = data?.map((obj) => {
    // Iterate through each key in the object
    return Object.fromEntries(
      Object.entries(obj).map(([key, value]) => [
        key,
        value === null ? null : value,
      ])
    );
  });

  console.log(updatedData, "data", fileName);

  const exportToExcel = () => {
    try {
      // Check if updatedData is valid
      if (!updatedData || updatedData.length === 0) {
        console.error("No data available for export");
        return;
      }

      // Create a new worksheet from the JSON data
      const worksheet = XLSX.utils.json_to_sheet(updatedData);

      // Create a new workbook
      const workbook = XLSX.utils.book_new();

      // Append the worksheet to the workbook
      XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");

      // Generate the Excel file as a buffer
      const excelBuffer = XLSX.write(workbook, {
        bookType: "xlsx",
        type: "array",
      });

      // Create a Blob from the buffer
      const blob = new Blob([excelBuffer], {
        type: "application/octet-stream",
      });

      // Use saveAs to trigger the download
      saveAs(blob, `${fileName || "data"}.xlsx`);
    } catch (error) {
      console.error("Error exporting to Excel:", error);
    }
  };

  return (
    <button
      className="bg-primary text-white py-1 px-2 rounded mt-2"
      onClick={exportToExcel}
    >
      Export to Excel
    </button>
  );
};

export default ExcelExport;
