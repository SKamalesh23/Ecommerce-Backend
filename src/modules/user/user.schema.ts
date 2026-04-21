import z, { number } from "zod";

export const userCreateSchema = z.object({
    username:z.string().nonempty("Username Required"),
    password:z.string().nonempty("Password Required"),
    email:z.string().email("Invalid Email").nonempty("Email Required")
})

export const getUsersSchema = z.object({
    start:z.number().int().nonnegative(),
    length:z.number().int().nonnegative(),
    filter:z.object({
        searchBy:z.string(),
        searchValue:z.string(),
        email:z.string().email(),
    })
})