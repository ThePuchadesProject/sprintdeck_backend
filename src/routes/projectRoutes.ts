import { Router } from "express";
import { body, param } from "express-validator";
import { ProjectController } from "../controllers/ProjectController";
import { handleInputErrors } from "../middleware/validation";
import { TaskController } from "../controllers/TaskController";
import { projectExists } from "../middleware/project";
import {
  hasAuthorization,
  taskBelongsToProject,
  taskExists,
} from "../middleware/task";
import { authenticate } from "../middleware/auth";
import { TeamMemberController } from "../controllers/TeamController";
import { NoteController } from "../controllers/NoteController";

const router = Router();
router.use(authenticate);

router.post(
  "/",
  body("projectName")
    .trim()
    .notEmpty()
    .withMessage("The Project Name is Mandatory"),
  body("clientName").trim().notEmpty().withMessage("Client Name is Required"),
  body("description")
    .notEmpty()
    .withMessage("The project description is mandatory."),
  handleInputErrors,
  ProjectController.createProject,
);

router.get("/", ProjectController.getAllProjects);

router.get(
  "/:id",
  param("id").isMongoId().withMessage("Invalid ID"),
  handleInputErrors,
  ProjectController.getProjectById,
);

/** Routes for projects */
router.param("projectId", projectExists);

router.put(
  "/:projectId",
  param("projectId").isMongoId().withMessage("Invalid ID"),
  body("projectName")
    .trim()
    .notEmpty()
    .withMessage("The Project Name is Mandatory"),
  body("clientName").trim().notEmpty().withMessage("Client Name is Required"),
  body("description")
    .notEmpty()
    .withMessage("The project description is mandatory."),
  handleInputErrors,
  hasAuthorization,
  ProjectController.updateProject,
);

router.delete(
  "/:projectId",
  param("projectId").isMongoId().withMessage("Invalid ID"),
  handleInputErrors,
  hasAuthorization,
  ProjectController.deleteProject,
);

/** Routes for tasks */
router.param("taskId", taskExists);
router.param("taskId", taskBelongsToProject);

router.post(
  "/:projectId/tasks",
  hasAuthorization,
  body("name").trim().notEmpty().withMessage("The Task Name is Mandatory"),
  body("description")
    .notEmpty()
    .withMessage("The task description is mandatory."),
  handleInputErrors,
  TaskController.createTask,
);

router.get("/:projectId/tasks", TaskController.getProjectTasks);

router.get(
  "/:projectId/tasks/:taskId",
  param("taskId").isMongoId().withMessage("Invalid ID"),
  handleInputErrors,
  TaskController.getTaskById,
);

router.put(
  "/:projectId/tasks/:taskId",
  hasAuthorization,
  param("taskId").isMongoId().withMessage("Invalid ID"),
  body("name").trim().notEmpty().withMessage("The Task Name is Mandatory"),
  body("description")
    .notEmpty()
    .withMessage("The task description is mandatory."),
  handleInputErrors,
  TaskController.updateTask,
);

router.delete(
  "/:projectId/tasks/:taskId",
  hasAuthorization,
  param("taskId").isMongoId().withMessage("Invalid ID"),
  handleInputErrors,
  TaskController.deleteTask,
);

router.post(
  "/:projectId/tasks/:taskId/status",
  param("taskId").isMongoId().withMessage("Invalid ID"),
  body("status").trim().notEmpty().withMessage("Status is mandatory"),
  handleInputErrors,
  TaskController.updateStatus,
);

/** Routes for teams */
router.post(
  "/:projectId/team/find",
  body("email").isEmail().toLowerCase().withMessage("Invalid email"),
  handleInputErrors,
  TeamMemberController.findMemberByEmail,
);

router.get("/:projectId/team", TeamMemberController.getProjectTeam);

router.post(
  "/:projectId/team",
  body("id").isMongoId().withMessage("Invalid Id"),
  handleInputErrors,
  TeamMemberController.addMemberById,
);

router.delete(
  "/:projectId/team/:userId",
  param("userId").isMongoId().withMessage("Invalid Id"),
  handleInputErrors,
  TeamMemberController.removeMemberById,
);

/** Routes for Notes */
router.post(
  "/:projectId/tasks/:taskId/notes",
  body("content")
    .notEmpty()
    .withMessage("The content of the note is mandatory"),
  handleInputErrors,
  NoteController.createNote,
);

router.get("/:projectId/tasks/:taskId/notes", NoteController.getTaskNotes);

router.delete(
  "/:projectId/tasks/:taskId/notes/:noteId",
  param("noteId").isMongoId().withMessage("Invalid Id"),
  handleInputErrors,
  NoteController.deleteNote,
);

export default router;
