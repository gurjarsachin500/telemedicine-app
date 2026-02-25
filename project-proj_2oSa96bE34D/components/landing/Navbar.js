function Navbar() {
    return (
        <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-gray-100" data-name="landing-navbar" data-file="components/landing/Navbar.js">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    <Logo />
                    <div className="hidden md:flex items-center space-x-8">
                        <a href="#features" className="text-gray-600 hover:text-green-600 font-medium">Features</a>
                        <a href="#impact" className="text-gray-600 hover:text-green-600 font-medium">Impact</a>
                        <a href="#contact" className="text-gray-600 hover:text-green-600 font-medium">Contact</a>
                    </div>
                    <div className="flex items-center gap-3">
                        <a href="mobile-app.html" className="btn btn-outline text-sm">Patient Login</a>
                        <a href="dashboard.html" className="btn btn-primary text-sm shadow-lg shadow-green-100">Doctor Portal</a>
                    </div>
                </div>
            </div>
        </nav>
    );
}