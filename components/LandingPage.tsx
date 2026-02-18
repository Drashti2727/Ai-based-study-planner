
import React from 'react';
import { 
  Sparkles, 
  ArrowRight, 
  CheckCircle2, 
  BrainCircuit, 
  Zap, 
  ShieldCheck, 
  Target,
  Users,
  Moon,
  Sun
} from 'lucide-react';

interface LandingPageProps {
  onStart: () => void;
  theme: 'light' | 'dark';
  toggleTheme: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, theme, toggleTheme }) => {
  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 transition-colors duration-500">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto glass rounded-2xl px-6 py-3 flex items-center justify-between border border-white/20 dark:border-white/5 shadow-lg">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
              <BrainCircuit className="text-white w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tight">EduMind AI</span>
          </div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500 dark:text-slate-400">
            <a href="#features" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Features</a>
            <a href="#stats" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">Impact</a>
            <a href="#about" className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">How it works</a>
          </div>

          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-full transition-colors"
            >
              {theme === 'light' ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5" />}
            </button>
            <button 
              onClick={onStart}
              className="px-6 py-2 bg-indigo-600 text-white text-sm font-bold rounded-xl hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 dark:shadow-none"
            >
              Launch App
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-white/30 animate-bounce">
            <Sparkles className="w-4 h-4 text-amber-500" />
            <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-300">New: Gemini 3.0 Integration</span>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter">
            Architect Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">Learning Future.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-500 dark:text-slate-400 mb-12 max-w-2xl mx-auto font-medium">
            Stop guessing. Start mastering. EduMind AI transforms your messy syllabus into a precision-engineered daily study roadmap in seconds.
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4">
            <button 
              onClick={onStart}
              className="group w-full md:w-auto px-10 py-5 bg-indigo-600 text-white font-black rounded-3xl text-lg flex items-center justify-center gap-3 hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-300 dark:shadow-none hover:-translate-y-1"
            >
              Get Started for Free
              <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
            </button>
            <button className="w-full md:w-auto px-10 py-5 glass border border-white/30 font-bold rounded-3xl text-lg hover:bg-white transition-all">
              Watch Demo
            </button>
          </div>

          {/* Floating UI Mockup */}
          <div className="mt-20 relative px-4">
            <div className="glass rounded-[3rem] border border-white/40 dark:border-white/10 shadow-3xl overflow-hidden aspect-video relative animate-in fade-in slide-in-from-bottom-20 duration-1000">
              <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/5 to-transparent" />
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=2071" 
                className="w-full h-full object-cover opacity-60 mix-blend-overlay"
                alt="App Interface"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="glass p-8 rounded-3xl border border-white/30 shadow-2xl scale-110 md:scale-150">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
                      <Target className="text-white w-6 h-6" />
                    </div>
                    <div className="text-left">
                      <div className="h-2 w-32 bg-slate-300 dark:bg-slate-700 rounded mb-2" />
                      <div className="h-2 w-20 bg-slate-200 dark:bg-slate-800 rounded" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded" />
                    <div className="h-1.5 w-full bg-slate-100 dark:bg-slate-900 rounded" />
                    <div className="h-1.5 w-3/4 bg-slate-100 dark:bg-slate-900 rounded" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Everything You Need to Succeed</h2>
            <p className="text-slate-500 dark:text-slate-400 max-w-xl mx-auto font-medium">A suite of tools designed to remove the friction from learning.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                icon: BrainCircuit, 
                title: "AI Syllabus Analysis", 
                desc: "Paste any syllabus and let our Gemini engine break it down into logical, digestible learning blocks.",
                color: "text-indigo-600"
              },
              { 
                icon: Zap, 
                title: "Smart Scheduling", 
                desc: "Adaptive algorithms that adjust your workload based on your exam date and available daily hours.",
                color: "text-amber-500"
              },
              { 
                icon: ShieldCheck, 
                title: "Admin Controls", 
                desc: "Enterprise-grade role management allowing schools and teams to manage multiple student cohorts.",
                color: "text-emerald-500"
              }
            ].map((feature, i) => (
              <div key={i} className="glass p-10 rounded-[2.5rem] border border-white/20 hover:scale-105 transition-all group">
                <div className={`w-16 h-16 glass rounded-2xl flex items-center justify-center mb-6 shadow-inner`}>
                  <feature.icon className={`w-8 h-8 ${feature.color}`} />
                </div>
                <h3 className="text-2xl font-black mb-4 group-hover:text-indigo-600 transition-colors">{feature.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Stats */}
      <section id="stats" className="py-20 bg-indigo-600/5">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center gap-16">
          <div className="flex-1">
            <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">Trusted by over <br /> 50,000+ Students</h2>
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-5xl font-black text-indigo-600 mb-2">92%</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Score Improvement</p>
              </div>
              <div>
                <p className="text-5xl font-black text-indigo-600 mb-2">10h+</p>
                <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">Saved per Week</p>
              </div>
            </div>
          </div>
          <div className="flex-1 glass p-10 rounded-[3rem] border border-white/30 relative">
            <div className="absolute -top-6 -right-6 w-20 h-20 glass rounded-full flex items-center justify-center border border-white/50">
               <Users className="w-10 h-10 text-indigo-600" />
            </div>
            <p className="text-2xl font-medium text-slate-700 dark:text-slate-200 italic mb-8">
              "EduMind AI took my messy semester syllabus and turned it into a clear plan. I stopped panicking and started studying. My GPA jumped from 3.2 to 3.9."
            </p>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-slate-200" />
              <div>
                <p className="font-bold">Emily Richardson</p>
                <p className="text-sm text-slate-500">Computer Science Student, Stanford</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 border-t border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
              <BrainCircuit className="text-white w-6 h-6" />
            </div>
            <span className="text-2xl font-black">EduMind AI</span>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-sm font-bold text-slate-500 dark:text-slate-400 mb-12 uppercase tracking-widest">
            <a href="#" className="hover:text-indigo-600 transition-colors">Twitter</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Discord</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="hover:text-indigo-600 transition-colors">Security</a>
          </div>
          <p className="text-slate-400 text-sm">&copy; 2024 EduMind AI. Intelligent study systems for the modern age.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
