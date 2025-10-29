import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { runFiles } from "./run_files.js";

const server = new McpServer({
  name: "two-easy-engine",
  version: "0.0.93",
  capabilities: {
    resources: {},
    tools: {},
  },
});

async function main() {
  await runFiles(["tools"], (file: { tool: (s: McpServer) => void }) =>
    file.tool(server)
  );
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Two-Easy-Engine MCP Server running on stdio");
}

main().catch((error) => {
  console.error("Fatal error in main():", error);
  process.exit(1);
});
