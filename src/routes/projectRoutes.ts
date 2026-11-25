import { Router } from "express";
import { body } from "express-validator";
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";

const router = Router();

router.post(
  "/",
  body("projectName").notEmpty().withMessage("The Project Name is Mandatory"),
  body("clientName").notEmpty().withMessage("Client Name is Required"),
  body("description")
    .notEmpty()
    .withMessage("The project description is mandatory."),
  handleInputErrors,
  ProjectController.createProject,
);

router.get("/", ProjectController.getAllProjects);

export default router;
