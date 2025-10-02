<script setup lang="ts">
import { TaskList } from "@/widgets/task";
</script>

<template>
    <main>
        <h1>Todo App</h1>
        <TaskList />
    </main>
</template>

<style scoped>
main {
    padding-block: 2rem;
    width: min(90%, 40rem);
    margin-inline: auto;
}
</style>
