import React, { useState } from 'react';
import Logo from './Logo';
import Login from './Login';
import { MapPinIcon, ShieldCheckIcon, CurrencyRupeeIcon } from './icons';

interface LandingPageProps {
  onLogin: (username: string) => void;
}

const LandingHeader = ({ onLoginClick, onSignUpClick }: { onLoginClick: () => void, onSignUpClick: () => void }) => (
    <header className="absolute top-0 left-0 right-0 z-30">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
            <div className="flex items-center">
                <Logo className="h-12 w-auto" />
            </div>
            <div className="flex items-center gap-4">
                <button onClick={onLoginClick} className="text-slate-300 hover:text-white font-semibold transition-colors duration-200">
                    Login
                </button>
                <button onClick={onSignUpClick} className="px-5 py-2 bg-gradient-to-br from-[#636CCB] to-[#4c54a1] text-white font-semibold rounded-lg shadow-md hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-200">
                    Sign Up
                </button>
            </div>
        </nav>
    </header>
);

const FeatureCard = ({ icon, title, description, delay }: { icon: React.ReactNode, title: string, description: string, delay: string }) => (
    <div className={`bg-[#234C6A]/50 p-6 rounded-xl border border-[#4A6E8A] transform hover:-translate-y-2 transition-transform duration-300 ease-in-out animate-fadeInUp ${delay} opacity-0`} style={{animationFillMode: 'forwards'}}>
        <div className="flex items-center justify-center h-12 w-12 rounded-full bg-[#1B3C53] mb-4 border border-[#636CCB]/50">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
        <p className="text-slate-400 leading-relaxed">{description}</p>
    </div>
);

const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
    const [isLoginVisible, setLoginVisible] = useState(false);

    const handleSignUpClick = () => {
        // For this demo, Sign Up will also open the login modal.
        // A real application would have a separate registration flow.
        setLoginVisible(true);
    };

    return (
        <div className="min-h-screen bg-[#1B3C53] text-white overflow-y-auto relative">
            <LandingHeader onLoginClick={() => setLoginVisible(true)} onSignUpClick={handleSignUpClick} />

            {/* Hero Section */}
            <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 text-center flex flex-col items-center justify-center overflow-hidden">
                 <div className="absolute inset-0 bg-grid-pattern opacity-10"></div>
                 <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#636CCB]/10 rounded-full blur-3xl animate-pulse"></div>
                 <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-[#6E8CFB]/10 rounded-full blur-3xl animate-pulse animation-delay-400"></div>
                <div className="container mx-auto px-6 relative z-10">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-4 leading-tight animate-fadeInUp opacity-0" style={{animationDelay: '100ms', animationFillMode: 'forwards'}}>
                        The Future of <span className="text-[#6E8CFB]">Digital Land Registry</span> is Here.
                    </h1>
                    <p className="max-w-3xl mx-auto text-lg sm:text-xl text-slate-300 mb-8 animate-fadeInUp opacity-0" style={{animationDelay: '300ms', animationFillMode: 'forwards'}}>
                        DigiEstate revolutionizes land transactions with a secure, transparent, and user-friendly platform. Register, verify, and trade properties with confidence using our interactive mapping technology.
                    </p>
                    <div className="animate-fadeInUp opacity-0" style={{animationDelay: '500ms', animationFillMode: 'forwards'}}>
                        <button onClick={() => setLoginVisible(true)} className="px-8 py-3 bg-gradient-to-br from-[#636CCB] to-[#4c54a1] text-white font-bold text-lg rounded-lg shadow-lg hover:shadow-xl hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-300 transform hover:scale-105">
                            Get Started
                        </button>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section id="features" className="py-20 bg-[#234C6A]/30">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-12">
                        <h2 className="text-3xl sm:text-4xl font-bold text-white">Why Choose DigiEstate?</h2>
                        <p className="text-slate-400 mt-2">A comprehensive solution for modern property management.</p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <FeatureCard 
                            icon={<MapPinIcon className="h-6 w-6 text-[#6E8CFB]" />}
                            title="Interactive Mapping"
                            description="Visually register your property by drawing boundaries directly on a high-resolution satellite map. Explore available land with ease."
                            delay="[--delay:300ms]"
                        />
                        <FeatureCard 
                            icon={<ShieldCheckIcon className="h-6 w-6 text-[#6E8CFB]" />}
                            title="Verified Ownership"
                            description="Our robust verification process ensures that all listed properties have their legal documents checked and approved, minimizing fraud."
                            delay="[--delay:400ms]"
                        />
                        <FeatureCard 
                            icon={<CurrencyRupeeIcon className="h-6 w-6 text-[#6E8CFB]" />}
                            title="Direct Transactions"
                            description="Connect directly with verified buyers and sellers. Our platform facilitates transparent purchase requests and streamlines the transaction process."
                            delay="[--delay:500ms]"
                        />
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-8 bg-[#1B3C53]">
                <div className="container mx-auto px-6 text-center text-slate-500">
                    <p>&copy; {new Date().getFullYear()} DigiEstate. All rights reserved.</p>
                    <p className="text-xs mt-1">A demonstration project showcasing modern web technologies for land registry.</p>
                </div>
            </footer>

            {isLoginVisible && (
                <Login onLogin={onLogin} onClose={() => setLoginVisible(false)} />
            )}
        </div>
    );
};

export default LandingPage;