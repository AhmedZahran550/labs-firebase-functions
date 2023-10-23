// import { Column } from "exceljs";
// import { Experiment } from "../../models/experiment";

// export type DictionaryHeader = {
//   key: string;
//   header?: string[];
// };
// export interface ExpDictionaryItem {
//   label: string;
//   columns: Partial<Column>[] | string[];
//   items: any[];
//   merges?: string[];
// }

// interface ExpDictionary {
//   [key: string]: ExpDictionaryItem;
// }

// export const TARGET_LANG = "[target language]";

// function getExpData(exp: Experiment): ExpDictionaryItem {
//   // const columns = ["data", "en"];
//   const columns = [
//     { key: "name_en", header: ["name", "en"],width: 100, alignment: {wrapText: true}},
//     { key: "name_other", header: ["", TARGET_LANG] },
//     { key: "mission_statement_en", header: ["mission_statement", "en"],width: 100, alignment: {wrapText: true}},
//     { key: "mission_statement_other", header: ["", TARGET_LANG] },
//   ];
//   const items = [
//     {
//       name_en: exp.name,
//       mission_statement_en: exp.missionStatement.en,
//       name_other: "",
//       mission_statement_other: "",
//     },
//   ];
//   const label = "data";
//   const merges = ["A1:B1", "C1:D1"];
//   return { label, columns, items, merges };
// }
// function getInfographData(exp: Experiment): ExpDictionaryItem {
//   const label = "Infograph";
//   const columns = [
//     { key: "type_en", header: ["type", "en"] },
//     { key: "type_other", header: ["", TARGET_LANG] },
//     { key: "value_en", header: ["value", "en"] },
//     { key: "value_other", header: ["", TARGET_LANG] },
//   ];

//   const items = [];
//   if(!!exp.infograph?.controlled && Array.isArray(exp.infograph?.controlled)) {
//     items.push(
//       ...exp.infograph?.controlled?.map((i) => ({
//         type_en: "controlled",
//         value_en: i.text.en,
//         type_other: "",
//         value_other: "",
//       }))
//     );
//     items.push(
//       ...exp.infograph.dependent.map((i) => ({
//         type_en: "dependent",
//         value_en: i.text.en,
//         type_other: "",
//         value_other: "",
//       }))
//     );
//     items.push(
//       ...exp.infograph.independent.map((i) => ({
//         type_en: "independent",
//         value_en: i.text.en,
//         type_other: "",
//         value_other: "",
//       }))
//     );
//   }
  
  
//   const merges = ["A1:B1", "C1:D1"];
//   return { label, columns, items, merges };
// }

// function getPreQuizData(exp: Experiment): ExpDictionaryItem {
//   const label = "PreQuiz";
//   const columns = [
//     { key: "question_en", header: ["question", "en"], width: 100, alignment: {wrapText: true}},
//     { key: "question_other", header: ["", TARGET_LANG] },

//     { key: "answer_option1_en", header: ["answer_option1", "en"] },
//     { key: "answer_option1_other", header: ["", TARGET_LANG] },

//     { key: "answer_option2_en", header: ["answer_option2", "en"] },
//     { key: "answer_option2_other", header: ["", TARGET_LANG] },

//     { key: "answer_option3_en", header: ["answer_option3", "en"] },
//     { key: "answer_option3_other", header: ["", TARGET_LANG] },

//     { key: "answer_option4_en", header: ["answer_option4", "en"] },
//     { key: "answer_option4_other", header: ["", TARGET_LANG] },

//     { key: "answer_option5_en", header: ["answer_option5", "en"] },
//     { key: "answer_option5_other", header: ["", TARGET_LANG] },
//   ];
//   const items = [];
//   for (const question of exp.preQuiz?.questions!) {
//     const q = {
//       question_en: question.text?.en!,
//       answer_option1_en: question.answers[0]?.text?.en ?? "",
//       answer_option2_en: question.answers[1]?.text?.en?? "",
//       answer_option3_en: question.answers[2]?.text?.en?? "",
//       answer_option4_en: question.answers[3]?.text?.en?? "",
//       answer_option5_en: question.answers[4]?.text?.en?? "",
//       question_other: "",
//       answer_option1_other: "",
//       answer_option2_other: "",
//       answer_option3_other: "",
//       answer_option4_other: "",
//       answer_option5_other: "",
//     };
//     items.push(q);
//   }
//   const merges = ["A1:B1", "C1:D1", "E1:F1", "G1:H1", "I1:J1", "K1:L1"];
//   return { label, columns, items, merges };
// }

// function getPostQuizData(exp: Experiment): ExpDictionaryItem {
//   const label = "PostQuiz";
//   const columns = [
//     { key: "question_en", header: ["question", "en"], width: 50, alignment: {wrapText: true}},
//     { key: "question_other", header: ["", TARGET_LANG] },

//     { key: "answer_option1_en", header: ["answer_option1", "en"] },
//     { key: "answer_option1_other", header: ["", TARGET_LANG] },

//     { key: "answer_option2_en", header: ["answer_option2", "en"] },
//     { key: "answer_option2_other", header: ["", TARGET_LANG] },

//     { key: "answer_option3_en", header: ["answer_option3", "en"] },
//     { key: "answer_option3_other", header: ["", TARGET_LANG] },

//     { key: "answer_option4_en", header: ["answer_option4", "en"] },
//     { key: "answer_option4_other", header: ["", TARGET_LANG] },
//   ];
//   const items = [];
//   items.push({
//     question_en: exp.postQuiz.graph?.text?.en,
//     question_other: "",
//     answer_option1_other: "",
//     answer_option2_other: "",
//     answer_option3_other: "",
//     answer_option4_other: "",
//   });
//   const conclusion = exp.postQuiz.conclusion;
//   items.push({
//     question_en: exp.postQuiz.conclusion?.text?.en ?? "",
//     answer_option1_en: conclusion.answers[0]?.text?.en ?? "",
//     answer_option2_en: conclusion.answers[1]?.text?.en ?? "",
//     answer_option3_en: conclusion.answers[2]?.text?.en ?? "",
//     answer_option4_en: conclusion.answers[3]?.text?.en ?? "",
//     question_other: "",
//     answer_option1_other: "",
//     answer_option2_other: "",
//     answer_option3_other: "",
//     answer_option4_other: "",
//   });
//   const observation = exp.postQuiz.observation;
//   items.push({
//     question_en: observation.text.en,
//     answer_option1_en: observation.answers[0].text?.en,
//     answer_option2_en: observation.answers[1].text?.en,
//     answer_option3_en: observation.answers[2].text?.en,
//     answer_option4_en: observation.answers[3].text?.en,
//     question_other: "",
//     answer_option1_other: "",
//     answer_option2_other: "",
//     answer_option3_other: "",
//     answer_option4_other: "",
//   });
//   const merges = ["A1:B1", "C1:D1", "E1:F1", "G1:H1", "I1:J1"];
//   return { label, columns, items, merges };
// }

// function getStepsData(exp: Experiment): ExpDictionaryItem {
//   const label = "Steps";
//   const columns = [
//     { key: "id", header: ["id"]},
//     { key: "summary_en", header: ["summary", "en"], width: 100, alignment: {wrapText: true}},
//     { key: "summary_other", header: ["", TARGET_LANG], width: 20, },
//     { key: "summary_test_en", header: ["summary [test mode]", "en"], width: 50, alignment: {wrapText: true}},
//     { key: "summary_test_other", header: ["", TARGET_LANG], width: 20, },
//     { key: "details1_en", header: ["step details", "en"], width: 50, alignment: {wrapText: true}},
//     { key: "details1_other", header: ["", TARGET_LANG] },
//     { key: "avatarHint_en", header: ["avatarHint", "en"] },
//     { key: "avatarHint_other", header: ["", TARGET_LANG] },
//     { key: "mindUp_title_en", header: ["mindUp title", "en"] },
//     { key: "mindUp_title_other", header: ["", TARGET_LANG] },
//     { key: "mindUp_details_en", header: ["mindUp details", "en"], width: 100, alignment: {wrapText: true}},
//     { key: "mindUp_details_other", header: ["", TARGET_LANG] },
//   ];
//   const items = [];
//   for (const step of exp.steps) {
//     const obj: any = {
//       id: step.id,
//       avatarHint_en: step.avatarHint?.en ?? "",
//       summary_en: step.summary?.text.en ?? "",
//       summary_test_en: step.modes?.test?.text?.en ?? "",
//       mindUp_title_en: step.mindUp?.title?.en ?? "",
//       mindUp_details_en: step.mindUp?.summary?.en ?? "",
//       summary_other: "",
//       summary_test_other: "",
//       details1_other: "",
//       avatarHint_other: "",
//       mindUp_title_other: "",
//       mindUp_details_other: "",
//     };
//     if (step.details) {
//       for (let i = 0; i < step.details.length; i++) {
//         const detail = step.details[i];
//         obj[`details1_en`] = obj[`details2_en`] = obj[`details3_en`] = obj[`details4_en`] = obj[`details5_en`] = ""
//         obj[`details${i + 1}_en`] = detail.text.en ?? "";
//       }
//     }
//     items.push(obj);
//   }
//   const merges = ["A1:A2", "B1:C1", "D1:E1", "F1:G1", "H1:I1", "J1:K1", "L1:M1", "N1:O1", "P1:Q1", "R1:S1","T1:U1"];
//   return { label, columns, items, merges };
// }

// export function toDictionary(exp: Experiment): ExpDictionary {
//   const data = getExpData(exp);
//   const infograph = getInfographData(exp);
//   const preQuiz = getPreQuizData(exp);
//   const postQuiz = getPostQuizData(exp);
//   const steps = getStepsData(exp);
//   return {
//     data,
//     infograph,
//     preQuiz,
//     postQuiz,
//     steps,
//   };
// }
