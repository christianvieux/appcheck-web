import type { ReactNode } from 'react'

import {
    Card,
    CardContent,
    CardDescription,
    CardHeader,
    CardTitle,
} from '@/shadcn/card'

type AuthCardProps = {
    title: string
    description: string
    children: ReactNode
}

export function AuthCard({ title, description, children }: AuthCardProps) {
    return (
        <section className="grid min-h-[calc(100vh-8rem)] place-items-center">
            <Card className="w-full max-w-md rounded-md">
                <CardHeader>
                    <CardTitle className="font-heading text-3xl">
                        {title}
                    </CardTitle>

                    <CardDescription>{description}</CardDescription>
                </CardHeader>

                <CardContent>{children}</CardContent>
            </Card>
        </section>
    )
}