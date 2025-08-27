'use client'


import { useEffect, useState } from 'react'
import { useParams } from 'next/navigation'


interface Detail {
id: string
title: string
videoUrl: string
}


export default function WatchPage() {
const { id } = useParams()
const [detail, setDetail] = useState<Detail | null>(null)
const [loading, setLoading] = useState(true)


useEffect(() => {
if (!id) return
async function fetchDetail() {
try {
const base = process.env.NEXT_PUBLIC_API_BASE || 'https://www.sankavollerei.com'
const res = await fetch(`${base}/anime/detail/${id}`)
const data = await res.json()
setDetail(data)
} catch (e) {
console.error(e)
} finally {
setLoading(false)
}
}
fetchDetail()
}, [id])


if (loading) return <div className="text-center py-8">Loading...</div>
if (!detail) return <div className="text-center py-8">Konten tidak ditemukan</div>


return (
<main className="min-h-screen bg-black text-white">
<div className="max-w-4xl mx-auto p-3">
<h1 className="text-lg font-semibold mb-3">{detail.title}</h1>
<div className="aspect-video bg-black rounded-md overflow-hidden mb-3">
{/* if server gives an embed URL (iframe), we use iframe. otherwise try video tag */}
{detail.videoUrl.includes('http') ? (
// eslint-disable-next-line @next/next/no-sync-scripts
<iframe src={detail.videoUrl} className="w-full h-full" allowFullScreen />
) : (
<video className="w-full h-full" controls src={detail.videoUrl} />
)}
</div>
<a href="/" className="text-primary text-sm">⬅ Kembali</a>


<footer className="text-center text-gray-400 text-xs mt-6 py-4 border-t border-[#112033]">
lnnzphy © {new Date().getFullYear()}
</footer>
</div>
</main>
)
}