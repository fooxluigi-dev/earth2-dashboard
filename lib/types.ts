export interface UserProfile {
  id: string
  username: string
  description: string
  picture: string
  customPhoto?: string
  countryCode: string
  userNetworth: { networth: number; totalTiles: number; spent: number }
  userLandfieldCount: number
  isKycApproved: boolean
  is_t1_owner: boolean
  timezone: string
}

export interface Property {
  id: string
  name: string
  country: string
  countryCode: string
  location: string
  lat: number
  lng: number
  tiles: number
  tier: 'T1' | 'T2'
  value: number
  epl: number
  coordinates: string
}
