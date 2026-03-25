<!-- Workspace-specific custom instructions for Copilot -->

# MCP Appian API Server Project

This is an MCP (Model Context Protocol) server for connecting to Appian APIs using Node.js.

## Project Setup Progress

- [x] Create copilot-instructions.md file
- [x] Get project setup info for MCP server
- [x] Scaffold MCP project structure
- [x] Install required extensions
- [x] Compile and verify project
- [x] Create and run development task
- [x] Document project completion

## Project Context

- **Type:** MCP Server (Node.js)
- **Purpose:** Connect to and manage Appian API calls through the Model Context Protocol
- **Framework:** TypeScript with Node.js
- **API Target:** Appian REST API

## Key Features Implemented

- Appian API authentication (API keys via environment variables)
- Common Appian operations: Records, Processes, Reports
- MCP tool definitions for 6 main operations
- Error handling and logging
- TypeScript for type safety
- VS Code debug and build tasks
- Comprehensive README documentation

## Project Structure

```
├── src/
│   ├── index.ts           # Main MCP server implementation
│   └── appian-client.ts   # Appian API client
├── .vscode/
│   ├── mcp.json          # MCP server configuration
│   └── tasks.json        # VS Code build and run tasks
├── .github/
│   └── copilot-instructions.md  # This file
├── package.json
├── tsconfig.json
├── README.md
└── .env.example
```

## Getting Started

1. **Install dependencies**:
   - Run VS Code task: "Install Dependencies" or `npm install`

2. **Build the project**:
   - Run VS Code task: "Build Appian MCP Server" or `npm run build`

3. **Configure Appian credentials**:
   - Copy `.env.example` to `.env`
   - Fill in your APPIAN_TENANT and APPIAN_API_KEY

4. **Run the server**:
   - Run VS Code task: "Run Appian MCP Server" or `npm start`

## Available MCP Tools

The server exposes 6 tools via the MCP protocol:

1. **get_records** - Query records from Appian
2. **create_record** - Create new records
3. **update_record** - Update existing records
4. **delete_record** - Delete records
5. **execute_process** - Execute Appian processes
6. **query_report** - Query Appian reports

## Next Steps

- Configure environment variables in `.env`
- Update `src/appian-client.ts` with additional Appian operations as needed
- Test the server using VS Code tasks
- Deploy to your LLM application environment
