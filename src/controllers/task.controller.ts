import { Request, Response } from "express";
import mongoose from "mongoose";
import TaskModel from "../models/task.model.js";

// Create Task
export const createTask = async (req: Request, res: Response) => {
  try {
    const { title } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
      return res.status(400).json({
        success: false,
        message: "Task title is required",
      });
    }

    const task = await TaskModel.create({
      title: title.trim(),
    });

    return res.status(201).json({
      success: true,
      message: "Task created successfully",
      data: task,
    });
  } catch (error) {
    throw error;
  }
};

// Get All Tasks
export const getTasks = async (req: Request, res: Response) => {
  const tasks = await TaskModel.find().sort({ createdAt: -1 });

  return res.status(200).json({
    success: true,
    data: tasks,
  });
};

// Update Task
export const updateTask = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  const task = await TaskModel.findByIdAndUpdate(
    id,
    { title, completed },
    { new: true, runValidators: true },
  );

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task updated successfully",
    data: task,
  });
};

// Delete Task
export const deleteTask = async (req: Request, res: Response) => {
  const { id } = req.params;

  if (!mongoose.isValidObjectId(id)) {
    return res.status(400).json({
      success: false,
      message: "Invalid task ID",
    });
  }

  const task = await TaskModel.findByIdAndDelete(id);

  if (!task) {
    return res.status(404).json({
      success: false,
      message: "Task not found",
    });
  }

  return res.status(200).json({
    success: true,
    message: "Task deleted successfully",
  });
};
