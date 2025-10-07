import { z }from "zod";

const taskSchema = z.object({
    title: z.string().min(4),
    description: z.string(),
    status: z.enum(["PENDING", "DONE"]),
    userId: z.string()
})

export { taskSchema }