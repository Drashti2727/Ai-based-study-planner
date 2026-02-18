
import React from 'react';
import { User as UserIcon, Bell, Shield, Moon, Sun, Smartphone, Globe } from 'lucide-react';
import { User } from '../types';

interface SettingsProps {
  user: User;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
  onReset: () => void;
}

const Settings: React.FC<SettingsProps> = ({ user, theme, onThemeToggle, onReset }) => {
  const SectionHeader = ({ icon: Icon, title, desc }: any) => (
    <div className="flex items-start gap-4 mb-8">
      <div className="p-3 glass rounded-2xl border border-white/20">
        <Icon className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
      </div>
      <div>
        <h3 className="text-lg font-black text-slate-800 dark:text-white tracking-tight">{title}</h3>
        <p className="text-sm text-slate-500 dark:text-slate-400">{desc}</p>
      </div>
    </div>
  );

  const Toggle = ({ active, onToggle }: { active: boolean, onToggle: () => void }) => (
    <button 
      onClick={onToggle}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-300 focus:outline-none ${
        active ? 'bg-indigo-600' : 'bg-slate-300 dark:bg-slate-700'
      }`}
    >
      <span className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform duration-300 ${
        active ? 'translate-x-6' : 'translate-x-1'
      }`} />
    </button>
  );

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-right-4 duration-500">
      {/* Profile Section */}
      <div className="glass p-10 rounded-[3rem] border border-white/30">
        <SectionHeader 
          icon={UserIcon} 
          title="Personal Profile" 
          desc="Manage your digital identity and learning credentials." 
        />
        <div className="flex flex-col md:flex-row items-center gap-10">
          <div className="relative group">
            <img 
              src={user.avatar} 
              className="w-32 h-32 rounded-[2.5rem] border-4 border-white dark:border-slate-800 shadow-2xl transition-transform group-hover:scale-105 duration-500" 
              alt="Avatar" 
            />
            <button className="absolute -bottom-2 -right-2 p-2 bg-indigo-600 text-white rounded-xl shadow-lg hover:bg-indigo-700 transition-colors">
              <Smartphone className="w-4 h-4" />
            </button>
          </div>
          <div className="flex-1 space-y-6 w-full">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Full Name</label>
                <input type="text" value={user.name} readOnly className="w-full px-6 py-4 rounded-2xl bg-slate-500/5 border border-white/10 text-slate-700 dark:text-slate-300 font-bold outline-none" />
              </div>
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Email Protocol</label>
                <input type="email" value={user.email} readOnly className="w-full px-6 py-4 rounded-2xl bg-slate-500/5 border border-white/10 text-slate-700 dark:text-slate-300 font-bold outline-none" />
              </div>
            </div>
            <button className="px-8 py-3 bg-white/50 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 text-sm font-black rounded-xl hover:bg-white transition-all border border-indigo-100 dark:border-indigo-900">
              Update Information
            </button>
          </div>
        </div>
      </div>

      {/* Interface Settings */}
      <div className="glass p-10 rounded-[3rem] border border-white/30">
        <SectionHeader 
          icon={Globe} 
          title="App Preferences" 
          desc="Customize how EduMind AI looks and behaves." 
        />
        <div className="space-y-6">
           <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-500/5 border border-white/10">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-indigo-500/10 rounded-2xl">
                 {theme === 'dark' ? <Moon className="w-5 h-5 text-indigo-600" /> : <Sun className="w-5 h-5 text-indigo-600" />}
               </div>
               <div>
                 <p className="font-bold text-slate-800 dark:text-white">Dark Mode Atmosphere</p>
                 <p className="text-xs text-slate-500">Toggle visual state of the application interface.</p>
               </div>
             </div>
             <Toggle active={theme === 'dark'} onToggle={onThemeToggle} />
           </div>

           <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-500/5 border border-white/10">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-rose-500/10 rounded-2xl">
                 <Bell className="w-5 h-5 text-rose-500" />
               </div>
               <div>
                 <p className="font-bold text-slate-800 dark:text-white">Push Reminders</p>
                 <p className="text-xs text-slate-500">Receive alerts before your scheduled study sessions.</p>
               </div>
             </div>
             <Toggle active={true} onToggle={() => {}} />
           </div>

           <div className="flex items-center justify-between p-6 rounded-3xl bg-slate-500/5 border border-white/10">
             <div className="flex items-center gap-4">
               <div className="p-3 bg-emerald-500/10 rounded-2xl">
                 <Shield className="w-5 h-5 text-emerald-500" />
               </div>
               <div>
                 <p className="font-bold text-slate-800 dark:text-white">Biometric Security</p>
                 <p className="text-xs text-slate-500">Enable face or fingerprint login for this device.</p>
               </div>
             </div>
             <Toggle active={false} onToggle={() => {}} />
           </div>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="glass p-10 rounded-[3rem] border border-rose-500/20 bg-rose-500/5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-black text-rose-600 dark:text-rose-400 tracking-tight">System Termination</h3>
            <p className="text-sm text-slate-500">Delete all study plans and user data permanently.</p>
          </div>
          <button 
            onClick={onReset}
            className="px-8 py-3 border border-rose-500/50 text-rose-600 font-black text-sm rounded-xl hover:bg-rose-500 hover:text-white transition-all"
          >
            Wipe Records
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
