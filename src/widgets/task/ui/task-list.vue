<script setup lang="ts">
import { computed, ref } from "vue";

import { FilterButtons } from "@/features/filter-tasks";
import { NewTaskForm } from "@/features/new-task-form";

import { type TaskFilter, TaskItem } from "@/entities/task";

import type { Task } from "@/shared/model";

const tasks = ref<Task[]>([]);
const addNewTask = (title: string) => {
    tasks.value.push({
        id: crypto.randomUUID(),
        title: title,
        done: false,
    });
};
const toggleDone = (id: string) => {
    const task = tasks.value.find((task) => task.id === id);
    if (task) {
        task.done = !task.done;
    }
};
const handleRemove = (id: string) => {
    const index = tasks.value.findIndex((task) => task.id === id);
    if (index >= 0) {
        tasks.value.splice(index, 1);
    }
};

const filter = ref<TaskFilter>("all");
const filteredTasks = computed<Task[]>(() => {
    switch (filter.value) {
        case "todo":
            return tasks.value.filter((t) => !t.done);
        case "done":
            return tasks.value.filter((t) => t.done);
        default:
            return tasks.value;
    }
});
const changeFilter = (f: TaskFilter) => {
    filter.value = f;
};
</script>

<template>
    <NewTaskForm @add-new-task="addNewTask" />
    <h3 v-if="!tasks.length">Add a task to get started.</h3>
    <FilterButtons v-else :current-filter="filter" @set-filter="changeFilter" />
    <template v-if="filteredTasks.length">
        <TaskItem
            v-for="task in filteredTasks"
            :key="`task-item-${task.id}`"
            v-bind="task"
            @toggle-done="toggleDone"
            @handle-remove="handleRemove"
        />
    </template>
    <p v-else>There are no tasks in the '{{ filter }}' category.</p>
</template>

<style scoped></style>
