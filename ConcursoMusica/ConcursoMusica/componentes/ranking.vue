<template>
    <div class="introducción">
        <p>Ranking de Participantes 🏅</p>
    </div>
    <div class="ranking-container">
        <div v-if="rankingStore.top10.length > 0" class="ranking-content">
            <table class="ranking-table">
                <thead>
                    <tr>
                        <th>Posición</th>
                        <th>Usuario</th>
                        <th>Puntuación</th>
                        <th>Fecha</th>
                        <th>Hora</th>
                    </tr>
                </thead>
                <tbody>
                    <tr v-for="(partida, index) in rankingStore.top10" :key="partida.id" :class="getPosicionClass(index)">
                        <td class="posicion">
                            <span v-if="index === 0" class="medalla">🥇</span>
                            <span v-else-if="index === 1" class="medalla">🥈</span>
                            <span v-else-if="index === 2" class="medalla">🥉</span>
                            <span v-else class="numero">{{ index + 1 }}</span>
                        </td>
                        <td class="usuario">{{ partida.usuario }}</td>
                        <td class="puntuacion">{{ partida.puntuacion }}/100</td>
                        <td class="fecha">{{ partida.fecha }}</td>
                        <td class="hora">{{ partida.hora }}</td>
                    </tr>
                </tbody>
            </table>
        </div>
        <div v-else class="vacio">
            <p>Aún no hay partidas jugadas. ¡Completa el concurso para aparecer en el ranking!</p>
        </div>
    </div>
</template>

<script setup>
import { useRankingStore } from '../src/stores/ranking.js'

const rankingStore = useRankingStore()

function getPosicionClass(index) {
    if (index === 0) return 'oro'
    if (index === 1) return 'plata'
    if (index === 2) return 'bronce'
    return ''
}
</script>

<style scoped>
    .introducción {
        display: flex;
        justify-content: center;
        align-items: center;
        height: 60px;
        background-color: rgb(245, 139, 245);
        font-size: 25px;
        width: 330px;
        margin-left: 760px;
        margin-top: 15px;
        margin-bottom: 15px;
        border-radius: 10px;
        color: white;
    }

    .ranking-container {
        max-width: 1000px;
        margin: 30px auto;
        padding: 20px;
    }

    .ranking-content {
        background: white;
        border-radius: 10px;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        overflow: hidden;
    }

    .ranking-table {
        width: 100%;
        border-collapse: collapse;
        font-size: 16px;
    }

    .ranking-table thead {
        background-color: #667eea;
        color: white;
    }

    .ranking-table th {
        padding: 15px;
        text-align: left;
        font-weight: bold;
    }

    .ranking-table td {
        padding: 12px 15px;
        border-bottom: 1px solid #e0e0e0;
    }

    .ranking-table tbody tr {
        transition: background-color 0.3s ease;
    }

    .ranking-table tbody tr:hover {
        background-color: #f9f9f9;
    }

    .ranking-table tbody tr.oro {
        background-color: #fffacd;
    }

    .ranking-table tbody tr.plata {
        background-color: #f0f0f0;
    }

    .ranking-table tbody tr.bronce {
        background-color: #ffe4b5;
    }

    .posicion {
        text-align: center;
        font-weight: bold;
        font-size: 18px;
    }

    .medalla {
        font-size: 24px;
    }

    .numero {
        color: #667eea;
        font-weight: bold;
    }

    .usuario {
        font-weight: 500;
        color: #333;
    }

    .puntuacion {
        font-weight: bold;
        color: #667eea;
    }

    .fecha, .hora {
        color: #666;
        font-size: 14px;
    }
    .vacio {
        text-align: center;
        padding: 40px 20px;
        color: #999;
        font-size: 18px;
    }
</style>