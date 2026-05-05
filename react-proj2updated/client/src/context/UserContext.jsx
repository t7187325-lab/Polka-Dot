import { createContext, useState} from "react";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("currentUser")) || null
  );

  const login = (userData) => {
    setUser(userData);
    localStorage.setItem(
      "currentUser",
      JSON.stringify({
        username: userData.username, 
        id: userData.id,
        name:userData.name||null,
        email: userData.email||null,
        phone: userData.phone || null,
        address: userData.address.street || null
      })
    );
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("currentUser");
  };

  return (
    <UserContext.Provider value={{ user, setUser, login, logout }}>
      {children}
    </UserContext.Provider>
  );
}
