import { createContext, useContext, useState, useEffect, ReactNode } from "react";

interface User {
  username: string;
  exam: string;
}

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string, exam?: string) => boolean;
  signup: (username: string, password: string, exam: string) => boolean;
  logout: () => void;
  updateExam: (exam: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("prepquix_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (username: string, password: string, exam?: string): boolean => {
    // Mock login - check if user exists in localStorage
    const users = JSON.parse(localStorage.getItem("prepquix_users") || "{}");
    if (users[username] && users[username].password === password) {
      const userData = { username, exam: exam || users[username].exam };
      setUser(userData);
      localStorage.setItem("prepquix_user", JSON.stringify(userData));
      return true;
    }
    return false;
  };

  const signup = (username: string, password: string, exam: string): boolean => {
    const users = JSON.parse(localStorage.getItem("prepquix_users") || "{}");
    if (users[username]) {
      return false; // User already exists
    }
    users[username] = { password, exam };
    localStorage.setItem("prepquix_users", JSON.stringify(users));
    const userData = { username, exam };
    setUser(userData);
    localStorage.setItem("prepquix_user", JSON.stringify(userData));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("prepquix_user");
  };

  const updateExam = (exam: string) => {
    if (user) {
      const updatedUser = { ...user, exam };
      setUser(updatedUser);
      localStorage.setItem("prepquix_user", JSON.stringify(updatedUser));
      
      // Update in users list
      const users = JSON.parse(localStorage.getItem("prepquix_users") || "{}");
      if (users[user.username]) {
        users[user.username].exam = exam;
        localStorage.setItem("prepquix_users", JSON.stringify(users));
      }
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateExam }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
