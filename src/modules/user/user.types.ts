export interface User {
    id: number;
    username: string;
    email: string;
    password: string;
    created_at: Date;
    updated_at: Date;
}

export interface CreateUserDTO {
    name: string;
    email: string;
    password: string;
}