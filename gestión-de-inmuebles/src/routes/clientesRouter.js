import express from "express";
import { createCliente, login, logout, yo } from "../controllers/clientesController.js";
import { autenticar } from "../middleware/auth.middleware.js";

const clienteRouter = express.Router();

clienteRouter.get("/me", autenticar, yo);

clienteRouter.post("/", autenticar, createCliente);

clienteRouter.post("/login",login)

clienteRouter.post("/logout",logout)




export { clienteRouter as clientesRouter };