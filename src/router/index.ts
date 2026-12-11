import { createRouter, createWebHashHistory } from 'vue-router'

import GameDetailView from '@/views/GameDetailView.vue'
import GamesView from '@/views/GamesView.vue'
import LibraryView from '@/views/LibraryView.vue'
import LobbyView from '@/views/LobbyView.vue'
import PartyView from '@/views/PartyView.vue'

const router = createRouter({
  history: createWebHashHistory(),
  routes: [
    { path: '/', name: 'lobby', component: LobbyView },
    {
      path: '/hry',
      children: [
        { path: '', name: 'games', component: GamesView },
        { path: 'rocket-league', name: 'game-detail', component: GameDetailView },
      ],
    },
    { path: '/moja-kniznica', name: 'library', component: LibraryView },
    { path: '/partia', name: 'party', component: PartyView },
    { path: '/:pathMatch(.*)*', redirect: '/' },
  ],
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 }
  },
})

export default router
