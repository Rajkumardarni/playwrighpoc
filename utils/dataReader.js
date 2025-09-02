import fs from "fs";
import path from "path";
import Papa from "papaparse";
import * as XLSX from "xlsx";

export default class DataReader {
  static getJSONData(fileName) {
    const filePath = path.join(process.cwd(), "test-data", fileName);
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  }

  static getCSVData(fileName) {
    const filePath = path.join(process.cwd(), "test-data", fileName);
    const csvFile = fs.readFileSync(filePath, "utf8");
    return Papa.parse(csvFile, { header: true }).data;
  }

  static getExcelData(fileName) {
    const filePath = path.join(process.cwd(), "test-data", fileName);
    const workbook = XLSX.readFile(filePath);
    const sheetName = workbook.SheetNames[0];
    return XLSX.utils.sheet_to_json(workbook.Sheets[sheetName]);
  }
}
