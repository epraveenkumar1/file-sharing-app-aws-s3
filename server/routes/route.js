import express from "express";
import { imageController } from "../contoller/image-controller.js"

const routes = express.Router();

routes.get("/image-url", imageController)

export default routes;