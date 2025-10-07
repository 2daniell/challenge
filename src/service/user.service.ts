import { z } from "zod";
import { User } from "../generated/prisma/index.js";
import { prisma } from "../prisma/prisma.js";
import { userSchema } from "../schemas/user.schema.js";

type CreateUserType = z.infer<typeof userSchema>;
export const createUser = async ( {name, email}: CreateUserType ): Promise<User> => {
    try { 

        const user: User = await prisma.user.create({ data: { name, email } });
        return user;

    } catch(error) {
        throw error;
    }
}

type GetUsersType = { limit: number, page: number }
export const getUsers = async( { limit, page }: GetUsersType): Promise<User[]> => {
    try {
        
        if (limit <= 0 || page <= 0) {
            throw new Error("Values ​​must be positive");
        }

        const offset = (page - 1) * limit

        const users = await prisma.user.findMany({
            skip: offset,
            take: limit,
            orderBy: { 
                id: "asc" 
            }
        })

        return users;

    } catch(error) {
        throw error;
    }
}

type GetUserType = { userId: string } 
export const getUser = async ( { userId }: GetUserType ): Promise<User | null> => {
    try {

        const user = await prisma.user.findUnique({ where: { id: userId }} );
        return user;

    } catch(error) {
        return null;
    }
}

type UpdateUserType = Partial<z.infer<typeof userSchema>> & { userId: string}
export const updateUser = async({ userId, name, email}: UpdateUserType): Promise<User> => {
    try {

        const updatedUser = await prisma.user.update({
            where: { id: userId },
            data: {
                ...(name !== undefined && { name }),
                ...(email !== undefined && { email })
            }
        })

        return updatedUser;

    } catch(error) {
        throw error
    }
}

type DeleteUserType = { userId: string };
export const deleteUser = async({ userId }: DeleteUserType): Promise<void> => {
    try {

        await prisma.user.delete({ where: { id: userId }});

    } catch(error) {
        throw error;
    }
}