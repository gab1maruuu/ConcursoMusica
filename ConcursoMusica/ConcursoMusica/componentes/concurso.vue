<template>
    <div class="bienvenida">
        <p class="preparate">Empieza lo bueno <strong>{{ usuario.nombre }}</strong>, ¡preparate!!</p>
        <p class="puntuacion">Puntuación: {{ puntuacion }}/100</p>
    </div>
    <div class="preguntas">
        <h2 class="tituloPreguntas">¡Responde las siguientes preguntas!</h2>
        <p class="instrucciones">Escucha el fragmento de la canción y selecciona la respuesta correcta entre las opciones!</p>
        
        <div v-if="!concursoTerminado" class="tarjetas-preguntas">
            <div class="info-pregunta">
                <p>Pregunta {{ preguntaActual + 1 }} de {{ totalPreguntas }}</p>
                <p>🎵 Reproduciendo (5s)</p>
            </div>
            <div class="opciones">
                <div v-for="(opcion, index) in opcionesActuales" :key="index" :class="['tarjeta', { 
                        'correcta': mostrarResultado && opcion.id === cancionActual.id,
                        'incorrecta': mostrarResultado && opcion.id !== cancionActual.id && seleccionada === index,
                        'seleccionada': seleccionada === index && !mostrarResultado
                    }]"
                    @click="seleccionarRespuesta(index, opcion)">
                    <p class="texto-cancion">{{ opcion.title }}</p>
                    <p class="texto-opcion">{{ opcion.artist }}</p>
                </div>
            </div>
            <div class="timer-bar">
                <div class="timer-fill" :style="{ width: tiempoRestante + '%' }"></div>
            </div>
            <button v-if="mostrarResultado" @click="siguientePregunta" class="btn-siguiente">Siguiente →</button>
        </div>
        <div v-else class="resultado-final">
            <h2>¡Concurso Terminado!</h2>
            <p class="puntuacion-final">Tu puntuación: {{ puntuacion }}/100</p>
            <button @click="volverAlInicio" class="btn-volver">Volver al Inicio</button>
            <button @click="verRanking" class="btn-ranking">Ver Ranking</button>
            <button @click="reiniciarConcurso" class="btn-reiniciar">Intentar de Nuevo</button>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import { useRankingStore } from '../src/stores/ranking.js'
import { songs, shuffleArray } from '../src/songs/songs.js'

const router = useRouter()
const rankingStore = useRankingStore()
const usuario = ref({ nombre: '' })
const cancionActual = ref(null)
const opcionesActuales = ref([])
const seleccionada = ref(null)
const mostrarResultado = ref(false)
const preguntaActual = ref(0)
const totalPreguntas = ref(10)
const puntuacion = ref(0)
const concursoTerminado = ref(false)
const tiempoRestante = ref(100)
let audioElement = null
let timerInterval = null
let preguntasRestantes = []
let stopTimeout = null

onMounted(() => {
    const userData = localStorage.getItem('usuario')
    if (userData) {
        usuario.value = JSON.parse(userData)
    }
    inicializarConcurso()
})

onBeforeUnmount(() => {
    if (timerInterval) clearInterval(timerInterval)
    if (audioElement) {
        audioElement.pause()
        audioElement = null
    }
    if (stopTimeout) {
        clearTimeout(stopTimeout)
        stopTimeout = null
    }
})

function inicializarConcurso() {
    preguntasRestantes = [...songs]
    preguntaActual.value = 0
    puntuacion.value = 0
    concursoTerminado.value = false
    cargarPregunta()
}

function cargarPregunta() {
    if (preguntaActual.value >= totalPreguntas.value) {
        concursoTerminado.value = true
        return
    }
    const indexAleatorio = Math.floor(Math.random() * preguntasRestantes.length)
    cancionActual.value = preguntasRestantes[indexAleatorio]
    preguntasRestantes.splice(indexAleatorio, 1)
    //Para que no hayan dos respuestas correctas iguales
    const poolDistractores = shuffleArray([...preguntasRestantes])
    const opcionesExtra = poolDistractores.slice(0, 3)
    opcionesActuales.value = shuffleArray([cancionActual.value, ...opcionesExtra])
    seleccionada.value = null
    mostrarResultado.value = false
    tiempoRestante.value = 100
    resetearTimer()
    reproducirCancion()
}

function reproducirCancion() {
    if (!cancionActual.value) return
    const rutaCancion = `/src/songs/${cancionActual.value.file}`
    if (audioElement) {
        audioElement.pause()
    }
    if (stopTimeout) {
        clearTimeout(stopTimeout)
        stopTimeout = null
    }

    audioElement = new Audio(rutaCancion)
    audioElement.addEventListener('loadedmetadata', () => {
        const duracion = audioElement.duration || 0
        const maxInicio = Math.max(0, duracion - 5)
        const inicioRandom = Math.random() * maxInicio
        audioElement.currentTime = inicioRandom
        audioElement.play().catch(err => console.error('Error reproduciendo audio:', err))
        stopTimeout = setTimeout(() => {
            if (audioElement) audioElement.pause()
            stopTimeout = null
        }, 5000)
    }, { once: true })
    audioElement.load()
    iniciarTimer()
}

function iniciarTimer() {
    if (timerInterval) clearInterval(timerInterval)
    tiempoRestante.value = 100
    
    timerInterval = setInterval(() => {
        tiempoRestante.value -= 20
        if (tiempoRestante.value <= 0) {
            clearInterval(timerInterval)
            if (!mostrarResultado.value) {
                mostrarResultado.value = true
            }
        }
    }, 1000)
}

function seleccionarRespuesta(index, opcion) {
    if (mostrarResultado.value) return

    seleccionada.value = index
    mostrarResultado.value = true

    if (audioElement) audioElement.pause()
    if (timerInterval) clearInterval(timerInterval)

    if (opcion.id === cancionActual.value.id) {
        puntuacion.value += 10
    }
}

function siguientePregunta() {
    preguntaActual.value++
    if (preguntaActual.value < totalPreguntas.value) {
        cargarPregunta()
    } else {
        concursoTerminado.value = true
        // Guardar la puntuación en el ranking
        rankingStore.agregarPartida(usuario.value.nombre, puntuacion.value)
    }
}

function reiniciarConcurso() {
    inicializarConcurso()
}

function volverAlInicio() {
    router.push('/')
}

function verRanking() {
    router.push('/ranking')
}

function resetearTimer() {
    if (timerInterval) clearInterval(timerInterval)
}

// Guardar puntuación al terminar el concurso
onMounted(() => {
    // Se ejecuta cuando se monta el componente (después de llamar a inicializarConcurso)
})
</script>

<style scoped>
.bienvenida {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    padding: 20px 25px;
    border-radius: 10px;
    margin: 40px auto 20px auto;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    width: 300px;
    color: white;
}

.bienvenida p {
    margin: 8px 0;
    font-size: 16px;
}

.puntuacion {
    font-weight: bold;
    font-size: 18px;
    text-align: center;
}

.preguntas {
    text-align: center;
    margin-top: 20px;
    padding: 20px;
    background-color: #f5f5f5;
    min-height: 600px;
}
.preparate{
    text-align: center;
}

.tituloPreguntas {
    font-size: 28px;
    color: #333;
    margin-bottom: 15px;
}

.instrucciones {
    color: #666;
    font-size: 16px;
    padding: 8px 12px;
    max-width: 920px;
    margin: 12px auto 20px auto;
}

.tarjetas-preguntas {
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    width: 100%;
    max-width: 920px;
    margin: 0 auto 20px auto;
    border-radius: 20px;
    padding: 30px;
    box-sizing: border-box;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.info-pregunta {
    width: 100%;
    color: white;
    font-size: 18px;
    margin-bottom: 10px;
}

.info-pregunta p {
    margin: 5px 0;
}



.opciones {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 16px;
    justify-content: center;
    align-items: center;
    width: 100%;
    box-sizing: border-box;
    margin: 15px 0;
}

.tarjeta {
    background: #ffffff;
    color: #222;
    padding: 20px 16px;
    border-radius: 12px;
    min-width: 140px;
    box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
    cursor: pointer;
    transition: all 0.25s ease;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 3px solid transparent;
}

.tarjeta:hover:not(.correcta):not(.incorrecta) {
    transform: translateY(-8px);
    box-shadow: 0 12px 28px rgba(0, 0, 0, 0.15);
}

.tarjeta.seleccionada {
    border-color: #667eea;
    background: #f0f4ff;
}

.tarjeta.correcta {
    background: #4caf50;
    color: white;
    border-color: #388e3c;
}

.tarjeta.incorrecta {
    background: #f44336;
    color: white;
    border-color: #d32f2f;
}

.letra {
    font-weight: 700;
    font-size: 18px;
    color: #667eea;
    margin-bottom: 8px;
}

.tarjeta.correcta .letra,
.tarjeta.incorrecta .letra {
    color: white;
}

.texto-opcion {
    margin: 5px 0 0 0;
    font-size: 12px;
    opacity: 0.8;
}

.texto-cancion {
    margin: 5px 0;
    font-size: 16px;
    font-weight: bold;
}

.timer-bar {
    height: 8px;
    background: rgba(255, 255, 255, 0.3);
    border-radius: 4px;
    overflow: hidden;
    width: 100%;
    max-width: 400px;
}

.timer-fill {
    height: 100%;
    background: #ff9800;
    transition: width 0.1s linear;
}

.btn-siguiente {
    background: #4caf50;
    color: white;
    border: none;
    padding: 12px 32px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
    margin-top: 15px;
}

.btn-siguiente:hover {
    background: #388e3c;
    transform: scale(1.05);
}

.resultado-final {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: white;
    padding: 60px 40px;
    border-radius: 20px;
    max-width: 600px;
    margin: 40px auto;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.resultado-final h2 {
    font-size: 36px;
    margin-bottom: 20px;
}

.puntuacion-final {
    font-size: 32px;
    font-weight: bold;
    margin-bottom: 40px;
}

.btn-volver,
.btn-reiniciar,
.btn-ranking {
    background: #ff9800;
    color: white;
    border: none;
    padding: 14px 28px;
    margin: 10px;
    border-radius: 8px;
    font-size: 16px;
    font-weight: bold;
    cursor: pointer;
    transition: all 0.3s ease;
}

.btn-volver:hover,
.btn-reiniciar:hover,
.btn-ranking:hover {
    background: #e68900;
    transform: scale(1.05);
}
</style>