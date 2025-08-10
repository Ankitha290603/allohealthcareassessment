import { useRouter } from 'next/router';

export default function Header() {
  const router = useRouter();

  const logout = () => {
    localStorage.removeItem('token');
    router.push('/');
  };

  return (
    <header className="bg-blue-600 text-white p-4 flex justify-between items-center">
      <h1 className="text-lg font-semibold">Clinic Front Desk System</h1>
      <button onClick={logout} className="bg-white text-blue-600 px-4 py-1 rounded">
        Logout
      </button>
    </header>
  );
}
