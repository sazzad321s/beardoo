"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";

import { auth } from "./auth";
import { signJwt } from "./jwt";

export const getUserSession = async () => {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  return session;
};

export const getToken = async () => {
  const session = await getUserSession();

  if (!session?.user) {
    redirect("/sign-in");
  }

  return signJwt(session.user);
};

export const authFetch = async (api: string, options?: RequestInit) => {
  const token = await getToken();
  const headers = new Headers(options?.headers);
  headers.set("Authorization", `Bearer ${token}`);

  const res = await fetch(api, {
    ...options,
    headers,
  });
  return res;
};
