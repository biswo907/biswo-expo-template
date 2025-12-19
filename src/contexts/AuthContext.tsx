import { useRouter, useSegments } from "expo-router";
import { createContext, useContext, useEffect, useState } from "react";
import { storage, STORAGE_KEYS } from "../utils/auth-storage";

// Define the shape of your User object based on pre_store
interface UserData {
  email: string;
  userId: string;
  role: string; // restricted to specific strings
}

interface AuthContextType {
  user: UserData | null;
  isLoading: boolean;
  // Updated login signature to accept the object and token
  login: (userData: UserData, token: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<UserData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  const router = useRouter();
  const segments = useSegments();

  // 1️⃣ Load user from storage on startup
  useEffect(() => {
    const loadUser = async () => {
      try {
        const storedUser = await storage.get(STORAGE_KEYS.USER_PROFILE);
        if (storedUser) setUser(storedUser);
        console.log("User loaded:", storedUser);
      } catch (e) {
        console.error("Failed to load user", e);
      } finally {
        setIsLoading(false);
      }
    };
    loadUser();
  }, []);

  // 2️⃣ Handle routing (Role Based)
  useEffect(() => {
    if (isLoading) return;

    const currentRoute = segments.join("/");
    // ⛔ DO NOT redirect while on splash ("/")
    const onSplash = currentRoute === "" || currentRoute === "/";
    if (onSplash) return;

    const inAuthGroup = segments[0] === "(auth)";

    // Case A: Not logged in → Force to Login
    if (!user && !inAuthGroup) {
      router.replace("/(auth)");
      return;
    }

    // Case B: Logged in & trying to access Login → Redirect based on ROLE
    if (user && inAuthGroup) {
      // if (user.role === "user") {
      //   router.replace("/(fielduser)"); // Redirect to Admin folder
      // } else {
      //   router.replace("/(storekeeper)"); // Redirect to User folder
      // }
      router.replace("/(protected)"); // Redirect to User folder
    }

    // Optional: Case C - Prevent User from accessing Admin routes manually
    // if (user && user.role !== 'admin' && segments[0] === '(admin)') {
    //    router.replace("/(user)");
    // }
  }, [user, isLoading, segments]);

  // 3️⃣ Login Implementation
  const login = async (userData: UserData, token: string) => {
    // Update State
    setUser(userData);
    console.log("User Data.......", userData);

    // Save to Storage

    await storage.set(STORAGE_KEYS.USER_PROFILE, userData);
    await storage.set(STORAGE_KEYS.ACCESS_TOKEN, token);

    // Note: The useEffect above detects the 'user' state change
    // and handles the navigation automatically.
  };

  // 4️⃣ Logout Implementation
  const logout = async () => {
    setUser(null);
    await storage.remove(STORAGE_KEYS.USER_PROFILE);
    await storage.remove(STORAGE_KEYS.ACCESS_TOKEN);

    router.replace("/(auth)");
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
