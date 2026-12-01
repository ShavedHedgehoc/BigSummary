import type {
  TApplicationTraceProductivityListResponse,
  TApplicationTraceProductivityListRowItem,
} from '@repo/schemas';
import { format } from 'date-fns';
import { Workbook } from 'exceljs';

export default function MakeReportPage({
  workbook,
  data,
  pageName,
}: {
  workbook: Workbook;
  data: TApplicationTraceProductivityListResponse;
  pageName: string;
}) {
  const sheet = workbook.addWorksheet(pageName, {
    pageSetup: {
      orientation: 'portrait',
      paperSize: 9,
      fitToPage: true,
      fitToWidth: 1,
      fitToHeight: 0,
      margins: {
        left: 0.25,
        right: 0.25,
        top: 0.25,
        bottom: 0.25,
        header: 0.3,
        footer: 0.3,
      },
    },
    views: [{ state: 'normal' }],
  });

  sheet.mergeCells('A1:F1');
  const docCodeCell = sheet.getCell('A1');
  docCodeCell.value = `Отчет по выработке`;
  docCodeCell.font = { bold: true, size: 14 };
  docCodeCell.alignment = {
    horizontal: 'center',
    vertical: 'middle',
  };

  sheet.columns = [
    { key: 'number', width: 8 },
    { key: 'author', width: 20 },
    { key: 'totalRows', width: 14 },
    { key: 'totalWeight', width: 14 },
    { key: 'firstActionDate', width: 24 },
    { key: 'lastActionDate', width: 24 },
  ];

  sheet.getRow(3).values = [
    '№',
    'Сотрудник',
    'Строк всего',
    'Взвешено всего',
    'Первое взвешивание',
    'Последнее взвешивание',
  ];

  sheet.getRow(3).eachCell((cell) => {
    cell.fill = {
      type: 'pattern',
      pattern: 'solid',
      fgColor: { argb: 'FFD1FAE5' },
    };
    cell.font = { bold: true, size: 10 };
    cell.alignment = {
      horizontal: 'center',
      vertical: 'middle',
      wrapText: true,
    };
    cell.border = {
      top: { style: 'thin' },
      bottom: { style: 'thin' },
      left: { style: 'thin' },
      right: { style: 'thin' },
    };
  });

  const rows = (data.rows ?? []).map((row: TApplicationTraceProductivityListRowItem, index) => {
    const startDateObj = row.startDate ? new Date(row.startDate) : null;
    const endDateObj = row.endDate ? new Date(row.endDate) : null;
    return {
      number: index + 1,
      author: row.authorName,
      totalRows: row.totalRows,
      totalWeight: row.totalWeight,
      firstActionDate: startDateObj ? format(startDateObj, 'dd-MM-yyyy HH:mm:ss') : '-',
      lastActionDate: endDateObj ? format(endDateObj, 'dd-MM-yyyy HH:mm:ss') : '-',
    };
  });

  const addedRows = sheet.addRows(rows);

  addedRows.forEach((newRow) => {
    newRow.eachCell({ includeEmpty: true }, (cell, colNumber) => {
      if (colNumber === 4) {
        cell.numFmt = '#,##0.000';
      }
      cell.border = {
        top: { style: 'thin' },
        bottom: { style: 'thin' },
        left: { style: 'thin' },
        right: { style: 'thin' },
      };
      cell.alignment = {
        horizontal: colNumber === 2 ? 'left' : 'center',
        vertical: 'middle',
        wrapText: true,
        indent: colNumber === 2 ? 1 : 0,
      };
    });
  });
}
