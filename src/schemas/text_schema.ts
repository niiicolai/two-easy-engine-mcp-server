import { z } from "zod";
import { rgbaSchema } from "./rgba_schema.js";

/**
 * @constant textSchema
 * @description Define a schema for a text defined by position, angle, text, stroke style and line width.
 */
export const textSchema = z.object({
  x: z.number().describe("x coordinate"),
  y: z.number().describe("y coordinate"),
  text: z.string().describe("The displayed text"),
  angle: z.number().describe("Rotation angle of the text label in degrees (e.g., 0 for horizontal, 90 for vertical)"),
  strokeStyle: rgbaSchema.describe(
    "The stroke color of the bar border in RGBA format"
  ),
  lineWidth: z.number().describe("Width of the bar border line (e.g. 1, 2)"),
  fontSize: z.string().describe("The font size in pixels (e.g. 14px, 16px)"),
  font: z.string().describe("The font of the text (e.g. Arial)"),
  textAlign: z.string().describe("The text alignment. Must be either 'start', 'end', 'left', 'center' or 'right'."),
});
