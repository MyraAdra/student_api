import XLSX from 'xlsx';
import fs from 'fs';

const file = 'another.xlsx';
const sheetName = 'items';

// If file does not exist, create it with header row
if (!fs.existsSync(file)) {
  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet([['id', 'name', 'email']]); // header
  XLSX.utils.book_append_sheet(wb, ws, sheetName);
  XLSX.writeFile(wb, file);
  console.log('Created', file);
} else {
  console.log(file, 'already exists');
}
