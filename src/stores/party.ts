import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { currentPlayerId, demoGames, demoPlayers } from '../data/demoData'

export const usePartyStore = defineStore('party', () => {
  const games = ref(demoGames)
  const players = ref(demoPlayers)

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

  const gameMatches = computed(() => {
  const playerCount = activePlayers.value.length

  return games.value.map((game) => {
    const ownedCount = activePlayers.value.filter((player) =>
      player.ownedGameIds.includes(game.id),
    ).length

    const isSuitable = playerCount >= game.minPlayers && playerCount <= game.maxPlayers

    return { game, ownedCount, playerCount, isSuitable }
  })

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
