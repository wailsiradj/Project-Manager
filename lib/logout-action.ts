"use server"

import { logout as authLogout } from "./auth"
import { redirect } from "next/navigation"

export async function logout() {
    await authLogout()
    redirect("/login")
}
