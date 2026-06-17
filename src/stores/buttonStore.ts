import { defineStore } from "pinia";
import { ref } from "vue";
export const useButtonStore = defineStore("buttonStore", () => {
  const buttonStatus = ref<Record<string, Record<string, string | boolean>>>(
    {},
  );

  const updateButtons = (
    key: string,
    name: string,
    isDisabled: boolean,
  ): void => {
    buttonStatus.value[key] = { name, isDisabled };
  };

  return { buttonStatus, updateButtons };
});
