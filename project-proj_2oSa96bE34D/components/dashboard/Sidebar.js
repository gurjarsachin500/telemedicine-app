function Sidebar({ activePage, setActivePage }) {
    const menu = [
        { id: 'dashboard', icon: 'icon-layout-dashboard', label: 'Dashboard' },
        { id: 'patients', icon: 'icon-users', label: 'My Patients' },
        { id: 'appointments', icon: 'icon-calendar', label: 'Appointments' },
        { id: 'messages', icon: 'icon-message-square', label: 'Messages' },
        { id: 'analytics', icon: 'icon-chart-bar', label: 'Analytics' },
    ];

    return (
        <aside className="w-[var(--sidebar-width)] bg-white border-r border-gray-200 h-screen fixed left-0 top-0 flex flex-col" data-name="dashboard-sidebar" data-file="components/dashboard/Sidebar.js">
            <div className="p-6 h-16 flex items-center">
                <Logo />
            </div>
            
            <div className="flex-1 py-6 px-4 space-y-1">
                {menu.map((item) => (
                    <button
                        key={item.id}
                        onClick={() => setActivePage(item.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                            activePage === item.id 
                                ? 'bg-teal-50 text-teal-700' 
                                : 'text-slate-600 hover:bg-slate-50'
                        }`}
                    >
                        <div className={`${item.icon} text-lg`}></div>
                        {item.label}
                    </button>
                ))}
            </div>

            <div className="p-4 border-t border-gray-100">
                <div className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80" alt="Dr. Smith" className="w-10 h-10 rounded-full object-cover" />
                    <div>
                        <p className="text-sm font-bold text-slate-800">Dr. A. Gupta</p>
                        <p className="text-xs text-slate-500">General Physician</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}