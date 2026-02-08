import React, { useState } from "react";
import LoginForm from "../components/LoginForm.jsx";
import SignupForm from "../components/SignupForm.jsx";

export const AuthPage = () => {
    const [mode, setMode] = useState("login"); // default mode

    return (
        <div className="w-full lg:w-1/2 bg-gray-700 flex items-center justify-center">
            {mode === "login" ? (
                <LoginForm switchToSignup={() => setMode("signup")} />
            ) : (
                <SignupForm switchToLogin={() => setMode("login")} />
            )}
        </div>
    );
};

