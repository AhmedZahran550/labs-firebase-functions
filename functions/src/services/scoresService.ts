import { DBService } from "./db-service";

export interface Exercise {
    closeMode: string;
}
export interface Score {
    exercise: Exercise;
    course: {
        id: string;
    }
    user: {
        id: string;
    }
}

const SCORES = 'scores';

export class ScoresService extends DBService<Score>{
    constructor() {
        super(SCORES)
    }
}
const scoresService = new ScoresService();

export default scoresService;
