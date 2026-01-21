import { cookies } from "next/headers";
import { redirect } from "next/navigation";

async function logoutAction() {
  "use server";
  const cookieStore = await cookies();
  const config = {
    maxAge: 0,
    path: "/",
    domain: process.env.HOST ?? "localhost",
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax" as const,
  };
  
  cookieStore.set("jwt", "", config);
  redirect("/");
}

export default function LogoutButton() {
  return (
    <form action={logoutAction}>
      <button
        type="submit"
        className="rounded-md bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 transition-colors"
      >
        Cerrar sesión
      </button>
    </form>
  );
}
