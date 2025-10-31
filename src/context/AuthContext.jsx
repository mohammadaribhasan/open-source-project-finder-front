// src/context/AuthContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { auth, googleProvider, githubProvider, signInWithPopup } from "../firebase/firebase.config";
import {
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    sendPasswordResetEmail,
    signOut,
    onAuthStateChanged,
    updateProfile,
} from "firebase/auth";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    // 🔹 Check current user on reload
    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            if (currentUser) {
                const role = currentUser.email === "aribhasan00@gmail.com" ? "Admin" : "User";
                setUser({ ...currentUser, role });
            } else {
                setUser(null);
            }
            setLoading(false);
        });
        return () => unsubscribe();
    }, []);

    // 🔹 Register new user
    const register = async (email, password, displayName) => {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        if (displayName) await updateProfile(res.user, { displayName });
        const role = res.user.email === "aribhasan00@gmail.com" ? "Admin" : "User";
        setUser({ ...res.user, role });
        return res.user;
    };

    // 🔹 Login with email
    const login = async (email, password) => {
        const res = await signInWithEmailAndPassword(auth, email, password);
        const role = res.user.email === "aribhasan00@gmail.com" ? "Admin" : "User";
        setUser({ ...res.user, role });
        return res.user;
    };

    // 🔹 Google login
    const loginWithGoogle = async () => {
        const res = await signInWithPopup(auth, googleProvider);
        const role = res.user.email === "aribhasan00@gmail.com" ? "Admin" : "User";
        setUser({ ...res.user, role });
        return res.user;
    };

    // 🔹 GitHub login
    const loginWithGithub = async () => {
        const res = await signInWithPopup(auth, githubProvider);
        const role = res.user.email === "aribhasan00@gmail.com" ? "Admin" : "User";
        setUser({ ...res.user, role });
        return res.user;
    };

    // 🔹 Logout
    const logout = async () => {
        await signOut(auth);
        setUser(null);
    };

    // 🔹 Password reset
    const resetPassword = (email) => sendPasswordResetEmail(auth, email);

    return (
        <AuthContext.Provider
            value={{
                user,
                loading,
                register,
                login,
                loginWithGoogle,
                loginWithGithub,
                logout,
                resetPassword,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
