import games from './games.json'
import type { Game, Player } from '../types/partyqueue'

export const demoGames: Game[] = games
export const currentPlayerId = 'jozef'

export const demoPlayers: Player[] = [
  {
    id: 'jozef',
    name: 'Jozef',
    emoji: '🎧',
    platform: 'PC',
    ownedGameIds: ['rocket-league', 'overcooked-2', 'among-us'],
  },
  {
    id: 'nikola',
    name: 'Nikola',
    emoji: '🎮',
    platform: 'PC',
    ownedGameIds: ['rocket-league', 'overcooked-2', 'among-us', 'deep-rock-galactic'],
  },
  {
    id: 'tomasek',
    name: 'Tomáš',
    emoji: '🕹️',
    platform: 'PC',
    ownedGameIds: ['rocket-league', 'overcooked-2', 'among-us', 'deep-rock-galactic'],
  },
  {
    id: 'marek',
    name: 'Marek',
    emoji: '🎲',
    platform: 'PC',
    ownedGameIds: ['rocket-league', 'overcooked-2', 'among-us', 'deep-rock-galactic'],
  },
  {
    id: 'roman',
    name: 'Roman',
    emoji: '🎧',
    platform: 'PC',
    ownedGameIds: ['overcooked-2', 'among-us'],
  },
]