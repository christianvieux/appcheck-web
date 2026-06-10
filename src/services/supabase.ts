import { createClient } from '@supabase/supabase-js'

const envMissing: string[] = []
const env: Record<string, string> = {}

const requiredEnv = [
  "VITE_SUPABASE_URL",
  "VITE_SUPABASE_PUBLISHABLE_KEY",
]

requiredEnv.forEach(envName => {
    const value = import.meta.env[envName]
    
    if (!value) {
        envMissing.push(envName)
    } else {
        env[envName] = value
    }
})

if (envMissing.length > 0) {
    throw new Error(`Missing env variables: ${envMissing.join(', ')}`)
}



export const supabase = createClient(env.VITE_SUPABASE_URL, env.VITE_SUPABASE_PUBLISHABLE_KEY)