<script setup lang="ts">
import { ref, watch } from 'vue'
import type { Todo } from '~/composables/useTodos'

const props = defineProps<{
  todo: Todo
}>()

const emit = defineEmits<{
  toggle: [id: string]
  delete: [id: string]
  edit: [id: string, text: string]
}>()

const isEditing = ref(false)
const editText = ref('')

watch(() => isEditing.value, (newVal) => {
  if (newVal) {
    editText.value = props.todo.text
  }
})

const saveEdit = () => {
  if (editText.value.trim()) {
    emit('edit', props.todo.id, editText.value)
  }
  isEditing.value = false
}
</script>

<template>
  <div class="flex items-center gap-3 p-4 bg-white border-l-4 rounded-2xl shadow-md hover:shadow-lg transition-all border-l-blue-500">
    <input
      type="checkbox"
      :checked="todo.completed"
      @change="$emit('toggle', todo.id)"
      class="w-5 h-5 rounded cursor-pointer accent-blue-500"
    />

    <div v-if="!isEditing" @click="isEditing = true" class="flex-1 cursor-pointer">
      <p
        class="text-gray-800 font-medium transition-all"
      >
        {{ todo.text }}
      </p>
    </div>

    <input
      v-else
      v-model="editText"
      @blur="saveEdit"
      @keyup.enter="saveEdit"
      @keyup.escape="isEditing = false"
      class="flex-1 px-3 py-2 border-2 border-blue-500 rounded-lg text-gray-800 focus:outline-none focus:border-blue-600"
      autofocus
    />

    <div class="flex gap-2">
      <button
        @click="isEditing = true"
        v-if="!isEditing"
        class="px-3 py-2 bg-red-600 hover:bg-red-700 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        Edit
      </button>
      <button
        @click="$emit('delete', todo.id)"
        class="px-3 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm font-semibold rounded-lg transition-colors"
      >
        Delete
      </button>
    </div>
  </div>
</template>
