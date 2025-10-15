import { Router } from "express";
import * as TodoService from "@services/todo";
import { todoSchema } from "@utils/validator";
import mongoose from "mongoose";
import { sendErrorResponse } from "@utils/response";

const router: Router = Router();

// GET /todos?q=search_query
router.get("/todos", async (req, res) => {
    try {
        const query = (req.query.q as string) || "";
        const todos = query ? await TodoService.searchTodos(query) : await TodoService.getTodos();
        res.status(200).json(todos);
    } catch {
        sendErrorResponse(res, 500, "Failed to fetch todos");
    }
});

// POST /todos
router.post("/todos", async (req, res) => {
    const parsed = todoSchema.safeParse(req.body);
    if (!parsed.success) {
        const details = parsed.error.issues.map(i => ({ path: i.path.join("."), message: i.message }));
        return sendErrorResponse(res, 400, "Invalid todo data", details);
    }
    try {
        const todo = await TodoService.createTodo(parsed.data);
        res.status(201).json(todo);
    } catch {
        sendErrorResponse(res, 500, "Failed to create todo");
    }
});

// PUT /todos/:id
router.put("/todos/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    if (!mongoose.isValidObjectId(id)) return sendErrorResponse(res, 400, "Invalid todo id");

    const partial = todoSchema.partial();
    const parsed = partial.safeParse(req.body);
    if (!parsed.success) {
        const details = parsed.error.issues.map(i => ({ path: i.path.join("."), message: i.message }));
        return sendErrorResponse(res, 400, "Invalid update payload", details);
    }
    try {
        const todo = await TodoService.updateTodo(id, parsed.data);
        if (!todo) return sendErrorResponse(res, 404, "Todo not found");
        res.status(200).json(todo);
    } catch {
        sendErrorResponse(res, 500, "Failed to update todo");
    }
});

// DELETE /todos/:id
router.delete("/todos/:id", async (req, res) => {
    const { id } = req.params as { id: string };
    if (!mongoose.isValidObjectId(id)) return sendErrorResponse(res, 400, "Invalid todo id");
    try {
        const ok = await TodoService.deleteTodo(id);
        if (!ok) return sendErrorResponse(res, 404, "Todo not found");
        res.status(204).send();
    } catch {
        sendErrorResponse(res, 500, "Failed to delete todo");
    }
});

export default router;
