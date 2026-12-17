import { Outlet } from 'react-router-dom';
import CustomerNavbar from './CustomerNavbar';

// Customer layout: renders CustomerNavbar and the active nested customer route via <Outlet />
export default function CustomerLayout() {
  return (
    <div>
      <CustomerNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
