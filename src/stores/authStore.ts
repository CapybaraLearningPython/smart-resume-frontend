import { computed, ref } from "vue";
import { defineStore } from "pinia";
import type { StaffMember } from "@/request/interfaces/staffInterfaces";

const USER_KEY = "USER_KEY";
const ACCESS_TOKEN_KEY = "ACCESS_TOKEN";
const REFRESH_TOKEN_KEY = "REFRESH_TOKEN";

export const useAuthStore = defineStore("authStore", () => {
  const user = ref<null | StaffMember>(
    localStorage.getItem(USER_KEY)
      ? JSON.parse(localStorage.getItem(USER_KEY)!)
      : null,
  );

  const accessToken = ref<null | string>(
    localStorage.getItem(ACCESS_TOKEN_KEY),
  );

  const refreshToken = ref<null | string>(
    localStorage.getItem(REFRESH_TOKEN_KEY),
  );

  const isAuthenticated = computed(() => {
    return !!accessToken.value;
  });

  const setUser = (user_: StaffMember) => {
    user.value = user_;
    localStorage.setItem(USER_KEY, JSON.stringify(user_));
  };

  const setAccessToken = (token: string) => {
    accessToken.value = token;
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  };

  const setRefreshToken = (token: string) => {
    refreshToken.value = token;
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  };

  const clear = () => {
    user.value = null;
    accessToken.value = null;
    refreshToken.value = null;
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    localStorage.removeItem(REFRESH_TOKEN_KEY);
  };

  return {
    user,
    accessToken,
    refreshToken,
    isAuthenticated,
    setUser,
    setAccessToken,
    setRefreshToken,
    clear,
  };
});
