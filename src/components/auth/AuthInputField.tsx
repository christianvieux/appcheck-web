import { Input } from '@/shadcn/input'
import { Label } from '@/shadcn/label'

export type AuthInputFieldProps = {
    id: string
    label: string
    type: string
    placeholder: string
    value: string
    disabled?: boolean
    onChange: (value: string) => void
}

export function AuthInputField({
    id,
    label,
    type,
    placeholder,
    value,
    disabled = false,
    onChange,
}: AuthInputFieldProps) {
    return (
        <div className="space-y-2">
            <Label htmlFor={id}>{label}</Label>

            <Input
                id={id}
                type={type}
                placeholder={placeholder}
                value={value}
                disabled={disabled}
                onChange={(event) => onChange(event.target.value)}
                required
            />
        </div>
    )
}