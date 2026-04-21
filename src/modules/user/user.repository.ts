import Database from "../../config/db";
import { userModelMap } from "./user.model";
import { CreateUserDTO } from "./user.types";

const pool = Database.getInstance();
export class UserRepository {
    async getAllUsers() {
        // In a real application, this would fetch users from the database
        const result = await pool.query('SELECT * FROM users');
        return result.rows.map(userModelMap);
    }

    async createNewUser(userData : CreateUserDTO){
        const {name,email,password} = userData;
        const result = await pool.query(
            'INSERT INTO users (username, email, password) VALUES ($1, $2, $3) RETURNING *',
            [name, email, password]
        );
        return userModelMap(result.rows[0]);
    }
}

export const userRepository = new UserRepository();