import { Link } from 'react-router-dom';
import { Code, Video, BarChart3 } from 'lucide-react';

const Landing = () => {
    return (
        <div className="min-h-screen flex flex-col bg-white">
            {/* Navbar */}
            <nav className="border-b border-gray-100 sticky top-0 bg-white/80 backdrop-blur-md z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex justify-between items-center">
                    <div className="text-xl font-bold text-gray-900 flex items-center gap-2">
                        <span className="w-8 h-8 bg-[var(--color-primary)] rounded-lg flex items-center justify-center text-white font-bold">P</span>
                        Placement Prep
                    </div>
                    <Link to="/dashboard" className="text-sm font-medium text-gray-600 hover:text-[var(--color-primary)] transition-colors">Login</Link>
                </div>
            </nav>

            {/* Hero */}
            <div className="flex-1 flex flex-col justify-center items-center text-center px-4 py-20 bg-gradient-to-b from-indigo-50/50 to-white">
                <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight font-serif leading-tight">
                    Ace Your Placement
                </h1>
                <p className="text-xl text-gray-600 max-w-2xl mb-10 font-sans leading-relaxed">
                    Practice, assess, and prepare for your dream job with our comprehensive placement readiness platform.
                </p>
                <Link
                    to="/dashboard"
                    className="bg-[var(--color-primary)] text-white px-8 py-4 rounded-full font-semibold text-lg hover:opacity-90 transition-all shadow-lg hover:shadow-indigo-200 transform hover:-translate-y-1"
                >
                    Get Started
                </Link>
            </div>

            {/* Features */}
            <div className="py-24 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Feature 1 */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center text-[var(--color-primary)] mb-6 group-hover:scale-110 transition-transform">
                                <Code className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 font-serif">Practice Problems</h3>
                            <p className="text-gray-600 leading-relaxed">Solve curated coding challenges to sharpen your algorithmic skills.</p>
                        </div>

                        {/* Feature 2 */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-pink-50 rounded-2xl flex items-center justify-center text-pink-600 mb-6 group-hover:scale-110 transition-transform">
                                <Video className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 font-serif">Mock Interviews</h3>
                            <p className="text-gray-600 leading-relaxed">Prepare with realistic AI-driven mock interviews and get feedback.</p>
                        </div>

                        {/* Feature 3 */}
                        <div className="p-8 rounded-2xl bg-white border border-gray-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-50 transition-all duration-300 group">
                            <div className="w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mb-6 group-hover:scale-110 transition-transform">
                                <BarChart3 className="w-7 h-7" />
                            </div>
                            <h3 className="text-2xl font-bold text-gray-900 mb-3 font-serif">Track Progress</h3>
                            <p className="text-gray-600 leading-relaxed">Monitor your growth with detailed analytics and performance insights.</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-gray-900 py-12 text-center text-gray-400 border-t border-gray-800">
                <p className="font-medium">&copy; {new Date().getFullYear()} Placement Readiness Platform. All rights reserved.</p>
            </footer>
        </div>
    );
};

export default Landing;
