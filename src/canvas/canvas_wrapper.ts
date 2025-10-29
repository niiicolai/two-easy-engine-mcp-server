import { createCanvas, Canvas, Image, ImageData } from "canvas";

/**
 * Configure HTMLCanvasElement, Image and ImageData to avoid type-check conflicts.
 */
(global as any).HTMLCanvasElement = Canvas;
(global as any).Image = Image;
(global as any).ImageData = ImageData;

/**
 * @interface WrapperInterface
 * @description Specify props and methods returned by canvasWrapper(number, number)
 */
interface WrapperInterface {
  canvas: Canvas;
  toBase64: () => string;
}

/**
 * @function canvasWrapper
 * @description Create a canvas with specified dimensions
 * @param width canvas width
 * @param height canvas height
 * @returns {WrapperInterface}
 */
export const canvasWrapper = (
  width: number,
  height: number
): WrapperInterface => {
  const canvas = createCanvas(width, height);
  const toBase64 = () =>
    canvas.toDataURL("image/png").replace(/^data:image\/png;base64,/, "");

  return { canvas, toBase64 };
};
