import React from 'react';
import { useNavigate } from 'react-router';

const ErrorPage = () => {
    const navigate = useNavigate();


    return (
        <div className="min-h-screen bg-linear-to-br from-gray-900 via-purple-900 to-gray-900 flex items-center justify-center px-4">
            <div className="relative">
                {/* Animated background elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-96 h-96 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
                    <div className="w-96 h-96 bg-pink-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse animation-delay-2000"></div>
                </div>

                {/* Main content */}
                <div className="relative text-center z-10">
                    {/* Glitch effect 404 */}
                    <div className="relative">
                        <h1 className="text-9xl md:text-[12rem] font-bold text-white mb-4 glitch-text" data-text="404">
                            404
                        </h1>
                    </div>

                    {/* Error message */}
                    <div className="space-y-4 mb-8">
                        <h2 className="text-2xl md:text-4xl font-semibold text-white">
                            Oops! Page Not Found
                        </h2>
                        <p className="text-gray-300 text-lg max-w-md mx-auto">
                            The page you're looking for doesn't exist or has been moved to another URL.
                        </p>
                    </div>

                    {/* Action buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => navigate(-1)}
                            className="px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg text-white font-medium hover:bg-white/20 transition-all duration-300 transform hover:scale-105"
                        >
                            Go Back
                        </button>
                    </div>

                    {/* Additional info */}
                    <div className="mt-12 text-gray-400 text-sm">
                        <p>Error Code: 404 | Resource Not Found</p>
                    </div>
                </div>
            </div>

            {/* Add custom styles */}
            <style jsx>{`
                @keyframes glitch {
                    0%, 100% { transform: skew(0deg, 0deg); }
                    95% { transform: skew(0deg, 0deg); }
                    96% { transform: skew(5deg, 2deg); }
                    97% { transform: skew(-3deg, -1deg); }
                    98% { transform: skew(2deg, 0deg); }
                    99% { transform: skew(-2deg, 1deg); }
                }

                .glitch-text {
                    position: relative;
                    animation: glitch 3s infinite;
                }

                .glitch-text::before,
                .glitch-text::after {
                    content: attr(data-text);
                    position: absolute;
                    top: 0;
                    left: 0;
                    width: 100%;
                    height: 100%;
                }

                .glitch-text::before {
                    animation: glitch 0.3s infinite;
                    color: #ff00ff;
                    z-index: -1;
                }

                .glitch-text::after {
                    animation: glitch 0.3s infinite reverse;
                    color: #00ffff;
                    z-index: -2;
                }

                .animation-delay-2000 {
                    animation-delay: 2s;
                }
            `}</style>
        </div>
    );
};

export default ErrorPage;