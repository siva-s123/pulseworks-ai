import mongoose from "mongoose";

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
    trim: true
  },
  owner: {
    type: String,
    required: true,
    trim: true
  },
  status: {
    type: String,
    enum: ["To do", "In progress", "Done"],
    default: "To do"
  },
  description: {
    type: String,
    required: false,
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  taskVisibility: {
    type: String,
    enum: ["Private", "Public"],
    default: "Private"
  },
  workspaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Workspace",
    required: false
  },
  // the files live on Cloudinary — we only store the link and some details
  attachments: [
    {
      url: String,
      publicId: String,       // Cloudinary's id, needed to delete the file
      resourceType: String,   // also needed to delete the file
      fileName: String,
      fileType: String,       // e.g. "image/png", "application/pdf"
      size: Number,           // in bytes
      uploadedAt: { type: Date, default: Date.now }
    }
  ],
});
                    // (Model name, schema, DB collection name)
const Task = mongoose.model("Task", taskSchema, "Tasks");

export default Task;