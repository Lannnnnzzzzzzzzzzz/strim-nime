'use client'


import { useEffect, useState } from 'react'


interface Anime {
id: string
title: string
thumbnail: string
episode?: string
}


export default function Home() {
const [list, setList] = useState<Anime[]>([])
const [loading, setLoading] = useState(true)
const [query, setQuery] = useState('')


useEffect(() => {
async function fetchList() {
try {
const base = process.env.NEXT_PUBLIC_API_BASE || 'https://www.sankavollerei.com'
const res = await fetch(`${base}/anime/home`)
const data = await res.json()
// assume data is array — adapt if API returns {results: [...]}
setList(data || [])
} catch (e) {
console.error('fetch error', e)
setList([])
} finally {
setLoading(false)
}
}
fetchList()
}, [])


const filtered = query
? list.filter((a) => a.title.toLowerCase().includes(query.toLowerCase()))
: list


return (
<main className="min-h-screen">
<header className="sticky top-0 z-40 bg-[#071021] border-b border-[#112033] p-3">
<div className="max-w-5xl mx-auto flex items-center gap-3">
<h1 className="text-lg font-semibold text-primary">AnimeStream</h1>
<div className="flex-1">
<input
value={query}
onChange={(e) => setQuery(e.target.value)}
placeholder="Cari anime..."
className="w-full bg-[#0b1722] placeholder-gray-400 rounded-full px-3 py-2 text-sm focus:outline-none"
/>
</div>
</div>
</header>


<section className="max-w-5xl mx-auto p-3">
{loading ? (
<div className="text-center py-10">Loading...</div>
) : (
<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">