import Link from 'next/link';

export function Sidebar() {
    return (
        <aside className="w-64 h-screen glass border-r border-white/5 flex flex-col fixed inset-y-0 left-0">
            <div className="p-6 border-b border-white/5">
                <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-rose-400 bg-clip-text text-transparent">
                    X Traffic Agent
                </h1>
                <p className="text-xs text-muted-foreground mt-1">Admin Dashboard</p>
            </div>

            <nav className="flex-1 p-4 space-y-2">
                <Link
                    href="/"
                    className="flex items-center px-4 py-3 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors"
                >
                    Dashboard
                </Link>
                <Link
                    href="/settings"
                    className="flex items-center px-4 py-3 text-sm font-medium rounded-lg hover:bg-white/5 transition-colors"
                >
                    Settings & Kill Switch
                </Link>
            </nav>

            <div className="p-4 border-t border-white/5">
                <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    <span className="text-sm text-muted-foreground">System Online</span>
                </div>
            </div>
        </aside>
    );
}
