import express from "express";
import { getInmuebles, getInmueble, createInmueble, crearAlquiler } from "../controllers/inmueblesController.js";

const router = express.Router();
router.get("/", getInmuebles);
router.get("/:id", getInmueble);
router.post("/", createInmueble);
router.post("/alquiler", crearAlquiler);

export { router };