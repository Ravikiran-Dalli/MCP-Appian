import axios, { AxiosInstance } from "axios";

// Add Node.js types declaration
declare const process: {
  env: {
    APPIAN_TENANT?: string;
    APPIAN_CLIENT_ID?: string;
    APPIAN_CLIENT_SECRET?: string;
    APPIAN_API_KEY?: string;
    APPIAN_BASE_URL?: string;
  };
};

interface AppianConfig {
  tenant: string;
  clientId?: string;
  clientSecret?: string;
  apiKey?: string;
  baseUrl?: string;
}

export class AppianClient {
  private client: AxiosInstance;
  private config: AppianConfig;

  constructor(config?: AppianConfig) {
    this.config = config || {
      tenant: process.env.APPIAN_TENANT || "appian-tenant",
      clientId: process.env.APPIAN_CLIENT_ID,
      clientSecret: process.env.APPIAN_CLIENT_SECRET,
      apiKey: process.env.APPIAN_API_KEY,
      baseUrl:
        process.env.APPIAN_BASE_URL ||
        "https://{tenant}.appiancloud.com/suite/api",
    };

    const baseURL = (this.config.baseUrl || "").replace(
      "{tenant}",
      this.config.tenant
    );

    this.client = axios.create({
      baseURL,
      headers: {
        "Content-Type": "application/json",
      },
    });

    // Set up authentication
    if (this.config.apiKey) {
      this.client.defaults.headers.common["Authorization"] =
        `Bearer ${this.config.apiKey}`;
    }
  }

  async getRecords(
    recordType: string,
    limit: number = 100,
    offset: number = 0
  ): Promise<unknown> {
    try {
      const response = await this.client.get(`/records/${recordType}`, {
        params: {
          limit,
          offset,
        },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async createRecord(
    recordType: string,
    data: Record<string, unknown>
  ): Promise<unknown> {
    try {
      const response = await this.client.post(`/records/${recordType}`, data);
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async updateRecord(
    recordType: string,
    recordId: string,
    data: Record<string, unknown>
  ): Promise<unknown> {
    try {
      const response = await this.client.put(
        `/records/${recordType}/${recordId}`,
        data
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async deleteRecord(recordType: string, recordId: string): Promise<unknown> {
    try {
      const response = await this.client.delete(
        `/records/${recordType}/${recordId}`
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async executeProcess(
    processName: string,
    inputs?: Record<string, unknown>
  ): Promise<unknown> {
    try {
      const response = await this.client.post(`/processes/${processName}`, {
        inputs: inputs || {},
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async queryReport(
    reportName: string,
    filters?: Record<string, unknown>
  ): Promise<unknown> {
    try {
      const response = await this.client.post(
        `/reports/${reportName}/query`,
        {
          filters: filters || {},
        }
      );
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  async getAllCases(
    limit: number = 100,
    offset: number = 0
  ): Promise<unknown> {
    try {
      const response = await this.client.get(`/getCaseDetails`, {
        params: {
          limit,
          offset,
        },
      });
      return response.data;
    } catch (error) {
      throw this.handleError(error);
    }
  }

  private handleError(error: unknown): Error {
    if (axios.isAxiosError(error)) {
      const message = error.response?.data?.message || error.message;
      return new Error(`Appian API Error: ${message}`);
    }
    return error instanceof Error ? error : new Error(String(error));
  }
}
