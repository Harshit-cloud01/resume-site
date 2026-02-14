import clientPromise from "@/lib/mongodb";
import { NextResponse } from "next/server";

/* ---------- GET RESUME ---------- */
export async function GET() {
  try {
    const client = await clientPromise;
    const db = client.db("resumeDB");

    const resume = await db.collection("resume").findOne({});

    return NextResponse.json({
      success: true,
      data: resume,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Failed to fetch resume" },
      { status: 500 }
    );
  }
}

/* ---------- UPDATE RESUME ---------- */
export async function PUT(req: Request) {
  try {
    const body = await req.json();
    const { _id, ...cleanResume } = body;

    const client = await clientPromise;
    const db = client.db("resumeDB");

    await db.collection("resume").updateOne(
      {},
      { $set: cleanResume },
      { upsert: true }
    );

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Update failed" },
      { status: 500 }
    );
  }
}