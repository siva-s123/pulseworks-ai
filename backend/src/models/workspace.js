import mongoose from "mongoose";

const workSpaceSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  role: {
    type: String,
    enum: ["Admin", "Member"],
    default: "Member"
  },
});
                    // (Model name, schema, DB collection name)
const WorkSpace = mongoose.model("workspace", workSpaceSchema, "WorkSpaces");

export default WorkSpace;