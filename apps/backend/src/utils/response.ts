import { Response } from "express";

export function sendErrorResponse(res: Response, status: number, message: string, details?: unknown) {
    return res.status(status).json({ error: { message, details } });
}
