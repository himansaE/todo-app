import mongoose, { Model } from "mongoose";
import type { Todo } from "@repo/types";

const todoSchema = new mongoose.Schema<Todo>(
  {

    title: {
      type: String,
      required: [true, "Title is required"],
      trim: true,
      maxlength: [100, "Title cannot exceed 100 characters"],
    },
    description: {
      type: String,
      trim: true,
      maxlength: [500, "Description cannot exceed 500 characters"],
    },
    color: {
      type: String,
      trim: true,
    },
    completed: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true,
    toJSON:{
      virtuals:true,
      transform:(_doc, ret) => {
        ret.id = ret._id as any;
        return ret;
      }
    }}
);

const Todo: Model<Todo> = mongoose.models.Todo || mongoose.model<Todo>("Todo", todoSchema);

export { Todo };

