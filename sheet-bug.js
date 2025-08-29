const fs = require('fs');
const XLSX = require('@sheet/core');

function main() {
  const filePath = 'Book.xlsx';
  if (!fs.existsSync(filePath)) {
    console.error(`File not found: ${filePath}`);
    process.exit(1);
  }

  try {
    const workbook = XLSX.readFile(filePath);

    if (!workbook.SheetNames || workbook.SheetNames.length === 0) {
      console.error('No worksheets found in the workbook.');
      process.exit(1);
    }

    const firstSheetName = workbook.SheetNames[0];
    const worksheetOne = workbook.Sheets[firstSheetName];
    const tabJson = tabOne = XLSX.utils.sheet_to_json(worksheetOne, {
      header: 1,
      raw: false,
      defval: "",
    });

    console.log({ firstSheetName, worksheetOne, tabJson });

    const cell = tabJson?.[0]?.[0];
    const value = cell ? cell : undefined;

    if (value === undefined) {
      console.log(`(cell is empty or not present)`);
    } else {
      console.log(String(value));
    }
  } catch (err) {
    console.error('Failed to read workbook:', err.message);
    process.exit(1);
  }
}

main();
