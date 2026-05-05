import React, { useState, useEffect } from 'react';
import { QrCode, MapPin, Mic, Clock, Users, Vote, Volume2, ChevronRight, X, Play, Pause, Hear
export default function QRStoryPlatform() {
const [activeView, setActiveView] = useState('scan');
const [selectedMural, setSelectedMural] = useState(null);
const [scanning, setScanning] = useState(false);
const [audioPlaying, setAudioPlaying] = useState(null);
const [voteCount, setVoteCount] = useState({});
const murals = [
{
id: 1,
title: "Padma Mudra",
artist: "Senkoe",
location: "Lodhi Colony, Block 7",
neighborhood: "Lodhi Art District",
year: 2015,
status: "alive",
statusColor: "bg-emerald-400",
description: "Inspired by the Padma Mudra — a symbolic Indian hand gesture depicting a
story: "The artist arrived in Delhi in winter 2015 not knowing what to paint. He spent
voices: [
{ name: "Mrs. Sharma, 67", role: "Resident, 40 years", quote: "I never thought my mor
{ name: "Vivek, 24", role: "Auto driver", quote: "Foreign tourists ask me to bring th
],
timeline: [
{ date: "Dec 2015", event: "Artist proposed concept to St+art India" },
{ date: "Jan 2016", event: "Approval from CPWD and resident committee" },
{ date: "Jan 2016", event: "Painted in 5 days. Community brought tea." },
{ date: "2026", event: "Still alive. Faded from sun. Restoration planned." },
],
hearts: 2847,
views: 18293,
scans: 947,
},
{
id: 2,
title: "The Boy Who Watered Hope",
artist: "Anonymous",
location: "Sangam Vihar, Wall #47",
neighborhood: "Sangam Vihar",
year: 2022,
status: "ghost",
statusColor: "bg-violet-400",
description: "A small boy holding a watering can, watering a single flower in a crack i
story: "The artist remains anonymous. Painted on a wall belonging to MCD on a Saturday
voices: [
{ name: "Reshma, 31", role: "Lives next door", quote: "It was the first time my five-
{ name: "Arjun, 19", role: "College student", quote: "We protested online. No respons
],
timeline: [
{ date: "Feb 5, 2022, 2:14 AM", event: "Painted in secret" },
{ date: "Feb 5, 6:30 AM", event: "Discovered by morning walkers" },
{ date: "Feb 5–7", event: "Photos shared 12,000+ times" },
{ date: "Feb 7, 4:20 PM", event: "Painted over by MCD workers" },
{ date: "Feb 8 — present", event: "Lives in this archive only" },
],
hearts: 14820,
views: 89274,
scans: 3421,
},
{
id: 3,
title: "Migrant",
artist: "Chifumi",
location: "Lodhi Colony, Block 5",
neighborhood: "Lodhi Art District",
year: 2017,
status: "alive",
statusColor: "bg-emerald-400",
description: "Two hands forming a traditional Indian dance mudra. Unity in diversity. B
story: "Chifumi visited five Indian cities before choosing Lodhi. He wanted his work to
voices: [
{ name: "Ravi, 45", role: "Daily commuter", quote: "I pass it every morning to work.
],
timeline: [
{ date: "Feb 2017", event: "Painted during St+art Delhi 2017" },
{ date: "2026", event: "Featured on every Delhi tourism guide" },
],
hearts: 5912,
views: 42938,
scans: 1847,
},
];
const proposals = [
{ wall: "Govindpuri Metro Underpass", proposer: "Resident Council", votes: 234, needed: 5
{ wall: "Yamuna Vihar Phase 2 Block C", proposer: "Local School", votes: 189, needed: 300
{ wall: "Old Delhi Railway Station Wall", proposer: "Heritage Walk Society", votes: 412,
{ wall: "Tihar Underbridge", proposer: "Anonymous Collective", votes: 78, needed: 200, th
];
const handleVote = (wallId) => {
setVoteCount(prev => ({ ...prev, [wallId]: (prev[wallId] || 0) + 1 }));
};
return (
<div className="min-h-screen bg-zinc-950 text-zinc-100 font-mono relative overflow-hidden
{/* Grain texture overlay */}
<div className="fixed inset-0 pointer-events-none opacity-[0.04] z-50"
style={{
backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg'
}}
/>
{/* Glow blobs */}
<div className="fixed top-0 right-0 w-[600px] h-[600px] bg-yellow-300/5 rounded-full bl
<div className="fixed bottom-0 left-0 w-[500px] h-[500px] bg-pink-500/5 rounded-full bl
{/* Header */}
<header className="border-b border-zinc-800 sticky top-0 bg-zinc-950/80 backdrop-blur-x
<div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
<div className="flex items-center gap-3">
<div className="w-10 h-10 bg-yellow-300 flex items-center justify-center rounded-
<span className="text-black font-black text-xl tracking-tighter">W.</span>
</div>
<div>
<div className="font-black text-lg tracking-tight text-zinc-100">WALL/SPEAKS</d
<div className="text-[10px] text-zinc-500 tracking-[0.2em] uppercase">A QR Stor
</div>
</div>
<nav className="flex gap-1">
{[
{ id: 'scan', label: 'SCAN', icon: QrCode },
{ id: 'archive', label: 'ARCHIVE', icon: Ghost },
{ id: 'propose', label: 'NOMINATE', icon: Plus },
].map(item => {
const Icon = item.icon;
const isActive = activeView === item.id;
return (
<button
key={item.id}
onClick={() => setActiveView(item.id)}
className={`px-4 py-2 text-xs tracking-[0.15em] font-bold transition-all fl
isActive
? 'bg-yellow-300 text-black'
: 'text-zinc-400 hover:text-zinc-100 hover:bg-zinc-900'
}`}
>
<Icon size={14} />
{item.label}
</button>
);
})}
</nav>
</div>
</header>
<main className="max-w-7xl mx-auto px-6 py-12 relative">
{/* SCAN VIEW */}
{activeView === 'scan' && !selectedMural && (
<div>
<div className="mb-12">
<div className="text-xs text-yellow-300 tracking-[0.3em] mb-3">/ 01 · SCAN</div
<h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] m
EVERY WALL<br />
<span className="text-yellow-300">HAS A STORY.</span>
</h1>
<p className="text-zinc-400 text-lg max-w-2xl">
Point your camera at any QR tag beside a Delhi mural. Open the artist's inten
</p>
</div>
{/* Scanner mock */}
<div className="grid md:grid-cols-3 gap-6 mb-16">
<div className="md:col-span-1">
<div className="aspect-square border-2 border-yellow-300 relative overflow-hi
<div className="absolute inset-4 border-2 border-yellow-300/30 border-dashe
<div className="absolute inset-0 flex items-center justify-center">
<QrCode size={80} className="text-yellow-300" strokeWidth={1.5} />
</div>
{scanning && (
<div className="absolute inset-0 bg-yellow-300/10 animate-pulse" />
)}
<div className="absolute top-3 left-3 text-[10px] text-yellow-300 tracking-
<div className="absolute bottom-3 right-3 w-2 h-2 bg-red-500 rounded-full a
</div>
<button
onClick={() => { setScanning(true); setTimeout(() => { setSelectedMural(mur
className="w-full mt-3 py-3 bg-yellow-300 text-black font-black tracking-[0
>
SIMULATE SCAN →
</button>
</div>
<div className="md:col-span-2 space-y-3">
<div className="text-xs text-zinc-500 tracking-[0.2em] mb-2">RECENTLY ARCHIVE
{murals.map(m => (
<button
key={m.id}
onClick={() => setSelectedMural(m)}
className="w-full text-left bg-zinc-900 hover:bg-zinc-800 border-l-4 bord
>
<div className="flex items-start justify-between gap-4">
<div className="flex-1">
<div className="flex items-center gap-3 mb-2">
<span className={`text-[9px] px-2 py-0.5 ${m.statusColor} text-blac
{m.status === 'alive' ? 'ALIVE' : 'GHOST'}
</span>
<span className="text-[10px] text-zinc-500 tracking-wider">{m.year}
</div>
<div className="text-xl font-black tracking-tight mb-1 group-hover:te
{m.title.toUpperCase()}
</div>
<div className="text-xs text-zinc-400 mb-2">by {m.artist} · {m.locati
<div className="flex items-center gap-4 text-[10px] text-zinc-500 tra
<span className="flex items-center gap-1"><Heart size={10} /> {m.he
<span className="flex items-center gap-1"><Eye size={10} /> {m.view
<span className="flex items-center gap-1"><QrCode size={10} /> {m.s
</div>
</div>
<ChevronRight className="text-zinc-600 group-hover:text-yellow-300 tran
</div>
</button>
))}
</div>
</div>
{/* Stats strip */}
<div className="grid grid-cols-2 md:grid-cols-4 gap-px bg-zinc-800">
{[
{ num: '847', label: 'WALLS DOCUMENTED' },
{ num: '203', label: 'GHOST ARCHIVE' },
{ num: '2.1k', label: 'COMMUNITY VOICES' },
{ num: '94', label: 'ACTIVE NOMINATIONS' },
].map((s, i) => (
<div key={i} className="bg-zinc-950 p-6">
<div className="text-4xl font-black text-yellow-300 mb-1 tracking-tighter">
<div className="text-[10px] text-zinc-500 tracking-[0.2em]">{s.label}</div>
</div>
))}
</div>
</div>
)}
{/* MURAL DETAIL VIEW */}
{selectedMural && (
<div>
<button
onClick={() => setSelectedMural(null)}
className="text-xs tracking-[0.2em] text-zinc-500 hover:text-yellow-300 mb-8 fl
>
<X size={14} /> CLOSE
</button>
<div className="grid md:grid-cols-3 gap-8">
{/* Left column: identity */}
<div className="md:col-span-1">
<div className="aspect-[4/5] bg-gradient-to-br from-zinc-800 via-zinc-900 to-
{/* Pseudo mural visual */}
<div className="absolute inset-0 flex items-center justify-center">
<div className="text-[200px] font-black text-yellow-300/10 leading-none">
{selectedMural.id}
</div>
</div>
<div className="absolute top-4 left-4 right-4 flex items-center justify-bet
<span className={`text-[9px] px-2 py-1 ${selectedMural.statusColor} text-
{selectedMural.status === 'alive' ? '● LIVE WALL' : '○ GHOST · PAINTED
</span>
<span className="text-[10px] text-zinc-400 tracking-wider">{selectedMural
</div>
<div className="absolute bottom-4 left-4 right-4">
<div className="text-3xl font-black tracking-tight leading-none mb-2">{se
<div className="text-xs text-zinc-400">{selectedMural.artist}</div>
</div>
</div>
<div className="space-y-4 text-sm">
<div>
<div className="text-[10px] text-zinc-500 tracking-[0.2em] mb-1">LOCATION
<div className="text-zinc-200 flex items-center gap-2"><MapPin size={14}
</div>
<div>
<div className="text-[10px] text-zinc-500 tracking-[0.2em] mb-1">DESCRIPT
<div className="text-zinc-300 leading-relaxed">{selectedMural.description
</div>
</div>
</div>
{/* Right column: story + voices */}
<div className="md:col-span-2 space-y-10">
{/* Artist Story */}
<section>
<div className="text-xs text-yellow-300 tracking-[0.3em] mb-3">/ ARTIST INT
<div className="text-2xl font-light leading-relaxed text-zinc-200 italic fo
"{selectedMural.story}"
</div>
</section>
{/* Community Voices */}
<section>
<div className="text-xs text-yellow-300 tracking-[0.3em] mb-4">/ COMMUNITY
<div className="space-y-3">
{selectedMural.voices.map((v, i) => (
<div key={i} className="border border-zinc-800 bg-zinc-900/50 p-5">
<div className="flex items-start gap-4">
<button
onClick={() => setAudioPlaying(audioPlaying === `${selectedMural.
className="flex-shrink-0 w-12 h-12 border-2 border-yellow-300 fle
>
{audioPlaying === `${selectedMural.id}-${i}` ? <Pause size={16} /
</button>
<div className="flex-1 min-w-0">
<div className="flex items-baseline justify-between mb-2">
<div>
<div className="font-bold text-zinc-100">{v.name}</div>
<div className="text-[10px] text-zinc-500 tracking-wider">{v.
</div>
<div className="text-[10px] text-zinc-500 tracking-wider <Volume2 size={10} /> {v.duration}
</div>
</div>
<div className="text-zinc-300 italic text-sm leading-relaxed">"{v
{audioPlaying === `${selectedMural.id}-${i}` && (
<div className="mt-3 h-1 bg-zinc-800 overflow-hidden">
<div className="h-full bg-yellow-300 w-1/3 animate-pulse" />
</div>
flex i
)}
</div>
</div>
</div>
))}
</div>
</section>
{/* Timeline */}
<section>
<div className="text-xs text-yellow-300 tracking-[0.3em] mb-4">/ TIMELINE</
<div className="relative pl-6">
<div className="absolute left-[7px] top-2 bottom-2 w-px bg-zinc-700" />
{selectedMural.timeline.map((t, i) => (
<div key={i} className="relative mb-5 last:mb-0">
<div className={`absolute -left-[23px] top-1 w-3 h-3 rounded-full ${
i === selectedMural.timeline.length - 1 ? 'bg-yellow-300' : 'bg-zin
}`} />
<div className="text-[10px] text-zinc-500 tracking-wider mb-1">{t.dat
<div className="text-sm text-zinc-300">{t.event}</div>
</div>
))}
</div>
</section>
{selectedMural.status === 'ghost' && (
<section className="border-2 border-violet-400 p-6 bg-violet-400/5">
<div className="flex items-center gap-3 mb-3">
<Ghost className="text-violet-400" size={20} />
<div className="font-black tracking-[0.2em] text-violet-400 text-sm">GH
</div>
<p className="text-zinc-300 leading-relaxed text-sm">
This wall is now blank. The art was removed by authorities {selectedMur
</p>
</section>
)}
</div>
</div>
</div>
)}
{/* ARCHIVE VIEW */}
{activeView === 'archive' && (
<div>
<div className="mb-12">
<div className="text-xs text-violet-400 tracking-[0.3em] mb-3">/ 02 · GHOST ARC
<h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] m
THE WALL IS BLANK.<br />
<span className="text-violet-400">THE MEMORY ISN'T.</span>
</h1>
<p className="text-zinc-400 text-lg max-w-2xl">
Murals that existed and were erased. Each entry preserves what authority remo
</p>
</div>
<div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
{[
{ title: "The Boy Who Watered Hope", loc: "Sangam Vihar", days: "64 hrs", yea
{ title: "Free Kashmir", loc: "Jamia Wall", days: "8 days", year: "2020" },
{ title: "Migrant Mother", loc: "Anand Vihar Bus Stand", days: "12 hrs", year
{ title: "We Are All Citizens", loc: "Jangpura Underpass", days: "3 days", ye
{ title: "The Last Rohingya", loc: "Vikaspuri", days: "1 day", year: "2018" }
{ title: "Pollution Crown", loc: "ITO Crossing", days: "5 days", year: "2021"
].map((g, i) => (
<div key={i} className="border border-zinc-800 bg-zinc-900/30 hover:border-vi
<div className="aspect-square relative bg-gradient-to-br from-zinc-800 to-z
<div className="absolute inset-0 flex items-center justify-center">
<Ghost className="text-violet-400/20 group-hover:text-violet-400/40 tra
</div>
<div className="absolute top-3 left-3 text-[9px] text-violet-400 tracking
◯ ERASED · {g.year}
</div>
</div>
<div className="p-4">
<div className="font-black tracking-tight text-zinc-100 mb-1">{g.title.to
<div className="text-xs text-zinc-500 mb-3">{g.loc}</div>
<div className="flex items-center justify-between">
<div className="text-[10px] text-zinc-500 tracking-wider">SURVIVED:</di
<div className="text-xs text-violet-400 font-bold">{g.days}</div>
</div>
</div>
</div>
))}
</div>
</div>
)}
{/* PROPOSE VIEW */}
{activeView === 'propose' && (
<div>
<div className="mb-12">
<div className="text-xs text-pink-400 tracking-[0.3em] mb-3">/ 03 · COMMUNITY N
<h1 className="text-6xl md:text-7xl font-black tracking-tighter leading-[0.9] m
NOMINATE A WALL.<br />
<span className="text-pink-400">VOTE A VISION.</span>
</h1>
<p className="text-zinc-400 text-lg max-w-2xl">
Communities propose walls they want art on. Themes get voted. Artists discove
</p>
</div>
<div className="space-y-3 mb-8">
{proposals.map((p, i) => {
const totalVotes = p.votes + (voteCount[i] || 0);
const pct = Math.min(100, (totalVotes / p.needed) * 100);
const reached = totalVotes >= p.needed;
return (
<div key={i} className="border border-zinc-800 bg-zinc-900/40 p-5">
<div className="flex items-start justify-between gap-6">
<div className="flex-1">
<div className="flex items-center gap-3 mb-2">
<span className={`text-[9px] px-2 py-1 font-black tracking-[0.15em]
reached ? 'bg-emerald-400 text-black' : 'bg-zinc-800 text-zinc-30
}`}>
{reached ? '✓ APPROVED' : 'OPEN FOR VOTES'}
</span>
<span className="text-[10px] text-zinc-500 tracking-wider">PROPOSED
</div>
<div className="text-xl font-black tracking-tight mb-1">{p.wall.toUpp
<div className="text-sm text-zinc-400 mb-3 italic">Theme: {p.theme}</
<div className="flex items-center gap-3">
<div className="flex-1 h-2 bg-zinc-800 overflow-hidden">
<div className="h-full bg-pink-400 transition-all" style={{ width
</div>
<div className="text-xs text-zinc-400 font-mono whitespace-nowrap">
<span className="text-pink-400 font-bold">{totalVotes}</span> / {
</div>
</div>
</div>
<button
onClick={() => handleVote(i)}
className="flex-shrink-0 px-5 py-3 bg-pink-400 text-black font-black
>
<Vote size={14} />
+1 VOTE
</button>
</div>
</div>
);
})}
</div>
/>
<div className="border-2 border-dashed border-zinc-700 p-8 text-center">
<Plus className="mx-auto text-zinc-500 mb-3" size={32} strokeWidth={1.5} <div className="text-zinc-300 font-bold tracking-tight mb-2">Nominate your own
<div className="text-xs text-zinc-500 mb-4 max-w-md mx-auto">
Got a blank wall in your neighborhood? Propose what you want it to say. Get y
</div>
<button className="px-6 py-3 bg-pink-400 text-black font-black tracking-[0.15em
START PROPOSAL
</button>
</div>
</div>
)}
</main>
{/* Footer */}
<footer className="border-t border-zinc-800 mt-24 py-8">
<div className="max-w-7xl mx-auto px-6 flex items-center justify-between text-[10px]
<div>WALL/SPEAKS · DELHI · A COMMUNICATION DESIGN PROTOTYPE</div>
<div>EVERY WALL HAS A VOICE. WE'RE BUILDING THE INTERFACE.</div>
</div>
</footer>
</div>
);
}
