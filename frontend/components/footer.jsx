export default function Footer() {
    return (
        <footer className="bg-gray-800 text-white p-4 px-8 space-y-2">
            <div className="text-center text-sm">
                <nav className="flex-wrap flex justify-center gap-4">
                    <a href="/about" className="hover:underline">About</a>
                    <a href="#" className="hover:underline">Contact</a>
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms</a>
                </nav>
            
                <nav className="flex-wrap flex justify-center gap-4">
                    &copy; {new Date().getFullYear()} Resume-Job Analyser. All rights reserved.
                </nav>
                <nav className="flex-wrap flex justify-center gap-4">
                    Social links:
                    <a href="#" className="ml-2 hover:underline">GitHub</a>
                    <a href="#" className="ml-2 hover:underline">LinkedIn</a>
                </nav>
            </div>
        </footer>
    )
}