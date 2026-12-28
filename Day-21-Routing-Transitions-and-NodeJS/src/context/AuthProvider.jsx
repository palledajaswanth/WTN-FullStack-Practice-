import { useState } from "react";
import AuthContext from "./AuthContext";

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    function login(username, password) {
        if (
            username === "student" &&
            password === "student123"
        ) {
            setUser({
                username: username,
                role: "Student"
            });

            return true;
        }

        return false;
    }

    function logout() {
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{
                user,
                isAuthenticated: user !== null,
                login,
                logout
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;