import React, { useState } from "react";
import Logo from "./Logo";
import Login from "./Login";
import {
    MapPinIcon,
    ShieldCheckIcon,
    CurrencyRupeeIcon,
    GithubIcon,
    InstagramIcon,
    XIcon,
} from "./Icon";

// ✅ Props types
interface LandingHeaderProps {
    onLoginClick: () => void;
    onSignUpClick: () => void;
}

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    delay: string;
}

interface LandingPageProps {
    onLogin: (username: string) => void;
}

// ✅ Header component
const LandingHeader: React.FC<LandingHeaderProps> = ({
onLoginClick,
onSignUpClick,
}) => (
    <header className="absolute top-0 left-0 right-0 z-30">
        <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center">
            <Logo className="h-12 w-auto" />
        </div>
        <div className="flex items-center gap-4">
            <button
            onClick={onLoginClick}
            className="text-slate-300 hover:text-white font-semibold transition-colors duration-200"
            >
            Login
            </button>
            <button
            onClick={onSignUpClick}
            className="px-4 py-2 bg-gradient-to-br from-[#636CCB] to-[#70B2B2] text-white font-semibold rounded-lg shadow-md hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-2 focus:ring-[#6E8CFB] focus:ring-opacity-75 transition-all duration-200 transform hover:scale-105"
            >
            Sign Up
            </button>
        </div>
        </nav>
    </header>
);

// ✅ FeatureCard component
const FeatureCard: React.FC<FeatureCardProps> = ({
icon,
title,
description,
delay,
}) => (
    <div
        className={`group bg-gradient-to-br from-[#234C6A]/60 to-[#1B3C53]/60 p-8 rounded-2xl border border-[#4A6E8A] hover:border-[#6E8CFB] transform hover:-translate-y-3 transition-all duration-300 ease-in-out animate-fadeInUp ${delay} opacity-0 backdrop-blur-sm hover:shadow-2xl hover:shadow-[#6E8CFB]/20`}
        style={{ animationFillMode: "forwards" }}
    >
        <div className="flex items-center justify-center h-16 w-16 rounded-2xl bg-gradient-to-br from-[#636CCB] to-[#4c54a1] mb-6 border border-[#6E8CFB]/50 group-hover:scale-110 transition-transform duration-300 shadow-lg">
        {icon}
        </div>
        <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-[#6E8CFB] transition-colors">
        {title}
        </h3>
        <p className="text-slate-400 leading-relaxed group-hover:text-slate-300 transition-colors">
        {description}
        </p>
    </div>
);

// ✅ Main LandingPage
const LandingPage: React.FC<LandingPageProps> = ({ onLogin }) => {
const [isLoginVisible, setLoginVisible] = useState<boolean>(false);

const handleSignUpClick = () => setLoginVisible(true);

return (
        <div className="min-h-screen bg-gradient-to-br from-[#0F2634] via-[#1B3C53] to-[#234C6A] text-white overflow-y-auto relative">
        <LandingHeader
            onLoginClick={() => setLoginVisible(true)}
            onSignUpClick={handleSignUpClick}
        />

        {/* Hero Section */}
        <section className="relative pt-32 pb-20 sm:pt-40 sm:pb-28 text-center flex flex-col items-center justify-center overflow-hidden min-h-[90vh]">
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-[#636CCB]/20 rounded-full blur-3xl animate-pulse"></div>
            <div className="absolute -bottom-40 -right-40 w-[600px] h-[600px] bg-[#6E8CFB]/20 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#4c54a1]/10 rounded-full blur-3xl animate-pulse animation-delay-1000"></div>

            <div className="container mx-auto px-6 relative z-10">
            <div
                className="inline-block mb-4 px-4 py-2 bg-[#234C6A]/60 border border-[#6E8CFB]/50 rounded-full text-[#6E8CFB] text-sm font-semibold backdrop-blur-sm animate-fadeInUp opacity-0"
                style={{ animationDelay: "0ms", animationFillMode: "forwards" }}
            >
                🚀 Welcome to the Future of Property Management
            </div>

            <h1
                className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-6 leading-tight animate-fadeInUp opacity-0"
                style={{ animationDelay: "100ms", animationFillMode: "forwards" }}
            >
                The Future of <br />
                <span className="bg-gradient-to-r from-[#6E8CFB] via-[#636CCB] to-[#4c54a1] text-transparent bg-clip-text animate-gradient">
                Digital Land Registry
                </span>
                <br /> is Here.
            </h1>

            <p
                className="max-w-3xl mx-auto text-xl sm:text-2xl text-slate-300 mb-10 leading-relaxed animate-fadeInUp opacity-0"
                style={{ animationDelay: "300ms", animationFillMode: "forwards" }}
            >
                DigiEstate revolutionizes land transactions with a{" "}
                <span className="text-[#6E8CFB] font-semibold">secure</span>,{" "}
                <span className="text-[#6E8CFB] font-semibold">transparent</span>,
                and{" "}
                <span className="text-[#6E8CFB] font-semibold">user-friendly</span>{" "}
                platform. Register, verify, and trade properties with confidence.
            </p>

            <div
                className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-fadeInUp opacity-0"
                style={{ animationDelay: "500ms", animationFillMode: "forwards" }}
            >
                <button
                onClick={() => setLoginVisible(true)}
                className="px-10 py-4 bg-gradient-to-br from-[#636CCB] to-[#70B2B2] text-white font-bold text-lg rounded-xl shadow-2xl hover:shadow-[#6E8CFB]/50 hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-4 focus:ring-[#6E8CFB] focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                Get Started
                </button>
                <button
                onClick={() =>
                    document
                    .getElementById("features")
                    ?.scrollIntoView({ behavior: "smooth" })
                }
                className="px-10 py-4 bg-[#234C6A]/60 backdrop-blur-sm border-2 border-[#6E8CFB]/50 text-white font-bold text-lg rounded-xl hover:bg-[#234C6A]/80 hover:border-[#6E8CFB] focus:outline-none focus:ring-4 focus:ring-[#6E8CFB] focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105"
                >
                Learn More
                </button>
            </div>
            </div>
        </section>

        {/* Features Section */}
        <section
            id="features"
            className="py-24 bg-gradient-to-b from-transparent to-[#0F2634]/50 relative"
        >
            <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
            <div className="container mx-auto px-6 relative z-10">
            <div className="text-center mb-16">
                <div className="inline-block mb-4 px-4 py-2 bg-[#234C6A]/60 border border-[#6E8CFB]/50 rounded-full text-[#6E8CFB] text-sm font-semibold backdrop-blur-sm">
                ✨ Features
                </div>
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
                Why Choose <span className="text-[#6E8CFB]">DigiEstate</span>?
                </h2>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                A comprehensive solution for modern property management with
                cutting-edge technology.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
                <FeatureCard
                icon={<MapPinIcon className="h-8 w-8 text-white" />}
                title="Interactive Mapping"
                description="Visually register your property by drawing boundaries directly on a high-resolution satellite map. Explore available land with intuitive controls and real-time updates."
                delay="[--delay:300ms]"
                />
                <FeatureCard
                icon={<ShieldCheckIcon className="h-8 w-8 text-white" />}
                title="Verified Ownership"
                description="Our robust verification process ensures that all listed properties have their legal documents checked and approved by experts, minimizing fraud and ensuring peace of mind."
                delay="[--delay:400ms]"
                />
                <FeatureCard
                icon={<CurrencyRupeeIcon className="h-8 w-8 text-white" />}
                title="Direct Transactions"
                description="Connect directly with verified buyers and sellers. Our platform facilitates transparent purchase requests and streamlines the entire transaction process securely."
                delay="[--delay:500ms]"
                />
            </div>
            </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-[#636CCB]/20 to-[#6E8CFB]/20 blur-3xl"></div>
            <div className="container mx-auto px-6 relative z-10">
            <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#234C6A]/60 to-[#1B3C53]/60 p-12 rounded-3xl border border-[#4A6E8A] backdrop-blur-sm shadow-2xl">
                <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Property Experience?
                </h2>
                <p className="text-xl text-slate-300 mb-8 leading-relaxed">
                Join thousands of users who trust DigiEstate for secure and
                transparent land transactions.
                </p>
                <button
                onClick={() => setLoginVisible(true)}
                className="px-12 py-5 bg-gradient-to-br from-[#636CCB] to-[#70B2B2] text-white font-bold text-xl rounded-xl shadow-2xl hover:shadow-[#6E8CFB]/50 hover:from-[#737cdb] hover:to-[#5c64b1] focus:outline-none focus:ring-4 focus:ring-[#6E8CFB] focus:ring-opacity-50 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
                >
                Get Started Now
                </button>
            </div>
            </div>
        </section>

        {/* Footer */}
        <footer className="py-12 bg-[#0F2634] relative border-t border-[#4A6E8A]/30">
            <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
                {/* Logo and Description */}
                <div className="col-span-1">
                <Logo className="h-12 w-auto mb-4" />
                <p className="text-slate-400 text-sm leading-relaxed">
                    Revolutionizing land transactions with secure, transparent, and
                    user-friendly digital solutions.
                </p>
                </div>

                {/* Quick Links */}
                <div className="col-span-1">
                <h3 className="text-white font-bold text-lg mb-4">
                    Quick Links
                </h3>
                <ul className="space-y-2">
                    <li>
                    <a
                        href="#features"
                        className="text-slate-400 hover:text-[#6E8CFB] transition-colors text-sm"
                    >
                        Features
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-slate-400 hover:text-[#6E8CFB] transition-colors text-sm"
                    >
                        About Us
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-slate-400 hover:text-[#6E8CFB] transition-colors text-sm"
                    >
                        Contact
                    </a>
                    </li>
                    <li>
                    <a
                        href="#"
                        className="text-slate-400 hover:text-[#6E8CFB] transition-colors text-sm"
                    >
                        Privacy Policy
                    </a>
                    </li>
                </ul>
                </div>

                {/* Social Links */}
                <div className="col-span-1">
                <h3 className="text-white font-bold text-lg mb-4">
                    Connect With Us
                </h3>
                <div className="flex gap-4">
                    <a
                    href="#"
                    className="w-12 h-12 bg-[#234C6A] hover:bg-[#636CCB] rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group"
                    aria-label="GitHub"
                    >
                    <GithubIcon className="h-6 w-6 text-slate-300 group-hover:text-white transition-colors" />
                    </a>
                    <a
                    href="#"
                    className="w-12 h-12 bg-[#234C6A] hover:bg-gradient-to-br hover:from-purple-600 hover:to-pink-600 rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group"
                    aria-label="Instagram"
                    >
                    <InstagramIcon className="h-6 w-6 text-slate-300 group-hover:text-white transition-colors" />
                    </a>
                    <a
                    href="#"
                    className="w-12 h-12 bg-[#234C6A] hover:bg-black rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 group"
                    aria-label="X (Twitter)"
                    >
                    <XIcon className="h-6 w-6 text-slate-300 group-hover:text-white transition-colors" />
                    </a>
                </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-[#4A6E8A]/30">
                <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                <p className="text-slate-500 text-sm text-center md:text-left">
                    © {new Date().getFullYear()} DigiEstate. All rights reserved.
                </p>
                <p className="text-slate-600 text-xs text-center md:text-right">
                    A demonstration project showcasing modern web technologies for
                    land registry.
                </p>
                </div>
            </div>
            </div>
        </footer>

        {isLoginVisible && (
            <Login onLogin={onLogin} onClose={() => setLoginVisible(false)} />
        )}
        </div>
    );
};

export default LandingPage;
