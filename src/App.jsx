import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";

import { ToastContainer } from "react-toastify";
import ProtectedRoute from "./routes/ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
import CreateAppointPage from "./pages/CreateAppointPage";
import UsersPage from "./pages/UsersPage";
import DoctorListPage from "./pages/DoctorListPage";
import SettingPage from "./pages/SettingPage";

import DashboardPage from "./pages/DashboardPage";
import AppointByUserPage from "./pages/AppointByUserPage";
import DoctorApplicantPage from "./pages/DoctorApplicantPage";
import ShowAppointPage from "./pages/ShowAppointPage";
import ProfilePage from "./pages/ProfilePage";
import ApplyForDoctorPage from "./pages/ApplyForDoctorPage";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        <Route
          element={
            <ProtectedRoute allowedRoles={["User", "Doctor", "Admin"]} />
          }
        >
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Navigate to="home" replace />} />

            <Route path="home" element={<DashboardPage />} />
            <Route path="settings" element={<SettingPage />} />
            <Route path="/dashboard/profile" element={<ProfilePage />} />

            {/* ADMIN ONLY */}
            <Route element={<ProtectedRoute allowedRoles={["Admin"]} />}>
              <Route path="create-appoint" element={<CreateAppointPage />} />
              <Route path="users" element={<UsersPage />} />
              <Route path="doctor-list" element={<DoctorListPage />} />
              <Route path="applicants" element={<DoctorApplicantPage />} />
              <Route path="your-appoints" element={<AppointByUserPage />} />
            </Route>

            {/* USER ONLY */}
            <Route element={<ProtectedRoute allowedRoles={["User"]} />}>
              <Route path="your-appoints" element={<AppointByUserPage />} />
              <Route path="apply-doc" element={<ApplyForDoctorPage />} />
            </Route>

            {/* Doctor ONLY */}
            <Route element={<ProtectedRoute allowedRoles={["Doctor"]} />}>
              <Route path="your-appoints" element={<AppointByUserPage />} />
              <Route path="show-appoints" element={<ShowAppointPage />} />
            </Route>
          </Route>
        </Route>
      </Routes>

      <ToastContainer theme="light" />
    </>
  );
}

export default App;
