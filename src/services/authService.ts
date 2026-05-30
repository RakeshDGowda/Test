import api from "../utils/api-client";
import type { User } from "../types/auth";

import { jwtDecode } from "jwt-decode";
import type { JwtDEtails } from "../types/types";

const tokenName = "token";
// const userRole = "role";

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export const authService = {
  isloggedin: false,
  login: (data: LoginRequest) => {
    api.post<AuthResponse>("/auth/login", data).then((res) => {
      console.log(res.data);
      localStorage.setItem(tokenName, res.data.token);
      // localStorage.setItem(userRole, res.data.user.role);
      console.log(authService.getJwt());
      const url = res.data.user.role == "Child" ? "/" : "/dashboard";
      authService.isloggedin = true;
      window.location.href = url;
    });
  },

  register: (data: FormData) => {
    api
      .post("/auth/register", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      })
      .then((res) => {
        console.log(res.data);
        localStorage.setItem(tokenName, res.data.token);
        // localStorage.setItem(userRole, res.data.user.role);

        const url = res.data.user.role == "Child" ? "/" : "/dashboard";
        authService.isloggedin = true;
        window.location.href = url;
      });
  },

  getToken: () => {
    return localStorage.getItem(tokenName);
  },

  getJwt: (): JwtDEtails | null => {
    const token = authService.getToken();
    if (!token) return null;

    return jwtDecode(token);
  },

  // getROle: () => {
  //   return localStorage.getItem(userRole);
  // },

  logOut: (useNaviaget: any) => {
    localStorage.removeItem(tokenName);
    authService.isloggedin = false;
    // localStorage.removeItem(userRole);
    window.location.href = "/login";
    //useNaviaget("/login", { replace: true });
  },
};
