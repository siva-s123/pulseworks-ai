import { Router } from "express";
import Task from "../models/Task.js";
import upload from "../middlewares/upload.js";
import cloudinary, { isCloudinaryConfigured } from "../config/cloudinary.js";

const router = Router()

// Cloudinary's upload uses a callback, so wrap it in a promise to use await
const uploadToCloudinary = (buffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "pulseworks/tasks", resource_type: "auto" },
      (error, result) => (error ? reject(error) : resolve(result))
    );
    stream.end(buffer);
  });
};

// /api/tasks/
router.get("/", (req, res) => {
  Task.find({ userId: req.user.userId }).then((result) => {
    res.json(result)
  }).catch((err) => {
    res.status(400).json(err)
  })
});

// /api/tasks/:id
router.get("/:id", (req, res) => {
  Task.findOne({ _id: req.params.id, userId: req.user.userId }).then((result) => {
    if(!result) {
      return res.status(404).json({ message: "Task not found"})
    }
    res.json(result)
  }).catch((err) => {
    res.status(404).json({ error: err })
  })
});

router.post("/", (req, res) => {
  const { title, description = '', status = 'To do', owner} = req.body
  Task.insertOne({
    title: title,
    description: description,
    status: status,
    owner: owner,
    userId: req.user.userId
  }).then((result) => {
    res.json(result)
  }).catch((err) => {
    console.log(err)
    res.status(400).json({error: err})
  })
})

router.post("/wsTask", (req, res) => {
  const { title, description = '', status = 'To do', owner, workSpaceId} = req.body
  Task.insertOne({
    title: title,
    description: description,
    status: status,
    owner: owner,
    userId: req.user.userId,
    workspaceId: workSpaceId,
    taskVisibility: "Public"
  }).then((result) => {
    const workSpaceHandler = req.app.get("workspaceHandler");
    workSpaceHandler.broadCastEvent(workSpaceId, "new_task", result);
    res.json(result)
  }).catch((err) => {
    console.log(err)
    res.status(400).json({error: err})
  })
})

router.delete("/:id", (req, res) => {
  Task.findByIdAndDelete(req.params.id).then((result) => {
    if(!result) {
      res.status(404).json({ message: "Task not found"})
    }

    res.json({ message: "Deleted successfully", deletedTask: result })
  }).catch((err) => {
    res.status(400).json({ error: err })
  })
})

router.put("/:id", (req, res) => {
  Task.findByIdAndUpdate(
    req.params.id,
    { $set: req.body },
    {
      returnDocument: "after",
      runValidators: true
    }
  ).then((result) => {
    if(!result) {
      res.status(404).json({ message: "Task not found"})
    }
    res.json({ message: "Updated successfully", updatedTask: result })
  }).catch((err) => {
    res.status(400).json({ error: err })
  })
  
})

// POST /api/tasks/:id/attachments  (form-data, field name: "file")
router.post("/:id/attachments", upload.single("file"), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: "No file uploaded" });
  }
  if (!isCloudinaryConfigured()) {
    return res.status(500).json({ message: "File storage is not configured. Add the Cloudinary keys to .env" });
  }

  // make sure the task belongs to this user before uploading anything
  const task = await Task.findOne({ _id: req.params.id, userId: req.user.userId });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const result = await uploadToCloudinary(req.file.buffer);

  task.attachments.push({
    url: result.secure_url,
    publicId: result.public_id,
    resourceType: result.resource_type,
    fileName: req.file.originalname,
    fileType: req.file.mimetype,
    size: req.file.size,
  });
  await task.save();

  res.status(201).json(task);
});

// DELETE /api/tasks/:id/attachments/:attachmentId
router.delete("/:id/attachments/:attachmentId", async (req, res) => {
  if (!isCloudinaryConfigured()) {
    return res.status(500).json({ message: "File storage is not configured. Add the Cloudinary keys to .env" });
  }

  const task = await Task.findOne({ _id: req.params.id, userId: req.user.userId });
  if (!task) {
    return res.status(404).json({ message: "Task not found" });
  }

  const attachment = task.attachments.id(req.params.attachmentId);
  if (!attachment) {
    return res.status(404).json({ message: "Attachment not found" });
  }

  // remove the file from Cloudinary, then the entry from MongoDB
  await cloudinary.uploader.destroy(attachment.publicId, {
    resource_type: attachment.resourceType,
  });

  attachment.deleteOne();
  await task.save();

  res.json(task);
});

export default router;