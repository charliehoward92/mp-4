import Link from "next/link";

export default function Header() {
    return (
        <header className="p-4 bg-gray-200 flex justify-center gap-6">
            <Link href="/">Home</Link>
            <Link href="/about">About</Link>
        </header>
    );
}
