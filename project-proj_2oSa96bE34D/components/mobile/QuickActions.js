function QuickActions({ lang }) {
    const t = translations[lang];
    
    const actions = [
        { icon: 'icon-stethoscope', label: t.doctor, color: 'bg-blue-50 text-blue-600 border-blue-100' },
        { icon: 'icon-pill', label: t.meds, color: 'bg-green-50 text-green-600 border-green-100' },
        { icon: 'icon-test-tube', label: t.lab, color: 'bg-amber-50 text-amber-600 border-amber-100' },
        { icon: 'icon-history', label: t.history, color: 'bg-purple-50 text-purple-600 border-purple-100' },
    ];

    return (
        <div className="grid grid-cols-4 gap-3 mb-6" data-name="mobile-quick-actions" data-file="components/mobile/QuickActions.js">
            {actions.map((a, i) => (
                <div key={i} className="flex flex-col items-center gap-2">
                    <button className={`w-16 h-16 ${a.color} border rounded-2xl flex items-center justify-center shadow-sm active:scale-95 transition-all`}>
                        <div className={`${a.icon} text-2xl`}></div>
                    </button>
                    <span className="text-xs font-semibold text-slate-600 text-center leading-tight">{a.label}</span>
                </div>
            ))}
        </div>
    );
}