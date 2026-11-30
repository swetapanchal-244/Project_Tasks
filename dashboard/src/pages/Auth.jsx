
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Registration from "./Registration";
import Footer from "../components/Footer";

function Auth() {
    const navigate = useNavigate();
    const selectedRole = sessionStorage.getItem("bloodlinkRole");

    const [mode, setMode] = useState("login");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);

    if (!selectedRole) {
        navigate("/");
        return null;
    }

    if (mode === "register" && selectedRole !== "admin") {
        return (
            <Registration
                onSwitchToLogin={() => setMode("login")}
            />
        );
    }

    const roleName =
        selectedRole.charAt(0).toUpperCase() + selectedRole.slice(1);

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);

            const endpoint =
                selectedRole === "admin"
                    ? "admin-login"
                    : selectedRole === "patient"
                        ? "patient-login"
                        : "donor-login";

            const response = await fetch(
                `http://localhost:5000/api/auth/${endpoint}`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify({ email, password }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.message || "Login failed");
            }

            localStorage.setItem("bloodlinkToken", data.token);
            localStorage.setItem(
                "bloodlinkUser",
                JSON.stringify(
                    data.patient || data.donor || data.user || data.admin || {}
                )
            );
            localStorage.setItem("bloodlinkRole", selectedRole);

            alert("Login Successful! ❤️");

            navigate(
                selectedRole === "patient"
                    ? "/patient-dashboard"
                    : selectedRole === "donor"
                        ? "/donor-dashboard"
                        : "/admin-dashboard"
            );
        } catch (error) {
            alert(error.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Helmet>
                <title>{roleName} Login | BloodLink</title>
            </Helmet>

            <section className="registration-section">
                <div className="container">
                    <div className="row align-items-center justify-content-center">

                        <div className="col-lg-6 d-flex">
                            <div className="left-panel">
                                <div className="brand-box">

                                    <div className="brand-icon">
                                        <i className="bi bi-heart-pulse-fill"></i>
                                    </div>

                                    <h1>BloodLink</h1>
                                    <h5>Welcome Back!</h5>

                                    <p>
                                        Login to your {selectedRole} account
                                        and continue your BloodLink journey.
                                    </p>

                                    <div className="info-card">
                                        <i className="bi bi-droplet-half"></i>
                                        <span>Donate Blood, Save Lives ❤️</span>
                                    </div>

                                </div>
                            </div>
                        </div>

                        <div className="col-lg-5 col-md-8 registration-form-wrapper">
                            <div className="login-card">

                                <div className="text-center mb-4">

                                    <div className="logo-circle">
                                        <i className="bi bi-person-fill-lock"></i>
                                    </div>

                                    <h2>{roleName} Login</h2>

                                    <p className="subtitle">
                                        Login to your BloodLink account
                                    </p>

                                </div>

                                <form onSubmit={handleLogin}>

                                    <div className="mb-3">

                                        <label htmlFor="loginEmail" className="form-label">
                                            Email Address
                                        </label>

                                        <div className="input-group custom-input">

                                            <span className="input-group-text">
                                                <i className="bi bi-envelope-fill"></i>
                                            </span>

                                            <input
                                                id="loginEmail"
                                                type="email"
                                                className="form-control"
                                                placeholder="Enter your email"
                                                value={email}
                                                onChange={(e) => setEmail(e.target.value)}
                                                autoComplete="email"
                                                required
                                            />

                                        </div>
                                    </div>

                                    {/* Password */}
                                    <div className="mb-4">

                                        <label htmlFor="loginPassword" className="form-label">
                                            Password
                                        </label>

                                        <div className="input-group custom-input">

                                            <span className="input-group-text">
                                                <i className="bi bi-lock-fill"></i>
                                            </span>

                                            <input
                                                id="loginPassword"
                                                type={showPassword ? "text" : "password"}
                                                className="form-control"
                                                placeholder="Enter your password"
                                                value={password}
                                                onChange={(e) => setPassword(e.target.value)}
                                                autoComplete="current-password"
                                                required
                                            />

                                            <button
                                                type="button"
                                                className="btn bg-white"
                                                onClick={() => setShowPassword(!showPassword)}
                                            >
                                                <i
                                                    className={
                                                        showPassword
                                                            ? "bi bi-eye-slash-fill"
                                                            : "bi bi-eye-fill"
                                                    }
                                                ></i>
                                            </button>

                                        </div>
                                    </div>

                                    {/* Login Button */}
                                    <button
                                        type="submit"
                                        className="btn login-btn w-100"
                                        disabled={loading}
                                    >
                                        {loading ? "Please wait..." : "Login"}
                                        <i className="bi bi-box-arrow-in-right ms-2"></i>
                                    </button>

                                    {/* Register Link */}
                                    {selectedRole !== "admin" && (
                                        <div className="text-center mt-4">
                                            Don't have an account?{" "}
                                            <button
                                                type="button"
                                                className="btn btn-link p-0"
                                                onClick={() => setMode("register")}
                                            >
                                                Register
                                            </button>
                                        </div>
                                    )}

                                </form>

                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </>
    );
}

export default Auth;
