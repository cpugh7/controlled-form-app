import { DynamoDBClient, CreateTableCommand, ListTablesCommand } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";

const client = new DynamoDBClient({
  region: process.env.AWS_REGION || "us-east-1",
  endpoint: process.env.DYNAMO_ENDPOINT || "http://localhost:8000",
  credentials: {
    accessKeyId: process.env.AWS_ACCESS_KEY_ID || "fake",
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY || "fake"
  }
});

export const docClient = DynamoDBDocumentClient.from(client);

export const TABLE_NAME = "Signups";

export async function createTableIfNotExists() {
  const tables = await client.send(new ListTablesCommand({}));

  if (tables.TableNames.includes(TABLE_NAME)) {
    console.log("Signups table already exists");
    return;
  }

  const command = new CreateTableCommand({
    TableName: TABLE_NAME,
    AttributeDefinitions: [
      { AttributeName: "id", AttributeType: "S" },
      { AttributeName: "category", AttributeType: "S" }
    ],
    KeySchema: [
      { AttributeName: "id", KeyType: "HASH" }
    ],
    GlobalSecondaryIndexes: [
      {
        IndexName: "CategoryIndex",
        KeySchema: [
          { AttributeName: "category", KeyType: "HASH" }
        ],
        Projection: {
          ProjectionType: "ALL"
        },
        ProvisionedThroughput: {
          ReadCapacityUnits: 5,
          WriteCapacityUnits: 5
        }
      }
    ],
    ProvisionedThroughput: {
      ReadCapacityUnits: 5,
      WriteCapacityUnits: 5
    }
  });

  await client.send(command);
  console.log("Signups table created with CategoryIndex GSI");
}