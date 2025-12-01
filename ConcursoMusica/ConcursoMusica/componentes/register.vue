<template>
  <div class="register-container">
    <div class="register-box">
      <h1 class="titulo">🎵 Concurso Musical</h1>
      <p class="subtitulo">¡Regístrate para comenzar el desafío!</p>
      
      <form @submit.prevent="goToConcurso" class="register-form">
        <div class="input-group">
          <label for="nombre">Nombre de usuario:</label>
          <input type="text" id="nombre" v-model="nombreUsuario" placeholder="Ingresa tu nombre" required/>
        </div>
        
        <div class="input-group">
          <label for="email">Email (opcional):</label>
          <input type="email" id="email" v-model="email" placeholder="tu@email.com"/>
        </div>
        <button type="submit" class="btn-comenzar" :disabled="!nombreUsuario">
          🎮 Comenzar el Juego
        </button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const nombreUsuario = ref('')
const email = ref('')

const goToConcurso = () => {
  if (nombreUsuario.value) {
    localStorage.setItem('usuario', JSON.stringify({
      nombre: nombreUsuario.value,
      email: email.value
    }))
    
    router.push('/concurso')
  }
}
</script>

<style scoped>
.register-container {
  min-height: 84vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
}

.register-box {
  background: white;
  padding: 40px;
  border-radius: 20px;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
  width: 100%;
  max-width: 400px;
  text-align: center;
}

.titulo {
  color: #333;
  font-size: 32px;
  margin-bottom: 10px;
  font-weight: bold;
}

.subtitulo {
  color: #666;
  font-size: 16px;
  margin-bottom: 30px;
}

.register-form {
  text-align: left;
}

.input-group {
  margin-bottom: 20px;
}

.input-group label {
  display: block;
  margin-bottom: 5px;
  color: #333;
  font-weight: 500;
}

.input-group input {
  width: 100%;
  padding: 12px 15px;
  border: 2px solid #e1e5e9;
  border-radius: 10px;
  font-size: 16px;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.input-group input:focus {
  outline: none;
  border-color: #667eea;
}

.btn-comenzar {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 10px;
  font-size: 16px;
  font-weight: bold;
  cursor: pointer;
  transition: transform 0.3s ease;
  margin-top: 10px;
}

.btn-comenzar:hover:not(:disabled) {
  transform: translateY(-2px);
}

.btn-comenzar:disabled {
  background: #ccc;
  cursor: not-allowed;
}
</style>