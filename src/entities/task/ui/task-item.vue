<script setup lang="ts">
import type { Task } from "@/shared/model";

const task = defineProps<Task>();

const emits = defineEmits<{
    toggleDone: [id: string];
    handleRemove: [id: string];
}>();
</script>

<template>
    <article>
        <label :for="`task-${task.id}`">
            <input
                :id="`task-${task.id}`"
                :checked="task.done"
                type="checkbox"
                @input="emits('toggleDone', task.id)"
            />
            <span :class="{ done: task.done }">{{ task.title }}</span>
        </label>
        <button class="outline" @click.prevent="emits('handleRemove', task.id)">
            Remove
        </button>
    </article>
</template>

<style scoped>
.done {
    text-decoration: line-through;
}
article {
    display: flex;
    gap: 1rem;
    align-items: center;
    justify-content: space-between;
}
</style>
