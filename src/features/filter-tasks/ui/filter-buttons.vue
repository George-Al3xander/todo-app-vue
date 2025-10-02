<script setup lang="ts">
import type { TaskFilter } from "@/entities/task";

const filters: TaskFilter[] = ["all", "todo", "done"];

const props = defineProps<{
    currentFilter: TaskFilter;
}>();

const emits = defineEmits<{
    setFilter: [type: TaskFilter];
}>();
</script>

<template>
    <div>
        <button
            v-for="filter in filters"
            :key="`filter-btn-${filter}`"
            class="secondary"
            :class="{ contrast: filter === props.currentFilter }"
            @click="emits('setFilter', filter)"
        >
            {{ filter }}
        </button>
    </div>
</template>

<style scoped>
div {
    display: flex;
    gap: 0.5rem;
    margin-bottom: 1rem;
}
button {
    text-transform: capitalize;
}
</style>
