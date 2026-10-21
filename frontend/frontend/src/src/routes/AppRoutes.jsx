import {

    BrowserRouter,

    Routes,

    Route,

    Navigate,

} from "react-router-dom";

import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";

import Dashboard from "../pages/Dashboard";
import Games from "../pages/Games";
import Categories from "../pages/Categories";
import Leaderboard from "../pages/Leaderboard";
import SubmitRun from "../pages/SubmitRun";
import Profile from "../pages/Profile";
import Admin from "../pages/Admin";
import RunDetail from "../pages/RunDetail";

import ProtectedRoute from "../components/ProtectedRoute";
import GuestRoute from "../components/GuestRoute";
import AdminRoute from "../components/AdminRoute";

function AppRoutes() {

    return (

        <BrowserRouter>

            <Routes>

                {/* =======================
                    PUBLIC
                ======================== */}

                <Route

                    path="/"

                    element={<Home />}

                />

                <Route

                    path="/games"

                    element={<Games />}

                />

                <Route

                    path="/categories"

                    element={<Categories />}

                />

                <Route

                    path="/leaderboard"

                    element={<Leaderboard />}

                />

                <Route

                    path="/runs/:id"

                    element={<RunDetail />}

                />

                {/* =======================
                    AUTH
                ======================== */}

                <Route

                    path="/login"

                    element={

                        <GuestRoute>

                            <Login />

                        </GuestRoute>

                    }

                />

                <Route

                    path="/register"

                    element={

                        <GuestRoute>

                            <Register />

                        </GuestRoute>

                    }

                />

                {/* =======================
                    USER
                ======================== */}

                <Route

                    path="/dashboard"

                    element={

                        <ProtectedRoute>

                            <Dashboard />

                        </ProtectedRoute>

                    }

                />

                <Route

                    path="/submit-run"

                    element={

                        <ProtectedRoute>

                            <SubmitRun />

                        </ProtectedRoute>

                    }

                />

                <Route

                    path="/profile"

                    element={

                        <ProtectedRoute>

                            <Profile />

                        </ProtectedRoute>

                    }

                />

                {/* =======================
                    ADMIN
                ======================== */}

                <Route

                    path="/admin"

                    element={

                        <AdminRoute>

                            <Admin />

                        </AdminRoute>

                    }

                />

                {/* =======================
                    404
                ======================== */}

                <Route

                    path="*"

                    element={<Navigate to="/" replace />}

                />

            </Routes>

        </BrowserRouter>

    );

}

export default AppRoutes;