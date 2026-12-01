import { z } from "zod";
import { emailSchema, roleSchema } from "./common.schema.js";

const loginSchema = z.object({
  email: emailSchema,
  password: z.string().trim().min(1, "Password is required."),
  role: roleSchema,
});

export default loginSchema;