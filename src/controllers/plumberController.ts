import { Request, Response } from "express";
import { getAllPlumbers } from "../services/plumberService";

export const getPlumbersHandler = async (req: Request, res: Response) => {
  try {
    const plumbers = await getAllPlumbers();
    res.json(plumbers);
  } catch (err) {
    console.error("Error fetching plumbers:", err);
    res.status(500).json({ message: "שגיאה בטעינת אינסטלטורים" });
  }
};
