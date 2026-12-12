import type { Request, Response } from "express";
import User from "../models/User";
import Project from "../models/Project";

export class TeamMemberController {
  static findMemberByEmail = async (req: Request, res: Response) => {
    const { email } = req.body;

    // Find user
    const user = await User.findOne({ email }).select("_id email name");
    if (!user) {
      const error = new Error("User not found");
      return res.status(404).json({ error: error.message });
    }
    res.json(user);
  };

  static async getProjectTeam(req: Request, res: Response) {
    const project = await Project.findById(req.project._id).populate({
      path: "team",
      select: "id email name",
    });

    res.json(project.team);
  }

  static async addMemberById(req: Request, res: Response) {
    const { id } = req.body;
    const user = await User.findById(id).select("_id");

    if (!user) {
      const error = new Error("User not found");
      return res.status(404).json({ error: error.message });
    }

    if (req.project.manager.toString() === id) {
      const error = new Error(
        "The user is the project manager and is already a member of the team",
      );
      return res.status(409).json({
        error: error.message,
      });
    }

    if (req.project.team.some((team) => team.toString() === id)) {
      const error = new Error(
        "The user is already a member of the project team",
      );
      return res.status(409).json({ error: error.message });
    }

    req.project.team.push(user._id);
    await req.project.save();
    res.send("User added to the project team");
  }

  static async removeMemberById(req: Request, res: Response) {
    const { userId } = req.params;

    if (!req.project.team.some((team) => team.toString() === userId)) {
      const error = new Error("The user does not exist in the project");
      return res.status(409).json({ error: error.message });
    }

    req.project.team = req.project.team.filter(
      (teamMember) => teamMember.toString() !== userId.toString(),
    );

    await req.project.save();
    res.send("User removed successfully");
  }
}
