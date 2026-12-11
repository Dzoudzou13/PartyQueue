export interface Game {
  id: string
  title: string
  description: string
  genre: string
  platforms: string[]
  mode: string
  minPlayers: number
  maxPlayers: number
  isFree: boolean
  emoji: string
  cover: string
  coverUrl: string
  igdbUrl: string
}

export interface Player {
  id: string
  name: string
  emoji: string
  platform: string
  ownedGameIds: string[]
}