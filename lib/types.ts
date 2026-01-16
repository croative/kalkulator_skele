export interface Project {
  id: string
  name: string
  description: string | null
  location_address: string | null
  location_lat: number | null
  location_lng: number | null
  created_at: string
  updated_at: string
}

export interface Surface {
  id: string
  project_id: string
  name: string
  width: number
  height: number
  created_at: string
  updated_at: string
}

export interface CalculationResult {
  name: string
  width: number
  height: number
  area: number
  fields: number
  floors: number
  elements: {
    hProfiles: number
    bases: number
    diagonals: number
    commPlatforms: number
    stdPlatforms: number
    lengthRailings: number
    sideRailings: number
    finalHEnds: number
    finalLSupports: number
    anchoringSets: number
  }
}
