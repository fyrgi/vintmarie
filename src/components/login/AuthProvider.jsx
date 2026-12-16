import { useMemo, useState } from "react";
import { AuthContext } from "./AuthContext";
import { readStorageItemWithMigration } from "../../utils/storageMigration";

const USERS_KEY = "vintmarie_users";
const USER_KEY = "vintmarie_user";
const LEGACY_USERS_KEY = "vitmarie_users";
const LEGACY_USER_KEY = "vitmarie_user";

function readUsers() {
  try {
    const saved = readStorageItemWithMigration(USERS_KEY, LEGACY_USERS_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
}

function saveUsers(users) {
  localStorage.setItem(USERS_KEY, JSON.stringify(users));
}

function readLoggedInUser() {
  try {
    const saved = readStorageItemWithMigration(USER_KEY, LEGACY_USER_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

export default function AuthProvider({ children }) {

  const [user, setUser] = useState(readLoggedInUser);

  const value = useMemo(() => {

    function register(userName, userPassword) {
      const name = userName.trim();

      if (!name || !userPassword) {
        return { success: false, message: "Please enter both a username and a password." };
      }

      const users = readUsers();

      const nameTaken = users.some(
        (existing) => existing.userName.toLowerCase() === name.toLowerCase()
      );
      if (nameTaken) {
        return { success: false, message: "That username is already taken." };
      }

      saveUsers([...users, { userName: name, userPassword }]);
      return { success: true };
    }

    function login(userName, userPassword) {
      const name = userName.trim();
      const users = readUsers();

      const match = users.find(
        (existing) =>
          existing.userName.toLowerCase() === name.toLowerCase() &&
          existing.userPassword === userPassword
      );

      if (!match) {

        return { success: false, message: "Wrong username or password." };
      }

      const loggedInUser = { userName: match.userName };
      localStorage.setItem(USER_KEY, JSON.stringify(loggedInUser));
      setUser(loggedInUser);
      return { success: true };
    }

    function logout() {
      localStorage.removeItem(USER_KEY);
      setUser(null);
    }

    return {
      user, 
      isLoggedIn: user !== null, 
      register,
      login,
      logout,
    };
  }, [user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
