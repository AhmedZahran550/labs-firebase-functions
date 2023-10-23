import experimentService from "../services/experimentService";

async function main() {
  const expId: string = process.argv[2];
  if(!expId || expId.trim() === "") {
    throw new Error('Expirement IDs required');
  }
  const steps = await experimentService.getSteps(expId);
  steps.forEach(async (doc) => {
    await experimentService.createStepAudio(doc);
  });
}

main();