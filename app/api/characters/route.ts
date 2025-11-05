import { NextResponse } from "next/server";

export async function GET() {
    try {
        const apiKey = process.env.HP_API_KEY;
        if (!apiKey) {
            throw new Error("Missing API key");
        }

        const res = await fetch("https://potterapi-fedeperin.vercel.app/en/characters");

        if (!res.ok) {
            throw new Error("Failed to fetch from Potter API");
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (error: any) {
        return NextResponse.json(
            { error: error.message || "Failed to load data" },
            { status: 500 }
        );
    }
}
