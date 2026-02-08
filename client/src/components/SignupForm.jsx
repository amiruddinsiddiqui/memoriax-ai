import React, { useState } from "react";
import axios from "axios";

const SignupForm = ({switchToLogin}) => {
    // const navigate = useNavigate();
    const [isLoading, setIsLoading] = useState(false);
    const [signupDetails, setSignupDetails] = useState({
        email: "",
        password: "",
    });

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            const response = await signup();
            alert(response);
            switchToLogin();
        } catch (err) {
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    const signup = async () => {
        const response = await axios.post(
            "http://localhost:3000/user/signup",
            signupDetails
        );
        return response.data.response;
    };

    return (
        <div className="w-full lg:w-1/2 bg-gray-700 flex items-center justify-center">
            <div className="flex items-center justify-center min-h-screen bg-slate-950 lg:bg-gray-300 p-6">
                <div className="w-full max-w-sm space-y-8">
                    <div className="space-y-2 text-center lg:text-left">
                        <h2 className="text-2xl font-semibold tracking-tight text-slate-950 lg:text-slate-900">
                            Sign up
                        </h2>
                        <p className="text-sm text-slate-500">
                            Create an account to get started with Memoriax
                        </p>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2 text-left">
                            <label
                                htmlFor="email"
                                className="text-sm font-medium leading-none lg:text-slate-700"
                            >
                                Email address
                            </label>
                            <input
                                id="email"
                                type="email"
                                placeholder="name@example.com"
                                value={signupDetails.email}
                                onChange={(e) =>
                                    setSignupDetails({
                                        ...signupDetails,
                                        email: e.target.value,
                                    })
                                }
                                disabled={isLoading}
                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                                required
                            />
                        </div>

                        <div className="space-y-2 text-left">
                            <label
                                htmlFor="password"
                                className="text-sm font-medium leading-none lg:text-slate-700"
                            >
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                placeholder="••••••••"
                                value={signupDetails.password}
                                onChange={(e) =>
                                    setSignupDetails({
                                        ...signupDetails,
                                        password: e.target.value,
                                    })
                                }
                                disabled={isLoading}
                                className="flex h-10 w-full rounded-md border border-slate-200 bg-white px-3 py-2 text-sm"
                                required
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={isLoading}
                            className="inline-flex items-center justify-center rounded-md text-sm font-medium transition-colors bg-slate-900 text-slate-50 hover:bg-slate-900/90 h-10 px-4 py-2 w-full disabled:opacity-50"
                        >
                            {isLoading ? "Creating account..." : "Create account"}
                        </button>
                    </form>
                    <button
                        type="button"
                        onClick={switchToLogin}
                        className="text-sm text-slate-500 hover:text-slate-900"
                    >
                        Already have an account? Log in
                    </button>
                </div>
            </div>
        </div>
    );
};

export default SignupForm;
