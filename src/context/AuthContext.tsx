import { createContext } from "react";

export type User = {
  username: string;
  role: "Admin" | "Editor" | "Viewer";
};

export type AuthContextType = {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
};

export const AuthContext = createContext<AuthContextType | null>(null);