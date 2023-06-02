// @ts-nocheck

import { Experiment } from "../models/experiment";
import experimentService from "../services/experimentService";

async function updateExp(exp: Experiment) {

  const stepsDocs = await experimentService.getSteps(exp.id);

  const steps = stepsDocs.docs.map((step) => ({
    ...step.data(),
    id: step.id,
  }));
  let newExp: Partial<Experiment> = {};

  const postQuiz = updatePostQuiz(exp?.postQuiz!); // ok
  const preQuiz = updatePreQuiz(exp?.preQuiz!); // ok
  const newSteps = updatesteps(steps); // ok

  newExp = {
    postQuiz,
    preQuiz,
  };

  if (exp?.infograph) { // ok
    const infograph = updateinfograph(exp?.infograph);
    newExp.infograph = infograph;
  }

  if (exp?.programming) { // ok
    const programming = updateprogramming(exp?.programming);
    newExp.programming = programming;
  }

  await experimentService.update(exp.id, newExp);

  for (const step of newSteps) {
    await experimentService.updateStep(exp.id, step);
  }
}
//////////////////////////////////////////////////////////////////////
function updatePostQuiz(postQuiz: Experiment["postQuiz"]) {
  let newPostQuiz: Experiment["postQuiz"] = { ...postQuiz };
  if (postQuiz?.observation) {
    const answers = postQuiz.observation.answers.map((answer) => {
      return {
        ...answer,
        text: {
          en: answer.en,
          ar: answer.ar,
        },
      };
    });
    newPostQuiz.observation = {
      ...postQuiz?.observation,
      text: {
        en: postQuiz?.observation.questionEn,
        ar: postQuiz?.observation.questionAr,
      },
      answers,
    };
  }
  if (postQuiz?.conclusion) {
    const answers = postQuiz.conclusion.answers.map((answer) => {
      return {
        ...answer,
        text: {
          en: answer.en,
          ar: answer.ar,
        },
      };
    });
    newPostQuiz.conclusion = {
      ...postQuiz?.conclusion,
      text: {
        en: postQuiz?.conclusion.questionEn,
        ar: postQuiz?.conclusion.questionAr,
      },
      answers,
    };
  }

  if (postQuiz?.graph) {
    newPostQuiz.graph = {
      ...postQuiz?.graph,
      text: {
        en: postQuiz?.graph.questionEn,
        ar: postQuiz?.graph.questionAr,
      },
    };
  }
  return newPostQuiz;
}
//////////////////////////////////////////////////////////////////////
function updatePreQuiz(preQuiz: Experiment["preQuiz"]) {
  let newPreQuiz: Experiment["preQuiz"] = { ...preQuiz };
  if (preQuiz?.preQuizQuestions) {
    const questions: any = preQuiz.preQuizQuestions.map((question) => {
      const answers = question.answers.map((answer) => {
        return {
          ...answer,
          text: {
            en: answer.en,
            ar: answer.ar,
          },
        };
      });

      return {
        ...question,
        text: {
          en: question.questionEn,
          ar: question.questionAr,
        },
        answers,
      };
    });
    newPreQuiz.preQuizQuestions = questions;
    newPreQuiz.questions = questions;
  }
  return newPreQuiz;
}
//////////////////////////////////////////////////////////////////////
function updateinfograph(infograph: Experiment["infograph"]) {
  let newinfograph: Experiment["infograph"] = { ...infograph };
  if (infograph?.controlled) {
    const controlled: Experiment["infograph"]["controlled"] =
      infograph.controlled.map((controlledQuestion) => {
        return {
          ...controlledQuestion,
          text: {
            en: controlledQuestion?.textEn,
            ar: controlledQuestion?.textAr,
          },
        };
      });
    newinfograph.controlled = controlled;
  }
  if (infograph?.dependent) {
    const dependent: Experiment["infograph"]["dependent"] =
      infograph.dependent.map((dependentQuestion) => {
        return {
          ...dependentQuestion,
          text: {
            en: dependentQuestion?.textEn,
            ar: dependentQuestion?.textAr,
          },
        };
      });
    newinfograph.dependent = dependent;
  }

  if (infograph?.independent) {
    const independent: Experiment["infograph"]["independent"] =
      infograph.independent.map((independentQuestion) => {
        return {
          ...independentQuestion,
          text: {
            en: independentQuestion?.textEn,
            ar: independentQuestion?.textAr,
          },
        };
      });
    newinfograph.independent = independent;
  }
  return newinfograph;
}
//////////////////////////////////////////////////////////////////////
function updatesteps(steps: Experiment["steps"]) {
  let newsteps: Experiment["steps"] = { ...steps };
  if (steps) {
    const questions = steps.map((step) => {
      const details = step.details.map((detail) => ({
        ...detail,
        text: {
          en: detail.en,
          ar: detail.ar,
        },
      }));
      const newStep = {
        ...step,
        summary: {
          text: {
            en: step.summaryEn,
            ar: step.summaryAr,
          },
        },
        details,
      };
      if (newStep.modes?.test && step.modes?.test?.summaryEn) {
        newStep.modes = {
            ...step.modes,
            test: {
              ...step.modes?.test,
              text: {
                en: step.modes?.test?.summaryEn,
                ar: step.modes?.test?.summaryAr,
              },
            },
          }
      }
      return newStep;
    });
    newsteps = questions;
  }
  return newsteps;
}
//////////////////////////////////////////////////////////////////////
function updateprogramming(programming: Experiment["programming"]) {
  let newprogramming: Experiment["programming"] = { ...programming };

  const questions = programming?.questions?.map((program: any) => {
    return {
      ...program,
      text: {
        en: program.title.en,
        ar: program.title.ar,
      },
    };
  });

  newprogramming.questions = questions;
  return newprogramming;
}
//////////////////////////////////////////////////////////////////////
async function main() {
  const snapshot = await experimentService.getAll();
  for (const doc of snapshot.docs) {
    const exp = doc.data();
    exp.id = doc.id;
    if(exp.id === 'ch_ad_4' || exp.id === 'ch_ad_5' || exp.id === 'ch_ad_8' ) {
       await updateExp(exp);
    }
  }
}

main();


