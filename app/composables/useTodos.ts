import { ref, computed } from 'vue'

export interface Todo {
  id: string
  text: string
  completed: boolean
  createdAt: number
}

export const useTodos = () => {
  const todos = ref<Todo[]>([])
  const STORAGE_KEY = 'todos'

  // Load todos from localStorage on mount
  const loadTodos = () => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        try {
          todos.value = JSON.parse(stored)
        } catch (e) {
          console.error('Failed to load todos:', e)
        }
      }
    }
  }

  // Save todos to localStorage
  const saveTodos = () => {
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(todos.value))
    }
  }

  // Add new todo
  const addTodo = (text: string) => {
    const newTodo: Todo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      createdAt: Date.now()
    }
    todos.value.push(newTodo)
    saveTodos()
  }

  // Toggle todo completion
  const toggleTodo = (id: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.completed = !todo.completed
      saveTodos()
    }
  }

  // Delete todo
  const deleteTodo = (id: string) => {
    todos.value = todos.value.filter(t => t.id !== id)
    saveTodos()
  }

  // Edit todo
  const editTodo = (id: string, newText: string) => {
    const todo = todos.value.find(t => t.id === id)
    if (todo) {
      todo.text = newText.trim()
      saveTodos()
    }
  }

  // Get stats
  const stats = computed(() => ({
    total: todos.value.length,
    completed: todos.value.filter(t => t.completed).length,
    remaining: todos.value.filter(t => !t.completed).length
  }))

  return {
    todos,
    loadTodos,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    stats
  }
}
