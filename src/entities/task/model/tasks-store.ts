import { computed, ref } from "vue";

import { defineStore } from "pinia";

import type { Task, TaskFilter } from "@/shared/model";

export const useTasksStore = defineStore(
    "tasksStore",
    () => {
        const tasks = ref<Task[]>([]);
        const filter = ref<TaskFilter>("all");

        const addTask = (title: string) => {
            tasks.value.push({
                id: crypto.randomUUID(),
                title: title,
                done: false,
            });
        };

        const toggleTaskDone = (id: string) => {
            const task = tasks.value.find((task) => task.id === id);
            if (task) {
                task.done = !task.done;
            }
        };

        const removeTask = (id: string) => {
            const index = tasks.value.findIndex((task) => task.id === id);
            if (index >= 0) {
                tasks.value.splice(index, 1);
            }
        };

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

        const setFilter = (f: TaskFilter) => {
            filter.value = f;
        };

        return {
            tasks,
            addTask,
            removeTask,
            toggleTaskDone,
            filter,
            filteredTasks,
            setFilter,
        };
    },
    {
        persist: true,
    },
);
