import { supabase } from './supabase'

type AuthCredentials = {
    email: string
    password: string
}

export async function loginUser({ email, password }: AuthCredentials) {
    const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password,
    })

    if (error) {
        throw new Error(error.message)
    }

    return data
}

export async function registerUser({ email, password }: AuthCredentials) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
    })

    if (error) {
        throw new Error(error.message)
    }

    return data
}

export async function resendSignupConfirmation(email: string) {
    const { data, error } = await supabase.auth.resend({
        type: 'signup',
        email,
    })

    if (error) {
        throw new Error(error.message)
    }

    return data
}

export async function logoutUser() {
    const { error } = await supabase.auth.signOut()

    if (error) {
        throw new Error(error.message)
    }
}

export async function sendPasswordResetEmail(email: string) {
    const { data, error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/update-password`,
    })

    if (error) {
        throw new Error(error.message)
    }

    return data
}

export async function updateUserPassword(password: string) {
    const { data, error } = await supabase.auth.updateUser({
        password,
    })

    if (error) {
        throw new Error(error.message)
    }

    return data
}