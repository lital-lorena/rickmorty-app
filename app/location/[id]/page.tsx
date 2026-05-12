import Link from "next/link"



interface Location {
    id: number;
    name: string;
    type: string;
    dimension: string;
    residents: string[];
}
interface Character {
    id: number;
    name: string;
    image: string;
    species: string;
}

export default async function LocationDetail({
    params,
}: {
    params: Promise<{ id: string }>;
}) {
    const { id } = await params;
    const response = await fetch(
        `https://rickandmortyapi.com/api/location/${id}`,
    );
    const location: Location = await response.json();
    const ids = location.residents.map((url) => url.split("/").pop());

    const response2 = await fetch(
        `https://rickandmortyapi.com/api/character/${ids.join(",")}`,
    );
    const data = await response2.json();
    const characters: Character[] = Array.isArray(data) ? data : [data];

    return (
        <main className="min-h-screen bg-black p-8">
            <Link href="/location" className="text-green-400 flex items-center gap-2 mb-8 hover:text-green-300">
                ← Back to Locations
            </Link>
            <h1 className="text-green-400 text-4xl font-bold text-center mb-2">
                {location.name}
            </h1>


            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {characters.map((character: Character) => (
                    <Link href={`/character/${character.id}`} key={character.id}>
                        <div className="bg-gray-900 border border-green-900 rounded-xl overflow-hidden">
                            <img src={character.image} alt={character.name} className="w-full" />
                            <div className="p-3">
                                <h2 className="text-green-400 font-bold">{character.name}</h2>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </main>
    );
}
