import { Router } from "express";
import { UserController } from "./user.contoller";
import requestValidator from "../../middlewares/request.validator";
import { getUsersSchema, userCreateSchema } from "./user.schema";
import { HTTP_REQUEST_DATA } from "../../constants/httpStatus";

const router = Router();

const userController = new UserController();

router.get("/all",requestValidator(getUsersSchema, HTTP_REQUEST_DATA.BODY), userController.getAllUsers);

router.post("/create", requestValidator(userCreateSchema,HTTP_REQUEST_DATA.BODY),userController.createNewUser);

export default router;  