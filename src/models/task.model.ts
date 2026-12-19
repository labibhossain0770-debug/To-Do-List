import mongoose, { Schema, InferSchemaType } from "mongoose";

const taskSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
    },

    completed: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  },
);

export type Task = InferSchemaType<typeof taskSchema>;

const TaskModel = mongoose.models.Task || mongoose.model("Task", taskSchema);

export default TaskModel;
