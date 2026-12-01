import { Outlet, useLocation } from 'react-router-dom';
import AdminSidebar from '../components/admin/AdminSidebar';
import useSEO from '../hooks/useSEO';
import '../assets/styles/admin.css';

export default function AdminLayout() {
  const location = useLocation();

  useSEO({
    title: 'Quản trị | SmartMeal',
    description: 'Khu vực quản trị SmartMeal.',
    path: location.pathname,
    robots: 'noindex, nofollow',
  });

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-content-wrapper">
        <main className="admin-page-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
