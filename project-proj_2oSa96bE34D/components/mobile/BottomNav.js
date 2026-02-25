function BottomNav({ activeTab, setActiveTab, lang }) {
    const t = translations[lang];

    const tabs = [
        { id: 'home', icon: 'icon-house', label: t.home },
        { id: 'appointments', icon: 'icon-calendar', label: t.visits },
        { id: 'records', icon: 'icon-file-text', label: t.records },
        { id: 'profile', icon: 'icon-user', label: t.profile },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-100 pb-safe pt-2 px-6 h-16 flex items-center justify-between z-20 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]" data-name="mobile-bottom-nav" data-file="components/mobile/BottomNav.js">
            {tabs.map((t) => (
                <button 
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex flex-col items-center gap-1 transition-colors ${activeTab === t.id ? 'text-[var(--primary-color)]' : 'text-slate-400'}`}
                >
                    <div className={`${t.icon} ${activeTab === t.id ? 'text-2xl font-bold' : 'text-xl'}`}></div>
                    <span className={`text-[10px] ${activeTab === t.id ? 'font-bold' : 'font-medium'}`}>{t.label}</span>
                </button>
            ))}
        </nav>
    );
}