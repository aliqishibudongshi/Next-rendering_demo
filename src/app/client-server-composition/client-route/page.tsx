"use client"
import { useTheme } from "@/components/Theme"

export default function ClientRoute() {
    const theme = useTheme();
    return (
        <div>
            <h1 style={{ color: theme.colors.primary }}>Client Route</h1>
        </div>
    )
}