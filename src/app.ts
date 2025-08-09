import expressSession from 'express-session';
import express, { Request, Response } from "express"
import { router } from "./app/routes";
import { notFound } from "./app/middlewares/notFound";
import cors from "cors";
import { envVars } from "./app/config/env";
import passport from "passport";
import "./app/config/passport";
import { globalErrorHandler } from './app/middlewares/globalErrorHandler';

const app = express();

app.use(expressSession({
  secret: envVars.EXPRESS_SESSION_SECRET,
  resave: false,
  saveUninitialized: false
}))
app.use(passport.initialize());
app.use(express.json());

const corsOptions = {
  origin: '*', 
  methods: "GET,HEAD,PUT,PATCH,POST,DELETE",
  credentials: true,
  allowedHeaders: "*",
  exposedHeaders: ['Authorization']
};
app.use(express.urlencoded({ extended: true }));
app.use(cors(corsOptions));
// app.use(cors({
//   origin: envVars.FRONTEND_URL,
//   credentials: true
// }));

app.use("/api/v1", router);

app.get('/', (req: Request, res: Response) =>{
  res.status(200).json({
    message: "🚚 Welcome to Parcel Delivery System Backend"
  })
});

app.use(globalErrorHandler);

app.use(notFound);

export default app;