
import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, ArrowRight, CheckCircle, Gavel, Hammer } from 'lucide-react';

export default function OnboardingPage() {
    const navigate = useNavigate();
    const [currentIndex, setCurrentIndex] = useState(0);
    const scrollContainerRef = useRef<HTMLDivElement>(null);

    const slides = [
        {
            id: 1,
            title: 'Welcome to SolutionBank',
            description: 'Your trusted partner for home services. Connect with verified local professionals instantly.',
            icon: Shield,
            image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=1000&auto=format&fit=crop', // Modern Living Room
            color: 'text-green-600',
        },
        {
            id: 2,
            title: 'For Homeowners: Competitive Prices',
            description: 'Professionals compete for your business. You get the true market price without haggling.',
            icon: Gavel,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1000&auto=format&fit=crop', // Modern Home Interior
            color: 'text-emerald-600',
        },
        {
            id: 3,
            title: 'For Professionals: Win on Merit',
            description: 'Stop paying for leads. Bid on jobs you want and win based on skill and reputation, not marketing budget.',
            icon: Hammer,
            image: 'https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?q=80&w=1000&auto=format&fit=crop', // Construction worker / Tools
            color: 'text-blue-600',
        },
        {
            id: 4,
            title: 'Secure & Ready to Start',
            description: 'Verified reviews, transparent pricing, and secure payments. Join thousands building better communities today.',
            icon: CheckCircle,
            image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=1000&auto=format&fit=crop', // Keys - representing the "Start" aspect
            color: 'text-teal-600',
        }
    ];

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const scrollLeft = scrollContainerRef.current.scrollLeft;
            const width = scrollContainerRef.current.offsetWidth;
            const index = Math.round(scrollLeft / width);
            setCurrentIndex(index);
        }
    };

    const scrollToIndex = (index: number) => {
        if (scrollContainerRef.current) {
            const width = scrollContainerRef.current.offsetWidth;
            scrollContainerRef.current.scrollTo({
                left: width * index,
                behavior: 'smooth'
            });
        }
    };

    const handleNext = () => {
        if (currentIndex < slides.length - 1) {
            scrollToIndex(currentIndex + 1);
        } else {
            navigate('/');
        }
    };

    const handleSkip = () => {
        navigate('/');
    };

    return (
        <div className="h-screen bg-stone-50 flex flex-col font-sans overflow-hidden">
            {/* Carousel Container */}
            <div
                ref={scrollContainerRef}
                className="flex-1 flex overflow-x-auto snap-x snap-mandatory hide-scrollbar"
                onScroll={handleScroll}
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {slides.map((slide) => (
                    <div key={slide.id} className="w-full h-full flex-shrink-0 snap-center relative">
                        {/* Full Height Image with Gradient Overlay */}
                        <div className="absolute inset-0 h-[65%]">
                            <img
                                src={slide.image}
                                alt={slide.title}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-stone-50/90" />
                        </div>

                        {/* Content Card - Overlapping */}
                        <div className="absolute bottom-0 left-0 right-0 h-[45%] bg-stone-50 rounded-t-[40px] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] px-8 pt-16 pb-32 flex flex-col items-center text-center">

                            {/* Floating Icon */}
                            <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-white rounded-3xl p-5 shadow-xl shadow-stone-200/50">
                                <slide.icon size={40} className={slide.color} strokeWidth={2.5} />
                            </div>

                            <h2 className="text-3xl font-bold text-stone-900 mb-4 tracking-tight leading-tight">
                                {slide.title}
                            </h2>
                            <p className="text-stone-500 text-lg leading-relaxed max-w-sm mx-auto">
                                {slide.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Bottom Controls (Floating) */}
            <div className="absolute bottom-0 left-0 right-0 p-8 pb-10 z-20">
                <div className="flex flex-col gap-8 max-w-md mx-auto w-full">
                    {/* Pagination Dots */}
                    <div className="flex justify-center gap-2.5">
                        {slides.map((_, index) => (
                            <div
                                key={index}
                                className={`h-2 rounded-full transition-all duration-300 ${index === currentIndex
                                    ? 'w-8 bg-stone-900'
                                    : 'w-2 bg-stone-300'
                                    }`}
                            />
                        ))}
                    </div>

                    {/* Buttons */}
                    <div className={`flex items-center px-2 transition-all duration-300 ${currentIndex === slides.length - 1 ? 'justify-center' : 'justify-between'
                        }`}>
                        <button
                            onClick={handleSkip}
                            className={`px-4 py-2 text-stone-500 font-bold text-sm hover:text-stone-900 transition-colors ${currentIndex === slides.length - 1 ? 'hidden' : ''
                                }`}
                        >
                            Skip
                        </button>

                        <button
                            onClick={handleNext}
                            className={`bg-stone-900 text-white rounded-2xl font-bold shadow-xl shadow-stone-900/20 active:scale-95 transition-all flex items-center gap-3 hover:bg-stone-800 ${currentIndex === slides.length - 1 ? 'px-12 py-4' : 'pl-8 pr-6 py-4'
                                }`}
                        >
                            {currentIndex === slides.length - 1 ? "Let's explore" : 'Next'}
                            {currentIndex !== slides.length - 1 && <ArrowRight size={20} />}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
