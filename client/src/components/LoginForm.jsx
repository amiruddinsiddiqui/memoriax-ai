import React, { useState } from 'react';
import axios from "axios";
import {useNavigate} from "react-router-dom";

const LoginForm = ({switchToSignup}) => {
    const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [loginDetails, setLoginDetails] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const token = await login();
            localStorage.setItem('jwt', token);
            navigate("/chat-with-memoriax");
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const login = async () => {
        const response = await axios.post(
            "http://localhost:3000/user/login",
            loginDetails
        );
        // console.log(response.data.token);
        return response.data.token;
    };


    return (
        <div className="w-full lg:w-1/2 bg-gray-700 flex items-center justify-center">
            <div className="flex items-center justify-center min-h-screen bg-slate-950 lg:bg-gray-300 p-6">
            <div className="w-full max-w-sm space-y-8">

                <div className="space-y-2 text-center lg:text-left">
                    <h2 className="text-2xl font-semibold tracking-tight text-slate-950 dark:lg:text-slate-950 lg:text-slate-900">
                        Login
                    </h2>
                    <p className="text-sm text-slate-500">Enter your email below to access your account</p>
                </div>

                <form onSubmit={handleSubmit}  className="space-y-4">
                    <div className="space-y-2 text-left">
                        <label
                            htmlFor="email"
                            className="text-sm font-medium leading-none lg:text-slate-700"
                        >
                            Email address
                        </label>
                        <input
                            id="email"
                            placeholder="name@example.com"
                            type="email"
                            value={loginDetails.email}
                            onChange={(e) =>
                                setLoginDetails({ ...loginDetails, email: e.target.value })
                            }
                            disabled={isLoading}
                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ..."
                            required
                        />

                    </div>
                    <div className="space-y-2 text-left">
                        <div className="flex items-center justify-between">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium leading-none lg:text-slate-700"
                            >
                                Password
                            </label>

                        </div>
                        <input
                            id="password"
                            placeholder="••••••••"
                            type="password"
                            value={loginDetails.password}
                            onChange={(e) =>
                                setLoginDetails({ ...loginDetails, password: e.target.value })
                            }
                            disabled={isLoading}
                            className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm ..."
                            required
                        />

                    </div>
                    <button
                        type="submit"
                        disabled={isLoading}
                        className="inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-950 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-slate-900 text-slate-50 hover:bg-slate-900/90 h-10 px-4 py-2 w-full"
                    >
                        {isLoading ? "Signing in..." : "Continue with Email"}
                    </button>
                </form>
                <button
                    type="button"
                    onClick={switchToSignup}
                    className="text-sm text-slate-500 hover:text-slate-900"
                >
                    No account? Sign up
                </button>
            </div>
        </div>
        </div>
    );
};

export default LoginForm;
