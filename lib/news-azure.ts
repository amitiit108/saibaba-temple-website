import "server-only";
import { BlobServiceClient, RestError } from "@azure/storage-blob";

export function azureNewsContainer() {
  const connectionString = process.env.AZURE_STORAGE_CONNECTION_STRING;
  if (!connectionString) return undefined;
  return BlobServiceClient.fromConnectionString(connectionString)
    .getContainerClient(process.env.AZURE_CMS_CONTAINER || "hospital-cms");
}

export function azureError(error: unknown, status: number, code?: string) {
  return error instanceof RestError && error.statusCode === status && (!code || error.code === code);
}
