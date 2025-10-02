<script setup lang="ts">
import { FilterButtons } from "@/features/filter-tasks";
import { NewTaskForm } from "@/features/new-task";

import { TaskItem, useTasksStore } from "@/entities/task";

const tasksStore = useTasksStore();
</script>

<template>
    <NewTaskForm @add-new-task="tasksStore.addTask" />
    <h3 v-if="!tasksStore.tasks.length">Add a task to get started.</h3>
    <FilterButtons
        v-else
        :current-filter="tasksStore.filter"
        @set-filter="tasksStore.setFilter"
    />
    <template v-if="tasksStore.filteredTasks.length">
        <TaskItem
            v-for="task in tasksStore.filteredTasks"
            :key="`task-item-${task.id}`"
            v-bind="task"
            @toggle-done="tasksStore.toggleTaskDone"
            @handle-remove="tasksStore.removeTask"
        />
    </template>
    <p v-else>There are no tasks in the '{{ tasksStore.filter }}' category.</p>
</template>

<style scoped></style>
