import { Outlet } from 'react-router-dom';
import AdminNavbar from './AdminNavbar';

// Admin layout: renders AdminNavbar and the active nested admin route via <Outlet />
export default function AdminLayout() {
  return (
    <div>
      <AdminNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
