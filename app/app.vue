<script setup lang="ts">
  import { ref, onMounted } from 'vue'
  import { useTodos } from '~/composables/useTodos'

  const { todos, loadTodos, addTodo, toggleTodo, deleteTodo, editTodo, stats } = useTodos()

  const newTodoText = ref('')

  onMounted(() => {
    loadTodos()
  })

  const addNewTodo = () => {
    if (newTodoText.value.trim()) {
      addTodo(newTodoText.value)
      newTodoText.value = ''
    }
  }
</script>

<template>
  <div class="min-h-screen bg-blue-50">
    <header class="bg-blue-50 backdrop-blur-sm py-8 px-4 text-center">
      <h1 class="text-5xl font-bold text-gray-900 drop-shadow-lg">My Todo List</h1>
    </header>

    <main class="max-w-2xl mx-auto py-8 px-4">
      <div class="grid grid-cols-3 gap-4 mb-8">
        <div class="bg-white/95 backdrop-blur rounded-xl p-4 transition-shadow">
          <p class="text-gray-600 text-sm font-semibold mb-1">Total</p>
          <p class="text-3xl font-bold text-gray-600">{{ stats.total }}</p>
        </div>
        <div class="bg-white/95 backdrop-blur rounded-xl p-4 transition-shadow">
          <p class="text-gray-600 text-sm font-semibold mb-1">Selesai</p>
          <p class="text-3xl font-bold text-gray-600">{{ stats.completed }}</p>
        </div>
        <div class="bg-white/95 backdrop-blur rounded-xl p-4 transition-shadow">
          <p class="text-gray-600 text-sm font-semibold mb-1">Tersisa</p>
          <p class="text-3xl font-bold text-gray-600">{{ stats.remaining }}</p>
        </div>
      </div>
      <div class="flex gap-3 mb-8">
        <input v-model="newTodoText" @keyup.enter="addNewTodo" placeholder="Add a new todo"
          class="flex-1 px-4 py-3 rounded-2xl border-2 border-white bg-white/95 text-gray-800 placeholder-gray-400 focus:outline-none focus:border-blue-500 transition-colors"
        />
        <button @click="addNewTodo" class="px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white font-semibold rounded-full">
          Add
        </button>
      </div>
      <div class="bg-white/95 backdrop-blur rounded-3xl shadow-lg p-6">
        <div v-if="todos.length === 0" class="text-center py-12">
          <p class="text-gray-400 text-lg">Masih Kosong Cuyy</p>
        </div>
        <div v-else class="space-y-3">
          <TodoItem v-for="todo in todos" :key="todo.id" :todo="todo" @toggle="toggleTodo" @delete="deleteTodo" @edit="editTodo"/>
        </div>
      </div>
    </main>
  </div>
</template>
