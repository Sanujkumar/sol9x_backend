import { Role } from "@prisma/client";
import {requireRole} from "../middleware/role";
import { authorize } from "../middleware/auth";
import { Router } from "express";
import { AllStudents, DeleteStudent ,EditStudents} from "../controllers/adminControllers";
const router = Router();  
  

router.get("/allStudents",authorize,requireRole("ADMIN"),AllStudents);
router.put("/edit/:id",authorize,requireRole("ADMIN"),EditStudents);
router.delete("/delete/:id",authorize,requireRole("ADMIN"),DeleteStudent)


export default router;   