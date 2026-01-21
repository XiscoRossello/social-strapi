import { getUserMeLoader } from "@/services/user-me-loader";
import LogoutButton from "@/components/LogoutButton";
import { redirect } from "next/navigation";

export default async function Dashboard() {
  const user = await getUserMeLoader();

  if (!user.ok || !user.data) {
    redirect("/");
  }

  const userData = user.data;

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 justify-between items-center">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-gray-900">Dashboard</h1>
            </div>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-700">
                Hola, <span className="font-semibold">{userData.username}</span>
              </span>
              <LogoutButton />
            </div>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-7xl py-6 sm:px-6 lg:px-8">
        <div className="px-4 py-6 sm:px-0">
          <div className="rounded-lg border-4 border-dashed border-gray-200 p-8">
            <div className="text-center">
              <div className="mx-auto h-24 w-24 rounded-full bg-gray-200 flex items-center justify-center mb-4">
                <svg
                  className="h-12 w-12 text-gray-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                ¡Bienvenido al Dashboard!
              </h2>
              <p className="text-gray-600 mb-6">
                Has iniciado sesión correctamente con GitHub
              </p>

              <div className="bg-white rounded-lg shadow p-6 max-w-md mx-auto">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  Información del Usuario
                </h3>
                <dl className="space-y-3 text-left">
                  <div className="flex justify-between border-b pb-2">
                    <dt className="text-sm font-medium text-gray-500">ID:</dt>
                    <dd className="text-sm text-gray-900">{userData.id}</dd>
                  </div>
                  <div className="flex justify-between border-b pb-2">
                    <dt className="text-sm font-medium text-gray-500">Usuario:</dt>
                    <dd className="text-sm text-gray-900">{userData.username}</dd>
                  </div>
                  {userData.email && (
                    <div className="flex justify-between border-b pb-2">
                      <dt className="text-sm font-medium text-gray-500">Email:</dt>
                      <dd className="text-sm text-gray-900">{userData.email}</dd>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <dt className="text-sm font-medium text-gray-500">Proveedor:</dt>
                    <dd className="text-sm text-gray-900">GitHub</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
