import { computed } from "vue";
import { defineStore } from "pinia";
import type { StaffMember } from "@/request/interfaces/staffInterfaces";

const USER_KEY = "USER_KEY";
const ACCESS_TOKEN_KEY = "ACCESS_TOKEN";
const REFRESH_TOKEN_KEY = "REFRESH_TOKEN";

export const useAuthStore = defineStore("authStore", () => {
  const user = computed(() => {
    let userStored = localStorage.getItem(USER_KEY);
    if (userStored) {
      return JSON.parse(userStored!);
    } else {
      return null;
    }
  });

  const accessToken = computed(() => {
    let accessTokenStored = localStorage.getItem(ACCESS_TOKEN_KEY);
    if (accessTokenStored) {
      return JSON.parse(accessTokenStored!);
    } else {
      return null;
    }
  });

  const refreshToken = computed(() => {
    let refreshTokenStored = localStorage.getItem(REFRESH_TOKEN_KEY);
    if (refreshToken) {
      return JSON.parse(refreshTokenStored!);
    } else {
      return null;
    }
  });

  const isAuthenticated = computed(() => {
    return !!localStorage.getItem(ACCESS_TOKEN_KEY);
  });

  const setUser = (user_: StaffMember) => {
    localStorage.setItem(USER_KEY, JSON.stringify(user_));
  };

  const setAccessToken = (token: string) => {
    localStorage.setItem(ACCESS_TOKEN_KEY, token);
  };

  const setRefreshToken = (token: string) => {
    localStorage.setItem(REFRESH_TOKEN_KEY, token);
  };

  const clear = () => {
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
