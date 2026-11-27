
import API from "./api";

export const adminLogin = (data) =>
  API.post("/auth/login", data);

export const getAdminProfile = () =>
  API.get("/auth/profile");
