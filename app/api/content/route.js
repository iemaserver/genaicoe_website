// /app/api/content/route.js
import { NextResponse } from "next/server";
import clientPromise from "@/lib/mongodb";

export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("genai-coe");  
    const collection = db.collection("content");

    const contents = await collection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    
    // Convert _id to string for each event to avoid serialization issues
    const serializedContents = contents.map(content => ({
      ...content,
      _id: content._id?.toString?.() ?? content._id,
      createdAt: content.createdAt ? new Date(content.createdAt).toISOString() : null,
    }));

    return NextResponse.json(serializedContents);
  } catch (error) {
    console.error("Database Error:", error.message);
    return NextResponse.json(
      { success: false, error: true, message: "Error fetching contents", details: error.message },
      { status: 500 }
    );
  }
}

export async function POST(request) {
  try {
    const client = await clientPromise;
    const db = client.db("genai-coe");
    const collection = db.collection("content");

    const body = await request.json();

    // Basic validation (optional but helpful)
    if (!body.title || !body.content || !body.image) {
      return NextResponse.json(
        { success: false, error: true, message: "Missing required fields" },
        { status: 400 }
      );
    }

    // Add timestamp if not present
    if (!body.createdAt) {
      body.createdAt = new Date();
    }

    const result = await collection.insertOne(body);

    return NextResponse.json({
      success: true,
      error: false,
      message: "content added successfully",
      result: {
        ...result,
        insertedId: result.insertedId?.toString?.() ?? result.insertedId
      },
    });
  } catch (error) {
    console.error("Database Error:", error.message);
    return NextResponse.json(
      { success: false, error: true, message: "Error adding content", details: error.message },
      { status: 500 }
    );
  }
}
