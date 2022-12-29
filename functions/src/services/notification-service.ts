import { DBService } from "./db-service";

export interface Nortification {
    id: string;
    status: string;
    url?: string;
    action: string;
    user: {
        id: string;
    };
    metadata?: any;
}

const NOTOFICATIONS = 'notifications';

export class NortificationsService extends DBService<Nortification>{
    constructor() {
        super(NOTOFICATIONS)
    }
}
const nortificationsService = new NortificationsService();

export default nortificationsService;