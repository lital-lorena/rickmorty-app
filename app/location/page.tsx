import Link from "next/link"

interface Location{
  id: number
  name: string
  type: string
  dimension: string
  residents: string[]
}




async function getLocations() {
const response = await fetch("https://rickandmortyapi.com/api/location")
const data =  await response.json()
return data.results    
}


export default async function LocationPage() {
    const locations = await getLocations()

   return(
    <main className="min-h-screen bg-black p-8">
        <h1 className="text-green-400 text-4xl font-bold text-center mb-8">Locations</h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {locations.map((location: Location) => (
                <Link href={`/location/${location.id}`} key={location.id}>
                    <div className="bg-gray-900 border border-green-900 rounded-xl p-6 hover:border-green-400 transition-colors">
                        <h2 className="text-green-400 font-bold text-center">{location.name}</h2>
                        <p className="text-gray-500 text-sm text-center mt-1">{location.type}</p>
                    </div>
                </Link>
            ))}
        </div>
    </main>
)
    
}