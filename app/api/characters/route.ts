import { NextResponse } from "next/server";

export async function GET() {
    const HP_API_KEY = process.env.HP_API_KEY;

    if (!HP_API_KEY) {
        console.error("HP_API_KEY is missing");
        return NextResponse.json({ error: "Missing API key" }, { status: 500 });
    }

    try {
        const res = await fetch(`https://potterapi-fedeperin.vercel.app/en/characters?key=${HP_API_KEY}`);

        if (!res.ok) {
            console.error("Failed to fetch characters:", res.status);
            return NextResponse.json({ error: "Failed to fetch characters" }, { status: res.status });
        }

        const data = await res.json();
        return NextResponse.json(data);
    } catch (err) {
        console.error("Server error:", err);
        return NextResponse.json({ error: "Server error" }, { status: 500 });
    }
}



