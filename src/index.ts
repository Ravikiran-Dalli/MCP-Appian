#!/usr/bin/env node

import { Server } from "@modelcontextprotocol/sdk/server/index.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import {
  CallToolRequestSchema,
  ListToolsRequestSchema,
} from "@modelcontextprotocol/sdk/types.js";
import { AppianClient } from "./appian-client.js";

// Initialize Appian client
const appianClient = new AppianClient();

// Initialize MCP server with tools capability
const server = new Server({
  name: "appian-mcp-server",
  version: "1.0.0",
}, {
  capabilities: {
    tools: {
      listChanged: false,
    },
  },
});

// List available tools
server.setRequestHandler(ListToolsRequestSchema, async () => {
  return {
    tools: [
      {
        name: "get_records",
        description:
          "Retrieve records from an Appian application using record type name",
        inputSchema: {
          type: "object",
          properties: {
            recordType: {
              type: "string",
              description: "The name of the Appian record type",
            },
            limit: {
              type: "integer",
              description: "Maximum number of records to return (default: 100)",
              default: 100,
            },
            offset: {
              type: "integer",
              description: "Number of records to skip for pagination",
              default: 0,
            },
          },
          required: ["recordType"],
        },
      },
      {
        name: "create_record",
        description: "Create a new record in an Appian application",
        inputSchema: {
          type: "object",
          properties: {
            recordType: {
              type: "string",
              description: "The name of the Appian record type",
            },
            data: {
              type: "object",
              description: "The record data to create",
            },
          },
          required: ["recordType", "data"],
        },
      },
      {
        name: "update_record",
        description: "Update an existing record in an Appian application",
        inputSchema: {
          type: "object",
          properties: {
            recordType: {
              type: "string",
              description: "The name of the Appian record type",
            },
            recordId: {
              type: "string",
              description: "The ID of the record to update",
            },
            data: {
              type: "object",
              description: "The fields to update",
            },
          },
          required: ["recordType", "recordId", "data"],
        },
      },
      {
        name: "delete_record",
        description: "Delete a record from an Appian application",
        inputSchema: {
          type: "object",
          properties: {
            recordType: {
              type: "string",
              description: "The name of the Appian record type",
            },
            recordId: {
              type: "string",
              description: "The ID of the record to delete",
            },
          },
          required: ["recordType", "recordId"],
        },
      },
      {
        name: "execute_process",
        description: "Execute an Appian process",
        inputSchema: {
          type: "object",
          properties: {
            processName: {
              type: "string",
              description: "The name of the Appian process to execute",
            },
            inputs: {
              type: "object",
              description: "Input parameters for the process",
            },
          },
          required: ["processName"],
        },
      },
      {
        name: "query_report",
        description: "Query an Appian report",
        inputSchema: {
          type: "object",
          properties: {
            reportName: {
              type: "string",
              description: "The name of the Appian report to query",
            },
            filters: {
              type: "object",
              description: "Filters to apply to the report",
            },
          },
          required: ["reportName"],
        },
      },
      {
        name: "get_all_cases",
        description: "Retrieve all cases from Appian",
        inputSchema: {
          type: "object",
          properties: {
            limit: {
              type: "integer",
              description: "Maximum number of cases to return (default: 100)",
              default: 100,
            },
            offset: {
              type: "integer",
              description: "Number of cases to skip for pagination",
              default: 0,
            },
          },
          required: [],
        },
      },
    ],
  };
});

// Handle tool calls
server.setRequestHandler(CallToolRequestSchema, async (request) => {
  try {
    const { name, arguments: args = {} } = request.params;

    switch (name) {
      case "get_records":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.getRecords(
                  args.recordType as string,
                  args.limit as number | undefined,
                  args.offset as number | undefined
                )
              ),
            },
          ],
        };

      case "create_record":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.createRecord(
                  args.recordType as string,
                  args.data as Record<string, unknown>
                )
              ),
            },
          ],
        };

      case "update_record":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.updateRecord(
                  args.recordType as string,
                  args.recordId as string,
                  args.data as Record<string, unknown>
                )
              ),
            },
          ],
        };

      case "delete_record":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.deleteRecord(
                  args.recordType as string,
                  args.recordId as string
                )
              ),
            },
          ],
        };

      case "execute_process":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.executeProcess(
                  args.processName as string,
                  args.inputs as Record<string, unknown> | undefined
                )
              ),
            },
          ],
        };

      case "query_report":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.queryReport(
                  args.reportName as string,
                  args.filters as Record<string, unknown> | undefined
                )
              ),
            },
          ],
        };

      case "get_all_cases":
        return {
          content: [
            {
              type: "text",
              text: JSON.stringify(
                await appianClient.getAllCases(
                  args.limit as number | undefined,
                  args.offset as number | undefined
                )
              ),
            },
          ],
        };

      default:
        return {
          content: [
            {
              type: "text",
              text: `Unknown tool: ${name}`,
            },
          ],
          isError: true,
        };
    }
  } catch (error) {
    return {
      content: [
        {
          type: "text",
          text: `Error executing tool: ${error instanceof Error ? error.message : String(error)}`,
        },
      ],
      isError: true,
    };
  }
});

// Start the server
const transport = new StdioServerTransport();
server.connect(transport);
console.error("Appian MCP Server started");
