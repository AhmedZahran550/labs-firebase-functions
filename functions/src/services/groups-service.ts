import { DBService } from "./db-service";
import { User } from "./users-service";

export interface Group {
    id: string;
    name: string;
    desc: string;
    user: Partial<User>;
    users: string[];
}

export class GroupsService extends DBService<Group>{
    constructor() {
        super(GROUPS)
    }
}
const groupsService = new GroupsService();
const GROUPS = 'groups';
export default groupsService;