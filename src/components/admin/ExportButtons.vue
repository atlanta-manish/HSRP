<template>
  <div class="flex gap-2">
    <button
      class="px-4 py-2 rounded-md bg-green-600 text-white font-semibold hover:bg-green-700"
      @click="exportExcel"
    >
      Download Excel
    </button>
    <button
      class="px-4 py-2 rounded-md bg-indigo-600 text-white font-semibold hover:bg-blue-700"
      @click="exportPDF"
    >
      Download PDF
    </button>
  </div>
</template>

<script>
import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export default {
  name: "ExportButtons",
  props: {
    // Array of objects to export
    data: { type: Array, required: true },
    // Array of column definitions: [{ label: 'Name', key: 'name' }, ...]
    columns: { type: Array, required: true },
    // Optional file name prefix
    fileName: { type: String, default: "export" },
  },
  methods: {
    exportExcel() {
      const wsData = [
        this.columns.map((col) => col.label),
        ...this.data.map((row) => this.columns.map((col) => row[col.key])),
      ];
      const ws = XLSX.utils.aoa_to_sheet(wsData);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
      XLSX.writeFile(wb, `${this.fileName}.xlsx`);
    },
    exportPDF() {
      const doc = new jsPDF();
      doc.text(this.fileName, 14, 16);
      const head = [this.columns.map((col) => col.label)];
      const body = this.data.map((row) =>
        this.columns.map((col) => row[col.key])
      );
      autoTable(doc, {
        head,
        body,
        startY: 20,
      });
      doc.save(`${this.fileName}.pdf`);
    },
  },
};
</script>
