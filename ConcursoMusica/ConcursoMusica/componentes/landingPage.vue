<template>
    <div class="landingPage">
        <div class="bienvenida" v-if="usuario">
            <p>¡Bienvenido, <strong>{{ usuario.nombre }}</strong>!</p>
        </div>
        <h1 class="titulo">¿Cuanto sabes de música?</h1>
        <div class="introduccion">
            <p>Crees que eres un experto de la música? Pon a prueba tus habilidades en este concurso, escucha fragmentos
                de 5 segundos y adivina la cancion correcta entre 4 opciones. Tu puntuacion quedara guardada y podras
                salir en nuestro ranking!</p>
            <p><strong>A darlo todo!</strong></p>
        </div>
        <div class="botones-container">
            <button class="comenzar" @click="goToRegister">▶︎ Comenzar a Jugar</button>
            <button class="btnranking" @click="goToRanking">🎖 Ranking</button>
        </div>
    </div>
    <div class="funcionamiento">
        <h2 class="tituloFuncionamiento">¿Cómo funciona?</h2>
        <p class="frase">Este juego te tendra entretenido y ni te daras cuenta!</p>

        <div class="cuadrados-container">
            <div class="cuadrado">
                <div class="icono">🎵</div>
                <h3>Escucha</h3>
                <p>Fragmentos de 5 segundos de canciones populares</p>
            </div>
            <div class="cuadrado">
                <div class="icono">🎯</div>
                <h3>Adivina</h3>
                <p>Elige la respuesta correcta entre 4 opciones</p>
            </div>
            <div class="cuadrado">
                <div class="icono">🏆</div>
                <h3>Compite</h3>
                <p>Consigue la mejor puntuación y aparece en el ranking</p>
            </div>
        </div>
    </div>
    <div class="puntos">
        <div class="estadisticas-container">
            <div class="cuadrado-estadistica">
                <div class="numero">10</div>
                <p class="descripcion">Preguntas por partida</p>
            </div>
            <div class="cuadrado-estadistica">
                <div class="numero">100</div>
                <p class="descripcion">Puntos máximo</p>
            </div>
            <div class="cuadrado-estadistica">
                <div class="numero">5s</div>
                <p class="descripcion">Por canción</p>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const usuario = ref(null)

const goToRegister = () => {
    const userData = localStorage.getItem('usuario')
    if (userData) {
        // Si ya hay usuario registrado, ir directamente al concurso
        router.push('/concurso')
    } else {
        router.push('/register')
    }
}

const goToRanking = () => {
    router.push('/ranking')
}

onMounted(() => {
    const userData = localStorage.getItem('usuario')
    if (userData) {
        usuario.value = JSON.parse(userData)
    }

    // No eliminar el usuario al recargar/abrir la página para mantener sesión
    // Si quieres que el usuario se cierre sesión explícitamente, gestiona eso
    // desde un botón de logout en lugar de 'beforeunload'.
})
</script>

<style scoped>
.bienvenida {
    background-color: rgba(255, 255, 255, 0.9);
    padding: 15px 25px;
    border-radius: 10px;
    margin: 0 auto 20px auto; 
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    width: 300px;
}

.bienvenida p {
    margin: 0;
    color: #333;
    font-size: 18px;
}

.puntos{
    height: 200px;
    background-color: #FFDBFF;
    display: flex;
    align-items: center;
    justify-content: center;
    border-top: solid 2px black;
}

.estadisticas-container {
    display: flex;
    justify-content: center;
    gap: 50px;
    max-width: 800px;
    width: 100%;
    flex-wrap: wrap;
}

.cuadrado-estadistica {
    background-color: rgba(255, 255, 255, 0.8);
    border-radius: 15px;
    padding: 25px 20px;
    width: 180px;
    text-align: center;
    box-shadow: 0 3px 15px rgba(0, 0, 0, 0.1);
    transition: transform 0.3s ease;
    cursor: pointer;
}

.cuadrado-estadistica:hover {
    transform: scale(1.05);
}

.numero {
    font-size: 48px;
    font-weight: bold;
    margin-bottom: 10px;
    line-height: 1;
}

.descripcion {
    font-size: 14px;
    color: #333;
    margin: 0;
    font-weight: 500;
}
.frase {
    color: rgb(44, 44, 44);
    text-align: center;
    padding: 10px;
}

.cuadrados-container {
    display: flex;
    justify-content: center;
    gap: 30px;
    margin: 40px auto;
    max-width: 900px;
    flex-wrap: wrap;
}

.cuadrado {
    border-radius: 20px;
    padding: 30px 20px;
    width: 250px;
    min-height: 200px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
    text-align: center;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    border: 2px solid transparent;
    transition: transform 0.3s ease;
    cursor: pointer;
}

.cuadrado:hover {
    transform: scale(1.05);
}

.icono {
    font-size: 50px;
    margin-bottom: 15px;
}

.cuadrado h3 {
    color: #333;
    font-size: 22px;
    font-weight: bold;
    margin: 10px 0;
}

.cuadrado p {
    color: #666;
    font-size: 14px;
    line-height: 1.5;
    margin: 0;
}

.funcionamiento {
    margin-bottom: 50px;
    border-top: solid 2px black;
}

.tituloFuncionamiento {
    text-align: center;
    margin-top: 50px;
}

.comenzar {
    margin-top: 15px;
    padding: 10px;
    margin-right: 50px;
    background-color: purple;
    text-decoration: none;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 15px;
    transition: all 0.3s ease;
    font-weight: 500;
    display: inline-block;
    color: white;
    cursor: pointer;
}

.comenzar:hover {
    background-color: rgb(181, 109, 248);
    border-color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.btnranking {
    margin-top: 15px;
    padding: 10px;
    margin-right: 50px;
    background-color: rgb(255, 153, 0);
    text-decoration: none;
    border: 2px solid rgba(255, 255, 255, 0.3);
    border-radius: 15px;
    transition: all 0.3s ease;
    font-weight: 500;
    display: inline-block;
    color: white;
    cursor: pointer;
}

.btnranking:hover {
    background-color: rgba(255, 136, 0, 0.781);
    border-color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
}

.landingPage {
    padding: 40px 20px;
    text-align: center;
    background-color: rgb(255, 219, 255);
    height: 450px;
}

.titulo {
    font-size: 45px;
    color: #333;
    margin-bottom: 20px;
    font-weight: bold;
}

.introduccion {
    margin-top: 30px;
    max-width: 600px;
    text-align: center;
    margin: 30px auto 0 auto;
    font-size: 18px;
    line-height: 1.6;
    padding: 25px;
    background-color: rgba(255, 255, 255, 0.3);
    border-radius: 15px;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
    color: #333;
}
</style>