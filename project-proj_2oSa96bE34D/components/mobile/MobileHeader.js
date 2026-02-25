function MobileHeader({ lang, setLang, isOffline, setShowLangModal }) {
    const t = translations[lang];

    return (
        <header className="glass-panel px-4 py-3 sticky top-0 z-10 flex items-center justify-between" data-name="mobile-header" data-file="components/mobile/MobileHeader.js">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-50 rounded-full flex items-center justify-center border border-blue-100">
                   <div className="icon-user text-[var(--primary-color)] text-lg"></div>
                </div>
                <div>
                    <h1 className="font-bold text-slate-900 text-sm leading-tight">{t.welcome}, Rajesh</h1>
                    <p className="text-xs text-slate-500 flex items-center gap-1">
                        <span className="icon-map-pin w-3 h-3"></span> {t.location}
                    </p>
                </div>
            </div>
            <div className="flex items-center gap-2">
                {isOffline && (
                    <div className="px-2 py-1 bg-gray-100 rounded-md text-[10px] font-bold text-gray-500 flex items-center gap-1 border border-gray-200">
                        <div className="icon-wifi-off text-xs"></div> {t.offline}
                    </div>
                )}
                <button 
                    onClick={() => setShowLangModal(true)}
                    className="h-9 px-3 rounded-lg bg-slate-50 border border-slate-200 flex items-center gap-1 text-xs font-bold text-slate-700 active:bg-slate-100"
                >
                    <div className="icon-languages text-sm"></div>
                    <span className="uppercase">{lang}</span>
                </button>
                <div className="relative">
                    <div className="icon-bell text-slate-600 text-xl"></div>
                    <div className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></div>
                </div>
            </div>
        </header>
    );
}