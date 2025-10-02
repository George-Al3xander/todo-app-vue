<script setup lang="ts">
import { ref } from "vue";

const TASK_MINIMUM_LENGTH = 5;
const newTask = ref("");
const isValid = ref(true);

const emits = defineEmits<{
    addNewTask: [newTask: string];
}>();

const addNewTask = () => {
    if (isValid.value) {
        emits("addNewTask", newTask.value.trim());
        newTask.value = "";
        isValid.value = false;
    }
};
</script>

<template>
    <form @submit.prevent="addNewTask">
        <input
            v-model="newTask"
            :aria-invalid="!isValid"
            @input="isValid = newTask.trim().length >= TASK_MINIMUM_LENGTH"
            type="text"
            name="task-input"
            placeholder="Enter task..."
            aria-describedby="invalid-helper"
        />
        <Transition>
            <small id="invalid-helper" v-if="!isValid"
                >The task must be at least {{ TASK_MINIMUM_LENGTH }} characters
                long.</small
            >
        </Transition>
        <button type="submit" :disabled="!isValid">Add</button>
    </form>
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
form {
    margin-bottom: 1rem;
    display: grid;
    grid-template-areas: "input" "small" "button";
    gap: 0.5rem;
}
input {
    grid-area: input;
}
button {
    grid-area: button;
}
small {
    grid-area: small;
}

@media (min-width: 768px) {
    form {
        grid-template-areas: "input input" "small button";
    }
    button {
        width: 5rem;
        justify-self: flex-end;
    }
}
</style>
