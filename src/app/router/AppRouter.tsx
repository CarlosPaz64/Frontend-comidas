// src/routes/AppRouter.tsx
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { DashboardPage }  from "../../pages/Dashboard/DashboardPage";
import { ColaboradorPage } from "../../pages/Colaborador/ColaboradorPage";
import { LoginPage }     from "../../pages/Login/LoginPage";
import { MenuPage } from "../../pages/Menu/MenuPage";
import { SettingsPage }   from "../../pages/Settings/SettingsPage";
import { ProtectedRoute } from "../../routes/ProtectedRoute"
/* Este es mi nuevo comentario en React */

export const AppRouter = () => (
  <BrowserRouter>
    <Routes>
      <Route path="/"        element={<ColaboradorPage />} />
      <Route path="/login"   element={<LoginPage />} />

      <Route path="/dashboard" element={
        <ProtectedRoute><DashboardPage /></ProtectedRoute>
      }/>
      <Route path="/menu" element={
        <ProtectedRoute><MenuPage /></ProtectedRoute>
      }/>
      <Route path="/settings" element={
        <ProtectedRoute><SettingsPage /></ProtectedRoute>
      }/>

      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  </BrowserRouter>
);