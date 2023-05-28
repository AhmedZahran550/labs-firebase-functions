// @ts-nocheck
/* eslint-disable */
import { Experiment } from "../models/experiment";
import experimentService from "../services/experimentService";

// file system module to perform file operations
import * as fs from "fs";
import * as archiver from "archiver";

async function getSteps(expId: string) {
  const snapshot = await experimentService.getSteps(expId);
  const steps = [];
  for (const stepDoc of snapshot.docs) {
    const step = stepDoc.data();
    step.id = stepDoc.id;
    steps.push(step);
  }
  return steps;
}

async function getExps() {
  const snapshot = await experimentService.getAll();

  const exps = [];
  for (const expDoc of snapshot.docs) {
    const exp = expDoc.data();
    exp.id = expDoc.id;
    const steps = await getSteps(exp.id);
    exp.steps = steps;
    exps.push(exp);
  }
  return exps;
}

async function saveFile(exp: Experiment, path: string) {
  var jsonContent = JSON.stringify(exp);
  fs.writeFile(`${path}/${exp.id}.json`, jsonContent, "utf8", function (err) {
    if (err) {
      console.log("An error occured while writing JSON Object to File.");
      return console.log(err);
    }

    console.log("JSON file has been saved.");
  });
}

async function main() {
  const newDate = new Date();
  var dir = `${__dirname}/data/${newDate.getTime()}`;
  console.log(dir);
  fs.mkdirSync(dir);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir);
  }
  const exps = await getExps();
  exps.forEach((exp) => {
    saveFile(exp, dir);
  });
}

main();
