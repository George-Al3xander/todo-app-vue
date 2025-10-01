<script setup lang="ts">
import { ref } from "vue";

import { TaskItem } from "@/entities/task";
import type { Task } from "@/shared/model";

const TASK_MINIMUM_LENGTH = 5;

const tasks = ref<Task[]>([]);
const newTask = ref("");
const isValid = ref(true);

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
    <TaskItem
        v-for="task in tasks"
        :key="`task-item-${task.id}`"
        v-bind="task"
        @toggleDone="toggleDone"
        @handleRemove="handleRemove"
    />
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
