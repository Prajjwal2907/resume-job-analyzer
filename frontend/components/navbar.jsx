"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";

export default function Header(){
    const [open, setOpen] = useState(false);
    return (
        <header className="bg-gray-800 text-white p-4 px-8 flex flex-wrap items-center gap-4">
                <Link href="/">
                        <Image src="/logo.png" alt="Logo" width={48} height={48} />
                    </Link>
                <button className="lg:hidden ml-auto text-l bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800 transition" onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>
                    Menu
                </button>
                <nav className={`${open ? "flex" : "hidden"} w-full flex-col items-center gap-4 lg:flex lg:w-auto lg:flex-row lg:flex-1`} onClick={() => setOpen(false)}>
                    
                    <Link href="/dashboard" className="hover:underline">Dashboard</Link>
                    <Link href="/resume-match" className="hover:underline">Resume Match</Link>
                    <Link href="/job-search" className="hover:underline">Job Search</Link>
                    <Link href="/applications" className="hover:underline">Application Tracking</Link>
                    <Link href="/settings" className="lg:ml-auto">
                    <Image src="/profile.png" alt="Profile" width={48} height={48} />
                    </Link>
                </nav>
        </header>
    )
}