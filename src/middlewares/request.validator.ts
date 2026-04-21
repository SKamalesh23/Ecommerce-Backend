import { NextFunction, Request, Response } from "express";
import { ZodSchema } from "zod";
import { badRequest } from "../utils/httpResponse";
type Source = "body" | "params" | "query"
const requestValidator = (schema:ZodSchema, source : Source = "body") => (req: Request, res : Response, next : NextFunction) =>{
    const requestData = req[source]
    const result = schema.safeParse(requestData)
    if(!result.success){
        badRequest(res)
    }
    req[source] = result.data;
    next();
}

export default requestValidator;