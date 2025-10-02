import { mount } from "@vue/test-utils";

import { createPinia, setActivePinia } from "pinia";
import { beforeEach, describe, expect, it } from "vitest";

import HomePage from "../home-page.vue";

describe("HomePage", () => {
    beforeEach(() => {
        setActivePinia(createPinia());
    });
    it("mounts renders properly", () => {
        const wrapper = mount(HomePage);
        expect(wrapper.text()).toContain("Todo App");
    });
});
