import experimentService from "../services/experimentService";

async function main() {
  const expId: string = "bi_103";
  const steps = await experimentService.getSteps(expId);
//   console.log('steps', steps);
  steps.forEach(async (doc) => {
    const step = {
      ...doc.data(),
      id: doc.id,
    };
    await experimentService.createStepAudio(doc);
  });
}

main();