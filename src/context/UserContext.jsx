"use client";
// src/context/UserContext.js
import { createContext, useState, useContext, useEffect } from "react";
import { db } from "@/lib/firebase";
import { ref, get } from "firebase/database";

export const UserContext = createContext();

export function UserProvider({ children }) {
  const [personalInfo, setPersonalInfo] = useState({
    name: "Then Raja M",
    title: "Full Stack Developer & AI-Integrated Engineer",
    github: "https://github.com/Thenraja01",
    linkedin: "https://linkedin.com/in/thenraja-m",
    resume: "/Then_Raja_Resume.docx",
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setLoading(true);
        const dbRef = ref(db, "/");
        const snap = await get(dbRef);

        if (snap.exists()) {
          const data = snap.val();
          if (data.personalInfo) setPersonalInfo(data.personalInfo);
          setError(null);
        }
      } catch (err) {
        console.error("Firebase fetch error:", err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
  }, []);

  return (
    <UserContext.Provider value={{ personalInfo, loading, error }}>
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser must be used within a UserProvider");
  }
  return context;
};