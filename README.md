# TwoEasyEngine MCP server

The TwoEasyEngine MCP Server is a [**Model Context Protocol (MCP) server**](https://modelcontextprotocol.io/docs/learn/server-concepts) that demonstrates how to use the [TwoEasyEngine](https://github.com/niiicolai/two-easy-engine) 2D library to provide canvas drawing capabilities as a tool for LLM agents. These capabilities can be integrated into applications like Claude Desktop to enable visual output and interactive graphics.

## Examples

### Line Graph of Car Speeds
Visualize different cars with varying speeds:
![Car Speeds](./prompt_examples/line_graph_cars.png)

### Line Graph of Closing Prices
Track the changes in closing prices over time:
![Closing Prices](./prompt_examples/line_graph_closing_prices.png)

### Line Graph of Monthly Data
Display data trends across months:
![Monthly Data](./prompt_examples/line_graph_month.png)

## Development

### Install dependencies

```bash
npm install
```

### Build 

```bash
npm run build
```

## Add to Claude Desktop

1. Clone and install the project
```bash
git clone https://github.com/niiicolai/two-easy-engine-mcp-server.git
cd two-easy-engine-mcp-server/
npm i
```

2. Build the project
```bash
npm run build
```

3. Locate the `claude_desktop_config.json` file in your local Claude Desktop installation and add the following configuration under `mcpServers`:
```json
{
  "mcpServers": {
    "two-easy-engine": {
      "command": "node",
      "args": ["ABSOLUTE\\PATH\\TO\\two-easy-engine-mcp\\build\\index.js"]
    }
  }
}
```

Check out [modelcontextprotocol.io/docs/develop/build-server#testing-your-server-with-claude-for-desktop](https://modelcontextprotocol.io/docs/develop/build-server#testing-your-server-with-claude-for-desktop) for more information about adding MCP servers to Claude Desktop.

## Contributing

Contributions are welcome! Please open an issue or submit a pull request on GitHub.

## License MIT License

See [LICENSE](/LICENSE.md) for more information.