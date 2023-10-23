// import { Experiment } from "../models/experiment";
// import experimentService from "../services/experimentService";
// import * as Excel from "exceljs";
// import * as path from "path";
// import {
//   DictionaryHeader,
//   ExpDictionaryItem,
//   toDictionary,
// } from "./exporters/exp-dictionary.convertor";

// const DEFAULT_WIDTH = 30;
// function addWorksheet(
//   workbook: Excel.Workbook,
//   worksheetData: ExpDictionaryItem
// ) {
//   const worksheet = workbook.addWorksheet(worksheetData.label);
//   worksheet.pageSetup.horizontalCentered = true;
//   worksheet.pageSetup.verticalCentered = true;
//   worksheet.columns = worksheetData.columns.map((c) => {
//     if (typeof c === "string") {
//       return { key: c, header: c, width: DEFAULT_WIDTH };
//     } else {
//       return {...c, width: c.width ?? DEFAULT_WIDTH};
//     }
//   });

//   for (const item of worksheetData.items) {
//     worksheet.addRow(item);
//   }

//   worksheet.eachRow(function (Row, rowNum) {
//     Row.eachCell(function (Cell, cellNum) {
//       Cell.border = {
//         top: { style: "thin" },
//         left: { style: "thin" },
//         bottom: { style: "thin" },
//         right: { style: "thin" },
//       };
//       Cell.alignment = {
//         vertical: "middle",
//         horizontal: "center",
//         // wrapText: true
//       };
//       if(Row.number <= 2) {
//         Cell.fill = {
//           type: "pattern",
//           pattern: "solid",
//           fgColor: { argb: "cccccc" },
//         }
//       }
//     });
//   });
//   if (worksheetData.merges) {
//     for (const merge of worksheetData.merges) {
//       worksheet.mergeCells(merge);
//     }
//   }

//   return worksheet;
// }

// function toWorkbook(exp: Experiment) {
//   const { data, infograph, preQuiz, postQuiz, steps } = toDictionary(exp);
//   const workbook = new Excel.Workbook();

//   addWorksheet(workbook, data);
//   addWorksheet(workbook, infograph);
//   addWorksheet(workbook, preQuiz);
//   addWorksheet(workbook, postQuiz);
//   const stepsWorksheet = addWorksheet(workbook, steps);

//   stepsWorksheet.getColumn(2).alignment = { vertical: 'middle', horizontal: 'center', wrapText: true };
//   return workbook;
// }

// async function saveToFile(fileName: string, workbook: Excel.Workbook) {
//   const exportPath = path.resolve(__dirname, `data/excel/${fileName}.xlsx`);
//   await workbook.xlsx.writeFile(exportPath);
// }
// async function main() {
//   const snapshot = await experimentService.getAll();
//   snapshot.docs.forEach(async (doc) => {
//     try {
//       const exp = doc.data();
//       if (exp) {
//         exp.id = doc.id;
//         const snapshot = await experimentService.getSteps(exp.id);
//         exp.steps = snapshot.docs.map((doc) => ({
//           ...doc.data(),
//           id: doc.id,
//         }));
//         const workbook = await toWorkbook(exp);
//         await saveToFile(exp.id, workbook);
//       }
//     } catch (error) {
//       console.error("error in ", doc.id, error);
//     }
//   });
// }

// main();
