import { z } from "zod";

/**
 * @constant rgbaSchema
 * @description Define a schema for a color in RGBA format.
 */
export const rgbaSchema = z.object({
  r: z.number().min(0).max(255).describe("Red channel (0–255)"),
  g: z.number().min(0).max(255).describe("Green channel (0–255)"),
  b: z.number().min(0).max(255).describe("Blue channel (0–255)"),
  a: z.number().min(0).max(1).describe("Alpha channel (0–1)"),
});
