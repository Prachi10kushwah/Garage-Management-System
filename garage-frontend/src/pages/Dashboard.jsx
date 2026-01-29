import AdminDashboard from './AdminDashboard';
import MechanicDashboard from './MechanicDashboard';

export default function Dashboard() {
  const role = localStorage.getItem('role');

  if (!role) {
    return <p>Loading...</p>;
  }

  if (role === 'admin') {
    return <AdminDashboard />;
  }

  if (role === 'mechanic') {
    return <MechanicDashboard />;
  }

  return <p>Invalid role</p>;
}
