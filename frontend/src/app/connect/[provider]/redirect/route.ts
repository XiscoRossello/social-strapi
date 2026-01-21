import { cookies } from "next/headers";
import { NextResponse } from "next/server";

interface AuthResponse {
  jwt: string;
  user: {
    id: number;
    username: string;
    email: string;
  };
}

export async function GET(
  request: Request,
  { params }: { params: Promise<{ provider: string }> }
) {
  const { provider } = await params;
  const { searchParams } = new URL(request.url);
  const access_token = searchParams.get("access_token");

  if (!access_token) {
    return NextResponse.redirect(new URL("/?error=no_token", request.url));
  }

  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:1337";

  try {
    // Intercambiar el access_token de GitHub por un JWT de Strapi
    const res = await fetch(
      `${backendUrl}/api/auth/${provider}/callback?access_token=${access_token}`
    );

    if (!res.ok) {
      console.error("Error al autenticar con Strapi:", await res.text());
      return NextResponse.redirect(new URL("/?error=auth_failed", request.url));
    }

    const data: AuthResponse = await res.json();

    // Configurar la cookie con el JWT
    const cookieStore = await cookies();
    const config = {
      maxAge: 60 * 60 * 24 * 7, // 1 semana
      path: "/",
      domain: process.env.HOST ?? "localhost",
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax" as const,
    };

    cookieStore.set("jwt", data.jwt, config);

    // Redirigir al dashboard
    return NextResponse.redirect(new URL("/dashboard", request.url));
  } catch (error) {
    console.error("Error en el callback de OAuth:", error);
    return NextResponse.redirect(new URL("/?error=server_error", request.url));
  }
}
