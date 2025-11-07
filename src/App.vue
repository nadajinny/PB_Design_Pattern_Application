<template>
  <div class="app">
    <h1>🧱 Builder + 🪄 Facade + 🧩 Strategy Demo</h1>

    <div class="button-group">
      <button @click="runAll">Run 3 Patterns</button>
      <button @click="clearLogs">Clear</button>
    </div>

    <div class="log-box">
      <pre v-for="(line, index) in logs" :key="index">{{ line }}</pre>
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'
import { runAllPatterns } from './designPatterns/patternDemo'

export default defineComponent({
  name: 'App',
  setup() {
    const logs = ref<string[]>([])

    const pushLog = (msg: string) => {
      logs.value.push(msg)
      console.log(msg) // 콘솔에도 그대로 출력
    }

    const clearLogs = () => {
      logs.value = []
    }

    const runAll = () => {
      clearLogs()
      runAllPatterns(pushLog)
    }

    return { logs, runAll, clearLogs }
  },
})
</script>
<style scoped>
.app {
  text-align: center;
  margin-top: 40px;
  font-family: 'Segoe UI', Roboto, sans-serif;
}

h1 {
  color: #42b983;
  margin-bottom: 20px;
}

.button-group {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-bottom: 20px;
}

button {
  padding: 8px 14px;
  border: none;
  border-radius: 8px;
  background-color: #42b983;
  color: white;
  font-size: 1rem;
  cursor: pointer;
  transition: 0.2s;
}

button:hover {
  background-color: #2f8a63;
}

.log-box {
  text-align: left;
  margin: 0 auto;
  width: 80%;
  max-width: 700px;
  height: 400px;
  overflow-y: auto;
  background: #fff;
  color: #000;
  padding: 1rem;
  border-radius: 8px;
  font-family: monospace;
  box-shadow: inset 0 0 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #ccc;
}
</style>
