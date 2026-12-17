import { Outlet } from 'react-router-dom';
import PublicNavbar from './PublicNavbar';

function PublicLayout() {
  return (
    <div>
      <PublicNavbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export default PublicLayout;
