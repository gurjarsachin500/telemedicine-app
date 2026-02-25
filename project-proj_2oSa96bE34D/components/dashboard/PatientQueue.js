function PatientQueue() {
    const patients = [
        { id: 1, name: 'Rajesh Kumar', age: 45, village: 'Kishanpur', time: '10:30 AM', status: 'Waiting', type: 'Video' },
        { id: 2, name: 'Sita Devi', age: 62, village: 'Rampur', time: '10:45 AM', status: 'Waiting', type: 'Audio' },
        { id: 3, name: 'Mohan Lal', age: 38, village: 'Chandpur', time: '11:00 AM', status: 'Confirmed', type: 'In-Person' },
        { id: 4, name: 'Gita Singh', age: 28, village: 'Kishanpur', time: '11:15 AM', status: 'Confirmed', type: 'Video' },
    ];

    return (
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden" data-name="patient-queue" data-file="components/dashboard/PatientQueue.js">
            <div className="px-6 py-4 border-b border-gray-100 flex justify-between items-center">
                <h3 className="font-bold text-slate-800">Today's Queue</h3>
                <button className="text-sm text-teal-600 font-medium hover:underline">View All</button>
            </div>
            <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                    <thead className="bg-gray-50 text-slate-500 font-medium">
                        <tr>
                            <th className="px-6 py-3">Patient</th>
                            <th className="px-6 py-3">Village</th>
                            <th className="px-6 py-3">Time</th>
                            <th className="px-6 py-3">Type</th>
                            <th className="px-6 py-3">Status</th>
                            <th className="px-6 py-3 text-right">Action</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100">
                        {patients.map(p => (
                            <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4">
                                    <div>
                                        <p className="font-medium text-slate-900">{p.name}</p>
                                        <p className="text-xs text-slate-500">{p.age} yrs • Male</p>
                                    </div>
                                </td>
                                <td className="px-6 py-4 text-slate-600">{p.village}</td>
                                <td className="px-6 py-4 font-medium text-slate-900">{p.time}</td>
                                <td className="px-6 py-4">
                                    <span className="flex items-center gap-1 text-slate-600">
                                        <div className={`text-base ${p.type === 'Video' ? 'icon-video' : p.type === 'Audio' ? 'icon-phone' : 'icon-user'}`}></div>
                                        {p.type}
                                    </span>
                                </td>
                                <td className="px-6 py-4">
                                    <span className="px-2 py-1 rounded-full text-xs font-medium bg-amber-50 text-amber-700 border border-amber-100">
                                        {p.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 text-right">
                                    <button className="btn btn-primary text-xs py-1.5 px-3">
                                        Start
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}