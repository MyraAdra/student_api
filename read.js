import XLSX from 'xlsx';
import fs from 'fs';

const file = 'data.xlsx';

// If file does not exist yet, stop here for now
if (!fs.existsSync(file)) {
  console.log('No Excel file yet. Create it in Stage 2.');
}

const wb = XLSX.readFile(file);
const sheetName = wb.SheetNames[0];

const ws = wb.Sheets[sheetName];
const rows = XLSX.utils.sheet_to_json(ws, { defval: '' });

console.log('Sheet:', sheetName);
console.log(rows);
