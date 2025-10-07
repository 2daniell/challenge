import * as service from "../service/user.service.js"
import { Request } from "express";
import { ZodError } from "zod";
import { PrismaClientKnownRequestError } from "../generated/prisma/runtime/library.js";
import { HttpResponse } from "../http/HttpResponse.js";
import { userSchema } from "../schemas/user.schema.js";

export const createUser = async (req: Request, httpResponse: HttpResponse) => {
    try {

        const data = userSchema.parse(req.body);
        const user = await service.createUser(data);

        return httpResponse.send(201, user);
        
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


export const getUsers = async (req: Request, httpResponse: HttpResponse) => {
    try {
        const pageLimit = Number(req.query.limit) || 20;
        const page = Number(req.query.page) || 1;

        const users = await service.getUsers({ limit: pageLimit, page})

        return httpResponse.send(200, users);

    } catch(error) {
        if (error instanceof Error) {
            return httpResponse.sendError(400, error.message)
        }
        return httpResponse.sendError(500, "Internal Server Error");
    }
}


export const getUser = async (req: Request, httpResponse: HttpResponse) => {
    try {

        const userId: string = req.params.id;
        const user = await service.getUser({ userId });

        return user ? httpResponse.send(200, user) : httpResponse.sendError(404, "User not found")

    } catch(error) {
        if (error instanceof Error) {
            return httpResponse.sendError(400, error.message)
        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "User not found")
        }
        
        return httpResponse.sendError(500, "Internal Server Error");
    }
}


export const updateUser = async (req: Request, httpResponse: HttpResponse) => {
    try {

        const userId: string = req.params.id;
        const data = userSchema.partial().strict().parse(req.body);

        const user = await service.updateUser({ userId, ...data });

        return httpResponse.send(200, user);

    } catch(error) {

        if (error instanceof ZodError) {
            return httpResponse.sendError(400, "Invalid request data", (error as ZodError).issues.map(e => e.message))
        } else if( error instanceof PrismaClientKnownRequestError) {
            return httpResponse.sendError(404, "User not found")
        }

        return httpResponse.sendError(500, "Internal Server Error");

    }
}


export const deleteUser = async (req: Request, httpResponse: HttpResponse) => {
    try { 

        const userId: string = req.params.id;
        await service.deleteUser({ userId });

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