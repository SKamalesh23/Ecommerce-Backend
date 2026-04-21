import { Request, Response, NextFunction } from "express";
import { UserService } from "./user.service";
import { userRepository } from "./user.repository";
import { successResponse } from "../../utils/httpResponse";

const userService = new UserService(userRepository);

export class UserController {
  // Get all users
   getAllUsers = async(req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await userService.getAllUsers();
      return successResponse(res,users)
    } catch (error) {
      next(error); // ✅ send to error middleware
    }
  }

  createNewUser = async (req: Request, res: Response, next: NextFunction) =>  {
    try {
      const userData = req.body;
      const newUser = await userService.createNewUser(userData);
      return successResponse(res,newUser, "User Created Successfully")
    } catch (error) {
      next(error); // ✅ send to error middleware
    }
  }
}

// export instance (recommended)
export const userController = new UserController();
