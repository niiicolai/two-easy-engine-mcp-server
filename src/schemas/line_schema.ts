import { z } from "zod";
import { rgbaSchema } from "./rgba_schema.js";

/**
 * @constant lineSchema
 * @description Define a schema for a line defined by stroke style, line width and points.
 */
export const lineSchema = z.object({
  points: z
    .array(
      z.tuple([
        z.number().describe("x coordinate"),
        z.number().describe("y coordinate"),
      ])
    )
    .min(2)
    .describe(
      "List of points [[x, y], [x2, y2], ...]. Consecutive points are connected by straight lines."
    ),
  strokeStyle: rgbaSchema.describe(
    "The stroke color of the bar border in RGBA format"
  ),
  lineWidth: z.number().describe("Width of the bar border line (e.g. 1, 2)"),
});
