import React from 'react';
import { Trophy } from 'lucide-react';
import logo from '../assets/logo.png';

const Hero: React.FC = () => {
    return (
        <section id="hero" className="min-h-screen flex flex-col pt-[4.5rem] md:pt-20 border-b-4 border-black bg-[#fffbeb] relative w-full overflow-hidden">


            <div className="container mx-auto px-4 text-center flex-grow flex flex-col justify-center py-1 md:py-2 relative z-10">

                {/* Date Badge */}
                <div className="mb-2 md:mb-6 inline-block rotate-[-2deg] animate-fade-in-up delay-1">
                    <span className="bg-[#FF66C4] border-3 md:border-4 border-black px-4 py-1 md:px-5 md:py-1.5 text-base md:text-xl font-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] md:shadow-[5px_5px_0px_0px_rgba(0,0,0,1)]">
                        MAR 7-8, 2026
                    </span>
                </div>

                {/* Extended Deadline - Pure Typography Neobrutalist */}
                {/* On mobile: in-flow between date badge and logo. On md+: absolutely positioned top-right */}
                <div className="md:absolute md:top-4 md:right-4 lg:right-6 z-30 animate-fade-in-up delay-2 md:scale-90 lg:scale-95 xl:scale-100 mb-2 md:mb-0 flex justify-center md:block scale-[0.85] sm:scale-90">
                    <div className="animate-[wiggle_4s_ease-in-out_infinite] hover:animate-none transform hover:-translate-y-1 hover:translate-x-1 transition-transform duration-200">
                        <style>{`
                            @keyframes wiggle {
                                0%, 90%, 100% { transform: rotate(0deg); }
                                92% { transform: rotate(-5deg) scale(1.05); }
                                94% { transform: rotate(4deg) scale(1.05); }
                                96% { transform: rotate(-3deg) scale(1.05); }
                                98% { transform: rotate(2deg) scale(1.05); }
                            }
                            @keyframes path-wiggle {
                                0%, 100% { transform: rotate(0deg) scale(1); }
                                25% { transform: rotate(2deg) scale(1.02); }
                                75% { transform: rotate(-2deg) scale(0.98); }
                            }
                        `}</style>

                        {/* Pink Arrow - Hidden on mobile */}
                        <div className="absolute -left-14 top-1 md:-left-20 md:-top-5 w-14 md:w-24 text-[#FF66C4] animate-[path-wiggle_2s_ease-in-out_infinite] hidden md:block pointer-events-none">
                            <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" className="transform rotate-[12deg]">
                                <path d="M10,80 Q30,20 80,40" />
                                <path d="M60,20 L80,40 L60,60" />
                            </svg>
                        </div>

                        <a
                            href="/winners"
                            className="block w-[min(92vw,430px)] lg:w-[480px] bg-white border-[3px] md:border-4 border-black p-3 md:p-4 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[10px_10px_0px_0px_rgba(0,0,0,1)] group cursor-pointer relative overflow-visible"
                            aria-label="Check out the winners of SandBox v2.0"
                        >
                            {/* Trophy sticker */}
                            <div className="absolute -top-4 -left-3 md:-top-5 md:-left-4 z-20 bg-[#FFDE59] border-[3px] border-black p-1.5 md:p-2 rotate-[-10deg] shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] group-hover:rotate-[8deg] transition-transform duration-200">
                                <Trophy className="w-6 h-6 md:w-8 md:h-8" strokeWidth={2.5} />
                            </div>

                            {/* The main typographic block */}
                            <div className="flex flex-col relative z-10 font-black leading-[0.85] tracking-tighter text-right uppercase">
                                <span className="text-2xl sm:text-3xl md:text-3xl lg:text-4xl text-black">
                                    Check Out The
                                </span>
                                <span className="text-4xl sm:text-5xl md:text-5xl lg:text-5xl text-[#FFDE59]" style={{ WebkitTextStroke: '2px black' }}>
                                    Winners
                                </span>
                                <span className="text-xl sm:text-2xl md:text-2xl lg:text-3xl text-black mt-1">
                                    Of SandBox v2.0<span className="text-[#FF66C4]">!</span>
                                </span>
                            </div>

                            {/* Action sub-block */}
                            <div className="flex justify-start mt-2">
                                <div className="bg-black text-white px-2 sm:px-3 py-1 sm:py-1.5 transform -rotate-2 border-2 border-transparent group-hover:border-[#FFDE59] transition-colors shadow-[3px_3px_0px_0px_rgba(255,102,196,1)] md:shadow-[4px_4px_0px_0px_rgba(255,102,196,1)]">
                                    <span className="font-bold text-[10px] sm:text-xs uppercase tracking-widest block animate-pulse whitespace-nowrap">
                                        Results Are In →
                                    </span>
                                </div>
                            </div>

                            {/* Brutalist accents */}
                            <div className="absolute top-2 right-2 w-2 h-2 bg-black rounded-full" />
                        </a>
                    </div>
                </div>

                {/* Sandbox Logo */}
                <div className="flex justify-center mb-4 md:mb-3 animate-fade-in delay-2">
                    <img
                        src={logo}
                        alt="Sandbox Logo"
                        className="w-full max-w-[16rem] md:max-w-sm border-3 md:border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] hover:rotate-1 transition-transform duration-200"
                    />
                </div>

                {/* Title Sponsor Section - Center (Bigger) */}
                <div className="flex justify-center mb-2 md:mb-4 animate-fade-in delay-3">
                    <div className="relative bg-white border-3 md:border-4 border-black px-3 md:px-8 py-2 md:py-3 shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] md:shadow-[8px_8px_0px_0px_rgba(0,0,0,1)] inline-flex flex-col items-center gap-1 md:gap-2 animate-pulse-glow mx-2 max-w-[calc(100%-1rem)] overflow-hidden">
                        {/* Radiating pixel particles — edges */}
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        <span className="pixel-particle" /><span className="pixel-particle" />
                        {/* Corner long-range small particles */}
                        <span className="pixel-particle sm" /><span className="pixel-particle sm" />
                        <span className="pixel-particle sm" /><span className="pixel-particle sm" />
                        <span className="pixel-particle sm" /><span className="pixel-particle sm" />
                        <span className="pixel-particle sm" /><span className="pixel-particle sm" />

                        {/* Animated "We Proudly Present" text */}
                        <span className="sponsor-intro-text text-[9px] sm:text-xs md:text-sm">
                            We Proudly Present The Title Sponsor Of This Hackathon
                        </span>

                        <img
                            src="/title-sponser.png"
                            alt="HackerSchool - Title Sponsor"
                            className="h-12 md:h-24 object-contain hover:scale-105 transition-transform duration-300 animate-fade-in delay-3500"
                        />
                    </div>
                </div>

                {/* Tagline Row with Sponsors: DERBI (Left) - Tagline (Center) - Sagar (Right) */}
                <div className="flex flex-col md:flex-row justify-center items-center gap-2 md:gap-8 mb-1 w-full max-w-6xl mx-auto px-4">
                    {/* Tagline - order-1 on mobile, order-2 on desktop */}
                    <p className="order-1 md:order-2 text-sm md:text-base font-bold max-w-lg mx-auto bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] animate-fade-in delay-4">
                        24 Hours of Creation, Collaboration, and Chaos. <br />
                        Build the future in the Sandbox.
                    </p>

                    {/* Logos Container - Side by side on mobile, part of main flex on desktop */}
                    <div className="order-2 flex flex-row justify-center items-center gap-6 md:contents">
                        {/* DERBI Logo - Left */}
                        <div className="md:order-1 animate-fade-in delay-4000">
                            <img
                                src="/DERBI.png"
                                alt="DERBI Foundation"
                                className="h-10 md:h-20 object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                            />
                        </div>

                        {/* Sagar Logo - Right */}
                        <div className="md:order-3 animate-fade-in delay-4000">
                            <img
                                src="/Sagar_Logo.png"
                                alt="Sagar Hospitals"
                                className="h-10 md:h-20 object-contain hover:scale-105 transition-transform duration-300 drop-shadow-sm"
                            />
                        </div>
                    </div>
                </div>

                {/* CTA Buttons */}
                <div className="flex flex-col md:flex-row gap-4 md:gap-4 justify-center items-center animate-fade-in-up delay-5 mt-2 md:mt-2">
                    {/* Apply with Devfolio - with cursive text and arrow */}
                    <div className="relative flex flex-col items-center">
                        {/* Cursive text + arrow above button */}
                        <div className="flex items-end gap-1 mb-1 md:mb-2">
                            <span
                                className="text-xl md:text-2xl transform -rotate-3 font-bold"
                                style={{ fontFamily: "'Caveat', cursive" }}
                            >
                                Apply with
                            </span>
                            {/* Curved arrow pointing down */}
                            <svg
                                className="w-8 h-8 transform translate-y-1"
                                viewBox="0 0 40 40"
                                fill="none"
                            >
                                <path
                                    d="M8 8 Q 30 5, 28 25"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M22 22 L 28 27 L 33 20"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </div>

                        {/* Black Devfolio button */}
                        <a
                            href="https://aegis-sandbox-v.devfolio.co/overview?slug=aegis-sandbox-v.devfolio.co"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="neo-button px-6 py-3 bg-black flex items-center justify-center hover:bg-gray-800 transition-colors h-14 w-[280px] md:w-auto"
                        >
                            <img src="/Devfolio_Logo-Black.png" alt="Devfolio" className="h-8 md:h-9 brightness-0 invert" />
                        </a>
                    </div>

                    {/* Join Discord - with cursive text and arrow */}
                    <div className="relative flex flex-col items-center">
                        {/* Cursive text + arrow above button (arrow from right to left) */}
                        <div className="flex items-end gap-1 mb-1 md:mb-2">
                            {/* Curved arrow pointing down-left */}
                            <svg
                                className="w-8 h-8 transform translate-y-1 scale-x-[-1]"
                                viewBox="0 0 40 40"
                                fill="none"
                            >
                                <path
                                    d="M8 8 Q 30 5, 28 25"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                />
                                <path
                                    d="M22 22 L 28 27 L 33 20"
                                    stroke="black"
                                    strokeWidth="2.5"
                                    fill="none"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                            <span
                                className="text-xl md:text-2xl transform -rotate-3 font-bold"
                                style={{ fontFamily: "'Caveat', cursive" }}
                            >
                                Join
                            </span>
                        </div>

                        {/* Dark Discord button with logo and text */}
                        <a
                            href="https://discord.gg/NkdPRp8RGm"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="neo-button px-6 py-3 bg-[#1A1A1A] flex items-center justify-center gap-3 hover:bg-[#2A2A2A] transition-colors h-14 w-[280px] md:w-auto"
                        >
                            <img src="/discordgg.svg" alt="Discord" className="h-8 md:h-10 brightness-0 invert" />
                            <span className="text-white font-bold text-xl md:text-2xl tracking-wide normal-case">Discord.gg</span>
                        </a>
                    </div>
                </div>
            </div>

            <div className="w-full overflow-hidden border-t-4 border-black mt-1 pixel-bg-yellow">
                <div className="whitespace-nowrap py-3 animate-marquee font-black text-xl">
                    BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON • BUILD • BREAK • CREATE • SANDBOX • HACKATHON •
                </div>
            </div>
        </section>
    );
};

export default Hero;
