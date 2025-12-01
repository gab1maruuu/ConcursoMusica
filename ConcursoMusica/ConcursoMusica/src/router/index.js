import { createRouter, createWebHistory } from 'vue-router'
import LandingPage from '../../componentes/landingPage.vue'
import register from '../../componentes/register.vue'
import concurso from '../../componentes/concurso.vue'
import ranking from '../../componentes/ranking.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'landingpage',
      component: LandingPage
    },
    {
      path: '/register',
      name: 'register',
      component: register
    },
    {
      path: '/concurso',
      name: 'concurso',
      component: concurso
    },
    {
      path: '/ranking',
      name: 'ranking',
      component: ranking
    }
  ],
})

export default router
