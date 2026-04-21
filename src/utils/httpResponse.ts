import { Response } from "express";
import { HTTP_STATUS_CODE, HTTP_STATUS, HTTP_STATUS_MESSAGE } from "../constants/httpStatus";

export const badRequest = (res:Response) =>{
    return res.
            status(HTTP_STATUS_CODE.BAD_REQUEST)
            .json({status:HTTP_STATUS.FAILURE,
                message:HTTP_STATUS_MESSAGE.BAD_REQUEST
            })
}

export const internalServerErrorResponse = (res : Response) =>{
    return res.
            status(HTTP_STATUS_CODE.INTERNAL_SERVER_ERROR)
            .json({
                status:HTTP_STATUS.FAILURE,
                message:HTTP_STATUS_MESSAGE.SERVER_ERROR
            })
}

export const successResponse = (res:Response, data : any, message : string | null = null) =>{
    return res
            .status(HTTP_STATUS_CODE.OK)
            .json({
                status:HTTP_STATUS.SUCCESS,
                message:message,
                data:data
            })
}

export const UnauthorizedResponse = (res:Response) =>{
    return res
            .status(HTTP_STATUS_CODE.UNAUTHORIZED)
            .json({
                status:HTTP_STATUS.FAILURE,
                message:HTTP_STATUS_MESSAGE.UNAUTHORIZED
            })
}