function Logo({ color = 'text-green-700' }) {
    return (
        <div className="flex items-center gap-2" data-name="logo" data-file="components/shared/Logo.js">
            <div className={`w-8 h-8 rounded-lg bg-green-100 flex items-center justify-center ${color}`}>
                <div className="icon-leaf text-xl"></div>
            </div>
            <span className={`font-bold text-xl tracking-tight ${color === 'text-white' ? 'text-white' : 'text-slate-800'}`}>
                Gramin<span className="text-green-600">Health</span>
            </span>
        </div>
    );
}