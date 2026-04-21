import { User } from "./user.types";

export const tableName = "users";

export const userModelMap = (row : User) =>{
    return {
        id: row.id,
        name: row.username,
        email: row.email,
        password: row.password,
        createdAt: row.created_at,
        updatedAt: row.updated_at
    }
}