function Hero() {
    return (
        <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" data-name="landing-hero" data-file="components/landing/Hero.js">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-50 text-green-700 text-sm font-medium mb-6">
                        <span className="flex h-2 w-2 rounded-full bg-green-600"></span>
                        Connecting 5,000+ Villages
                    </div>
                    <h1 className="text-5xl md:text-6xl font-extrabold text-slate-900 leading-tight mb-6">
                        Healthcare for Every <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-teal-600">Gramin</span> Citizen
                    </h1>
                    <p className="text-xl text-slate-600 mb-8 leading-relaxed">
                        Connecting rural patients with city doctors instantly. Works with low internet, supports local languages, and empowers ASHA workers.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <a href="mobile-app.html" className="btn btn-primary text-lg px-8 py-3">
                            <div className="icon-smartphone text-xl"></div>
                            Try App Demo
                        </a>
                        <a href="dashboard.html" className="btn btn-outline text-lg px-8 py-3">
                            <div className="icon-layout-dashboard text-xl"></div>
                            Doctor Dashboard
                        </a>
                    </div>
                </div>
                <div className="relative">
                    <div className="absolute -inset-4 bg-gradient-to-r from-green-100 to-teal-100 rounded-full blur-3xl opacity-50"></div>
                    <img 
                        src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
                        alt="Doctor consulting rural patient" 
                        className="relative rounded-2xl shadow-2xl border-4 border-white"
                    />
                    <div className="absolute -bottom-6 -left-6 bg-white p-4 rounded-xl shadow-xl border border-slate-50 flex items-center gap-4 animate-bounce duration-1000">
                        <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-orange-600">
                            <div className="icon-phone-call text-xl"></div>
                        </div>
                        <div>
                            <p className="text-sm text-slate-500 font-medium">Emergency Response</p>
                            <p className="text-lg font-bold text-slate-900">&lt; 5 mins</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}