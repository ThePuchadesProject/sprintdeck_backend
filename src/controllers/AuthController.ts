import type { Request, Response } from "express";
import User from "../models/User";
import { checkPassword, hashPassword } from "../utils/auth";
import Token from "../models/Token";
import { generateToken } from "../utils/token";
import { AuthEmail } from "../emails/AuthEmail";
import { generateJWT } from "../utils/jwt";

export class AuthController {
  static createAccount = async (req: Request, res: Response) => {
    try {
      const { password, email } = req.body;

      // Prevent dupl
      const userExists = await User.findOne({ email });
      if (userExists) {
        const error = new Error("The user is already registered");
        return res.status(409).json({ error: error.message });
      }

      // Create a new user
      const user = new User(req.body);

      // hash password
      user.password = await hashPassword(password);

      // Generate token
      const token = new Token();
      token.token = generateToken();
      token.user = user._id;

      // send email
      AuthEmail.sendConfirmationEmail({
        email: user.email,
        name: user.name,
        token: token.token,
      });

      await Promise.allSettled([user.save(), token.save()]);
      res.send("Account created; check your email to confirm");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static confirmAccount = async (req: Request, res: Response) => {
    try {
      const { token } = req.body;

      const tokenExists = await Token.findOne({ token });
      if (!tokenExists) {
        const error = new Error("Invalid Token");
        return res.status(404).json({ error: error.message });
      }

      const user = await User.findById(tokenExists.user);
      user.confirmed = true;

      await Promise.allSettled([user.save(), tokenExists.deleteOne()]);
      res.send("Account successfully confirmed");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static login = async (req: Request, res: Response) => {
    try {
      const { email, password } = req.body;
      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("User not found");
        return res.status(404).json({ error: error.message });
      }

      if (!user.confirmed) {
        const token = new Token();
        token.user = user._id;
        token.token = generateToken();
        await token.save();

        // send email
        AuthEmail.sendConfirmationEmail({
          email: user.email,
          name: user.name,
          token: token.token,
        });

        const error = new Error(
          "The account has not been confirmed, we have sent a confirmation email",
        );
        return res.status(401).json({ error: error.message });
      }

      // Check pass
      const isPasswordCorrect = await checkPassword(password, user.password);
      if (!isPasswordCorrect) {
        const error = new Error("Incorrect Password");
        return res.status(401).json({ error: error.message });
      }

      const token = generateJWT({ id: user._id });
      res.send(token);
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static requestConfirmationCode = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;

      // User exists
      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("The user is not registered");
        return res.status(409).json({ error: error.message });
      }

      if (user.confirmed) {
        const error = new Error("The user is already confirmed");
        return res.status(403).json({ error: error.message });
      }

      // Generate token
      const token = new Token();
      token.token = generateToken();
      token.user = user._id;

      // send email
      AuthEmail.sendConfirmationEmail({
        email: user.email,
        name: user.name,
        token: token.token,
      });

      await token.save();
      res.send("A new token has been sent to your email");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static forgotPassword = async (req: Request, res: Response) => {
    try {
      const { email } = req.body;

      // User exists
      const user = await User.findOne({ email });
      if (!user) {
        const error = new Error("The user is not registered");
        return res.status(409).json({ error: error.message });
      }

      // Generate token
      const token = new Token();
      token.token = generateToken();
      token.user = user._id;
      await token.save();

      // send email
      AuthEmail.sendPasswordResetToken({
        email: user.email,
        name: user.name,
        token: token.token,
      });

      res.send("Check your email for instructions");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static validateToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.body;

      const tokenExists = await Token.findOne({ token });
      if (!tokenExists) {
        const error = new Error("Invalid Token");
        return res.status(404).json({ error: error.message });
      }

      res.send("Valid token; set your new password");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static updatePasswordwithToken = async (req: Request, res: Response) => {
    try {
      const { token } = req.params;
      const { password } = req.body;

      const tokenExists = await Token.findOne({ token });
      if (!tokenExists) {
        const error = new Error("Invalid Token");
        return res.status(404).json({ error: error.message });
      }

      const user = await User.findById(tokenExists.user);
      user.password = await hashPassword(password);

      await Promise.allSettled([user.save(), tokenExists.deleteOne()]);

      res.send("The password was changed successfully");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static user = async (req: Request, res: Response) => {
    return res.json(req.user);
  };

  static updateProfile = async (req: Request, res: Response) => {
    const { name, email } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists && userExists._id.toString() !== req.user._id.toString()) {
      const error = new Error("That email is already registered");
      return res.status(409).json({ error: error.message });
    }

    req.user.name = name;
    req.user.email = email;

    try {
      await req.user.save();
      res.send("Profile updated successfully");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static updateCurrentUserPassword = async (req: Request, res: Response) => {
    const { current_password, password } = req.body;

    const user = await User.findById(req.user._id);

    const isPasswordCorrect = await checkPassword(
      current_password,
      user.password,
    );
    if (!isPasswordCorrect) {
      const error = new Error("The current password is incorrect");
      return res.status(401).json({ error: error.message });
    }

    try {
      user.password = await hashPassword(password);
      await user.save();
      res.send("The password was changed successfully");
    } catch (error) {
      res.status(500).json({ error: "There was an error" });
    }
  };

  static checkPassword = async (req: Request, res: Response) => {
    const { password } = req.body;

    const user = await User.findById(req.user._id);

    const isPasswordCorrect = await checkPassword(password, user.password);
    if (!isPasswordCorrect) {
      const error = new Error("The password is incorrect");
      return res.status(401).json({ error: error.message });
    }

    res.send("Correct Password");
  };
}
