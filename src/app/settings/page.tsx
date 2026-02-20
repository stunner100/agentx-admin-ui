'use client';

import { useState, useEffect } from 'react';

export default function SettingsPage() {
    const [killSwitchEnabled, setKillSwitchEnabled] = useState(false);
    const [config, setConfig] = useState<any>(null);

    useEffect(() => {
        fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/config`)
            .then((res) => res.json())
            .then((data) => {
                setConfig(data);
                setKillSwitchEnabled(data.globalKillSwitch === 'true');
            })
            .catch(console.error);
    }, []);

    const toggleKillSwitch = async () => {
        const newState = !killSwitchEnabled;
        setKillSwitchEnabled(newState);

        try {
            await fetch(`${process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000'}/config`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ globalKillSwitch: newState }),
            });
        } catch (e) {
            console.error('Failed to update config', e);
        }
    };

    return (
        <div className="p-8 max-w-7xl mx-auto space-y-8">
            <div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground">Settings & Controls</h1>
                <p className="text-muted-foreground mt-2">Manage API configurations and system safety checks.</p>
            </div>

            <div className="grid gap-6">
                {/* Global Kill Switch Card */}
                <div className="glass p-6 rounded-xl border border-rose-500/20 relative overflow-hidden">
                    <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-rose-500 to-red-600"></div>
                    <div className="flex items-center justify-between">
                        <div className="space-y-1 pr-6">
                            <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
                                Global Kill Switch
                                {killSwitchEnabled && (
                                    <span className="flex h-2 w-2 rounded-full bg-rose-500 animate-pulse"></span>
                                )}
                            </h3>
                            <p className="text-sm text-muted-foreground">
                                Instantly pauses all X API automated publishing. Ongoing queue jobs will be aborted.
                            </p>
                        </div>

                        <button
                            onClick={toggleKillSwitch}
                            className={`relative inline-flex h-7 w-14 shrink-0 cursor-pointer overflow-hidden rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-background ${killSwitchEnabled ? 'bg-rose-500' : 'bg-zinc-700'
                                }`}
                        >
                            <span className="sr-only">Toggle Kill Switch</span>
                            <span
                                className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out ${killSwitchEnabled ? 'translate-x-7' : 'translate-x-0'
                                    }`}
                            />
                        </button>
                    </div>
                </div>

                {/* Configuration Display */}
                <div className="glass p-6 rounded-xl border border-white/5">
                    <h3 className="text-lg font-semibold text-foreground mb-4">Pipeline Configuration</h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-4">
                            <div>
                                <p className="text-sm font-medium text-muted-foreground">Posting Timezone</p>
                                <p className="text-base text-foreground mt-1">{config?.timezone || 'America/New_York (UTC-5)'}</p>
                            </div>
                        </div>

                        <div className="space-y-2">
                            <p className="text-sm font-medium text-muted-foreground">Active Windows</p>
                            <ul className="space-y-2">
                                {(config?.postWindows ? config.postWindows.split(',') : ['09:00-11:00', '14:00-16:00', '19:00-21:00']).map((win: string, i: number) => (
                                    <li key={i} className="text-sm bg-black/20 px-3 py-2 rounded-md border border-white/5 font-mono text-zinc-300">
                                        {win.replace('-', ' - ')}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}
