import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Linkedin, Github, Send, Trash, Loader2, Sparkles, Download, CheckCircle, Lock, Unlock, Clock, X, ShieldAlert } from "lucide-react";
import { profileData } from "../data";

interface Inquiry {
  id: string;
  name: string;
  company: string;
  email: string;
  message: string;
  timestamp: string;
}

export default function Contact() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [submissions, setSubmissions] = useState<Inquiry[]>([]);
  
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // Session administration verification controls
  const [deleteTargetId, setDeleteTargetId] = useState<string | null>(null);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [passwordInput, setPasswordInput] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [unlockTime, setUnlockTime] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState<number>(0);

  // 3-minute lock timer monitor
  useEffect(() => {
    if (!isUnlocked || !unlockTime) return;

    const checkLock = () => {
      const elapsed = Date.now() - unlockTime;
      const remaining = Math.max(0, 180000 - elapsed);
      setTimeLeft(Math.ceil(remaining / 1000));
      
      if (elapsed >= 180000) {
        setIsUnlocked(false);
        setUnlockTime(null);
        setTimeLeft(0);
      }
    };

    checkLock();
    const interval = setInterval(checkLock, 1000);
    return () => clearInterval(interval);
  }, [isUnlocked, unlockTime]);

  const formatTimeLeft = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  // Load local mock submissions for client-side persistence sandbox
  useEffect(() => {
    const saved = localStorage.getItem("anantha_portfolio_inquiries");
    if (saved) {
      try {
        setSubmissions(JSON.parse(saved));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    // Simple validations
    if (!name.trim()) {
      setErrorMsg("Please enter your name.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (!message.trim()) {
      setErrorMsg("Please write a short message.");
      return;
    }

    setLoading(true);

    // Simulate micro API handshake with Node server endpoint safely
    setTimeout(() => {
      const newInquiry: Inquiry = {
        id: Math.random().toString(36).substr(2, 9),
        name,
        company: company.trim() || "Independent / General recruiter",
        email,
        message,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " (Local Recruiter Session)"
      };

      const updated = [newInquiry, ...submissions];
      setSubmissions(updated);
      localStorage.setItem("anantha_portfolio_inquiries", JSON.stringify(updated));

      // Reset form controls
      setName("");
      setCompany("");
      setEmail("");
      setMessage("");
      
      setLoading(false);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 4000);
    }, 1200);
  };

  const handleDelete = (id: string) => {
    const updated = submissions.filter((s) => s.id !== id);
    setSubmissions(updated);
    localStorage.setItem("anantha_portfolio_inquiries", JSON.stringify(updated));
  };

  const handleDeleteClick = (id: string) => {
    if (isUnlocked) {
      handleDelete(id);
    } else {
      setDeleteTargetId(id);
      setPasswordInput("");
      setPasswordError("");
      setShowPasswordModal(true);
    }
  };

  const handleVerifyPassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwordInput === "Ananth@123") {
      setIsUnlocked(true);
      setUnlockTime(Date.now());
      setShowPasswordModal(false);
      setPasswordInput("");
      setPasswordError("");
      if (deleteTargetId) {
        handleDelete(deleteTargetId);
        setDeleteTargetId(null);
      }
    } else {
      setPasswordError("Verification failed: Invalid administration password.");
    }
  };

  const handleExportInquiries = () => {
    const jsonString = `data:text/json;charset=utf-8,${encodeURIComponent(
      JSON.stringify(submissions, null, 2)
    )}`;
    const downloadAnchor = document.createElement("a");
    downloadAnchor.setAttribute("href", jsonString);
    downloadAnchor.setAttribute("download", "inquiries_anantha_rajesh.json");
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  return (
    <section 
      id="contact"
      className="py-24 bg-neutral-50 dark:bg-zinc-900 border-t border-zinc-200/50 dark:border-zinc-805 transition-colors duration-300 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-left max-w-3xl mb-16 space-y-3.5">
          <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-sky-600 dark:text-amber-400 font-mono">
            <span>08 // Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Connect & Recruiter Hub
          </h2>
          <div className="h-1 w-12 bg-sky-600 dark:bg-amber-400 rounded" />
          <p className="text-zinc-550 dark:text-zinc-400 text-sm max-w-xl">
            Interested in discussing open roles, technical requirements, or customized full-stack systems? Dispatch details here or call directly.
          </p>
        </div>

        {/* Master Double-Split Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start text-left">
          
          {/* Left Column: Direct Coordinates details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-zinc-900 dark:text-white">Direct Communication Coordinates</h3>
              <p className="text-xs sm:text-sm text-zinc-500 dark:text-zinc-450 leading-relaxed font-sans">
                Located in primary Hyderabad technical parks, ready for global contracts, hybrid setups, or relocations.
              </p>
            </div>

            {/* Icon Info lists */}
            <div className="space-y-4">
              {/* Mail */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850">
                <div className="w-10 h-10 rounded-lg bg-sky-100 dark:bg-sky-950/40 text-sky-600 dark:text-sky-350 flex items-center justify-center">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold text-zinc-400">Direct Email</span>
                  <a href={`mailto:${profileData.email}`} className="block text-sm font-bold text-zinc-800 dark:text-zinc-200 hover:underline">
                    {profileData.email}
                  </a>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850">
                <div className="w-10 h-10 rounded-lg bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-350 flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold text-zinc-400">Direct Mobile</span>
                  <a href={`tel:${profileData.phone}`} className="block text-sm font-bold text-zinc-800 dark:text-zinc-200 hover:underline">
                    {profileData.phone}
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-zinc-950 border border-zinc-200/50 dark:border-zinc-850">
                <div className="w-10 h-10 rounded-lg bg-amber-100 dark:bg-amber-950/40 text-amber-650 dark:text-amber-400 flex items-center justify-center">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] uppercase font-mono font-bold text-zinc-400">Location Base</span>
                  <p className="text-sm font-bold text-zinc-800 dark:text-zinc-200">{profileData.location}</p>
                </div>
              </div>
            </div>

            {/* Social Channels buttons */}
            <div className="flex items-center gap-3">
              <a
                href={profileData.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-sky-600 hover:bg-sky-700 text-white font-semibold text-xs tracking-wide rounded-xl shadow-sm transition-colors cursor-pointer"
              >
                <Linkedin className="w-4 h-4" />
                <span>LinkedIn Workspace</span>
              </a>
              <a
                href={profileData.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 hover:bg-zinc-800 text-white dark:bg-zinc-800 dark:text-white dark:hover:bg-zinc-700 font-semibold text-xs tracking-wide rounded-xl shadow-sm transition-colors cursor-pointer border border-zinc-200/10"
              >
                <Github className="w-4 h-4" />
                <span>GitHub Profile</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interaction Form panel */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-zinc-950 border border-zinc-200/60 dark:border-zinc-850 shadow-md">
              <h3 className="text-lg font-bold text-zinc-950 dark:text-white mb-6">Dispatch Router Inquiry</h3>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold font-mono uppercase tracking-wider text-zinc-450 block">Name *</label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white outline-none focus:border-sky-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-zinc-900 transition-all font-sans"
                    />
                  </div>
                  <div className="space-y-1.5 text-left">
                    <label className="text-[10px] font-bold font-mono uppercase tracking-wider text-zinc-450 block">Company Name</label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Enterprise Solutions Inc."
                      className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white outline-none focus:border-sky-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-zinc-900 transition-all font-sans"
                    />
                  </div>
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-bold font-mono uppercase tracking-wider text-zinc-450 block">Email Address *</label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="recruiter@enterprise.com"
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white outline-none focus:border-sky-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-zinc-900 transition-all font-sans"
                  />
                </div>

                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-bold font-mono uppercase tracking-wider text-zinc-450 block">Inquiry Message *</label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Describe open positions, fullstack pipelines, or payment setups..."
                    className="w-full px-3.5 py-2.5 text-xs sm:text-sm rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white outline-none focus:border-sky-500 dark:focus:border-amber-400 focus:bg-white dark:focus:bg-zinc-900 transition-all font-sans resize-none"
                  />
                </div>

                {errorMsg && (
                  <p className="text-xs font-semibold font-mono text-red-500 text-left">
                    !! {errorMsg}
                  </p>
                )}

                {/* Submitting controller buttons */}
                <button
                  id="contact-submit"
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 bg-zinc-900 hover:bg-zinc-805 text-white dark:bg-zinc-50 dark:text-zinc-950 dark:hover:bg-zinc-200 font-bold text-sm tracking-wide rounded-xl shadow-md cursor-pointer transition-colors relative"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-sky-500" />
                      <span>Transmitting Inquiry Pipelines...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Transmit Message Direct</span>
                    </>
                  )}
                </button>
              </form>

              {/* Action Success Alert Box */}
              <AnimatePresence>
                {success && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-4 p-4 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-250 dark:border-emerald-850 text-emerald-800 dark:text-emerald-400 text-sm font-bold rounded-xl flex items-center gap-3"
                  >
                    <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0" />
                    <span>Success</span>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Recruiter sandbox dashboard log display */}
            {submissions.length > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-5 rounded-2xl bg-zinc-100/50 dark:bg-zinc-900/30 border border-zinc-200/50 dark:border-zinc-800/80 text-left font-sans"
              >
                <div className="flex items-center justify-between border-b border-zinc-200 dark:border-zinc-800 pb-2.5 mb-4 text-xs font-bold text-zinc-500">
                  <span className="flex items-center gap-1.5 font-mono text-zinc-700 dark:text-zinc-300 flex-wrap">
                    <Sparkles className="w-4 h-4 text-sky-500 animate-pulse" />
                    <span>Inquiry Sandbox (Local Memory)</span>
                    {isUnlocked && (
                      <span className="inline-flex items-center gap-1 text-[10px] bg-emerald-100/70 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 font-bold px-2 py-0.5 rounded-full border border-emerald-250/30">
                        <Unlock className="w-3 h-3" />
                        <span>Unlocked ({formatTimeLeft(timeLeft)})</span>
                      </span>
                    )}
                  </span>
                  <button
                    id="contact-export-btn"
                    onClick={handleExportInquiries}
                    className="flex items-center gap-1.5 text-sky-650 dark:text-amber-400 hover:underline cursor-pointer"
                    title="Download fully structured JSON payload"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Export JSON</span>
                  </button>
                </div>

                <div className="space-y-3.5 max-h-[240px] overflow-y-auto pr-1">
                  {submissions.map((sub) => (
                    <div 
                      key={sub.id} 
                      className="p-3 bg-white dark:bg-zinc-950 rounded-xl border border-zinc-200/40 dark:border-zinc-850 flex items-start gap-3.5 justify-between"
                    >
                      <div className="space-y-1 flex-1 text-xs text-zinc-550">
                        <div className="flex items-baseline justify-between flex-wrap">
                          <strong className="text-zinc-800 dark:text-zinc-200 text-xs uppercase font-bold pr-2">{sub.name}</strong>
                          <span className="text-[10px] text-zinc-400 font-mono">{sub.timestamp}</span>
                        </div>
                        <p className="text-[10px] text-zinc-450 italic font-medium">{sub.company} / {sub.email}</p>
                        <p className="text-zinc-600 dark:text-zinc-400 leading-normal pt-1.5">{sub.message}</p>
                      </div>
                      <button
                        id={`delete-sandbox-${sub.id}`}
                        onClick={() => handleDeleteClick(sub.id)}
                        className="p-1.5 text-zinc-400 hover:text-red-500 hover:bg-neutral-50 dark:hover:bg-zinc-900 rounded-md shrink-0 transition-colors cursor-pointer"
                        title="Delete mockup inquiry row"
                      >
                        <Trash className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

          </div>

        </div>

      </div>

      {/* Password verification modal */}
      <AnimatePresence>
        {showPasswordModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => {
                setShowPasswordModal(false);
                setDeleteTargetId(null);
              }}
              className="absolute inset-0 bg-neutral-900/60 dark:bg-black/80 backdrop-blur-sm shadow-xl"
              id="delete-verify-backdrop"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: "spring", duration: 0.4 }}
              className="relative w-full max-w-sm p-6 bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-850 rounded-3xl shadow-2xl z-10 text-left overflow-hidden"
              id="password-verification-modal"
            >
              {/* Subtle top decoration light bar */}
              <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-red-500 via-amber-500 to-indigo-500" />
              
              {/* Reset/Close button */}
              <button
                id="close-password-modal"
                onClick={() => {
                  setShowPasswordModal(false);
                  setDeleteTargetId(null);
                }}
                className="absolute top-4 right-4 p-1.5 text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 hover:bg-neutral-100 dark:hover:bg-zinc-900 rounded-lg transition-colors cursor-pointer"
                title="Cancel request"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="flex gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-950/40 text-red-650 dark:text-red-400 flex items-center justify-center shrink-0 shadow-inner">
                  <ShieldAlert className="w-5.5 h-5.5" />
                </div>
                <div className="space-y-0.5">
                  <h4 className="text-sm font-bold text-zinc-950 dark:text-white">Verification Required</h4>
                  <p className="text-[11px] text-zinc-500 dark:text-zinc-400 leading-normal">
                    Deletion is locked. Verify with the administration passphrase to authorize this session.
                  </p>
                </div>
              </div>

              <form onSubmit={handleVerifyPassword} className="mt-5 space-y-4">
                <div className="space-y-1 text-left">
                  <div className="flex justify-between items-baseline">
                    <label className="text-[9px] font-bold font-mono uppercase tracking-wider text-zinc-450 block">Admin Secret Passphrase *</label>
                  </div>
                  <div className="relative">
                    <input
                      id="admin-passphrase-input"
                      type="password"
                      required
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Input passphrase..."
                      className="w-full pl-9 pr-3.5 py-2.5 text-xs rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900/60 text-zinc-900 dark:text-white outline-none focus:border-red-500 focus:bg-white dark:focus:bg-zinc-900 transition-all font-mono"
                      autoFocus
                    />
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-zinc-400" />
                  </div>
                  {passwordError && (
                    <p className="text-[10px] font-semibold font-mono text-red-500 pt-0.5" id="passphrase-error-msg">
                      !! {passwordError}
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 pt-1 text-xs">
                  <button
                    id="cancel-passphrase-verify"
                    type="button"
                    onClick={() => {
                      setShowPasswordModal(false);
                      setDeleteTargetId(null);
                    }}
                    className="flex-1 py-2 bg-zinc-50 dark:bg-zinc-900/60 hover:bg-zinc-100 dark:hover:bg-zinc-850 text-zinc-700 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800/80 font-bold tracking-wide rounded-xl cursor-pointer transition-colors text-center text-[11px]"
                  >
                    Cancel
                  </button>
                  <button
                    id="submit-passphrase-verify"
                    type="submit"
                    className="flex-1 py-2 bg-red-600 hover:bg-red-700 text-white font-bold tracking-wide rounded-xl shadow-md cursor-pointer transition-colors text-center flex items-center justify-center gap-1 text-[11px]"
                  >
                    <Unlock className="w-3 h-3" />
                    <span>Authorize</span>
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
