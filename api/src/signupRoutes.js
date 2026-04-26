import express from "express";
import { PutCommand, ScanCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { v4 as uuidv4 } from "uuid";
import { docClient, TABLE_NAME } from "./db.js";

const router = express.Router();

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

router.get("/signups", async (req, res) => {
  try {
    const result = await docClient.send(
      new ScanCommand({
        TableName: TABLE_NAME
      })
    );

    res.json(result.Items || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to get signups" });
  }
});

router.get("/signups/category/:category", async (req, res) => {
  try {
    const { category } = req.params;

    const result = await docClient.send(
      new QueryCommand({
        TableName: TABLE_NAME,
        IndexName: "CategoryIndex",
        KeyConditionExpression: "category = :category",
        ExpressionAttributeValues: {
          ":category": category
        }
      })
    );

    res.json(result.Items || []);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to filter by category" });
  }
});

router.post("/signups", async (req, res) => {
  try {
    await delay(5000);

    const { name, email, phone, category } = req.body;

    if (!name || !email || !phone || !category) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const newSignup = {
      id: uuidv4(),
      name,
      email,
      phone,
      category,
      createdAt: new Date().toISOString()
    };

    await docClient.send(
      new PutCommand({
        TableName: TABLE_NAME,
        Item: newSignup
      })
    );

    res.status(201).json(newSignup);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Failed to save signup" });
  }
});

export default router;