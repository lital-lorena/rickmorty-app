import Link from "next/link"

interface Character {
  id: number
  name: string
  status: string
  species: string
  image: string
  gender: string
  origin: { name: string }
  location: { name: string }
}

export default async function CharacterPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`)
  const character: Character = await response.json()

  return (
    <main className="min-h-screen bg-black p-8">
      <Link href="/" className="text-green-400 flex items-center gap-2 mb-8 hover:text-green-300">
        ← Back to Characters
      </Link>

      <div className="max-w-4xl mx-auto bg-gray-900 border border-green-900 rounded-xl p-8">
        <div className="flex flex-col md:flex-row gap-8">
          <img src={character.image} alt={character.name} className="rounded-xl w-64 h-64 object-cover" />
          
          <div className="flex-1">
            <h1 className="text-green-400 text-4xl font-bold mb-2">{character.name}</h1>
            <p className="text-green-300 flex items-center gap-2 mb-6">
              <span className="w-3 h-3 rounded-full bg-green-400 inline-block"></span>
              {character.status}
            </p>

            <div className="flex flex-col gap-3">
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 flex gap-4">
                <span className="text-cyan-400 uppercase text-sm w-24">Species:</span>
                <span className="text-green-300">{character.species}</span>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 flex gap-4">
                <span className="text-cyan-400 uppercase text-sm w-24">Gender:</span>
                <span className="text-green-300">{character.gender}</span>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 flex gap-4">
                <span className="text-cyan-400 uppercase text-sm w-24">Origin:</span>
                <span className="text-green-300">{character.origin.name}</span>
              </div>
              <div className="bg-gray-800 border border-gray-700 rounded-lg p-3 flex gap-4">
                <span className="text-cyan-400 uppercase text-sm w-24">Location:</span>
                <span className="text-green-300">{character.location.name}</span>
              </div>
            </div>

            <p className="text-gray-500 mt-6 text-sm">Character ID: #{character.id}</p>
          </div>
        </div>
      </div>
    </main>
  )
}