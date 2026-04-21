import { UserRepository } from "./user.repository";

export class UserService {

    constructor(private userRepo: UserRepository) {}
    async getAllUsers() {
        return this.userRepo.getAllUsers();
    }

    async createNewUser(userData : any){
        return this.userRepo.createNewUser(userData);
    }
}