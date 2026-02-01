
import {
    Search,
    Briefcase,
    User,
    Menu,
    Bell,
    MapPin,
    Bookmark,
    MessageCircle,
    ChevronDown,
    Play,

    Zap,
    Wrench,
    Truck,
    PaintBucket,
    Tv,
    Star,
    Plus,
    Edit3,
    Sparkles,
    ShieldCheck
} from 'lucide-react';

import { useState } from 'react';

export default function HomePage() {
    const [activeTab, setActiveTab] = useState<'picks' | 'nearby'>('picks');
    const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
    const [sortByRating, setSortByRating] = useState(false);

    const categories = [
        { id: 'electrical', label: 'Electrical', icon: Zap, color: 'text-amber-500', bg: 'bg-amber-50' },
        { id: 'plumbing', label: 'Plumbing', icon: Wrench, color: 'text-blue-500', bg: 'bg-blue-50' },
        { id: 'cleaning', label: 'Cleaning', icon: Sparkles, color: 'text-purple-500', bg: 'bg-purple-50' },
        { id: 'moving', label: 'Moving', icon: Truck, color: 'text-orange-500', bg: 'bg-orange-50' },
        { id: 'painting', label: 'Painting', icon: PaintBucket, color: 'text-pink-500', bg: 'bg-pink-50' },
        { id: 'mounting', label: 'Mounting', icon: Tv, color: 'text-slate-500', bg: 'bg-slate-50' },
    ];

    const handymanProfiles = [
        {
            id: 1,
            name: 'Mike Johnson',
            category: 'Plumbing',
            rating: '4.9',
            reviews: 124,
            hourlyRate: '$45',
            jobsCompleted: 342,
            image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200'
        },
        {
            id: 2,
            name: 'Sarah Davis',
            category: 'Cleaning',
            rating: '5.0',
            reviews: 89,
            hourlyRate: '$35',
            jobsCompleted: 156,
            image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200'
        },
        {
            id: 3,
            name: 'David Wilson',
            category: 'Electrical',
            rating: '4.8',
            reviews: 215,
            hourlyRate: '$55',
            jobsCompleted: 489,
            image: ''
        },
        {
            id: 4,
            name: 'Robert Brown',
            category: 'Moving',
            rating: '4.7',
            reviews: 56,
            hourlyRate: '$40',
            jobsCompleted: 98,
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200'
        }
    ];

    const filteredHandymen = (selectedCategory
        ? handymanProfiles.filter(pro => pro.category.toLowerCase() === selectedCategory.toLowerCase())
        : handymanProfiles).sort((a, b) => {
            if (sortByRating) {
                return parseFloat(b.rating) - parseFloat(a.rating);
            }
            return 0;
        });

    return (
        <div className="min-h-screen bg-[#FDFDFD] flex flex-col font-sans pb-24 text-slate-800">
            {/* Top Navigation Bar */}
            <header className="sticky top-0 z-50 bg-[#FDFDFD] px-4 py-3 flex items-center gap-3">
                <button className="p-1 -ml-1">
                    <Menu size={26} className="text-slate-900" />
                </button>

                {/* Search Input */}
                <div className="flex-1 bg-gray-50 border border-gray-100 rounded-xl px-3 py-2.5 flex items-center gap-2">
                    <Search className="text-gray-400" size={18} />
                    <input
                        type="text"
                        placeholder="Search HandymanKiosk"
                        className="bg-transparent border-none outline-none text-sm w-full placeholder-gray-400 text-slate-700"
                    />
                </div>

                <div className="flex items-center gap-3 text-slate-900">
                    <button>
                        <Bookmark size={24} />
                    </button>
                    <button className="relative">
                        <MessageCircle size={24} />
                        <span className="absolute -top-1 -right-1 bg-green-600 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center border-2 border-white">
                            1
                        </span>
                    </button>
                </div>
            </header>

            <main className="flex-1 overflow-y-auto w-full max-w-md mx-auto">
                {/* Welcome Message */}
                <section className="px-4 py-4">
                    <h1 className="text-2xl font-bold text-slate-900 leading-tight">
                        Welcome, <span className="text-green-600">rifkyariya42</span>
                        <div className="text-sm font-normal text-slate-500 mt-1">Ready to tackle your to-do list?</div>
                    </h1>
                </section>

                {/* Unified Task Creation Panel */}
                <section className="px-4 pb-6 pt-2">
                    <div className="relative overflow-hidden bg-gradient-to-br from-green-600 to-emerald-600 rounded-3xl p-5 shadow-lg shadow-green-200">
                        {/* Decorative blur */}
                        <div className="absolute top-0 right-0 -mt-8 -mr-8 w-32 h-32 bg-white/20 blur-3xl rounded-full pointer-events-none"></div>
                        <div className="absolute bottom-0 left-0 -mb-8 -ml-8 w-24 h-24 bg-black/10 blur-2xl rounded-full pointer-events-none"></div>

                        <h2 className="relative z-10 text-xl font-bold text-white mb-1">What do you need done?</h2>
                        <p className="relative z-10 text-green-50 text-xs mb-5 font-medium">Post a job to get bids from local pros.</p>

                        {/* Input Field - High Contrast White */}
                        <div className="relative z-10 bg-white rounded-2xl p-2 flex items-center gap-3 shadow-sm mb-6 active:scale-[0.99] transition-transform cursor-pointer group">
                            <div className="bg-green-50 p-2.5 rounded-xl group-hover:bg-green-100 transition-colors">
                                <Edit3 className="text-green-600" size={18} />
                            </div>
                            <div className="flex-1">
                                <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">I need help with...</div>
                                <div className="text-slate-900 font-medium text-sm">Describe your task</div>
                            </div>
                            <div className="pr-2">
                                <div className="bg-slate-900 rounded-lg p-1.5 hover:bg-slate-800 transition-colors">
                                    <Plus className="text-white" size={14} strokeWidth={3} />
                                </div>
                            </div>
                        </div>

                        {/* Categories Grid */}
                        <div className="relative z-10">
                            <div className="text-[11px] font-bold text-white uppercase tracking-wider mb-3 opacity-90">
                                Or choose a category
                            </div>
                            <div className="grid grid-cols-4 gap-y-4 gap-x-2">
                                {categories.map((cat) => (
                                    <button
                                        key={cat.id}
                                        onClick={() => setSelectedCategory(selectedCategory === cat.label ? null : cat.label)}
                                        className="flex flex-col items-center gap-2 group"
                                    >
                                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-all shadow-sm ${selectedCategory === cat.label ? 'ring-2 ring-white scale-110 bg-white' : 'bg-white/95 hover:bg-white'}`}>
                                            <cat.icon size={20} className={cat.color} strokeWidth={2} />
                                        </div>
                                        <span className={`text-[10px] font-medium truncate w-full text-center ${selectedCategory === cat.label ? 'text-white font-bold' : 'text-green-50'}`}>
                                            {cat.label}
                                        </span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>
                </section>



                {/* Direct Hire Section */}
                <section className="px-4 mb-6 mt-2">
                    <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-sm relative overflow-hidden">

                        <div className="relative z-10">
                            <h2 className="text-lg font-bold text-slate-900 mb-1">Direct Hire</h2>
                            <p className="text-sm text-slate-500 mb-4 leading-relaxed">
                                Want to skip the bids? <span className="text-slate-800 font-medium">Choose a specific handyman</span> to invite directly to your job.
                            </p>

                            {/* Location Filter */}
                            <div className="flex items-center gap-2 mb-4 bg-slate-50 p-2.5 rounded-xl border border-slate-100 cursor-pointer hover:bg-slate-100 transition-colors">
                                <div className="bg-white p-1.5 rounded-lg shadow-sm">
                                    <MapPin size={14} className="text-green-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Browsing near</div>
                                    <div className="text-sm font-bold text-slate-900 flex items-center gap-1">
                                        San Francisco, CA
                                        <ChevronDown size={14} className="text-slate-400" />
                                    </div>
                                </div>
                            </div>

                            {/* Usage Filters */}
                            <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 hide-scrollbar">
                                <button
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap ${selectedCategory ? 'bg-green-50 border-green-200 text-green-700' : 'bg-white border-gray-200 text-slate-600'}`}
                                    onClick={() => setSelectedCategory(null)}
                                >
                                    {selectedCategory || 'All Trades'}
                                    <ChevronDown size={12} />
                                </button>
                                <button className="flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border border-gray-200 bg-white text-slate-600 whitespace-nowrap">
                                    Hourly Rate
                                    <ChevronDown size={12} />
                                </button>
                                <button
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-bold border transition-colors whitespace-nowrap ${sortByRating ? 'bg-amber-50 border-amber-200 text-amber-700' : 'bg-white border-gray-200 text-slate-600'}`}
                                    onClick={() => setSortByRating(!sortByRating)}
                                >
                                    Rating
                                    <ChevronDown size={12} />
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Handyman List */}
                <section className="px-4 mb-24">
                    <div className="flex items-center justify-between mb-3 px-1">
                        <div className="text-sm font-bold text-slate-900">
                            {filteredHandymen.length} Professionals Available
                        </div>
                        <button className="text-green-600 text-xs font-bold">See All</button>
                    </div>

                    <div className="space-y-3">
                        {filteredHandymen.length > 0 ? (
                            filteredHandymen.map((pro) => (
                                <div key={pro.id} className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm flex gap-4 transition-all hover:shadow-md">
                                    <div className="relative shrink-0">
                                        {pro.image ? (
                                            <img src={pro.image} alt={pro.name} className="w-14 h-14 rounded-2xl object-cover shadow-sm" />
                                        ) : (
                                            <div className="w-14 h-14 rounded-2xl bg-slate-100 flex items-center justify-center text-slate-400 font-bold border-2 border-white shadow-sm">
                                                {pro.name.charAt(0)}
                                            </div>
                                        )}
                                        <div className="absolute -bottom-1.5 -right-1.5 bg-green-500 text-white rounded-full p-0.5 border-2 border-white">
                                            <ShieldCheck size={12} strokeWidth={3} />
                                        </div>
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between items-start">
                                            <div>
                                                <h3 className="text-slate-900 font-bold text-sm truncate">{pro.name}</h3>
                                                <div className="text-slate-500 text-xs mb-1">{pro.category} Specialist</div>
                                            </div>
                                            <div className="text-right">
                                                <div className="text-slate-900 font-bold text-sm">{pro.hourlyRate}</div>
                                                <div className="text-slate-400 text-[10px] font-medium">/hr</div>
                                            </div>
                                        </div>

                                        <div className="flex items-center gap-3 mt-1 text-xs">
                                            <div className="flex items-center gap-1 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-100">
                                                <Star size={10} className="text-amber-500" fill="currentColor" />
                                                <span className="font-bold text-amber-900">{pro.rating}</span>
                                                <span className="text-amber-700/70">({pro.reviews})</span>
                                            </div>
                                            <div className="text-slate-400 flex items-center gap-1">
                                                <Briefcase size={10} />
                                                <span>{pro.jobsCompleted} jobs</span>
                                            </div>
                                        </div>

                                        <button className="w-full mt-3 bg-slate-900 text-white text-xs font-bold py-2 rounded-xl active:scale-95 transition-transform">
                                            Invite to Job
                                        </button>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="w-full text-center py-8 text-slate-400 text-sm bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
                                No professionals found in this category.
                            </div>
                        )}
                    </div>
                </section>
            </main>

            {/* Floating Action Button */}


            {/* Bottom Nav */}
            <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-6 py-2 flex justify-between items-end z-50 pb-safe shadow-[0_-5px_20px_-5px_rgba(0,0,0,0.03)] text-[10px] font-medium text-slate-400">
                <button className="flex flex-col items-center gap-1 text-green-600 w-14">
                    <Search size={22} strokeWidth={2.5} />
                    <span>Explore</span>
                </button>
                <button className="flex flex-col items-center gap-1 hover:text-green-600 w-14 transition-colors">
                    <div className="relative">
                        <Bell size={22} strokeWidth={2} />
                        <span className="absolute top-0 right-0 bg-red-500 text-white text-[9px] font-bold w-3.5 h-3.5 rounded-full flex items-center justify-center border-2 border-white">7</span>
                    </div>
                    <span>Updates</span>
                </button>

                {/* Central Post Button */}
                <div className="relative w-14 flex justify-center">
                    <button className="absolute -top-8 bg-slate-900 text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg shadow-green-900/20 active:scale-95 transition-transform border-4 border-[#FDFDFD]">
                        <Plus size={28} strokeWidth={2.5} />
                    </button>
                    <span className="mt-8 font-bold text-slate-900">Post</span>
                </div>

                <button className="flex flex-col items-center gap-1 hover:text-green-600 w-14 transition-colors">
                    <Briefcase size={22} strokeWidth={2} />
                    <span>Jobs</span>
                </button>
                <button className="flex flex-col items-center gap-1 hover:text-green-600 w-14 transition-colors">
                    <User size={22} strokeWidth={2} />
                    <span>Profile</span>
                </button>
            </nav>
        </div>
    );
}
