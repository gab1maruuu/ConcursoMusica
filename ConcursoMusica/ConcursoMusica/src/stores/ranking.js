import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export const useRankingStore = defineStore('ranking', () => {
  const partidas = ref([])

  // Cargar partidas del localStorage al inicializar
  const cargarPartidas = () => {
    const datosGuardados = localStorage.getItem('ranking')
    if (datosGuardados) {
      partidas.value = JSON.parse(datosGuardados)
    }
  }

  // Guardar partida nueva
  const agregarPartida = (usuario, puntuacion) => {
    const nuevaPartida = {
      id: Date.now(),
      usuario,
      puntuacion,
      fecha: new Date().toLocaleDateString('es-ES'),
      hora: new Date().toLocaleTimeString('es-ES')
    }
    partidas.value.push(nuevaPartida)
    guardarPartidas()
  }

  // Guardar en localStorage
  const guardarPartidas = () => {
    localStorage.setItem('ranking', JSON.stringify(partidas.value))
  }

  // Obtener ranking ordenado (mayor puntuación primero)
  const ranking = computed(() => {
    return [...partidas.value].sort((a, b) => b.puntuacion - a.puntuacion)
  })

  // Obtener top 10
  const top10 = computed(() => {
    return ranking.value.slice(0, 10)
  })

  // Obtener mejor puntuación
  const mejorPuntuacion = computed(() => {
    return ranking.value.length > 0 ? ranking.value[0].puntuacion : 0
  })


  cargarPartidas()

  return {
    partidas,
    agregarPartida,
    ranking,
    top10,
  }
})
