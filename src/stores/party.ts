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
  }
})
