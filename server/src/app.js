import express from "express";
import env from "./config/env.js";
import morgan from "morgan";
import logger from "./config/logger.js"
import securityMiddleware from "./middleware/security.middleware.js"
import googleOAuthMiddleware from "./middleware/googleOAuth.middleware.js";
import authRouter from "./modules/public/auth/auth.route.js"
import ErrorHandler from "./middleware/errorHandler.middleware.js";
import NotFound from "./middleware/notFound.middleware.js";

export default function createApp() {
  const app = express();

  if(env.NODE_ENV === 'development')
    app.use(morgan("dev"));
  
  securityMiddleware(app);
  googleOAuthMiddleware(app);

  app.use("/api/auth", authRouter);

  app.use(NotFound);
  app.use(ErrorHandler);

  return app;
}