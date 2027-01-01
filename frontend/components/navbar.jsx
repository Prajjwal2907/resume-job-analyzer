import Link from "next/link";
import Image from "next/image";

export default function Header(){
    return (
        <header className="bg-gray-800 text-white p-4 px-8">
            <div className="flex justify-between gap-4">
                <nav className="flex-wrap flex justify-center gap-4">
                    <Link href="/">
                        <Image src="/logo.png" alt="Logo" width={48} height={48} />
                    </Link>
                {/* </nav>
                <nav className="flex-wrap flex justify-center gap-4"> */}
                    <Link href="/dashboard" className="hover:underline">Dashboard</Link>
                    <Link href="/resume-match" className="hover:underline">Resume Match</Link>
                    <Link href="/job-search" className="hover:underline">Job Search</Link>
                    <Link href="/applications" className="hover:underline">Application Tracking</Link>
                    
                </nav>
                <nav className="flex-wrap flex item-end gap-4">
                    <Link href="/settings">
                    <Image src="/profile.png" alt="Profile" width={48} height={48} />
                    </Link>
                </nav>
            </div>
        </header>
    )
}