"use server"

import { login as authLogin } from "./auth"

export async function login(formData: FormData) {
    try {
        await authLogin(formData)
    } catch (err: any) {
        return { error: err.message || "Invalid credentials" }
    }
}
