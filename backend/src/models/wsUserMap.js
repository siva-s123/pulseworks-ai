import mongoose from "mongoose";

const wsUserMapSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  workspaceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Workspace",
    required: true
  },
});
                    // (Model name, schema, DB collection name)
const Map = mongoose.model("wsUserMap", wsUserMapSchema, "WsUserMaps");

export default Map;