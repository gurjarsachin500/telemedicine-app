function LanguageModal({ show, onClose, setLang }) {
    if (!show) return null;

    const languages = [
        { code: 'en', name: 'English', sub: 'English' },
        { code: 'hi', name: 'हिंदी', sub: 'Hindi' },
        { code: 'pa', name: 'ਪੰਜਾਬੀ', sub: 'Punjabi' },
        { code: 'mar', name: 'मारवाड़ी', sub: 'Marwadi' },
    ];

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white w-full max-w-sm rounded-2xl p-6 shadow-xl">
                <h2 className="text-xl font-bold text-center mb-6 text-slate-800">Select Language / भाषा चुनें</h2>
                <div className="grid grid-cols-2 gap-4">
                    {languages.map((l) => (
                        <button
                            key={l.code}
                            onClick={() => {
                                setLang(l.code);
                                onClose();
                            }}
                            className="flex flex-col items-center justify-center p-4 rounded-xl border-2 border-slate-100 hover:border-blue-500 hover:bg-blue-50 transition-all active:scale-95"
                        >
                            <span className="text-2xl font-bold text-slate-800 mb-1">{l.name}</span>
                            <span className="text-xs text-slate-500 font-medium uppercase">{l.sub}</span>
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}

function App() {
    const [lang, setLang] = React.useState('en');
    const [activeTab, setActiveTab] = React.useState('home');
    const [isOffline, setIsOffline] = React.useState(false);
    const [showLangModal, setShowLangModal] = React.useState(true); // Show on start

    // Simulate network change
    React.useEffect(() => {
        const interval = setInterval(() => {
            if (Math.random() > 0.8) setIsOffline(prev => !prev);
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    const t = translations[lang];

    const renderHome = () => (
        <div className="p-4 pb-24 space-y-6 animate-in slide-in-from-bottom-4 duration-500">
            {/* Appointment Card */}
            <div className="bg-gradient-to-br from-[var(--primary-color)] to-[var(--primary-dark)] rounded-2xl p-5 text-white shadow-lg shadow-blue-200 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                    <div className="icon-video text-8xl text-white"></div>
                </div>
                <div className="relative z-10">
                    <div className="flex justify-between items-start mb-4">
                        <div>
                            <p className="text-blue-100 text-xs font-bold uppercase tracking-wider mb-1">{t.upcoming}</p>
                            <h3 className="font-bold text-xl">Dr. Anjali Gupta</h3>
                            <p className="text-sm text-blue-100 mt-1 flex items-center gap-1">
                                <span className="icon-clock w-4 h-4"></span> {t.apptDetails}
                            </p>
                        </div>
                    </div>
                    <button className="w-full py-3 bg-white text-[var(--primary-color)] rounded-xl font-bold text-sm shadow-sm active:opacity-90 flex items-center justify-center gap-2">
                        <div className="icon-video text-lg"></div>
                        {t.joinCall}
                    </button>
                </div>
            </div>

            <QuickActions lang={lang} />

            {/* Emergency Button */}
            <button className="w-full bg-red-50 border border-red-100 rounded-2xl p-4 flex items-center gap-4 active:bg-red-100 transition-colors group">
                <div className="w-14 h-14 bg-[var(--emergency-red)] rounded-full flex items-center justify-center text-white shadow-lg shadow-red-200 group-active:scale-95 transition-transform animate-pulse">
                    <div className="icon-ambulance text-3xl"></div>
                </div>
                <div className="text-left flex-1">
                    <h3 className="font-bold text-red-700 text-lg">{t.emergency}</h3>
                    <p className="text-xs text-red-500 font-medium">{t.emergencySub}</p>
                </div>
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center shadow-sm">
                    <div className="icon-phone text-red-500"></div>
                </div>
            </button>

            {/* Health Tips */}
            <div>
                <h3 className="font-bold text-slate-800 mb-3 flex items-center gap-2">
                    <div className="icon-sparkles text-amber-500"></div>
                    {t.healthTips}
                </h3>
                <div className="mobile-card flex gap-4 items-start">
                    <img 
                        src="https://images.unsplash.com/photo-1606787366850-de6330128bfc?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" 
                        className="w-20 h-20 rounded-xl object-cover shadow-sm" 
                        alt="Food"
                    />
                    <div>
                        <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold bg-green-100 text-green-700 mb-1">Diet</span>
                        <h4 className="font-bold text-slate-800 text-sm leading-tight mb-1">{t.tipTitle}</h4>
                        <p className="text-xs text-slate-500 leading-relaxed line-clamp-2">{t.tipDesc}</p>
                    </div>
                </div>
            </div>
        </div>
    );

    return (
        <div className="h-full flex flex-col bg-[var(--bg-color)] font-sans" data-name="mobile-app" data-file="mobile-app.js">
            <LanguageModal show={showLangModal} onClose={() => setShowLangModal(false)} setLang={setLang} />

            <MobileHeader lang={lang} setLang={setLang} isOffline={isOffline} setShowLangModal={setShowLangModal} />
            
            <main className="flex-1 overflow-y-auto no-scrollbar">
                {activeTab === 'home' && renderHome()}
                {activeTab !== 'home' && (
                    <div className="h-full flex flex-col items-center justify-center text-slate-400 p-8 text-center animate-in fade-in">
                        <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mb-4">
                            <div className="icon-hammer text-3xl text-slate-300"></div>
                        </div>
                        <h3 className="text-lg font-bold text-slate-600 mb-2">Work in Progress</h3>
                        <p className="text-sm">This section is under construction for the prototype.</p>
                    </div>
                )}
            </main>

            <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} lang={lang} />
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<App />);