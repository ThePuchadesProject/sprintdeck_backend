import { Router } from "express";
import { AuthController } from "../controllers/AuthController";
import { body } from "express-validator";
import { handleInputErrors } from "../middleware/validation";

const router = Router();

router.post(
  "/create-account",
  body("name").notEmpty().withMessage("The name cannot be left empty"),
  body("password")
    .isLength({ min: 8 })
    .withMessage(
      "The password is too short; it must be at least 8 characters long",
    ),
  body("password_confirmation").custom((value, { req }) => {
    if (value !== req.body.password) {
      throw new Error("The passwords do not match");
    }
    return true;
  }),
  body("email").isEmail().withMessage("Invalid email"),
  handleInputErrors,
  AuthController.createAccount,
);

export default router;
