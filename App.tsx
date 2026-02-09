
import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, 
  ShieldAlert, 
  Cpu, 
  Activity, 
  User, 
  Camera, 
  Smartphone, 
  Image as ImageIcon, 
  Facebook, 
  MessageCircle,
  Lock,
  Unlock,
  Layers,
  CheckCircle,
  Loader2,
  Copy,
  ArrowRight,
  Tag,
  Globe,
  AlertCircle,
  Link as LinkIcon,
  LogIn,
  LayoutDashboard,
  Users,
  CreditCard,
  Clock,
  Check,
  X,
  LogOut,
  Server,
  UserCheck,
  History,
  Eye,
  EyeOff,
  Database,
  Languages,
  MapPin,
  MessageSquare,
  XCircle
} from 'lucide-react';

// --- Localization ---
type Language = 'en' | 'bn';

const translations = {
  en: {
    app_title: "AK-47 CYBERFORCE",
    sub_title: "the ultimate Device controller module",
    tool_name: "DEVICE CONTROL TOOL",
    user_login: "USER LOGIN",
    admin_login: "ADMIN LOGIN",
    admin_dashboard: "ADMIN DASHBOARD",
    full_name: "Full Name",
    phone_number: "Mobile Number",
    password: "Password",
    enter_name: "Enter your name",
    login_btn: "LOG IN",
    logout_btn: "LOG OUT",
    admin_access: "ADMIN ACCESS",
    back_btn: "BACK",
    error_fill_all: "Please fill all fields!",
    error_phone_11: "Mobile number must be at least 10-11 digits!",
    error_wrong_admin: "You are not an admin",
    error_wrong_pass: "Wrong password",
    start_btn: "START OPERATION",
    target_placeholder: "TARGET PHONE NUMBER",
    fb_placeholder: "PASTE FACEBOOK LINK",
    total_cost: "TOTAL COST",
    connecting: "CONNECTING TO SERVER",
    connected: "CONNECTED TO SERVER",
    hacking_success: "OPERATION SUCCESSFUL",
    transaction_failed: "TRANSACTION FAILED",
    payment_title: "Secure Payment Gateway",
    trx_placeholder: "ENTER TRANSACTION ID",
    proceed_btn: "PROCEED",
    cancel_btn: "CANCEL",
    awaiting_approval: "Awaiting verification from global node...",
    handshake_done: "Handshake established. Proceeding with payload injection.",
    target_vector: "Target info",
    modules_title: "Authorized Access Modules",
    output_stream: "Output_Stream.sys",
    status_stable: "STABLE",
    active_operator: "Active Operator",
    total_users: "Total Users",
    payment_requests: "Payment Requests",
    pending: "Pending",
    approved: "Approved",
    user_logs: "User Login Logs",
    transactions: "Transactions",
    no_data: "No data found",
    admin_phone: "Admin Phone Number",
    admin_pass: "Admin Password",
    session_logout: "LOGOUT SESSION",
    copy_success: "COPIED TO CLIPBOARD",
    live_location: "Live location detector",
    imo_access: "Imo full access"
  },
  bn: {
    app_title: "একে-৪৭ সাইবারফোর্স",
    sub_title: "চরম পর্যায়ের ডিভাইস কন্ট্রোলার মডিউল",
    tool_name: "ডিভাইস কন্ট্রোল টুল",
    user_login: "ব্যবহারকারী লগইন",
    admin_login: "এডমিন লগইন",
    admin_dashboard: "এডমিন ড্যাশবোর্ড",
    full_name: "পূর্ণ নাম",
    phone_number: "মোবাইল নাম্বার",
    password: "পাসওয়ার্ড",
    enter_name: "আপনার নাম লিখুন",
    login_btn: "লগইন করুন",
    logout_btn: "লগআউট",
    admin_access: "এডমিন অ্যাক্সেস",
    back_btn: "ফিরে যান",
    error_fill_all: "সবগুলো ঘর পূরণ করুন!",
    error_phone_11: "মোবাইল নাম্বার সঠিক ভাবে দিন!",
    error_wrong_admin: "আপনি এডমিন নন",
    error_wrong_pass: "ভুল পাসওয়ার্ড",
    start_btn: "অপারেশন শুরু করুন",
    target_placeholder: "টার্গেট ফোন নাম্বার",
    fb_placeholder: "ফেসবুক লিংক পেস্ট করুন",
    total_cost: "মোট খরচ",
    connecting: "সার্ভারে কানেক্ট হচ্ছে",
    connected: "সার্ভারে কানেক্ট হয়েছে",
    hacking_success: "অপারেশন সফল হয়েছে",
    transaction_failed: "ট্রানজেকশন ব্যর্থ হয়েছে",
    payment_title: "সিকিউর পেমেন্ট গেটওয়ে",
    trx_placeholder: "ট্রানজেকশন আইডি দিন",
    proceed_btn: "এগিয়ে যান",
    cancel_btn: "বাতিল করুন",
    awaiting_approval: "গ্লোবাল নোড থেকে ভেরিফিকেশনের অপেক্ষা...",
    handshake_done: "হ্যান্ডশেক সম্পন্ন। পে-লোড ইনজেকশন শুরু হচ্ছে।",
    target_vector: "টার্গেট ইনফো",
    modules_title: "অনুমোদিত অ্যাক্সেস মডিউল",
    output_stream: "আউটপুট_স্ট্রিম.সিস্টেম",
    status_stable: "স্থিতিশীল",
    active_operator: "সক্রিয় অপারেটর",
    total_users: "ইউজার সংখ্যা",
    payment_requests: "পেমেন্ট রিকুয়েস্ট",
    pending: "পেন্ডিং",
    approved: "অ্যাপ্রুভড",
    user_logs: "ইউজার লগইন হিস্ট্রি",
    transactions: "লেনদেন তালিকা",
    no_data: "কোন ডাটা পাওয়া যায়নি",
    admin_phone: "এডমিন ফোন নাম্বার",
    admin_pass: "এডমিন পাসওয়ার্ড",
    session_logout: "সেশন লগআউট",
    copy_success: "ক্লিপবোর্ডে কপি করা হয়েছে",
    live_location: "লাইভ লোকেশন ডিটেক্টর",
    imo_access: "ইমো ফুল অ্যাক্সেস"
  }
};

// Types
interface Transaction {
  id: string;
  target: string;
  amount: number;
  transId: string;
  status: 'pending' | 'approved' | 'rejected';
  timestamp: number;
}

interface UserLog {
  id: string;
  name: string;
  phone: string;
  password: string;
  timestamp: number;
}

const HACKING_OPTIONS = [
  { id: 'fb', label: 'Facebook full access', icon: <Facebook className="w-4 h-4" />, price: 2990 },
  { id: 'wa', label: 'WhatsApp access', icon: <MessageCircle className="w-4 h-4" />, price: 3380 },
  { id: 'imo', label: 'Imo full access', icon: <MessageSquare className="w-4 h-4" />, price: 1899 },
  { id: 'location', label: 'Live location detector', icon: <MapPin className="w-4 h-4" />, price: 1478 },
  { id: 'cam', label: 'camera access', icon: <Camera className="w-4 h-4" />, price: 2450 },
  { id: 'device', label: 'Full device access', icon: <Smartphone className="w-4 h-4" />, price: 5850 },
  { id: 'gallery', label: 'Gallery full access', icon: <ImageIcon className="w-4 h-4" />, price: 2333 },
];

const COUNTRY_CODES = [
  { code: '+880', name: 'Bangladesh' },
  { code: '+91', name: 'India' },
  { code: '+1', name: 'USA/Canada' },
  { code: '+44', name: 'UK' },
];

const SIMULATION_PHASES = [
  { message: "collecting data of target", duration: 3 },
  { message: "detecting country", duration: 2 },
  { message: "detecting region", duration: 2 },
  { message: "detecting current city", duration: 2 },
  { message: "breaking by brute force", duration: 4 },
  { message: "spreading malware", duration: 3 },
  { message: "hacking progress", duration: 5, showPercentage: true },
];

const App: React.FC = () => {
  // Views: 'user-login' | 'main' | 'admin-login' | 'admin-dashboard'
  const [currentView, setCurrentView] = useState<'user-login' | 'main' | 'admin-login' | 'admin-dashboard'>('user-login');
  const [lang, setLang] = useState<Language>('bn');
  
  // User Side States
  const [userName, setUserName] = useState('');
  const [userPhone, setUserPhone] = useState('');
  const [userCountryCode, setUserCountryCode] = useState('+880');
  const [userPass, setUserPass] = useState('');
  const [showUserPass, setShowUserPass] = useState(false);
  const [loginError, setLoginError] = useState('');

  const [targetInput, setTargetInput] = useState('');
  const [countryCode, setCountryCode] = useState('+880');
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [logs, setLogs] = useState<string[]>(['[SYSTEM]: Interface Initialized...', '[SYSTEM]: Awaiting target parameters...']);
  const [isSimulating, setIsSimulating] = useState(false);
  const [isAwaitingApproval, setIsAwaitingApproval] = useState(false);
  const [isApproved, setIsApproved] = useState(false);
  const [showPayment, setShowPayment] = useState(false);
  const [transId, setTransId] = useState('');
  const [currentPhaseIndex, setCurrentPhaseIndex] = useState(0);
  const [phaseProgress, setPhaseProgress] = useState(0);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showFailure, setShowFailure] = useState(false);
  const [activeTxId, setActiveTxId] = useState<string | null>(null);
  const logEndRef = useRef<HTMLDivElement>(null);

  // Admin Side States
  const [adminPhone, setAdminPhone] = useState('');
  const [adminPass, setAdminPass] = useState('');
  const [adminError, setAdminError] = useState('');
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [userLogs, setUserLogs] = useState<UserLog[]>([]);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);

  // Helper for text
  const t = (key: keyof typeof translations['en']) => translations[lang][key] || key;

  // Persistence Logic
  useEffect(() => {
    const savedLang = localStorage.getItem('cyberforce_lang') as Language;
    if (savedLang) setLang(savedLang);

    const savedTxs = localStorage.getItem('cyberforce_transactions');
    if (savedTxs) setTransactions(JSON.parse(savedTxs));

    const savedUserLogs = localStorage.getItem('cyberforce_user_logs');
    if (savedUserLogs) setUserLogs(JSON.parse(savedUserLogs));
    
    const loggedIn = localStorage.getItem('cyberforce_admin_session');
    if (loggedIn === 'true') {
      setIsAdminLoggedIn(true);
    }

    const sessionUser = localStorage.getItem('cyberforce_user_session');
    if (sessionUser && currentView === 'user-login') {
      setCurrentView('main');
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('cyberforce_transactions', JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem('cyberforce_user_logs', JSON.stringify(userLogs));
  }, [userLogs]);

  useEffect(() => {
    localStorage.setItem('cyberforce_lang', lang);
  }, [lang]);

  // Polling for Approval Status
  useEffect(() => {
    let interval: number | null = null;
    if (isAwaitingApproval && activeTxId) {
      interval = window.setInterval(() => {
        const saved = localStorage.getItem('cyberforce_transactions');
        if (saved) {
          const currentTxs: Transaction[] = JSON.parse(saved);
          const currentTx = currentTxs.find(tx => tx.id === activeTxId);
          if (currentTx?.status === 'approved') {
            setIsApproved(true);
            setIsAwaitingApproval(false);
            setTimeout(() => {
              startSimulation();
            }, 2000);
            if (interval) clearInterval(interval);
          } else if (currentTx?.status === 'rejected') {
            setIsAwaitingApproval(false);
            setIsSimulating(false);
            setActiveTxId(null);
            setShowFailure(true);
            addLog('[ERROR]: TRANSACTION REJECTED BY SERVER.');
            if (interval) clearInterval(interval);
          }
        }
      }, 3000);
    }
    return () => { if (interval) clearInterval(interval); };
  }, [isAwaitingApproval, activeTxId]);

  const scrollToBottom = () => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (currentView === 'main') scrollToBottom();
  }, [logs, currentView]);

  const addLog = (message: string) => {
    setLogs(prev => [...prev, message]);
  };

  const handleUserLogin = () => {
    setLoginError('');
    if (!userName.trim() || !userPhone.trim() || !userPass.trim()) {
      setLoginError(t('error_fill_all'));
      return;
    }
    if (userPhone.length < 10) {
      setLoginError(t('error_phone_11'));
      return;
    }

    const newLog: UserLog = {
      id: Math.random().toString(36).substr(2, 9),
      name: userName,
      phone: `${userCountryCode} ${userPhone}`,
      password: userPass,
      timestamp: Date.now()
    };
    
    setUserLogs(prev => [newLog, ...prev]);
    localStorage.setItem('cyberforce_user_session', 'active');
    setCurrentView('main');
  };

  const handleUserLogout = () => {
    localStorage.removeItem('cyberforce_user_session');
    setUserName('');
    setUserPhone('');
    setUserPass('');
    setCurrentView('user-login');
  };

  const toggleOption = (id: string) => {
    if (isSimulating || showPayment) return;
    setSelectedOptions(prev => {
      const isSelected = prev.includes(id);
      return isSelected ? prev.filter(o => o !== id) : [...prev, id];
    });
  };

  const isFacebookSelected = selectedOptions.includes('Facebook full access');
  const selectedObjects = HACKING_OPTIONS.filter(opt => selectedOptions.includes(opt.label));
  const totalPrice = selectedObjects.reduce((sum, opt) => sum + opt.price, 0);

  const handleStartOperation = () => {
    if (selectedOptions.length === 0) return;
    if (!targetInput) return;
    setShowPayment(true);
  };

  const handlePaymentSubmit = () => {
    if (!transId || transId.length < 8) {
      addLog('[ERROR]: INVALID TRANSACTION ID.');
      return;
    }

    const newTx: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      target: isFacebookSelected ? targetInput : `${countryCode}${targetInput}`,
      amount: totalPrice,
      transId: transId,
      status: 'pending',
      timestamp: Date.now()
    };
    
    setTransactions(prev => [newTx, ...prev]);
    setActiveTxId(newTx.id);
    setShowPayment(false);
    setIsSimulating(true);
    setIsAwaitingApproval(true);
    setIsApproved(false);
    setShowFailure(false);
    setShowSuccess(false);
    addLog('[SYSTEM]: TRANSACTION SUBMITTED. AWAITING SERVER AUTHENTICATION...');
  };

  const startSimulation = async () => {
    setShowSuccess(false);
    setCurrentPhaseIndex(0);
    setPhaseProgress(0);

    for (let i = 0; i < SIMULATION_PHASES.length; i++) {
      const phase = SIMULATION_PHASES[i];
      setCurrentPhaseIndex(i);
      addLog(`[PROCESS]: PHASE ${i + 1}: ${phase.message.toUpperCase()}`);
      
      const step = 100 / (phase.duration * 10);
      for (let p = 0; p <= 100; p += step) {
        setPhaseProgress(p);
        await new Promise(r => setTimeout(r, 100));
      }
    }

    setIsSimulating(false);
    setIsApproved(false);
    setShowSuccess(true);
    addLog('[SUCCESS]: ACCESS GRANTED.');
  };

  const handleAdminLogin = () => {
    setAdminError('');
    if (adminPhone !== '01932938300') {
      setAdminError(t('error_wrong_admin'));
      return;
    }
    if (adminPass !== '588628393') {
      setAdminError(t('error_wrong_pass'));
      return;
    }
    
    setIsAdminLoggedIn(true);
    localStorage.setItem('cyberforce_admin_session', 'true');
    setCurrentView('admin-dashboard');
  };

  const handleAdminLogout = () => {
    setIsAdminLoggedIn(false);
    localStorage.removeItem('cyberforce_admin_session');
    setCurrentView('main');
  };

  const updateTxStatus = (id: string, status: 'approved' | 'rejected') => {
    setTransactions(prev => {
      const updated = prev.map(tx => tx.id === id ? { ...tx, status } : tx);
      localStorage.setItem('cyberforce_transactions', JSON.stringify(updated));
      return updated;
    });
  };

  const LanguageSwitcher = () => (
    <div className="flex bg-gray-900/50 p-1 rounded-full border border-gray-800 shadow-inner">
      <button 
        onClick={() => setLang('en')}
        className={`px-3 py-1 rounded-full text-[10px] orbitron font-bold transition-all flex items-center gap-1 ${lang === 'en' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}
      >
        <span>EN</span> 🇬🇧
      </button>
      <button 
        onClick={() => setLang('bn')}
        className={`px-3 py-1 rounded-full text-[10px] orbitron font-bold transition-all flex items-center gap-1 ${lang === 'bn' ? 'bg-red-600 text-white shadow-md' : 'text-gray-500 hover:text-gray-300'}`}
      >
        <span>বাং</span> 🇧🇩
      </button>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#050505] text-gray-300 p-4 md:p-8 flex flex-col items-center select-none overflow-x-hidden relative">
      <div className="fixed top-0 left-0 w-full h-1 bg-red-600 shadow-[0_0_15px_rgba(220,38,38,0.8)] z-50"></div>
      
      {/* USER LOGIN PAGE */}
      {currentView === 'user-login' && (
        <div className="w-full max-w-md classic-card-gradient p-8 rounded-xl shadow-2xl animate-in zoom-in duration-300 border border-red-900/30">
          <div className="flex flex-col items-center mb-6">
            <div className="flex justify-end w-full mb-4">
              <LanguageSwitcher />
            </div>
            <div className="w-20 h-20 bg-red-950/20 rounded-full flex items-center justify-center mb-4 border border-red-900/30 shadow-[0_0_20px_rgba(220,38,38,0.1)]">
              <User size={40} className="text-red-600" />
            </div>
            <h2 className="orbitron text-2xl font-black text-white tracking-widest uppercase text-center">{t('user_login')}</h2>
            <div className="h-0.5 w-16 bg-red-600 mt-2 shadow-[0_0_10px_rgba(220,38,38,1)]"></div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-widest">👤 {t('full_name')}</label>
              <div className="relative">
                <input 
                  type="text" 
                  value={userName} 
                  onChange={(e) => setUserName(e.target.value)} 
                  className="w-full bg-black border border-gray-800 p-3 pl-10 text-white font-mono focus-animate outline-none rounded-md transition-all" 
                  placeholder={t('enter_name')} 
                />
                <TerminalIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-widest">📱 {t('phone_number')}</label>
              <div className="flex gap-2 relative">
                <select 
                  value={userCountryCode}
                  onChange={(e) => setUserCountryCode(e.target.value)}
                  className="bg-black border border-gray-800 text-gray-300 p-3 text-xs focus-animate outline-none rounded-md transition-all w-24"
                >
                  {COUNTRY_CODES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
                </select>
                <div className="relative flex-1">
                  <input 
                    type="tel" 
                    maxLength={20}
                    value={userPhone} 
                    onChange={(e) => setUserPhone(e.target.value.replace(/\D/g, ''))} 
                    className="w-full bg-black border border-gray-800 p-3 pl-10 text-white font-mono focus-animate outline-none rounded-md transition-all" 
                    placeholder="01XXXXXXXXX" 
                  />
                  <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-widest">🔑 {t('password')}</label>
              <div className="relative">
                <input 
                  type={showUserPass ? "text" : "password"} 
                  value={userPass} 
                  onChange={(e) => setUserPass(e.target.value)} 
                  className="w-full bg-black border border-gray-800 p-3 pl-10 pr-10 text-white font-mono focus-animate outline-none rounded-md transition-all" 
                  placeholder="••••••••" 
                />
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-700" size={16} />
                <button 
                  type="button"
                  onClick={() => setShowUserPass(!showUserPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-700 hover:text-red-600 transition-colors"
                >
                  {showUserPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {loginError && (
              <div className="bg-red-900/10 border border-red-900/40 p-3 rounded flex items-center gap-2 text-red-500 text-xs font-bold animate-pulse">
                <AlertCircle size={14} /> {loginError}
              </div>
            )}

            <button 
              onClick={handleUserLogin} 
              className="w-full py-4 classic-red-gradient text-white orbitron font-black uppercase transition-all shadow-lg active:scale-95 flex items-center justify-center gap-3 rounded-md"
            >
              {t('login_btn')} <ArrowRight size={18} />
            </button>
          </div>
        </div>
      )}

      {currentView === 'main' && (
        <div className="w-full max-w-6xl mx-auto animate-in fade-in duration-500">
          <header className="w-full flex flex-col items-center mb-10 relative">
            <div className="w-full flex justify-between items-start mb-4">
              <LanguageSwitcher />
              <button 
                onClick={handleUserLogout}
                className="flex items-center gap-2 px-4 py-1.5 bg-red-900/10 border border-red-900/40 text-red-500 orbitron text-[10px] font-black hover:bg-red-600 hover:text-white transition-all rounded shadow-lg uppercase"
              >
                {t('logout_btn')} <LogOut size={12} />
              </button>
            </div>

            <h1 className="orbitron text-4xl md:text-6xl font-black text-red-600 tracking-tighter mb-2 glitch-text uppercase text-center">
              {t('app_title')}
            </h1>
            <div className="flex items-center space-x-2 text-gray-500 uppercase tracking-widest text-[10px] md:text-xs border-b border-gray-800 pb-2 w-full justify-center">
              <Cpu className="w-3 h-3 text-red-600" />
              <span>{t('sub_title')}</span>
              <Activity className="w-3 h-3 text-red-600 animate-pulse" />
            </div>
            <h2 className="mt-4 text-2xl font-bold text-gray-100 border-l-4 border-red-600 pl-3 self-start uppercase">
              {t('tool_name')}
            </h2>
          </header>

          <main className="grid grid-cols-1 md:grid-cols-2 gap-6 relative">
            <section className="space-y-6">
              <div className="classic-card-gradient p-6 rounded-xl relative overflow-hidden shadow-lg border border-gray-800/50">
                <h3 className="text-red-600 font-bold mb-5 uppercase tracking-tighter flex items-center text-sm">
                  <ShieldAlert className="w-4 h-4 mr-2" /> {t('modules_title')}
                </h3>
                <div className="space-y-4">
                  {HACKING_OPTIONS.map((opt) => {
                    const isSelected = selectedOptions.includes(opt.label);
                    return (
                      <button
                        key={opt.id}
                        onClick={() => toggleOption(opt.label)}
                        disabled={isSimulating}
                        className={`relative w-full flex items-center justify-between p-4 border rounded-lg transition-all duration-300 ${
                          isSelected ? 'cyber-gradient-active border-red-500/50 scale-[1.02] shadow-[0_0_20px_rgba(220,38,38,0.2)] animate-cyber-select' : 'bg-black/40 border-gray-800 text-gray-400 hover:border-red-900/50 hover:bg-red-900/5'
                        }`}
                      >
                        <span className="flex items-center gap-4">
                          <div className={`p-2 rounded ${isSelected ? 'bg-black/30' : 'bg-black/20'}`}>{opt.icon}</div>
                          <span className="text-xs font-black uppercase tracking-wider">{opt.label}</span>
                        </span>
                        <span className="text-[9px] font-mono font-bold">{opt.price} BDT</span>
                        {isSelected && <div className="inner-scanline"></div>}
                        <div className="noise-overlay"></div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="classic-card-gradient p-6 rounded-xl shadow-lg border border-gray-800/50">
                <label className="block text-gray-500 text-[10px] font-bold mb-3 uppercase tracking-widest flex items-center gap-2">
                  <TerminalIcon className="w-3 h-3" /> {t('target_vector')}
                </label>
                
                {selectedOptions.length > 0 && (
                  <div className="mb-4 space-y-2">
                    <div className="flex flex-wrap gap-2">
                      {HACKING_OPTIONS.filter(opt => selectedOptions.includes(opt.label)).map(opt => (
                        <div key={opt.id} className="bg-red-950/20 border border-red-900/30 px-3 py-1 rounded-md flex items-center gap-2">
                           <span className="text-[9px] text-red-500 font-black uppercase">{opt.label}:</span>
                           <span className="text-[10px] text-white font-mono">{opt.price} BDT</span>
                        </div>
                      ))}
                    </div>
                    <div className="classic-red-gradient p-4 rounded-lg flex justify-between items-center shadow-xl">
                      <span className="text-[10px] text-white font-black uppercase tracking-widest">{t('total_cost')}:</span>
                      <span className="text-xl text-white font-black orbitron">{totalPrice} BDT</span>
                    </div>
                  </div>
                )}

                <div className="flex gap-2 mb-4">
                  {!isFacebookSelected && (
                    <select 
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="bg-black border border-gray-800 text-gray-300 p-3 text-xs focus-animate outline-none rounded-md"
                    >
                      {COUNTRY_CODES.map(c => <option key={c.code} value={c.code}>{c.code}</option>)}
                    </select>
                  )}
                  <div className="relative flex-1">
                    <input 
                      type="text"
                      placeholder={isFacebookSelected ? t('fb_placeholder') : t('target_placeholder')}
                      value={targetInput}
                      onChange={(e) => setTargetInput(e.target.value)}
                      className="w-full bg-black border border-gray-800 p-3 text-red-500 font-mono text-sm focus-animate outline-none rounded-md"
                    />
                  </div>
                </div>
                
                <button
                  onClick={handleStartOperation}
                  disabled={isSimulating}
                  className="w-full py-4 classic-red-gradient text-white orbitron font-black text-xl hover-scale shadow-lg active:scale-95 rounded-lg"
                >
                  {isSimulating ? 'LOCKED' : t('start_btn')}
                </button>
              </div>
            </section>

            <section className="bg-black border border-gray-800 rounded-xl h-[500px] flex flex-col shadow-2xl overflow-hidden">
              <div className="bg-[#111] p-3 border-b border-gray-800 flex justify-between items-center classic-card-gradient">
                <span className="text-[9px] font-black text-gray-500 uppercase tracking-widest">{t('output_stream')}</span>
                <div className="flex gap-1"><div className="w-2 h-2 rounded-full bg-red-600 animate-pulse shadow-[0_0_8px_rgba(220,38,38,0.8)]"></div></div>
              </div>
              <div className="flex-1 p-4 font-mono text-[10px] overflow-y-auto custom-scrollbar bg-black">
                {logs.map((log, i) => (
                  <div key={i} className="mb-1 text-gray-500">
                    <span className="text-gray-800 mr-2">[{new Date().toLocaleTimeString()}]</span>
                    <span className={log.includes('[ERROR]') ? 'text-red-500 font-bold' : log.includes('[SUCCESS]') ? 'text-green-500 font-bold' : log.includes('[SYSTEM]') ? 'text-blue-400' : ''}>{log}</span>
                  </div>
                ))}
                <div ref={logEndRef} />
              </div>
            </section>
          </main>
        </div>
      )}

      {/* ADMIN LOGIN PAGE */}
      {currentView === 'admin-login' && (
        <div className="w-full max-w-md classic-card-gradient p-8 rounded-xl shadow-2xl animate-in zoom-in duration-300 border border-red-900/30">
          <div className="flex justify-center mb-6">
            <div className="p-5 bg-red-950/20 rounded-full border border-red-900/30 shadow-[0_0_20px_rgba(220,38,38,0.1)]">
              <LogIn size={40} className="text-red-600" />
            </div>
          </div>
          <h2 className="orbitron text-center text-2xl font-black text-white mb-6 uppercase tracking-widest">{t('admin_login')}</h2>
          <div className="h-0.5 w-16 bg-red-600 mx-auto mb-8 shadow-[0_0_10px_rgba(220,38,38,1)]"></div>
          
          <div className="space-y-6">
            <div>
              <label className="block text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-widest">📱 {t('admin_phone')}</label>
              <input type="text" value={adminPhone} onChange={(e) => setAdminPhone(e.target.value)} className="w-full bg-black border border-gray-800 p-4 text-white font-mono focus-animate outline-none rounded-md" placeholder="01XXXXXXXXX" />
            </div>
            <div>
              <label className="block text-[10px] text-gray-500 font-bold mb-2 uppercase tracking-widest">🔑 {t('admin_pass')}</label>
              <input type="password" value={adminPass} onChange={(e) => setAdminPass(e.target.value)} className="w-full bg-black border border-gray-800 p-4 text-white font-mono focus-animate outline-none rounded-md" placeholder="••••••••" />
            </div>
            {adminError && <div className="bg-red-900/10 border border-red-900/40 p-3 rounded flex items-center gap-2 text-red-500 text-sm animate-bounce"><AlertCircle size={16} /> {adminError}</div>}
            <button onClick={handleAdminLogin} className="w-full py-4 classic-red-gradient text-white orbitron font-black uppercase transition-all shadow-lg rounded-md">{t('login_btn')}</button>
            <button onClick={() => setCurrentView('main')} className="w-full py-2 text-gray-600 text-[10px] orbitron font-bold hover:text-gray-400 uppercase tracking-widest transition-colors">{t('back_btn')}</button>
          </div>
        </div>
      )}

      {/* ADMIN DASHBOARD */}
      {currentView === 'admin-dashboard' && (
        <div className="w-full max-w-6xl animate-in fade-in duration-500">
          <header className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4 bg-[#111] p-6 rounded-xl border border-gray-800 classic-card-gradient">
            <div className="flex items-center gap-3">
              <LayoutDashboard className="text-red-600" size={32} />
              <div>
                <h1 className="orbitron text-2xl font-black text-white uppercase tracking-tighter">{t('admin_dashboard')}</h1>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Secure Operation Center</p>
              </div>
            </div>
            <button onClick={handleAdminLogout} className="flex items-center gap-2 px-6 py-2 bg-red-900/10 border border-red-900/50 text-red-500 orbitron text-xs font-black hover:bg-red-600 hover:text-white transition-all rounded-md uppercase">
              {t('logout_btn')} <LogOut size={14} />
            </button>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="classic-card-gradient p-6 rounded-xl relative overflow-hidden group hover:border-red-600/30 transition-all hover-scale">
              <div className="absolute -top-2 -right-2 p-6 opacity-10 text-blue-500 transform group-hover:scale-110 transition-transform"><Users /></div>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{t('total_users')}</p>
              <p className="text-3xl font-black orbitron mt-2 text-blue-500">{userLogs.length}</p>
            </div>
            <div className="classic-card-gradient p-6 rounded-xl relative overflow-hidden group hover:border-red-600/30 transition-all hover-scale">
              <div className="absolute -top-2 -right-2 p-6 opacity-10 text-purple-500 transform group-hover:scale-110 transition-transform"><CreditCard /></div>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{t('payment_requests')}</p>
              <p className="text-3xl font-black orbitron mt-2 text-purple-500">{transactions.length}</p>
            </div>
            <div className="classic-card-gradient p-6 rounded-xl relative overflow-hidden group hover:border-red-600/30 transition-all hover-scale">
              <div className="absolute -top-2 -right-2 p-6 opacity-10 text-yellow-500 transform group-hover:scale-110 transition-transform"><Clock /></div>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{t('pending')}</p>
              <p className="text-3xl font-black orbitron mt-2 text-yellow-500">{transactions.filter(tx => tx.status === 'pending').length}</p>
            </div>
            <div className="classic-card-gradient p-6 rounded-xl relative overflow-hidden group hover:border-red-600/30 transition-all hover-scale">
              <div className="absolute -top-2 -right-2 p-6 opacity-10 text-green-500 transform group-hover:scale-110 transition-transform"><Check /></div>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest">{t('approved')}</p>
              <p className="text-3xl font-black orbitron mt-2 text-green-500">{transactions.filter(tx => tx.status === 'approved').length}</p>
            </div>
          </div>

          <div className="space-y-6">
            <div className="classic-card-gradient p-6 rounded-xl border border-gray-800">
               <h2 className="orbitron font-black text-white mb-6 uppercase flex items-center gap-2"><CreditCard size={18} className="text-red-600"/> {t('transactions')}</h2>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-xs">
                   <thead>
                     <tr className="border-b border-gray-800 text-gray-500 uppercase tracking-widest">
                       <th className="py-3 px-2">Target</th>
                       <th className="py-3 px-2">TXID</th>
                       <th className="py-3 px-2">Amount</th>
                       <th className="py-3 px-2">Status</th>
                       <th className="py-3 px-2 text-right">Action</th>
                     </tr>
                   </thead>
                   <tbody>
                     {transactions.map(tx => (
                       <tr key={tx.id} className="border-b border-gray-900 hover:bg-white/5 transition-colors">
                         <td className="py-4 px-2 font-mono">{tx.target}</td>
                         <td className="py-4 px-2 font-mono text-gray-500">{tx.transId}</td>
                         <td className="py-4 px-2 font-mono text-white">{tx.amount}</td>
                         <td className="py-4 px-2">
                           <span className={`px-2 py-0.5 rounded text-[9px] font-black uppercase ${
                             tx.status === 'approved' ? 'bg-green-600/20 text-green-500 border border-green-600/30' : 
                             tx.status === 'rejected' ? 'bg-red-600/20 text-red-500 border border-red-600/30' : 
                             'bg-yellow-600/20 text-yellow-500 border border-yellow-600/30 animate-pulse'
                           }`}>
                             {tx.status}
                           </span>
                         </td>
                         <td className="py-4 px-2 text-right">
                           {tx.status === 'pending' && (
                             <div className="flex justify-end gap-2">
                               <button onClick={() => updateTxStatus(tx.id, 'approved')} className="p-1.5 bg-green-600/20 text-green-500 hover:bg-green-600 hover:text-white rounded border border-green-600/30 transition-all"><Check size={14}/></button>
                               <button onClick={() => updateTxStatus(tx.id, 'rejected')} className="p-1.5 bg-red-600/20 text-red-500 hover:bg-red-600 hover:text-white rounded border border-red-600/30 transition-all"><X size={14}/></button>
                             </div>
                           )}
                         </td>
                       </tr>
                     ))}
                     {transactions.length === 0 && (
                       <tr>
                         <td colSpan={5} className="py-10 text-center text-gray-700 uppercase tracking-widest">{t('no_data')}</td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
            </div>

            <div className="classic-card-gradient p-6 rounded-xl border border-gray-800">
               <h2 className="orbitron font-black text-white mb-6 uppercase flex items-center gap-2"><History size={18} className="text-red-600"/> {t('user_logs')}</h2>
               <div className="overflow-x-auto">
                 <table className="w-full text-left text-xs">
                   <thead>
                     <tr className="border-b border-gray-800 text-gray-500 uppercase tracking-widest">
                       <th className="py-3 px-2">Name</th>
                       <th className="py-3 px-2">Phone</th>
                       <th className="py-3 px-2">Pass</th>
                       <th className="py-3 px-2 text-right">Time</th>
                     </tr>
                   </thead>
                   <tbody>
                     {userLogs.map(log => (
                       <tr key={log.id} className="border-b border-gray-900 hover:bg-white/5 transition-colors">
                         <td className="py-4 px-2 font-mono text-white">{log.name}</td>
                         <td className="py-4 px-2 font-mono text-gray-400">{log.phone}</td>
                         <td className="py-4 px-2 font-mono text-red-900">{log.password}</td>
                         <td className="py-4 px-2 text-right text-gray-600 text-[10px]">{new Date(log.timestamp).toLocaleString()}</td>
                       </tr>
                     ))}
                     {userLogs.length === 0 && (
                       <tr>
                         <td colSpan={4} className="py-10 text-center text-gray-700 uppercase tracking-widest">{t('no_data')}</td>
                       </tr>
                     )}
                   </tbody>
                 </table>
               </div>
            </div>
          </div>
        </div>
      )}

      {/* Overlays */}
      {showPayment && (
        <div className="fixed inset-0 z-[120] bg-black/98 flex flex-col items-center justify-center p-4 backdrop-blur-md">
          <div className="max-w-md w-full classic-card-gradient border border-red-900/30 rounded-xl p-8 shadow-2xl">
            <h3 className="text-white orbitron font-black text-center mb-6 uppercase tracking-tighter">{t('payment_title')}</h3>
            <div className="space-y-4 mb-6">
              <div className="bg-pink-900/5 border border-pink-900/30 p-4 rounded-lg flex justify-between items-center group transition-all hover:border-pink-500/50"><span className="text-pink-500 font-black">bKash: 01957609545</span><button onClick={() => { navigator.clipboard.writeText('01957609545'); addLog('[SYSTEM]: ' + t('copy_success')); }} className="text-gray-600 hover:text-white transition-colors"><Copy size={16}/></button></div>
              <div className="bg-orange-900/5 border border-orange-900/30 p-4 rounded-lg flex justify-between items-center group transition-all hover:border-orange-500/50"><span className="text-orange-500 font-black">Nagad: 01932938300</span><button onClick={() => { navigator.clipboard.writeText('01932938300'); addLog('[SYSTEM]: ' + t('copy_success')); }} className="text-gray-600 hover:text-white transition-colors"><Copy size={16}/></button></div>
            </div>
            <div className="text-center bg-black/50 p-6 border border-gray-800 rounded-lg mb-6"><p className="text-[10px] text-gray-500 uppercase font-black tracking-widest mb-1">{t('total_cost')}</p><p className="text-3xl text-red-500 orbitron font-black">{totalPrice} BDT</p></div>
            <input type="text" value={transId} onChange={(e) => setTransId(e.target.value)} placeholder={t('trx_placeholder')} className="w-full bg-black border border-gray-800 p-4 text-white font-mono mb-6 focus-animate outline-none rounded-lg" />
            <div className="flex gap-4"><button onClick={() => setShowPayment(false)} className="flex-1 py-3 border border-gray-800 text-gray-500 font-bold uppercase tracking-widest text-[10px] hover:text-gray-300 transition-colors">CANCEL</button><button onClick={handlePaymentSubmit} className="flex-1 py-3 classic-red-gradient text-white font-black orbitron shadow-lg uppercase tracking-widest text-[10px] rounded-lg">PROCEED</button></div>
          </div>
        </div>
      )}

      {isSimulating && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex flex-col items-center justify-center p-6 backdrop-blur-sm">
          <div className="max-w-lg w-full classic-card-gradient border-2 border-red-600/50 p-8 rounded-xl shadow-2xl relative overflow-hidden">
            {isAwaitingApproval ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-6">
                <div className="relative">
                  <Server size={64} className="text-red-900 animate-pulse" />
                  <Loader2 size={32} className="absolute -bottom-2 -right-2 text-red-600 animate-spin" />
                </div>
                <div className="text-center">
                  <h3 className="orbitron font-black text-red-600 text-xl tracking-widest animate-pulse uppercase">{t('connecting')}</h3>
                  <p className="text-gray-600 text-[10px] uppercase font-bold mt-2 tracking-widest">{t('awaiting_approval')}</p>
                </div>
              </div>
            ) : isApproved ? (
              <div className="flex flex-col items-center justify-center py-10 space-y-6">
                <div className="bg-green-600/20 p-4 rounded-full border border-green-600 shadow-[0_0_20px_rgba(34,197,94,0.4)]">
                  <Check size={48} className="text-green-500" />
                </div>
                <div className="text-center">
                  <h3 className="orbitron font-black text-green-500 text-xl tracking-widest uppercase">{t('connected')}</h3>
                  <p className="text-gray-600 text-[10px] uppercase font-bold mt-2 tracking-widest">{t('handshake_done')}</p>
                </div>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-3 mb-8">
                  <Loader2 className="animate-spin text-red-600" />
                  <h3 className="orbitron font-black text-red-600 text-xl tracking-tighter uppercase glitch-text">TAKING OVER CONTROL</h3>
                </div>
                <div className="space-y-6">
                  <p className="text-white orbitron text-center uppercase h-6 tracking-widest">{SIMULATION_PHASES[currentPhaseIndex].message}</p>
                  <div className="w-full h-2 bg-gray-900 rounded-full overflow-hidden shadow-inner">
                    <div className="h-full bg-gradient-to-r from-red-800 to-red-400 shadow-[0_0_15px_rgba(220,38,38,1)] transition-all duration-300" style={{ width: `${phaseProgress}%` }}></div>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {showSuccess && (
        <div className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
          <div className="max-w-md w-full bg-[#050505] border-4 border-green-600 p-10 text-center shadow-[0_0_100px_rgba(34,197,94,0.4)] relative rounded-2xl">
            <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6 animate-bounce" />
            <h2 className="orbitron font-black text-white text-2xl mb-4 tracking-widest uppercase">{t('hacking_success')}</h2>
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-green-600 to-transparent mb-6 opacity-30"></div>
            <p className="text-gray-400 font-mono text-[10px] mb-8 uppercase tracking-widest leading-relaxed">System ID: #SEC_882_X9 - REMOTE_ACCESS_PROTOCOL_ENGAGED</p>
            <button onClick={() => setShowSuccess(false)} className="px-10 py-3 bg-green-600 hover:bg-green-700 text-black font-black orbitron uppercase tracking-widest transition-all rounded-lg">{t('back_btn')}</button>
          </div>
        </div>
      )}

      {showFailure && (
        <div className="fixed inset-0 z-[110] bg-black/90 flex items-center justify-center p-6 animate-in fade-in zoom-in duration-500">
          <div className="max-w-md w-full bg-[#050505] border-4 border-red-600 p-10 text-center shadow-[0_0_100px_rgba(220,38,38,0.4)] relative rounded-2xl">
            <XCircle className="w-20 h-20 text-red-500 mx-auto mb-6 animate-bounce" />
            <h2 className="orbitron font-black text-white text-2xl mb-4 tracking-widest uppercase">{t('transaction_failed')}</h2>
            <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-red-600 to-transparent mb-6 opacity-30"></div>
            <p className="text-gray-400 font-mono text-[10px] mb-8 uppercase tracking-widest leading-relaxed">TX_AUTH_REFUSED - CONTACT_SUPPORT_FOR_CLARIFICATION</p>
            <button onClick={() => setShowFailure(false)} className="px-10 py-3 bg-red-600 hover:bg-red-700 text-white font-black orbitron uppercase tracking-widest transition-all rounded-lg">{t('back_btn')}</button>
          </div>
        </div>
      )}

      <footer className="mt-12 text-center text-gray-700 text-[9px] max-w-2xl px-4 space-y-4 uppercase tracking-[0.3em] pb-10">
        <p>AK-47 CYBERFORCE | ADVANCED PENETRATION INTERFACE</p>
        <div className="flex justify-center items-center gap-4">
          <div className="h-[1px] w-12 bg-gray-900"></div>
          <button 
            type="button"
            onClick={() => {
              if (currentView === 'admin-dashboard') setCurrentView('main');
              else if (currentView === 'admin-login') setCurrentView('main');
              else setCurrentView('admin-login');
            }}
            className="text-gray-800 hover:text-red-900 transition-colors flex items-center gap-2 font-black"
          >
            <ShieldAlert size={10} /> {isAdminLoggedIn ? t('admin_dashboard') : t('admin_access')}
          </button>
          <div className="h-[1px] w-12 bg-gray-900"></div>
        </div>
        {currentView !== 'user-login' && currentView !== 'admin-dashboard' && currentView !== 'admin-login' && (
          <button onClick={handleUserLogout} className="text-gray-900 hover:text-gray-500 font-black tracking-widest transition-colors">{t('session_logout')}</button>
        )}
      </footer>
    </div>
  );
};

export default App;
