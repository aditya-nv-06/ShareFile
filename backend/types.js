import z from 'zod';


const userSchema = z.object({
    email:z.email(),
    username:z.string(),
    password:z.string().min(3)
})

const postSchema = z.object({
    postTitle:z.string(),
    postDescription:z.string()
})

const loginSchema = z.object({
    username: z.string(),
    password: z.string()
})

export{
    userSchema,
    postSchema,
    loginSchema
}