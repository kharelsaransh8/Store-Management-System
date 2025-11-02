import { z } from "zod";

export const productSchema = z.object({
  id: z.string(),
  name: z.string().min(1, "Product name is required"),
  quantity: z.number().int().min(0, "Quantity cannot be negative"),
  price: z.number().min(0, "Price cannot be negative"),
});

export const insertProductSchema = productSchema.omit({ id: true });

export type Product = z.infer<typeof productSchema>;
export type InsertProduct = z.infer<typeof insertProductSchema>;
