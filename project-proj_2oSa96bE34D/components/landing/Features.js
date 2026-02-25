function Features() {
    const features = [
        {
            icon: 'icon-wifi-off',
            title: 'Works Offline',
            desc: 'Designed for low connectivity areas. Data syncs automatically when internet is available.'
        },
        {
            icon: 'icon-languages',
            title: 'Multilingual',
            desc: 'Full support for Hindi, Tamil, Telugu, and 8+ regional languages with voice support.'
        },
        {
            icon: 'icon-users',
            title: 'ASHA Enabled',
            desc: 'Special mode for ASHA workers to manage multiple patients and health records.'
        },
        {
            icon: 'icon-file-heart',
            title: 'Digital Records',
            desc: 'Secure cloud storage for prescriptions, lab reports, and vaccination history.'
        }
    ];

    return (
        <div id="features" className="py-20 bg-slate-50" data-name="landing-features" data-file="components/landing/Features.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold text-slate-900 mb-4">Built for Bharat</h2>
                    <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                        Technology tailored for the unique challenges of rural healthcare delivery.
                    </p>
                </div>
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((f, i) => (
                        <div key={i} className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow">
                            <div className="w-12 h-12 bg-green-50 rounded-lg flex items-center justify-center text-green-600 mb-4">
                                <div className={`${f.icon} text-2xl`}></div>
                            </div>
                            <h3 className="text-xl font-bold mb-2">{f.title}</h3>
                            <p className="text-slate-600">{f.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}