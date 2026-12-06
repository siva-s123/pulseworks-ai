import { Router } from "express"
import { analyzeContent } from "../ai/gemini.js"
import Task from "../models/Task.js"

const router = new Router();

router.post("/analyse", async (req, res) => {
    const content = req.body.content;
    if (!content || content.trim() === "") {
       res.status(400).json({ message: "Content is required" });
    }
    const result = await analyzeContent(content);
    res.json({ message: "Analysis complete", result });

})

router.post("/analyse/:taskId", async (req, res) => {
    const userId = req.user.userId;
    const taskId = req.params.taskId;
    const task = await Task.findById({ _id: taskId, userId: userId });
    if(task == null) {
        res.status(400).json({"reason" : "Task not found"});
    }
    const description = task.description;
    const prompt = `Analyze the following task description and provide insights: ${description}`;
    const result = await analyzeContent(prompt);
    res.json({ message: "Analysis complete ", 
        "description": description,
        result,
     }); 
})

export default router;