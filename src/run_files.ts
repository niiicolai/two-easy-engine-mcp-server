import { readdirSync } from "node:fs";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";

/**
 * @function runFiles
 * @description Read and import files from a directory
 * @param dirPath The path to the files.
 * @param callback A callback executed for each file in the directory. 
 * @returns {Promise<void>}
 */
export async function runFiles(dirPath: string[], callback: (file: any) => void): Promise<void> {
  const __filename = fileURLToPath(import.meta.url);
  const __dirname = path.dirname(__filename);
  const toolsDir = path.join(__dirname, ...dirPath);

  await Promise.all(
    readdirSync(toolsDir).map(async (fileName) => {
      const filePath = path.join(toolsDir, fileName);
      const fileUrl = pathToFileURL(filePath).href;
      const file = await import(fileUrl);

      callback(file);
    })
  );
}
