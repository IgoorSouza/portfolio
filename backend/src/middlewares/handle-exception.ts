import { NextFunction, Request, Response } from "express";
import ConflictException from "../exceptions/conflict-exception";

export default function handleException(
  error: Error,
  _: Request,
  res: Response,
  __: NextFunction
) {
  if (error instanceof ConflictException) {
    res.status(error.status).json({ message: error.message });
    return;
  }

  console.error(error);
  res.status(500).json({ message: "Internal Server Error." });
}
