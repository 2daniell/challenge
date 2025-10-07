import { Request, Response, Router } from "express";
import * as controller from "../controllers/task.controller.js";
import { HttpResponse } from "../http/HttpResponse.js";

const router = Router();

router.post("/tasks", (req: Request, res: Response) => controller.createTask(req, new HttpResponse(res)))
router.get("/users/:userId/tasks", (req: Request, res: Response) => controller.getTasks(req, new HttpResponse(res)))
router.get("/tasks/:taskId", (req: Request, res: Response) => controller.getTask(req, new HttpResponse(res)))
router.put("/tasks/:taskId", (req: Request, res: Response) => controller.updateTask(req, new HttpResponse(res)))
router.delete("/tasks/:taskId", (req: Request, res: Response) => controller.deleteTask(req, new HttpResponse(res)))

export { router }