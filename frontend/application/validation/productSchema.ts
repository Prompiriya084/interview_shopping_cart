import { z } from "zod";

export const productFormSchema = z.object({
  name: z.string().trim().min(1, "Name is required").max(200, "Name is too long"),
  price: z.number({ message: "Price must be a number" }).min(0, "Price must not be negative"),
  qty: z.number({ message: "Qty must be a number" }).int("Qty must be a whole number").min(0, "Qty must not be negative"),
});

export type ProductFormValues = z.infer<typeof productFormSchema>;
