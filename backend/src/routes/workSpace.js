import { Router } from "express"
import WorkSpace from "../models/workspace.js"
import Map from "../models/wsUserMap.js"
import User from "../models/User.js";


const router = new Router();

router.post("/add", async(req, res) => {
    const content = req.body?.content;
    let workspaceName = content?.name;
    let userId = content?.userId;
    let result = await WorkSpace.create({ name: workspaceName, userId: userId })
    if (result) {
        let MapResult = await Map.create({ userId: userId, workspaceId: result._id, role: "Admin" });
        if (MapResult) {
            const wrokSpaceHandler = req.app.get("workspaceHandler");
            wrokSpaceHandler.joinRoom(userId, result._id).catch((err) => {
                console.error("Error joining room:", err);
            });
            res.json({ message: "Workspace created successfully", result });
        }
    }
    res.status(400).json({ message: "Workspace creation failed" });
})

router.post("/addUser/:workspaceId", async(req, res) => {
    const content = req.body?.content;
    const email = content?.email;
    const result = await User.findOne({ email: email });
    if (result) {
        const { workspaceId, userId } = { workspaceId: req.params.workspaceId, userId: result.userId };
        let MapResult = await Map.create({ userId: userId, workspaceId: workspaceId, role: "Member" });
        if (MapResult) {
            const wrokSpaceHandler = req.app.get("workspaceHandler");
            wrokSpaceHandler.joinRoom(userId, result._id).catch((err) => {
                console.error("Error joining room:", err);
            });
            res.json({ message: "User added to workspace successfully", result });
        }
    } else {
        res.status(404).json({ message: "User not found" });
    }
})

export default router;