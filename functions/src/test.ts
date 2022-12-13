import TextToSpeechService from "./services/TextToSpeechService"

async function main() {
    const response = await TextToSpeechService.getAudio('testing', 'ar');

    console.log(response?.audioContent)
}

main();