import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom'
import { Star, Moon, Sparkles, Menu, X } from 'lucide-react';

const MagicalLandingPage = () => {
    const [stars, setStars] = useState([]);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [hoveredWindow, setHoveredWindow] = useState(null);

    useEffect(() => {
        // Generate random stars for background
        const newStars = Array.from({ length: 80 }, (_, i) => ({
            id: i,
            left: Math.random() * 100,
            top: Math.random() * 100,
            size: Math.random() * 3 + 1,
            animationDelay: Math.random() * 3,
            animationDuration: Math.random() * 2 + 2
        }));
        setStars(newStars);
    }, []);

    const windows = [
        {
            id: 1,
            title: "Moonlight Stories",
            gradient: "from-blue-600 to-purple-600",
            description: "Magical bedtime tales that sparkle under the stars",
            stats: "500+ Stories",
            emoji: "📚"
        },
        {
            id: 2,
            title: "Star Quest Games",
            gradient: "from-orange-500 to-yellow-500",
            description: "Fun adventures where you collect stars and treasures",
            stats: "300+ Games",
            emoji: "🎮"
        },
        {
            id: 3,
            title: "Dream Music",
            gradient: "from-purple-600 to-pink-600",
            description: "Magical melodies and sing-along adventures",
            stats: "200+ Songs",
            emoji: "🎵"
        },
        {
            id: 4,
            title: "Art Gallery",
            gradient: "from-teal-500 to-cyan-500",
            description: "Create colorful masterpieces and magical drawings",
            stats: "Draw & Paint",
            emoji: "🎨"
        },
        {
            id: 5,
            title: "Friendship Corner",
            gradient: "from-pink-500 to-rose-500",
            description: "Make new friends and share fun adventures together",
            stats: "Play Together",
            emoji: "💝"
        },
        {
            id: 6,
            title: "Cloud Kingdom",
            gradient: "from-indigo-600 to-blue-600",
            description: "Explore fluffy clouds and sky-high adventures",
            stats: "Sky Adventures",
            emoji: "☁️"
        }
    ];

    const features = [
        {
            icon: "🔒",
            title: "100% Safe",
            description: "Parent-approved content and kid-friendly environment"
        },
        {
            icon: "🎓",
            title: "Educational",
            description: "Learn while having fun with every adventure"
        },
        {
            icon: "📱",
            title: "Any Device",
            description: "Play on tablets, phones, or computers"
        },
        {
            icon: "🎪",
            title: "Always New",
            description: "Fresh stories and games added every week"
        }
    ];

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
            {/* Animated Stars Background */}
            <div className="fixed inset-0 pointer-events-none">
                {stars.map((star) => (
                    <div
                        key={star.id}
                        className="absolute bg-white rounded-full animate-pulse"
                        style={{
                            left: `${star.left}%`,
                            top: `${star.top}%`,
                            width: `${star.size}px`,
                            height: `${star.size}px`,
                            animationDelay: `${star.animationDelay}s`,
                            animationDuration: `${star.animationDuration}s`
                        }}
                    />
                ))}
            </div>

            {/* Floating Moon */}
            <div className="fixed top-20 right-20 w-24 h-24 bg-gradient-to-br from-yellow-200 to-yellow-400 rounded-full shadow-2xl shadow-yellow-400/50 animate-pulse hidden lg:block z-10" />

            {/* Floating Clouds */}
            <div className="fixed top-1/4 left-0 w-64 h-20 bg-white/5 rounded-full blur-3xl animate-drift" />
            <div className="fixed top-2/3 right-0 w-80 h-24 bg-white/5 rounded-full blur-3xl animate-drift-slow" />

            <div className="relative z-20">
                {/* Navigation */}
                <nav className="container mx-auto px-6 py-6">
                    <div className="flex justify-between items-center">
                        <div className="flex items-center space-x-3">
                            <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                                <Sparkles className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold text-white">Window to Wonder</span>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex space-x-8 text-white">
                            <a href="#features" className="hover:text-yellow-300 transition-colors duration-300">Features</a>
                            <a href="#windows" className="hover:text-yellow-300 transition-colors duration-300">Explore</a>
                            <a href="#about" className="hover:text-yellow-300 transition-colors duration-300">About</a>
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden text-white"
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>

                        <button className="hidden md:block bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-2 rounded-full text-white font-semibold hover:shadow-lg hover:shadow-pink-500/50 transition-all duration-300 hover:scale-105">
                            Sign In
                        </button>
                    </div>

                    {/* Mobile Menu */}
                    {mobileMenuOpen && (
                        <div className="md:hidden mt-4 bg-white/10 backdrop-blur-lg rounded-2xl p-6 space-y-4">
                            <a href="#features" className="block text-white hover:text-yellow-300 transition-colors">Features</a>
                            <a href="#windows" className="block text-white hover:text-yellow-300 transition-colors">Explore</a>
                            <a href="#about" className="block text-white hover:text-yellow-300 transition-colors">About</a>
                            <button className="w-full bg-gradient-to-r from-pink-500 to-rose-500 px-6 py-2 rounded-full text-white font-semibold">
                                Sign In
                            </button>
                        </div>
                    )}
                </nav>

                {/* Hero Section */}
                <section className="container mx-auto px-6 py-20 text-center">
                    <div className="max-w-4xl mx-auto">
                        <div className="mb-8 animate-bounce">
                            <span className="text-7xl">🌟</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
                            Where Every Window
                            <br />
                            <span className="bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 text-transparent bg-clip-text">
                                Opens to Magic
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-blue-200 mb-12 max-w-2xl mx-auto leading-relaxed">
                            Step into a world of enchanting stories, exciting games, and endless adventures designed especially for kids!
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-16">
                            <Link to="/explore">
                                <button className="bg-gradient-to-r from-orange-500 to-yellow-500 px-10 py-4 rounded-full text-white font-bold text-lg shadow-2xl hover:shadow-orange-500/50 hover:scale-105 transition-all duration-300 flex items-center gap-2">
                                    <Star className="w-5 h-5 fill-white" />
                                    Start Your Adventure
                                </button>
                            </Link>
                            <button className="bg-white/10 backdrop-blur-md px-10 py-4 rounded-full text-white font-bold text-lg hover:bg-white/20 transition-all duration-300 border-2 border-white/30">
                                Learn More
                            </button>
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto">
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="text-4xl font-bold text-yellow-300 mb-2">1000+</div>
                                <div className="text-blue-200 text-sm">Stories</div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="text-4xl font-bold text-pink-300 mb-2">500+</div>
                                <div className="text-blue-200 text-sm">Games</div>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="text-4xl font-bold text-purple-300 mb-2">50K+</div>
                                <div className="text-blue-200 text-sm">Happy Kids</div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Magical Windows Section */}
                <section id="windows" className="container mx-auto px-6 py-20">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                            🪟 Magical Windows
                        </h2>
                        <p className="text-xl text-blue-200 max-w-2xl mx-auto">
                            Click any window to discover amazing adventures waiting just for you!
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                        {windows.map((window) => (
                            <div
                                key={window.id}
                                onMouseEnter={() => setHoveredWindow(window.id)}
                                onMouseLeave={() => setHoveredWindow(null)}
                                className={`bg-gradient-to-br ${window.gradient} rounded-3xl p-8 shadow-2xl cursor-pointer relative overflow-hidden transition-all duration-300 transform hover:-translate-y-2 hover:scale-105`}
                            >
                                {/* Decorative Circle */}
                                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />

                                {/* Window Silhouette (like in original design) */}
                                <div className="absolute bottom-0 left-0 right-0 h-24 bg-black/20 rounded-b-3xl flex items-end justify-center pb-4">
                                    <div className="w-8 h-16 bg-black/30 rounded-t-full" />
                                </div>

                                <div className="relative z-10">
                                    <div className={`text-6xl mb-4 transition-transform duration-300 ${hoveredWindow === window.id ? 'scale-110' : ''}`}>
                                        {window.emoji}
                                    </div>
                                    <h3 className="text-3xl font-bold text-white mb-3">{window.title}</h3>
                                    <p className="text-white/90 mb-4">{window.description}</p>
                                    <div className="flex items-center text-yellow-100 font-semibold">
                                        <Star className="w-4 h-4 mr-2 fill-yellow-100" />
                                        <span>{window.stats}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Features Section */}
                <section id="features" className="container mx-auto px-6 py-20">
                    <h2 className="text-4xl md:text-5xl font-bold text-center text-white mb-16">
                        ✨ Why Kids Love Us
                    </h2>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
                        {features.map((feature, index) => (
                            <div
                                key={index}
                                className="bg-white/10 backdrop-blur-md rounded-2xl p-8 text-center border-2 border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 group"
                            >
                                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform duration-300">
                                    {feature.icon}
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-3">{feature.title}</h3>
                                <p className="text-blue-200">{feature.description}</p>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Testimonials/Social Proof */}
                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-4xl mx-auto text-center">
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12">
                            💬 What Parents Say
                        </h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="flex justify-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-blue-100 mb-4">"My kids absolutely love the stories! Safe and educational."</p>
                                <p className="text-purple-300 font-semibold">- Sarah M.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="flex justify-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-blue-100 mb-4">"Finally, a platform I can trust for my children's entertainment!"</p>
                                <p className="text-pink-300 font-semibold">- David L.</p>
                            </div>
                            <div className="bg-white/5 backdrop-blur-sm rounded-2xl p-6 border border-white/10">
                                <div className="flex justify-center mb-4">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-blue-100 mb-4">"The games are fun AND educational. Perfect combination!"</p>
                                <p className="text-cyan-300 font-semibold">- Emily R.</p>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Final CTA */}
                <section className="container mx-auto px-6 py-20">
                    <div className="max-w-4xl mx-auto bg-gradient-to-r from-purple-600 via-pink-600 to-orange-500 rounded-3xl p-12 text-center shadow-2xl">
                        <div className="text-6xl mb-6">🌟✨🎉</div>
                        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                            Ready for an Adventure?
                        </h2>
                        <p className="text-xl md:text-2xl text-white/90 mb-8">
                            Join thousands of kids already exploring magical worlds!
                        </p>
                        <button className="bg-white text-purple-600 px-12 py-5 rounded-full font-bold text-xl hover:scale-110 transition-all duration-300 shadow-2xl">
                            🚀 Start Free Today
                        </button>
                        <p className="text-white/80 mt-4">No credit card required • Free forever</p>
                    </div>
                </section>

                {/* Footer */}
                <footer className="container mx-auto px-6 py-12 text-center border-t border-white/10">
                    <div className="flex justify-center gap-6 mb-6">
                        <Moon className="text-yellow-300 w-8 h-8 animate-pulse" />
                        <Star className="text-purple-300 w-8 h-8 animate-pulse" style={{ animationDelay: '0.5s' }} />
                        <Sparkles className="text-pink-300 w-8 h-8 animate-pulse" style={{ animationDelay: '1s' }} />
                    </div>
                    <p className="text-blue-200 text-lg mb-4">✨ Where every window opens to magic ✨</p>
                    <p className="text-blue-300 text-sm">© 2025 Window to Wonder. Made with 💜 for kids everywhere.</p>
                </footer>
            </div>

            <style>{`
        @keyframes drift {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100vw); }
        }
        
        @keyframes drift-slow {
          0% { transform: translateX(100%); }
          100% { transform: translateX(-100vw); }
        }
        
        .animate-drift {
          animation: drift 40s linear infinite;
        }
        
        .animate-drift-slow {
          animation: drift-slow 60s linear infinite;
        }
      `}</style>
        </div>
    );
};

export default MagicalLandingPage;