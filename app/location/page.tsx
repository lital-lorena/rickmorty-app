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
        <main>
          {locations.map((location:Location)=>(
            <Link href={`/location/${location.id}`} key={location.id}>
            <div >
              <h2>{location.name}</h2>
            </div>
         </Link> ))}
        </main>
    )
    
}