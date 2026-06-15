import createApp from "./app.js";
import env from "./config/env.js"
import logger from "./config/logger.js";
import { connectDB } from "./database/mongodb.js";
import http from "http";
import { Server } from 'socket.io';
import { initSocket } from "./socket/socket.js";

const app = createApp();
const httpServer = http.createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: env.CORS_ORIGIN.split(",").map((origin)=>origin.trim()),
    methods: ["GET", "POST"],
  }
});

app.set("io", io);

initSocket(io);

function startServer() {
  connectDB().then(()=>{
    httpServer.listen(env.PORT, ()=>{
      logger.info({ port: env.PORT }, "server running");
    });
  }).catch((err)=>{
    logger.error({ error:err }, "error while running server")
  })
}

startServer();