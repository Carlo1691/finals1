import { Route, Routes } from 'react-router-dom';

import ProtectedRoute from './components/ProtectedRoute.jsx';
import MainLayout from './layouts/MainLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import DashboardPage from './pages/DashboardPage.jsx';
import GalleryPage from './pages/GalleryPage.jsx';
import CreateAssetPage from './pages/CreateAssetPage.jsx';
import EditAssetPage from './pages/EditAssetPage.jsx';
import AssetDetailsPage from './pages/AssetDetailsPage.jsx';
import QrScannerPage from './pages/QrScannerPage.jsx';
import AuditPage from './pages/AuditPage.jsx';
import ReportsPage from './pages/ReportsPage.jsx';
import LogsPage from './pages/LogsPage.jsx';
import UserManagementPage from './pages/UserManagementPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import RegisterPage from './pages/RegisterPage.jsx';
import FirstLoginPage from './pages/FirstLoginPage.jsx';
import UnauthorizedPage from './pages/UnauthorizedPage.jsx';
import NotFoundPage from './pages/NotFoundPage.jsx';
import QrCodePage from './pages/QrCodePage.jsx';

function App() {
  return (
    <Routes>
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/first-login" element={<FirstLoginPage />} />
      </Route>

      <Route element={<MainLayout />}>
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<DashboardPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/assets/:id" element={<AssetDetailsPage />} />
          <Route path="/scanner" element={<QrScannerPage />} />
          <Route path="/audit" element={<AuditPage />} />
          <Route path="/qr/:id" element={<QrCodePage />} />
        </Route>

        <Route element={<ProtectedRoute roles={['admin', 'superAdmin']} />}>
          <Route path="/assets/new" element={<CreateAssetPage />} />
          <Route path="/assets/:id/edit" element={<EditAssetPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/logs" element={<LogsPage />} />
        </Route>

        <Route element={<ProtectedRoute roles={['superAdmin']} />}>
          <Route path="/users" element={<UserManagementPage />} />
        </Route>

        <Route path="/unauthorized" element={<UnauthorizedPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default App;
