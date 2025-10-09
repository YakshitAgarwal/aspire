"use client";

import { useState, useEffect } from "react";
import {
  Heart,
  Users,
  TrendingUp,
  DollarSign,
  Music,
  Palette,
} from "lucide-react";

export default function LandingPage() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white overflow-hidden flex flex-col">
      {/* Animated Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob"></div>
        <div className="absolute top-40 right-10 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-2000"></div>
        <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-blob animation-delay-4000"></div>
      </div>

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <header className="container mx-auto px-6 py-4">
          <nav className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-purple-600 rounded-full flex items-center justify-center font-bold text-xl">
                F
              </div>
              <span className="text-xl font-bold">ASPIRE</span>
            </div>
            <button className="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-full font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/50">
              Connect Wallet
            </button>
          </nav>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-6 py-8 text-center flex-shrink-0">
          <h1
            className="text-5xl md:text-6xl font-extrabold mb-3 animate-fade-in-up"
            style={{ animationDelay: "0.1s" }}
          >
            ASPIRE
          </h1>
          <p
            className="text-2xl md:text-3xl font-bold mb-2 animate-fade-in-up"
            style={{ animationDelay: "0.2s" }}
          >
            FANS STAKE. TALENTS RISE. EVERYONE WINS.
          </p>
          <p
            className="text-lg text-gray-300 max-w-2xl mx-auto mb-6 animate-fade-in-up"
            style={{ animationDelay: "0.3s" }}
          >
            Sustainable Funding for Undiscovered Creators — Athletes, Artists,
            Musicians & More
          </p>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-6 flex-1 flex flex-col justify-center">
          <div className="grid md:grid-cols-3 gap-6 mb-8 h-full">
            {/* Fans Stake */}
            <div
              className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 animate-fade-in-up"
              style={{ animationDelay: "0.4s" }}
            >
              <div className="mb-4 relative">
                <div className="w-24 h-24 mx-auto relative">
                  <div className="absolute inset-0 bg-purple-600 rounded-full opacity-20 animate-pulse"></div>
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl flex items-center justify-center transform rotate-12 hover:rotate-0 transition-transform duration-300">
                      <DollarSign className="w-8 h-8" />
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">
                FANS STAKE
              </h3>
              <p className="text-gray-300 text-center text-[18px] leading-relaxed">
                Stake your capital and receive Liquid Staking Tokens
              </p>
            </div>

            {/* Talents Rise */}
            <div
              className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 animate-fade-in-up"
              style={{ animationDelay: "0.5s" }}
            >
              <div className="mb-4 relative">
                <div className="w-24 h-24 mx-auto relative">
                  <div className="absolute inset-0 bg-blue-600 rounded-full opacity-20 animate-pulse animation-delay-1000"></div>
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="relative w-full h-full flex items-center justify-center">
                      <div className="absolute w-14 h-14 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center -left-2 top-2 animate-bounce-slow">
                        <Music className="w-6 h-6" />
                      </div>
                      <div className="absolute w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center z-10">
                        <Users className="w-8 h-8" />
                      </div>
                      <div className="absolute w-14 h-14 bg-gradient-to-br from-pink-500 to-blue-500 rounded-full flex items-center justify-center -right-2 top-2 animate-bounce-slow animation-delay-2000">
                        <Palette className="w-6 h-6" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">
                TALENTS RISE
              </h3>
              <p className="text-gray-300 text-center text-[18px] leading-relaxed">
                Staking yield automatically funds aspiring creators
              </p>
            </div>

            {/* Everyone Wins */}
            <div
              className="bg-white/5 backdrop-blur-lg rounded-3xl p-8 border border-purple-500/20 hover:border-purple-500/50 transition-all duration-500 hover:transform hover:scale-105 hover:shadow-2xl hover:shadow-purple-500/30 animate-fade-in-up"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="mb-4 relative">
                <div className="w-24 h-24 mx-auto relative">
                  <div className="absolute inset-0 bg-pink-600 rounded-full opacity-20 animate-pulse animation-delay-2000"></div>
                  <div className="relative w-full h-full flex items-center justify-center">
                    <div className="w-24 h-24 rounded-full border-4 border-purple-600 flex items-center justify-center relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-br from-purple-600 to-purple-800"></div>
                      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-br from-blue-600 to-blue-800"></div>
                      <Heart className="w-10 h-10 relative z-10 fill-white animate-heartbeat" />
                    </div>
                  </div>
                </div>
              </div>
              <h3 className="text-2xl font-bold mb-2 text-center">
                EVERYONE WINS
              </h3>
              <p className="text-gray-300 text-center text-[18px] leading-relaxed">
                Empower talent, earn rewards, build a stronger community
              </p>
            </div>
          </div>

          {/* CTA Button */}
          <div
            className="text-center animate-fade-in-up mt-6 mb-4"
            style={{ animationDelay: "0.7s" }}
          >
            <button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 px-10 py-3 rounded-full text-lg font-bold transition-all duration-300 hover:scale-110 hover:shadow-2xl hover:shadow-purple-500/50 group">
              JOIN THE FLOW
              <TrendingUp className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </section>

        {/* Footer */}
        <footer className="container mx-auto px-6 py-3 text-center text-gray-400 text-sm flex-shrink-0">
          <p>
            &copy; 2025 Aspire. Empowering creators through sustainable funding.
          </p>
        </footer>
      </div>

      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes blob {
          0%,
          100% {
            transform: translate(0, 0) scale(1);
          }
          33% {
            transform: translate(30px, -50px) scale(1.1);
          }
          66% {
            transform: translate(-20px, 20px) scale(0.9);
          }
        }

        @keyframes bounce-slow {
          0%,
          100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }

        @keyframes heartbeat {
          0%,
          100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .animate-blob {
          animation: blob 7s infinite;
        }

        .animate-bounce-slow {
          animation: bounce-slow 3s ease-in-out infinite;
        }

        .animate-heartbeat {
          animation: heartbeat 2s ease-in-out infinite;
        }

        .animation-delay-1000 {
          animation-delay: 1s;
        }

        .animation-delay-2000 {
          animation-delay: 2s;
        }

        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}
