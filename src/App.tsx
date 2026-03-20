import React, { useState, useEffect } from 'react';
import { 
  Leaf, 
  Smartphone, 
  Database, 
  TrendingUp, 
  IndianRupee, 
  BarChart3, 
  RefreshCcw, 
  ShieldCheck, 
  ChevronRight,
  Utensils,
  Clock,
  Share2,
  Sparkles,
  AlertCircle
} from 'lucide-react';

const App = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#FAFAF8] text-[#2D3A31] font-sans selection:bg-[#FFB5A7]/40 overflow-hidden relative">
      {/* Custom Animations & Styles */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(2deg); }
        }
        @keyframes float-reverse {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(15px) rotate(-2deg); }
        }
        @keyframes spin-slow {
          100% { transform: rotate(360deg); }
        }
        .animate-float { animation: float 6s ease-in-out infinite; }
        .animate-float-reverse { animation: float-reverse 7s ease-in-out infinite; }
        .animate-spin-slow { animation: spin-slow 12s linear infinite; }
        
        .blob-shape { border-radius: 40% 60% 70% 30% / 40% 50% 60% 50%; }
        .pill-shape { border-radius: 100px; }
      `}} />

      {/* Global Background Blobs */}
      <div className="fixed top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-[#E8F0E4] rounded-full blur-[100px] z-0 pointer-events-none opacity-60"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-[#FFE5D9] rounded-full blur-[100px] z-0 pointer-events-none opacity-60"></div>

      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-500 ${scrolled ? 'bg-[#FAFAF8]/80 backdrop-blur-xl border-b border-[#E2E8F0] py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <div className="flex items-center gap-2 group cursor-pointer">
            <div className="bg-[#B5D6B2] p-2 rounded-xl group-hover:rotate-12 transition-transform">
              <Leaf className="w-5 h-5 text-[#2D3A31]" />
            </div>
            <span className="text-2xl font-black tracking-tight text-[#2D3A31]">SmartPantry</span>
          </div>
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-[#5C7461]">
            <a href="#problem" className="hover:text-[#FF9F87] transition-colors">The Problem</a>
            <a href="#solution" className="hover:text-[#88C083] transition-colors">Solution</a>
            <a href="#b2b" className="hover:text-[#9FB1D6] transition-colors">Data Moat</a>
            <a href="#gtm" className="hover:text-[#F4D06F] transition-colors">Go-To-Market</a>
          </div>
          <button className="bg-[#2D3A31] hover:bg-[#FF9F87] text-white px-7 py-3 rounded-full text-sm font-bold transition-all hover:shadow-[0_8px_20px_rgba(255,159,135,0.3)] hover:-translate-y-1">
            Invest Now
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            
            {/* Hero Text */}
            <div className="max-w-2xl relative">
              <div className="absolute -top-10 -left-10 text-[#F4D06F] animate-spin-slow">
                <Sparkles className="w-12 h-12" />
              </div>
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFE5D9] text-[#E07A5F] text-xs font-black uppercase tracking-[0.1em] mb-8 border border-[#FFD0C0]">
                <span className="w-2 h-2 rounded-full bg-[#E07A5F] animate-pulse"></span>
                Seed Round Open
              </div>
              <h1 className="text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[1.0] text-[#2D3A31]">
                India's First <br/>
                <span className="relative inline-block mt-2">
                  <span className="relative z-10 px-2">Food & Money</span>
                  <span className="absolute bottom-1 left-0 w-full h-8 bg-[#F4E285] -z-10 rounded-lg transform -rotate-1"></span>
                </span>
                <br/> OS.
              </h1>
              <p className="text-xl text-[#5C7461] mb-10 leading-relaxed font-medium max-w-lg">
                We turn household food waste into consumer savings and predictive B2B intelligence for CPG brands. <span className="font-bold text-[#E07A5F]">Zero manual entry.</span>
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex items-center justify-center gap-2 bg-[#B5D6B2] hover:bg-[#9ECA9A] text-[#2D3A31] px-8 py-4 rounded-full font-black transition-all text-lg hover:-translate-y-1 hover:shadow-xl">
                  View Pitch Deck <ChevronRight className="w-5 h-5" />
                </button>
                <button className="flex items-center justify-center gap-2 bg-white hover:bg-[#F8FAFC] text-[#2D3A31] px-8 py-4 rounded-full font-black transition-all border-2 border-[#E2E8F0] text-lg hover:-translate-y-1 hover:shadow-xl">
                  Try Prototype
                </button>
              </div>
            </div>

            {/* Hero Collage */}
            <div className="relative h-[600px] hidden lg:block perspective-1000">
              {/* Main Image */}
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 blob-shape overflow-hidden border-8 border-white shadow-2xl z-10 animate-float">
                <img src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=800&q=80" alt="Kitchen" className="w-full h-full object-cover" />
              </div>
              
              {/* Floating Image 2 */}
              <div className="absolute top-10 right-10 w-48 h-48 rounded-[3rem] overflow-hidden border-4 border-white shadow-xl z-20 animate-float-reverse">
                <img src="https://images.unsplash.com/photo-1597362925123-77861d3fbac7?auto=format&fit=crop&w=800&q=80" alt="Fresh Produce" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-[#B5D6B2]/20 mix-blend-multiply"></div>
              </div>

              {/* Floating UI Card - Hero */}
              <div className="absolute bottom-10 left-0 bg-white border-2 border-[#F4E285] rounded-3xl p-6 shadow-2xl z-30 w-72 transform -rotate-6 animate-float">
                <div className="absolute -top-4 -right-4 bg-[#F4D06F] text-[#2D3A31] text-[10px] font-black uppercase tracking-widest px-3 py-2 rounded-full transform rotate-12 shadow-md">
                  Rescued!
                </div>
                <h4 className="text-[10px] tracking-widest text-[#5C7461] mb-4 font-black uppercase">This Week's Rescue</h4>
                <div className="space-y-3">
                  <div className="bg-[#FAFAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                    <p className="font-bold text-[#88C083] text-sm mb-1">Palak Paneer</p>
                    <p className="text-xs text-[#94A3B8]">Paneer + spinach • expiring day 2</p>
                  </div>
                  <div className="bg-[#FAFAF8] p-3 rounded-2xl border border-[#E2E8F0]">
                    <p className="font-bold text-[#88C083] text-sm mb-1">Tomato Chutney</p>
                    <p className="text-xs text-[#94A3B8]">Tomatoes • expired tomorrow</p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-[#E2E8F0] flex items-end justify-between">
                  <div>
                    <p className="text-[#94A3B8] text-[10px] font-bold uppercase mb-1">Saved Value</p>
                    <p className="text-4xl font-black text-[#E07A5F]">₹380</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-[#E07A5F] flex items-center justify-center text-white">
                    <TrendingUp className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* The Problem Section */}
      <section id="problem" className="py-24 bg-[#FFF5F2] relative z-10 border-y-2 border-[#FFE5D9]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-3xl bg-[#FFB5A7] mb-8 shadow-lg transform -rotate-6">
                <AlertCircle className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.1] text-[#2D3A31]">
                Your bhindi and tomatoes were about to become <span className="text-[#E07A5F] underline decoration-[#FFD0C0] decoration-8 underline-offset-8">landfill.</span>
              </h2>
              <p className="text-xl text-[#7A615C] mb-10 leading-relaxed font-medium">
                Urban middle-class households in Indian cities frequently over-purchase fresh groceries. Driven by poor meal planning, this leads to significant avoidable waste.
              </p>
              
              <div className="space-y-6">
                <div className="bg-white p-6 rounded-3xl border-2 border-[#FFE5D9] shadow-sm hover:-translate-y-1 transition-transform cursor-default">
                  <div className="flex gap-4 items-start">
                    <div className="bg-[#FFE5D9] p-3 rounded-2xl text-[#E07A5F]">
                      <TrendingUp className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-xl mb-1 text-[#2D3A31]">Thousands of Crores</h4>
                      <p className="text-[#7A615C] font-medium">Value of fresh groceries and leftovers thrown away annually in Indian urban centers.</p>
                    </div>
                  </div>
                </div>
                <div className="bg-white p-6 rounded-3xl border-2 border-[#FFE5D9] shadow-sm hover:-translate-y-1 transition-transform cursor-default">
                  <div className="flex gap-4 items-start">
                    <div className="bg-[#F4E285]/30 p-3 rounded-2xl text-[#D4A300]">
                      <Clock className="w-6 h-6" />
                    </div>
                    <div>
                      <h4 className="font-black text-xl mb-1 text-[#2D3A31]">The High Friction Trap</h4>
                      <p className="text-[#7A615C] font-medium">Existing solutions require manual entry. Busy professionals abandon them in days.</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Problem UI Replica */}
            <div className="flex justify-center lg:justify-end relative perspective-1000">
              {/* Decorative background image */}
              <div className="absolute inset-0 right-10 top-10 w-full h-full rounded-[4rem] overflow-hidden opacity-40 z-0">
                <img src="https://images.unsplash.com/photo-1590779033100-9f60a05a013d?auto=format&fit=crop&w=800&q=80" alt="Wasted food" className="w-full h-full object-cover filter contrast-125" />
              </div>

              <div className="bg-[#FAFAF8] border-4 border-[#FFB5A7] rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(255,181,167,0.3)] w-full max-w-md relative z-10 animate-float-reverse">
                <h4 className="text-xs tracking-[0.2em] text-[#E07A5F] mb-6 text-center font-black uppercase bg-[#FFE5D9] py-2 rounded-full w-max mx-auto px-4">Without SmartPantry</h4>
                
                <div className="space-y-4">
                  <div className="bg-white p-5 rounded-2xl border-2 border-[#FFE5D9] flex justify-between items-center shadow-sm">
                    <div>
                      <p className="font-black text-[#E07A5F] text-lg mb-1">Tomatoes 500g</p>
                      <p className="text-sm font-bold text-[#A5908C]">Expired 2 days ago • ₹65 wasted</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#FFB5A7] text-white flex items-center justify-center font-black text-xl">!</div>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border-2 border-[#FFE5D9] shadow-sm">
                    <p className="font-black text-[#E07A5F] text-lg mb-1">Paneer 400g</p>
                    <p className="text-sm font-bold text-[#A5908C]">Forgot about it • ₹120 gone</p>
                  </div>
                  <div className="bg-white p-5 rounded-2xl border-2 border-[#FFE5D9] shadow-sm">
                    <p className="font-black text-[#E07A5F] text-lg mb-1">Coriander bunch</p>
                    <p className="text-sm font-bold text-[#A5908C]">Turned yellow • ₹30 wasted</p>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t-2 border-[#FFE5D9] text-center bg-[#FFE5D9]/30 rounded-2xl p-4">
                  <p className="text-[#E07A5F] font-black text-sm mb-1 uppercase tracking-wider">Total wasted this week</p>
                  <p className="text-7xl font-black text-[#E07A5F] mb-2 drop-shadow-sm">₹295</p>
                  <p className="text-[#A5908C] font-bold text-sm">gone. every single week.</p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* The Solution Section */}
      <section id="solution" className="py-24 bg-[#EAF2E8] relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            {/* Solution UI Replica */}
            <div className="order-2 lg:order-1 flex justify-center lg:justify-start relative perspective-1000">
               {/* Decorative background image */}
               <div className="absolute inset-0 left-10 -top-10 w-full h-full rounded-full overflow-hidden opacity-50 z-0 border-8 border-white">
                <img src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&w=800&q=80" alt="Fresh Groceries" className="w-full h-full object-cover" />
              </div>

              <div className="bg-white border-4 border-[#B5D6B2] rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(181,214,178,0.4)] w-full max-w-md relative z-10 animate-float">
                <h4 className="text-xs tracking-[0.2em] text-[#3D5A40] mb-6 text-center font-black uppercase bg-[#D8E8D5] py-2 rounded-full w-max mx-auto px-4">With SmartPantry</h4>
                
                <div className="space-y-4">
                  <div className="bg-[#FAFCFA] p-5 rounded-2xl border-2 border-[#D8E8D5] flex justify-between items-center group hover:border-[#B5D6B2] transition-colors">
                    <div>
                      <p className="font-black text-[#3D5A40] text-lg mb-1">Tomatoes 500g</p>
                      <p className="text-sm font-bold text-[#88A68B]">Used in dal tadka • saved</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#B5D6B2] text-[#2D3A31] flex items-center justify-center font-black text-xl group-hover:scale-110 transition-transform">✓</div>
                  </div>
                  <div className="bg-[#FAFCFA] p-5 rounded-2xl border-2 border-[#D8E8D5] flex justify-between items-center group hover:border-[#B5D6B2] transition-colors">
                    <div>
                      <p className="font-black text-[#3D5A40] text-lg mb-1">Paneer 400g</p>
                      <p className="text-sm font-bold text-[#88A68B]">Palak paneer suggested • saved</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#B5D6B2] text-[#2D3A31] flex items-center justify-center font-black text-xl group-hover:scale-110 transition-transform">✓</div>
                  </div>
                  <div className="bg-[#FAFCFA] p-5 rounded-2xl border-2 border-[#D8E8D5] flex justify-between items-center group hover:border-[#B5D6B2] transition-colors">
                    <div>
                      <p className="font-black text-[#3D5A40] text-lg mb-1">Leftover sabzi</p>
                      <p className="text-sm font-bold text-[#88A68B]">Recipe remix suggested • eaten</p>
                    </div>
                    <div className="w-10 h-10 rounded-xl bg-[#B5D6B2] text-[#2D3A31] flex items-center justify-center font-black text-xl group-hover:scale-110 transition-transform">✓</div>
                  </div>
                </div>
                <div className="mt-8 pt-6 border-t-2 border-[#D8E8D5] text-center bg-[#D8E8D5]/50 rounded-2xl p-4">
                  <p className="text-[#3D5A40] font-black text-sm mb-1 uppercase tracking-wider">Total saved this week</p>
                  <p className="text-7xl font-black text-[#588157] mb-2 drop-shadow-sm">₹295</p>
                  <p className="text-[#88A68B] font-bold text-sm">back in your pocket. every week.</p>
                </div>
              </div>
            </div>

            <div className="order-1 lg:order-2">
              <h2 className="text-sm tracking-[0.2em] text-[#588157] font-black uppercase mb-4 bg-[#D8E8D5] inline-block px-4 py-1.5 rounded-full">The Consumer Product</h2>
              <h3 className="text-5xl md:text-7xl font-black tracking-tight mb-6 leading-[1.05] text-[#2D3A31]">
                Your personal <br/><span className="text-[#588157] bg-[#B5D6B2]/30 px-2 leading-tight rounded-xl">Food CFO.</span>
              </h3>
              <p className="text-xl text-[#6B8E6F] mb-10 leading-relaxed font-medium">
                SmartPantry is a lightweight assistant that reads grocery orders from quick-commerce apps and digitizes offline bills.
              </p>

              <div className="grid sm:grid-cols-2 gap-8">
                <div className="bg-white p-6 rounded-3xl border-2 border-[#D8E8D5] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
                  <div className="bg-[#B5D6B2] w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-[#2D3A31]">
                    <Smartphone className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black mb-2 text-[#2D3A31]">WhatsApp Nudges</h4>
                  <p className="text-[#6B8E6F] font-medium leading-relaxed">
                    Predicts when items will spoil. Sends alerts: <i>"Use tomatoes tomorrow."</i>
                  </p>
                </div>
                <div className="bg-white p-6 rounded-3xl border-2 border-[#D8E8D5] shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all">
                  <div className="bg-[#F4E285] w-14 h-14 rounded-2xl flex items-center justify-center mb-5 text-[#2D3A31]">
                    <Utensils className="w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-black mb-2 text-[#2D3A31]">Leftover Magic</h4>
                  <p className="text-[#6B8E6F] font-medium leading-relaxed">
                    Take a quick photo of leftovers to get storage tips and remix recipes.
                  </p>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Business Model / Data Moat Section */}
      <section id="b2b" className="py-24 bg-[#F0F4F8] border-y-2 border-[#E2E8F0] relative z-10 overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#DCE4F0] rounded-full blur-[80px] -z-10"></div>
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            
            <div>
              <h2 className="text-sm tracking-[0.2em] text-[#64748B] font-black uppercase mb-4 bg-[#E2E8F0] inline-block px-4 py-1.5 rounded-full">The Defensibility</h2>
              <h3 className="text-5xl md:text-6xl font-black tracking-tight mb-6 leading-[1.05] text-[#1E293B]">
                A highly monetizable <span className="text-[#6366F1] underline decoration-[#C7D2FE] decoration-8 underline-offset-8">Data Moat.</span>
              </h3>
              <p className="text-xl text-[#64748B] mb-10 leading-relaxed font-medium">
                SmartPantry isn't just a consumer feature; it's a B2B data business aggregating anonymized household consumption insights.
              </p>
              
              <ul className="space-y-6">
                <li className="flex gap-5 bg-white p-5 rounded-3xl border-2 border-[#E2E8F0] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#E0E7FF] p-4 rounded-2xl h-fit">
                    <Database className="w-6 h-6 text-[#6366F1]" />
                  </div>
                  <div>
                    <h5 className="font-black text-xl mb-1 text-[#1E293B]">Demand Forecasting</h5>
                    <p className="text-[#64748B] font-medium leading-relaxed">Feeds real-time household depletion rates to grocery players and CPG brands.</p>
                  </div>
                </li>
                <li className="flex gap-5 bg-white p-5 rounded-3xl border-2 border-[#E2E8F0] hover:-translate-y-1 transition-transform">
                  <div className="bg-[#FEF3C7] p-4 rounded-2xl h-fit">
                    <BarChart3 className="w-6 h-6 text-[#D97706]" />
                  </div>
                  <div>
                    <h5 className="font-black text-xl mb-1 text-[#1E293B]">Real Usage vs. POS Data</h5>
                    <p className="text-[#64748B] font-medium leading-relaxed">CPG brands can test new SKUs with data on actual at-home consumption patterns.</p>
                  </div>
                </li>
              </ul>
            </div>

            {/* B2B Dashboard UI */}
            <div className="relative perspective-1000">
              <div className="relative bg-white border-4 border-[#E2E8F0] rounded-[2.5rem] p-8 shadow-[0_20px_50px_rgba(148,163,184,0.15)] animate-float-reverse">
                <div className="flex items-center justify-between mb-8 pb-6 border-b-2 border-[#F1F5F9]">
                  <div className="flex items-center gap-3">
                    <div className="bg-[#C7D2FE] p-2 rounded-xl">
                      <ShieldCheck className="w-6 h-6 text-[#4F46E5]" />
                    </div>
                    <h4 className="font-black text-xl text-[#1E293B]">Partner API</h4>
                  </div>
                  <span className="text-[10px] font-black tracking-widest bg-[#EEF2FF] text-[#4F46E5] px-4 py-2 rounded-full border border-[#C7D2FE] animate-pulse">LIVE FEED</span>
                </div>
                
                <div className="space-y-8">
                  <div className="bg-[#F8FAFC] p-5 rounded-2xl border border-[#E2E8F0]">
                    <div className="flex justify-between text-sm mb-3">
                      <span className="text-[#64748B] font-bold">Aggregate Spoilage Risk (BLR)</span>
                      <span className="text-[#EF4444] font-black bg-[#FEE2E2] px-2 py-1 rounded-md">Critical (48h)</span>
                    </div>
                    <div className="h-4 bg-[#E2E8F0] rounded-full overflow-hidden border border-[#CBD5E1]">
                      <div className="h-full bg-[#EF4444] w-[85%] rounded-full"></div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-[#EEF2FF] p-6 rounded-3xl border-2 border-[#C7D2FE]">
                      <p className="text-xs text-[#6366F1] mb-2 font-black uppercase tracking-wider">Offer Conversion</p>
                      <p className="text-4xl font-black text-[#312E81]">+24.5%</p>
                    </div>
                    <div className="bg-[#ECFDF5] p-6 rounded-3xl border-2 border-[#A7F3D0]">
                      <p className="text-xs text-[#059669] mb-2 font-black uppercase tracking-wider">Write-offs</p>
                      <p className="text-4xl font-black text-[#064E3B]">-18.2%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
          </div>
        </div>
      </section>

      {/* Go-To-Market / Marketing Section (Bento Grid) */}
      <section id="gtm" className="py-24 bg-[#FAFAF8] relative z-10">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-sm tracking-[0.2em] text-[#E07A5F] font-black uppercase mb-4 bg-[#FFE5D9] inline-block px-4 py-1.5 rounded-full">Go-To-Market Strategy</h2>
            <h3 className="text-5xl md:text-6xl font-black tracking-tight mb-6 text-[#2D3A31]">Growth via <br/><span className="bg-[#F4E285] px-2 rounded-xl">Behavioral Nudges</span></h3>
            <p className="text-xl text-[#5C7461] font-medium">
              We focus on tangible money and time savings, paired with distinct, colorful brand positioning.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            
            {/* Card 1 */}
            <div className="bg-[#EAF2E8] border-4 border-[#D8E8D5] rounded-[2.5rem] overflow-hidden flex flex-col group hover:-translate-y-2 transition-all hover:shadow-[0_20px_40px_rgba(216,232,213,0.5)] cursor-default">
              <div className="h-48 overflow-hidden relative p-4 pb-0">
                <img src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=800&q=80" alt="Indian Food" className="w-full h-full object-cover rounded-t-[2rem] border-4 border-b-0 border-white" />
              </div>
              <div className="p-8 flex-grow flex flex-col bg-white rounded-b-[2.2rem] m-2 mt-0">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b-2 border-[#F1F5F9]">
                  <Share2 className="w-5 h-5 text-[#88C083]" />
                  <span className="text-xs font-black tracking-[0.1em] text-[#88C083] uppercase">The Contextual Angle</span>
                </div>
                <p className="text-[#64748B] text-base leading-relaxed font-bold mb-8">
                  "Your bhindi didn't plan to die in the fridge. You did. 👀 SmartPantry is built for urban homes... Save ₹800+ a month."
                </p>
                <div className="mt-auto pt-4 flex justify-between items-center text-xs font-black text-[#94A3B8] uppercase">
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">Target: D2C</span>
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">CAC: Low</span>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="bg-[#FFF5F2] border-4 border-[#FFE5D9] rounded-[2.5rem] overflow-hidden flex flex-col group hover:-translate-y-2 transition-all hover:shadow-[0_20px_40px_rgba(255,229,217,0.5)] cursor-default">
              <div className="h-48 relative p-6 flex items-center justify-center">
                <div className="absolute inset-0 bg-white/40 m-4 rounded-[2rem]"></div>
                <div className="text-6xl font-black text-[#E07A5F] relative z-10 drop-shadow-sm transform group-hover:scale-110 transition-transform">
                  ₹1,000
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col bg-white rounded-b-[2.2rem] m-2 mt-0">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b-2 border-[#F1F5F9]">
                  <Share2 className="w-5 h-5 text-[#E07A5F]" />
                  <span className="text-xs font-black tracking-[0.1em] text-[#E07A5F] uppercase">The Gamified Angle</span>
                </div>
                <p className="text-[#64748B] text-base leading-relaxed font-bold mb-8">
                  "What if your phone could quietly save you ₹1,000 and 4 kg of food? Start your 30-day Challenge."
                </p>
                <div className="mt-auto pt-4 flex justify-between items-center text-xs font-black text-[#94A3B8] uppercase">
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">Viral: High</span>
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">Retention</span>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="bg-[#FEFCE8] border-4 border-[#FEF08A] rounded-[2.5rem] overflow-hidden flex flex-col group hover:-translate-y-2 transition-all hover:shadow-[0_20px_40px_rgba(254,240,138,0.5)] cursor-default">
              <div className="h-48 overflow-hidden relative p-4 pb-0">
                <div className="absolute inset-0 bg-[#F4D06F]/20 z-10 rounded-t-[2rem]"></div>
                <img src="https://images.unsplash.com/photo-1498837167922-41c53bbf10f9?auto=format&fit=crop&w=800&q=80" alt="Tech Kitchen" className="w-full h-full object-cover rounded-t-[2rem] border-4 border-b-0 border-white filter grayscale sepia-[.3]" />
              </div>
              <div className="p-8 flex-grow flex flex-col bg-white rounded-b-[2.2rem] m-2 mt-0">
                <div className="flex items-center gap-2 mb-4 pb-4 border-b-2 border-[#F1F5F9]">
                  <Share2 className="w-5 h-5 text-[#D4A300]" />
                  <span className="text-xs font-black tracking-[0.1em] text-[#D4A300] uppercase">The OS Positioning</span>
                </div>
                <p className="text-[#64748B] text-base leading-relaxed font-bold mb-8">
                  "🌱 Meet SmartPantry – India's Smartest Kitchen Companion. A food & money OS for your home."
                </p>
                <div className="mt-auto pt-4 flex justify-between items-center text-xs font-black text-[#94A3B8] uppercase">
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">Brand: Premium</span>
                  <span className="bg-[#F1F5F9] px-3 py-1 rounded-lg">Waitlist</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* CTA / Footer */}
      <footer className="bg-[#2D3A31] border-t-8 border-[#B5D6B2] py-24 relative z-10 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#F4D06F] rounded-full blur-[40px] opacity-20 animate-pulse"></div>
        <div className="absolute bottom-10 right-10 w-40 h-40 bg-[#FFB5A7] rounded-full blur-[50px] opacity-20 animate-pulse delay-1000"></div>

        <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
          <div className="bg-[#3D4D42] p-12 md:p-16 rounded-[3rem] mb-16 border-4 border-[#4D6153] shadow-2xl transform hover:scale-[1.02] transition-transform">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6 text-white leading-tight">
              Ready to build the <br/><span className="text-[#F4D06F]">future of food tech?</span>
            </h2>
            <p className="text-[#A3B8A8] mb-10 max-w-xl mx-auto text-lg font-medium">
              We are raising our Seed round to expand our integration partnerships and scale the B2B analytics platform.
            </p>
            <button className="bg-[#B5D6B2] hover:bg-[#9ECA9A] text-[#2D3A31] px-10 py-5 rounded-full font-black transition-all text-xl hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(181,214,178,0.3)] w-full sm:w-auto">
              Request Data Room
            </button>
          </div>
          
          <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t-2 border-[#4D6153]">
            <div className="flex items-center gap-3 mb-4 md:mb-0 group cursor-pointer">
              <div className="bg-[#B5D6B2] p-2 rounded-xl group-hover:rotate-12 transition-transform">
                <Leaf className="w-5 h-5 text-[#2D3A31]" />
              </div>
              <span className="text-2xl font-black text-white tracking-tight">SmartPantry</span>
            </div>
            <div className="text-[#A3B8A8] font-bold text-sm">
              © {new Date().getFullYear()} SmartPantry. Built for the GenAI Assignment (Task 4).
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
