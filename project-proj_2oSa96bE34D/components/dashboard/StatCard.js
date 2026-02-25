function StatCard({ title, value, change, icon, color }) {
    return (
        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm" data-name="stat-card" data-file="components/dashboard/StatCard.js">
            <div className="flex justify-between items-start mb-4">
                <div className={`w-10 h-10 rounded-lg ${color} flex items-center justify-center`}>
                    <div className={`${icon} text-xl`}></div>
                </div>
                {change && (
                    <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-1 rounded-full">
                        {change}
                    </span>
                )}
            </div>
            <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
            <p className="text-2xl font-bold text-slate-900">{value}</p>
        </div>
    );
}