import { z } from "zod";

const userSchema = z.object({
    name: z.string().min(5),
    email: z.email()
})

export { userSchema, }