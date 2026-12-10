import express from "express";
import mongoose from "mongoose";
import tasksRouter from "../../routes/tasks.js"
import requireAuth from "../../middlewares/auth.js"
import {describe}  from "@jest/globals"
// import { MongoMemoryServer } from "mongodb-memory-server"
import request from "supertest"
import jwt from "jsonwebtoken";

const app = new express();
app.use(express.json());
app.use("/api/tasks", requireAuth, tasksRouter);

mongoose.connect("mongodb://localhost:27017/Pulse-Ai");

let owner = "6b112ac1f0a51bbc46f05fa7";

const token = jwt.sign(
    { userId: owner, role: "Member" },
    'some-random-long-string',
    { expiresIn: "1d" }
  );

describe("Test task based API calls/paths" , () => {
    test("Need to create a new task without error" , async () => {
        const response = await request(app).
                        post("/api/tasks/").
                        set({"Authorization" : `Bearer ${token}`}).
                        send(
                            {
                                "title" : "Task 1 from the test API",
                                "owner" : owner
                            }
                        );
        expect(response.body.title).toBe("Task 1 from the test API");
        expect(response.body.userId).toBe(owner);

    });

    test("Task title is missing/empty" , () => {

    });

    test("Auth header is missing" , () => {
        
    })
})