import { defineStore } from "pinia";
import { ref } from "vue";
export const useButtonStore = defineStore("buttonStore", () => {
  const resumeButtonStatus = ref<
    Record<string, Record<string, string | boolean>>
  >({});

  const updateResumeButtons = (
    resume_id: string,
    name: string,
    isDisabled: boolean,
  ): void => {
    resumeButtonStatus.value[resume_id] = { name, isDisabled };
  };

  return { resumeButtonStatus, updateResumeButtons };
});
