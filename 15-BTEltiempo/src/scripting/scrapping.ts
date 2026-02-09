import * as fs from 'fs'
import fetch from 'node-fetch' // Node 18+ ya trae fetch nativo, puedes quitar esta línea si quieres

// Tipos
interface SearchItem {
  key: string
  url: string
}

interface Mp3Result {
  key: string
  mp3: string | null
  error?: string
}

// Lista de búsquedas
const searches: SearchItem[] = [
  { key: 'rain', url: 'https://freesound.org/search/?q=steady+rain' },
  { key: 'wind', url: 'https://freesound.org/search/?q=strong+wind' },
  { key: 'hail', url: 'https://freesound.org/search/?q=hail+storm' },
  { key: 'snow', url: 'https://freesound.org/search/?q=blizzard+wind' },
  { key: 'fog', url: 'https://freesound.org/search/?q=fog+horn+distant' },
  { key: 'thunder', url: 'https://freesound.org/search/?q=thunder+crack' },
  { key: 'birds', url: 'https://freesound.org/search/?q=birds+morning+ambience' },
  { key: 'city', url: 'https://freesound.org/search/?q=city+traffic+ambience' },
  { key: 'forest', url: 'https://freesound.org/search/?q=forest+ambience' },
  { key: 'night', url: 'https://freesound.org/search/?q=crickets+night+ambience' },
  { key: 'ocean', url: 'https://freesound.org/search/?q=ocean+waves' }
]

// Función para extraer el primer .mp3
async function fetchFirstMp3(search: SearchItem): Promise<Mp3Result> {
  try {
    const res = await fetch(search.url, {
      headers: { 'User-Agent': 'Mozilla/5.0' }
    })

    if (!res.ok) throw new Error(`Fetch failed: ${search.url}`)

    const html = await res.text()

    // Regex: busca <source src="...mp3"> o data-preview="...mp3"
    const regex = /(?:<source[^>]+src="([^"]+\.mp3)")|(?:data-preview="([^"]+\.mp3)")/i
    const match = html.match(regex)

    if (!match) return { key: search.key, mp3: null }

    const mp3Url = match[1] || match[2]
    const fullUrl = mp3Url.startsWith('http') ? mp3Url : `https://freesound.org${mp3Url}`

    return { key: search.key, mp3: fullUrl }
  } catch (err: any) {
    return { key: search.key, mp3: null, error: err.message }
  }
}

// Función principal
async function run() {
  const results: Mp3Result[] = []

  for (const search of searches) {
    console.log(`Fetching: ${search.key}`)
    const result = await fetchFirstMp3(search)
    results.push(result)
  }

  // Array final solo con MP3s válidos
  const mp3Array: string[] = results.filter(r => r.mp3).map(r => r.mp3!) // ! porque filtramos null

  console.log('\nMP3 URLs:')
  console.log(mp3Array)

  // Guardar JSON completo
  fs.writeFileSync('freesound-mp3s.json', JSON.stringify(results, null, 2))
}

run()
