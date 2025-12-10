import { LeadModel, ILead } from "../models/Lead";

interface CreateLeadInput {
  plumberId: string;
  customerName: string;
  customerPhone: string;
  description?: string;
  city?: string;
}

export const createLeadService = async (
  data: CreateLeadInput
): Promise<ILead> => {
  // פה אפשר להוסיף ולידציה יותר חכמה עם Zod/Joi בהמשך
  return LeadModel.create(data);
};
