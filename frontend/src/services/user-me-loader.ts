import { cookies } from "next/headers";

interface StrapiUser {
  id: number;
  username: string;
  email: string;
}

interface StrapiResponse {
  ok: boolean;
  data: StrapiUser | null;
  error: any;
}

export async function getUserMeLoader(): Promise<StrapiResponse> {
  const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:1337";
  const url = new URL("/api/users/me", backendUrl);

  const cookieStore = await cookies();
  const authToken = cookieStore.get("jwt")?.value;

  if (!authToken) {
    return { ok: false, data: null, error: "No token found" };
  }

  try {
    const response = await fetch(url.href, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${authToken}`,
      },
      cache: "no-cache",
    });

    if (!response.ok) {
      const error = await response.json();
      return { ok: false, data: null, error };
    }

    const data = await response.json();
    return { ok: true, data, error: null };
  } catch (error) {
    console.error("Error fetching user:", error);
    return { ok: false, data: null, error };
  }
}
