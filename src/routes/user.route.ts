import { Request, Response, Router } from "express";
import * as controller from "../controllers/user.controller.js"
import { HttpResponse } from "../http/HttpResponse.js";

const router = Router();

router.post("/users", (req: Request, res: Response) => controller.createUser(req, new HttpResponse(res)));
router.get("/users", (req: Request, res: Response) => controller.getUsers(req, new HttpResponse(res)));
router.get("/users/:id", (req: Request, res: Response) => controller.getUser(req, new HttpResponse(res)));
router.put("/users/:id", (req: Request, res: Response) => controller.updateUser(req, new HttpResponse(res)));
router.delete("/users/:id", (req: Request, res: Response) => controller.deleteUser(req, new HttpResponse(res)));

export { router }