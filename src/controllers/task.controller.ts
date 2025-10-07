import { Request } from "express";
import { HttpResponse } from "../http/HttpResponse.js";
import { ZodError } from "zod";
import { PrismaClientKnownRequestError } from "../generated/prisma/runtime/library.js";
import { taskSchema } from "../schemas/task.schema.js";
import * as service from "../service/task.service.js";

export const createTask = async(req: Request, httpResponse: HttpResponse) => {
    try {

        const data = taskSchema.parse(req.body);
        const { userId, ...taskData} = data;

        const task = await service.createTask({ userId, ...taskData });
        return httpResponse.send(201, task);

    } catch(error) {

        if (error instanceof ZodError) {
            return httpResponse.sendError(400, "Invalid request data", (error as ZodError).issues.map(e => e.message))
        } else if(error instanceof PrismaClientKnownRequestError) {

            if (error.code === "P2002") {
                return httpResponse.sendError(409, "Duplicate entry");
            }
        }

        return httpResponse.sendError(500, "Internal Server Error");


    }
}

export const getTasks = async(req: Request, httpResponse: HttpResponse) => {
    try {

        const userId: string = req.params.userId;

        const pageLimit = Number(req.query.limit) || 20;
        const page = Number(req.query.page) || 1;

        const tasks = await service.getTasks({ userId, limit: pageLimit, page })
        httpResponse.send(200, tasks);

    } catch(error) {

        if (error instanceof Error) {
            return httpResponse.sendError(400, error.message)

        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "Task not found")
        }

        return httpResponse.sendError(500, "Internal Server Error");
    }
}

export const getTask = async(req: Request, httpResponse: HttpResponse) => {
    try {

        const taskId: string = req.params.taskId;
        const task = await service.getTask({ taskId });

        return task ? httpResponse.send(200, task) : httpResponse.sendError(404, "Task not found")
        
    } catch(error) {

        if (error instanceof Error) {
            return httpResponse.sendError(400, error.message)

        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "Task not found")
        }
        
        return httpResponse.sendError(500, "Internal Server Error");

    }
}

export const updateTask = async(req: Request, httpResponse: HttpResponse) => {
    try {

        const taskId = req.params.taskId;
        const data = taskSchema.omit({ userId: true }).partial().strict().parse(req.body);

        const task = await service.updateTask({ taskId, ...data });
        return httpResponse.send(200, task);

    } catch(error) {

        if (error instanceof ZodError) {

            return httpResponse.sendError(400, "Invalid request data", (error as ZodError).issues.map(e => e.message))
        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "User not found")
        }

        return httpResponse.sendError(500, "Internal Server Error");

    }
}

export const deleteTask = async(req: Request, httpResponse: HttpResponse) => {
    try {

        const taskId: string = req.params.taskId;
        await service.deleteTask({ taskId });

        return httpResponse.send(200);

    } catch(error) {

        if (error instanceof ZodError) {
            return httpResponse.sendError(400, "Invalid request data", (error as ZodError).issues.map(e => e.message))
        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "User not found")
        }

        return httpResponse.sendError(500, "Internal Server Error");


    }
}