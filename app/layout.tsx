import './globals.css'
import { ReactNode } from 'react'


export const metadata = {
title: 'AnimeStream',
description: 'Streaming donghua - compact & elegant'
}


export default function RootLayout({ children }: { children: ReactNode }) {
return (
<html lang="id">
<body>
{children}
</body>
</html>
)
}