<template>
    <header class="header">
        <h1 class="nota">♫</h1>
        <h1 class="titulo">Concurso Musical</h1>
         <ul class="navbar">
            <li class="nav-item"><a class="nav-link" @click="goToLandingPage">Landing Page</a></li>
            <li class="nav-item"><a class="nav-link" @click="goToConcurso">Concurso</a></li>
            <li class="nav-item"><a class="nav-link" @click="goToRanking">Ranking</a></li>
      </ul>
    </header>
</template>

<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()

const goToLandingPage = () => {
    router.push('/')
}

const goToConcurso = () => {
    router.push('/concurso')
}

const goToRanking = () => {
    router.push('/ranking')
}
</script>

<style scoped>
    .header {
        padding: 20px;
        background-color: purple;
        width: 100%;
        margin: 0;
    }
    .nota{
        color: white;
        font-size: 50px;
        margin-left: 20px;
    }
    .navbar{
        list-style: none;
        display: flex;
        gap: 15px;
        margin: 0;
        padding: 0;
    }
    .nav-item {
        margin: 0;
    }
    .nav-link {
        color: white;
        text-decoration: none;
        padding: 10px 20px;
        border: 2px solid rgba(255, 255, 255, 0.3);
        border-radius: 25px;
        background-color: rgba(255, 255, 255, 0.1);
        transition: all 0.3s ease;
        font-weight: 500;
        display: inline-block;
        cursor: pointer;
    }
    .nav-link:hover {
        background-color: rgba(255, 255, 255, 0.2);
        border-color: white;
        transform: translateY(-2px);
        box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
    }
    .titulo {
        color: white;
        margin-left: 750px;
        flex-grow: 1;
    }
    header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        margin: 0;
        padding: 0;
        width: 100%;
    }
</style>
