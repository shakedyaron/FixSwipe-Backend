import { Request, Response } from "express";
import { createLeadService } from "../services/leadsService";

export const createLeadHandler = async (req: Request, res: Response) => {
  try {
    const { plumberId, customerName, customerPhone, description, city } =
      req.body;

    if (!plumberId || !customerName || !customerPhone) {
      return res
        .status(400)
        .json({
          message: "חסר מידע חובה (plumberId, customerName, customerPhone)",
        });
    }

    const lead = await createLeadService({
      plumberId,
      customerName,
      customerPhone,
      description,
      city,
    });

    res.status(201).json({ message: "הליד נשמר בהצלחה", lead });
  } catch (err) {
    console.error("Error creating lead:", err);
    res.status(500).json({ message: "שגיאה ביצירת ליד" });
  }
};
