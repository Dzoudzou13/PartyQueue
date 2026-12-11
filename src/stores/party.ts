import { computed, ref, watch } from 'vue'
import { defineStore } from 'pinia'
import { currentPlayerId, demoGames, demoPlayers } from '../data/demoData'

const storageKey = 'partyqueue:v1'

interface SavedPartyState {
  ownedGameIds: string[]
  wishlistGameIds: string[]
  activePlayerIds: string[]
}

function restoreIds(value: unknown, knownIds: ReadonlySet<string>): string[] | undefined {
  if (!Array.isArray(value)) return

  const ids = value.filter((id): id is string => typeof id === 'string' && knownIds.has(id))
  return [...new Set(ids)]
}

export const usePartyStore = defineStore('party', () => {
  const games = ref(demoGames)
  const players = ref(
    demoPlayers.map((player) => ({ ...player, ownedGameIds: [...player.ownedGameIds] })),
  )

  const activePlayerIds = ref(['jozef', 'marek', 'nikola', 'tomasek'])
  const wishlistGameIds = ref<string[]>([])

  const currentPlayer = computed(() => {
    return players.value.find((player) => player.id === currentPlayerId)
  })

  const activePlayers = computed(() => {
    return players.value.filter((player) => activePlayerIds.value.includes(player.id))
  })

  const ownedGames = computed(() => {
    return games.value.filter((game) => currentPlayer.value?.ownedGameIds.includes(game.id))
  })

  const wishlistGames = computed(() => {
    return games.value.filter((game) => wishlistGameIds.value.includes(game.id))
  })

  const ownersByGameId = computed(() => {
    const counts = new Map<string, number>()

    for (const player of activePlayers.value) {
      for (const gameId of new Set(player.ownedGameIds)) {
        counts.set(gameId, (counts.get(gameId) ?? 0) + 1)
      }
    }

    return counts
  })

  const gameMatches = computed(() => {
    const playerCount = activePlayers.value.length
    const ownerCounts = ownersByGameId.value

    return games.value.map((game) => ({
      game,
      ownedCount: ownerCounts.get(game.id) ?? 0,
      playerCount,
      isSuitable: playerCount >= game.minPlayers && playerCount <= game.maxPlayers,
    }))
  })

function toggleOwned(gameId: string) {
  const player = currentPlayer.value
  if (!player) return

  if (player.ownedGameIds.includes(gameId)) {
    player.ownedGameIds = player.ownedGameIds.filter((id) => id !== gameId)
    return
  }

  player.ownedGameIds.push(gameId)
  wishlistGameIds.value = wishlistGameIds.value.filter((id) => id !== gameId)
}

function toggleWishlist(gameId: string) {
  const player = currentPlayer.value
  if (!player || player.ownedGameIds.includes(gameId)) return

  if (wishlistGameIds.value.includes(gameId)) {
    wishlistGameIds.value = wishlistGameIds.value.filter((id) => id !== gameId)
  } else {
    wishlistGameIds.value.push(gameId)
  }
}

const addPlayer = (playerId: string) => {
  const player = players.value.find((p) => p.id === playerId)
  if (!player || activePlayerIds.value.includes(playerId)) return

  activePlayerIds.value.push(playerId)
}

const removePlayer = (playerId: string) => {
  if (playerId === currentPlayerId) return
  activePlayerIds.value = activePlayerIds.value.filter((id) => id !== playerId)
}

const commonGames = computed(() => {
  if (activePlayers.value.length === 0) return []

  return gameMatches.value
  .filter((match) => match.isSuitable && match.ownedCount === match.playerCount)
  .map((match) => match.game)
})

  function loadState() {
    try {
      const storedState = localStorage.getItem(storageKey)
      if (storedState === null) return

      const state: Partial<Record<keyof SavedPartyState, unknown>> | null = JSON.parse(storedState)
      if (state === null || typeof state !== 'object' || Array.isArray(state)) return

      const knownGameIds = new Set(games.value.map((game) => game.id))
      const knownPlayerIds = new Set(players.value.map((player) => player.id))
      const ownedIds = restoreIds(state.ownedGameIds, knownGameIds)
      const wishlistIds = restoreIds(state.wishlistGameIds, knownGameIds)
      const partyIds = restoreIds(state.activePlayerIds, knownPlayerIds)
      const player = currentPlayer.value

      if (player && ownedIds) player.ownedGameIds = ownedIds
      if (wishlistIds) {
        wishlistGameIds.value = wishlistIds.filter((id) => !player?.ownedGameIds.includes(id))
      }
      if (partyIds) {
        activePlayerIds.value = [...new Set([currentPlayerId, ...partyIds])]
      }
    } catch {
    }
  }

  function saveState() {
    const state: SavedPartyState = {
      ownedGameIds: currentPlayer.value?.ownedGameIds ?? [],
      wishlistGameIds: wishlistGameIds.value,
      activePlayerIds: activePlayerIds.value,
    }

    try {
      localStorage.setItem(storageKey, JSON.stringify(state))
    } catch {
      // Keep the current session usable if the browser blocks storage.
    }
  }

  loadState()
  watch([() => currentPlayer.value?.ownedGameIds, wishlistGameIds, activePlayerIds], saveState, {
    deep: true,
  })

  return {
    games,
    players,
    activePlayerIds,
    wishlistGameIds,
    activePlayers,
    currentPlayer,
    gameMatches,
    ownedGames,
    wishlistGames,
    toggleOwned,
    toggleWishlist,
    addPlayer,
    removePlayer,
    commonGames,
  }
})
