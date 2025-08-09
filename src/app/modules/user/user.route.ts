import { Router } from "express";
import { UserControllers } from "./user.controller";
import { checkAuth } from "../../middlewares/checkAuth";
import { Role } from "./user.interface";
import { validateRequest } from "../../middlewares/validateRequest";
import { createUserZodSchema, updateZodSchema } from "./user.validation";

const router = Router();

router.post('/register', validateRequest(createUserZodSchema), UserControllers.createUser);

router.get('/all-users', checkAuth(Role.ADMIN), UserControllers.getAllUsers);

router.get('/:id', checkAuth(Role.ADMIN), UserControllers.getSingleUser);

router.patch('/:id', validateRequest(updateZodSchema), checkAuth(...Object.values(Role)), UserControllers.updateUser);

router.patch('/block/:id', checkAuth(Role.ADMIN), UserControllers.blockUser);

router.patch('/unblock/:id', checkAuth(Role.ADMIN), UserControllers.unblockUser);

router.patch('/:id', validateRequest(updateZodSchema), checkAuth(...Object.values(Role)), UserControllers.updateUser);

router.get('/me', checkAuth(...Object.values(Role)), UserControllers.getMe);

export const UserRoutes = router;