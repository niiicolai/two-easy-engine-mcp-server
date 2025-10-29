import { z } from "zod";
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { lineSchema } from "../schemas/line_schema.js";
import { textSchema } from "../schemas/text_schema.js";
import { canvasWrapper } from "../canvas/canvas_wrapper.js";
import { pointsToSegments } from "../utils/points_to_segments.js";
import * as Two from "two-easy-engine";

/**
 * @function tool
 * @description Define the draw line graph tool
 * @param server The McpServer instance
 * @returns {void}
 */
export const tool = (server: McpServer): void => {
  server.tool(
    "draw_line_graph",
    "Draw a line graph or chart on an HTML canvas. The tool supports multiple lines connecting points, customizable styles, and optional text labels for annotations. Each line is represented as a sequence of points, with strokeStyle and lineWidth to style it. Text labels can include position, rotation, font, and color settings.",
    {
      backgroundColor: z.string().describe("Background color (CSS format)"),
      width: z.number().describe("Total image width"),
      height: z.number().describe("Total image height"),
      lines: z
        .array(lineSchema)
        .describe(
          "An array of line objects. Each object contains a list of points [[x, y], [x2, y2], ...], strokeStyle, and lineWidth for styling the line."
        ),
      labels: z
        .array(textSchema)
        .describe(
          "An array of text objects. Each object contains text, position, angle, strokeStyle, lineWidth, font, and alignment for labeling points or axes."
        ),
    },
    async ({ backgroundColor, width, height, lines, labels }) => {
      const { canvas, toBase64 } = canvasWrapper(width, height);
      const camera = new Two.Camera2D();
      const scene = new Two.Scene();
      const options = { width, height, devicePixelRatio: 1, backgroundColor };
      const renderer = new Two.Renderer2D(
        canvas as any,
        scene,
        camera,
        options
      );

      lines.forEach((line) => {
        const points = pointsToSegments(line.points);
        const { r, g, b, a } = line.strokeStyle;
        const mesh = new Two.Mesh(
          new Two.LineGeometry(points),
          new Two.BasicMaterial({
            strokeStyle: new Two.RgbaColor(r, g, b, a),
            lineWidth: line.lineWidth,
          })
        );

        scene.add(mesh);
      });

      labels.forEach((label) => {
        const { r, g, b, a } = label.strokeStyle;
        const mesh = new Two.Mesh(
          new Two.TextGeometry(label.text, {
            font: `${label.fontSize} ${label.font}`,
            textAlign: label.textAlign as any,
          }),
          new Two.BasicMaterial({
            strokeStyle: new Two.RgbaColor(r, g, b, a),
            lineWidth: label.lineWidth,
          })
        );
        mesh.transform.position.set(label.x, label.y);
        mesh.transform.rotation = label.angle * Math.PI / 180;

        scene.add(mesh);
      });

      renderer.render();

      return {
        content: [
          {
            type: "image",
            mimeType: "image/png",
            data: toBase64(),
            _meta: {
              width,
              height,
            },
          },
        ],
      };
    }
  );
};
