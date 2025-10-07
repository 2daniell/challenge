import express from "express"
import { router as userRoutes } from "./routes/user.route.js";

const server = express()
const SERVER_PORT = process.env.PORT || 3000;  

server.use(express.json());
server.use(userRoutes)

server.listen(SERVER_PORT, () => {
    console.log(
        '\nServer started successfully!\n' +
        `Listening on port: ${SERVER_PORT}\n\n` +
        `API Documentation available at: http://localhost:${SERVER_PORT}/docs\n\n`
    );
})

