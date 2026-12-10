import { json } from "express";
import requireAuth from "../../middlewares/auth.js"
import {expect, test, describe, jest, beforeAll} from '@jest/globals';

describe("Testing Authentication requirement middleware", () => {
    let req;
    let res;
    let next;

    beforeAll(() => {
        res = {
            status : jest.fn().mockReturnThis(),
            json : jest.fn()
        }
        next = jest.fn();
    })

    test("Auth head is missing", () => {
        req = { headers: {} }
        requireAuth(req, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message: "Login required"});
        expect(next).not.toHaveBeenCalled();
    });

    test("Auth token structure is invalid", () => {
         req = { headers: {
            authorization : "tokenGoesHere"
        } }
        requireAuth(req, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message: "Login required"});
        expect(next).not.toHaveBeenCalled();
    });

    test("Auth token is invalid", () => {
         req = { headers: {
            authorization : "Bearer tokenGoesHere"
        } }
        requireAuth(req, res, next);
        expect(res.status).toHaveBeenCalledWith(401);
        expect(res.json).toHaveBeenCalledWith({message: "Invalid or expired token"});
        expect(next).not.toHaveBeenCalled();
    });

    test("Auth token is valid", () => {
        let token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOiI2YjExMmFjMWYwYTUxYmJjNDZmMDVmYTciLCJyb2xlIjoibWVtYmVyIiwiaWF0IjoxNzk2NzIzNjMzLCJleHAiOjE3OTY4MTAwMzN9.QsS7ZtMIGxrqaJYFoGOeA8IJARUbsMu9u2MEPtOiDdk"
         req = { headers: {
            authorization : `Bearer ${token}`
        } }
        requireAuth(req, res, next);
        expect(next).toHaveBeenCalledTimes(1);
    });

})