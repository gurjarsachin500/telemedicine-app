// Important: DO NOT remove this `ErrorBoundary` component.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <button onClick={() => window.location.reload()} className="btn btn-black">Reload Page</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
    const [activePage, setActivePage] = React.useState('dashboard');

    return (
        <div className="min-h-screen bg-gray-50" data-name="dashboard-app" data-file="dashboard-app.js">
            <Sidebar activePage={activePage} setActivePage={setActivePage} />
            
            <main className="ml-[var(--sidebar-width)] p-8">
                {/* Header */}
                <header className="flex justify-between items-center mb-8">
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900">Dashboard Overview</h1>
                        <p className="text-slate-500">Welcome back, Dr. Gupta</p>
                    </div>
                    <div className="flex items-center gap-4">
                        <button className="p-2 bg-white border border-gray-200 rounded-lg text-slate-600 hover:text-teal-600">
                            <div className="icon-bell text-xl"></div>
                        </button>
                        <button className="btn bg-slate-900 text-white flex items-center gap-2">
                            <div className="icon-plus text-lg"></div> New Patient
                        </button>
                    </div>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-4 gap-6 mb-8">
                    <StatCard 
                        title="Total Patients" 
                        value="1,284" 
                        change="+12% this month"
                        icon="icon-users"
                        color="bg-blue-100 text-blue-600"
                    />
                    <StatCard 
                        title="Today's Queue" 
                        value="18" 
                        icon="icon-clock"
                        color="bg-amber-100 text-amber-600"
                    />
                    <StatCard 
                        title="Consultations" 
                        value="842" 
                        icon="icon-video"
                        color="bg-teal-100 text-teal-600"
                    />
                    <StatCard 
                        title="Critical Alerts" 
                        value="3" 
                        icon="icon-triangle-alert"
                        color="bg-red-100 text-red-600"
                    />
                </div>

                <div className="grid grid-cols-3 gap-8">
                    <div className="col-span-2">
                        <PatientQueue />
                    </div>
                    <div className="col-span-1 space-y-6">
                        {/* Next Patient Card */}
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-slate-800 mb-4">Up Next</h3>
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-16 h-16 rounded-full bg-slate-100 flex items-center justify-center text-slate-400 text-2xl font-bold">RK</div>
                                <div>
                                    <h4 className="text-lg font-bold">Rajesh Kumar</h4>
                                    <p className="text-slate-500 text-sm">Symptoms: Fever, Cough</p>
                                </div>
                            </div>
                            <div className="space-y-3">
                                <button className="w-full btn btn-primary flex items-center justify-center gap-2 py-3">
                                    <div className="icon-video"></div> Start Consultation
                                </button>
                                <button className="w-full btn border border-gray-200 text-slate-600 hover:bg-gray-50">
                                    View Patient History
                                </button>
                            </div>
                        </div>

                        {/* Quick Notes */}
                        <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                            <h3 className="font-bold text-slate-800 mb-4">ASHA Updates</h3>
                            <div className="space-y-4">
                                <div className="flex gap-3 items-start p-3 bg-blue-50 rounded-lg">
                                    <div className="icon-info text-blue-600 mt-0.5 shrink-0"></div>
                                    <p className="text-sm text-blue-800">Vaccination drive completed in Rampur village. 150 kids covered.</p>
                                </div>
                                <div className="flex gap-3 items-start p-3 bg-orange-50 rounded-lg">
                                    <div className="icon-circle-alert text-orange-600 mt-0.5 shrink-0"></div>
                                    <p className="text-sm text-orange-800">Water contamination reported in Chandpur. Expect rise in stomach cases.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);