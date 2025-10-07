import { z } from "zod";
import { taskSchema } from "../schemas/task.schema.js";
import { prisma } from "../prisma/prisma.js";
import { Task } from "../generated/prisma/index.js";

type CreateTaskType = z.infer<typeof taskSchema>
export const createTask = async ( {title, description, status, userId }: CreateTaskType): Promise<Task> => {
    try {

        const task = await prisma.task.create({ data: { title, description, status, userId } }) 
        return task;

    } catch(error) {
        throw error;   
    }
}

type GetTasksType = { userId: string, limit: number, page: number }
export const getTasks = async ( {limit, page, userId }: GetTasksType ): Promise<Task[]> => {
    try {

        if (limit <= 0 || page <= 0) {
            throw new Error("Values ​​must be positive");
        }

        const offset = (page - 1) * limit;

        const tasks = await prisma.task.findMany({
            skip: offset,
            take: limit,
            where: {
                userId: userId
            },
            orderBy: {
                title: "asc"
            }
        })
        
        return tasks;

    } catch(error) {
        throw error;   
    }
}

type GetTaskType = { taskId: string }
export const getTask = async ( {taskId }: GetTaskType): Promise<Task | null> => {
    try {

        const task = await prisma.task.findUnique({ where: { id: taskId }})
        return task;

    } catch(error) {
        throw null;   
    }
}

type UpdateTaskType = Partial<Omit<z.infer<typeof taskSchema>, "userId">> & { taskId: string }
export const updateTask = async ( {taskId, description, status, title}: UpdateTaskType ): Promise<Task> => {
    try {

        const updatedTask = await prisma.task.update({
            where: { 
                id: taskId
            },
            data: {
                ...(description !== undefined && { description }),
                ...(status !== undefined && { status }),
                ...(title !== undefined && { title })
            }
        })

        return updatedTask;

    } catch(error) {
        throw error;   
    }
}

type DeleteTaskType = { taskId: string }
export const deleteTask = async ( { taskId}: DeleteTaskType): Promise<void> => {
    try {

        await prisma.task.delete({ where: { id: taskId } })

    } catch(error) {
        throw error;   
    }
}
