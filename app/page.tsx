"use client";

import { useEffect, useState } from "react";

type Character = {
    id: string;
    fullName: string;
    nickname?: string;
    hogwartsHouse?: string;
    image?: string;
};

export default function Home() {
    const [characters, setCharacters] = useState<Character[]>([]);
    const [error, setError] = useState<string | null>(null);

    async function fetchCharacters() {
        setError(null);
        try {
            const res = await fetch("/api/characters"); // Internal API route
            if (!res.ok) throw new Error("Failed to fetch characters");
            const data = await res.json();
            setCharacters(data);
        } catch (err) {
            console.error(err);
            setError("Could not load characters.");
        }
    }

    useEffect(() => {
        fetchCharacters();
    }, []);

    return (
        <main className="p-8 text-center">
            <h1 className="text-3xl font-bold mb-6">Harry Potter Characters</h1>
            {error && <p className="text-red-500">{error}</p>}

            <div className="flex flex-wrap justify-center gap-6">
                {characters.slice(0, 12).map((char) => {
                    const house = char.hogwartsHouse || "No House";

                    // Tailwind background colors per house
                    let houseBgColor = "bg-gray-100";
                    let textColor = "text-gray-800";

                    switch (house) {
                        case "Gryffindor":
                            houseBgColor = "bg-red-100";
                            textColor = "text-red-800";
                            break;
                        case "Slytherin":
                            houseBgColor = "bg-green-100";
                            textColor = "text-green-800";
                            break;
                        case "Ravenclaw":
                            houseBgColor = "bg-blue-100";
                            textColor = "text-blue-800";
                            break;
                        case "Hufflepuff":
                            houseBgColor = "bg-yellow-100";
                            textColor = "text-yellow-800";
                            break;
                    }

                    return (
                        <div
                            key={char.id}
                            className={`${houseBgColor} border border-gray-300 p-4 w-48 rounded-lg shadow hover:scale-105 transition`}
                        >
                            <h3 className={`font-semibold text-lg ${textColor}`}>{char.fullName}</h3>
                            {char.nickname && (
                                <p className={`text-sm italic ${textColor}`}>"{char.nickname}"</p>
                            )}
                            <img
                                src={char.image || "https://via.placeholder.com/150"}
                                alt={char.fullName}
                                className="w-full h-56 object-cover mb-3 rounded"
                            />
                            <p className={`text-sm font-medium mt-1 ${textColor}`}>{house}</p>
                        </div>
                    );
                })}
            </div>
        </main>
    );
}
