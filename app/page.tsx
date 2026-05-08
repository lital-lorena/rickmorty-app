import Link from "next/link"

interface Character {
  id: number
  name: string
  status: string
  species: string
  image: string
}

export default async function Home() {
  const response = await fetch("https://rickandmortyapi.com/api/character")
  const data = await response.json()
  const characters = data.results

  return (
    <main className="min-h-screen bg-red-500p-8">
      <div className="text-center mb-10">
        <h1 className="text-5xl font-bold text-green-400 tracking-widest uppercase">
          Rick and Morty
        </h1>
        <p className="text-cyan-400 mt-2">Character Database</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {characters.map((character: Character) => (
          <Link href={`/character/${character.id}`} key={character.id}>
            <div className="bg-gray-900 rounded-xl overflow-hidden border border-green-900 hover:border-green-400 transition-all hover:scale-105 cursor-pointer">
              <img src={character.image} alt={character.name} className="w-full object-cover" />
              <div className="p-4">
                <h2 className="text-green-400 text-xl font-bold">{character.name}</h2>
                <p className="text-green-300 flex items-center gap-2 mt-1">
                  <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                  {character.status}
                </p>
                <p className="text-cyan-400 text-sm mt-1">Species: {character.species}</p>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </main>
  )
}