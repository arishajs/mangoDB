import { Router } from "express";

import { dosraBanda, hmaraBanda } from "../middleware/studentMiddlewares.js"

import { addStudent, updateStudent, deleteStudent, getStudents } from "../controllers/studentController.js";
const router = Router()

router.get("/", dosraBanda, hmaraBanda, getStudents)
router.post("/", dosraBanda, hmaraBanda, addStudent)
router.put("/", dosraBanda, hmaraBanda, updateStudent)
router.delete("/", dosraBanda, hmaraBanda, deleteStudent)

export default router