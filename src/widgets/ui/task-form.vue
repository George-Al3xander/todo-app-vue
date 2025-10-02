<script setup lang="ts">
import { computed, ref } from "vue";

import { type TaskFilter, TaskItem } from "@/entities/task";
import { FilterButtons } from "@/features/filter-tasks";
import type { Task } from "@/shared/model";

const TASK_MINIMUM_LENGTH = 5;

const tasks = ref<Task[]>([]);
const newTask = ref("");
const isValid = ref(true);
const addNewTask = () => {
    if (isValid.value) {
        tasks.value.push({
            id: crypto.randomUUID(),
            title: newTask.value,
            done: false,
        });
        newTask.value = "";
        isValid.value = false;
    }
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
    <form @submit.prevent="addNewTask">
        <fieldset>
            <input
                v-model="newTask"
                :aria-invalid="!isValid"
                @input="isValid = newTask.length >= TASK_MINIMUM_LENGTH"
                type="text"
                name="task-input"
                placeholder="Enter task..."
                aria-describedby="invalid-helper"
            />
            <Transition>
                <small id="invalid-helper" v-if="!isValid"
                    >The task must be at least
                    {{ TASK_MINIMUM_LENGTH }} characters long.</small
                >
            </Transition>
            <button type="submit" :disabled="!isValid">Add</button>
        </fieldset>
    </form>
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

<style scoped>
.v-enter-active,
.v-leave-active {
    transition: opacity 0.5s ease;
}
.v-enter-from,
.v-leave-to {
    opacity: 0;
}
</style>
