"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useScroll, useSpring, AnimatePresence, Variants } from "framer-motion";

// --- ICONS ---
const Icons = {
  Mail: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>,
  Phone: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>,
  Link: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
  Arrow: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>,
  Download: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" x2="12" y1="15" y2="3"/></svg>,
  Sparkles: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/><path d="M5 3v4"/><path d="M9 3v4"/><path d="M3 5h4"/><path d="M3 9h4"/></svg>,
  Send: () => <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" x2="11" y1="2" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>,
  Close: () => <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>,
  Bot: () => <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="10" x="3" y="11" rx="2"/><circle cx="12" cy="5" r="2"/><path d="M12 7v4"/><line x1="8" x2="8" y1="16" y2="16"/><line x1="16" x2="16" y1="16" y2="16"/></svg>
};

// --- ANIMATION VARIANTS (Smooth Spring) ---
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.1 },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 30, filter: 'blur(5px)' }, 
  visible: { 
    opacity: 1, 
    y: 0, 
    filter: 'blur(0px)',
    transition: { type: 'spring', stiffness: 50, damping: 15 }
  },
};

const cardHover: Variants = {
  hover: { 
    scale: 1.02, 
    backgroundColor: "rgba(255, 255, 255, 0.05)",
    borderColor: "rgba(255, 255, 255, 0.2)",
    boxShadow: "0 0 30px rgba(255,255,255,0.05)",
    transition: { type: "spring", stiffness: 300, damping: 20 }
  }
};

export default function HomePage() {
  const [resume, setResume] = useState<any>(null);
  const [copied, setCopied] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  
  // --- AI CHAT STATES ---
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [messages, setMessages] = useState<{role: 'user' | 'bot', text: string}[]>([
    { role: 'bot', text: "Hello! I am Harshit's AI Assistant. Ask me about his skills, projects, or education." }
  ]);
  const chatEndRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent) => {
    requestAnimationFrame(() => {
        setMousePosition({ x: e.clientX, y: e.clientY });
    });
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    fetch("/api/resume")
      .then((res) => res.json())
      .then((data) => {
        if (!data.success || !data.data) {
          setResume({ basics: { name: "Harshit Yadav" }, education: [], internships: [], projects: [], achievements: [], positions_of_responsibility: [], skills: {} });
          return;
        }
        setResume(data.data);
      })
      .catch((err) => console.error(err));
  }, []);

  const copyEmail = () => {
    if (resume?.basics?.email) {
      navigator.clipboard.writeText(resume.basics.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  // --- AI LOGIC ---
  const handleSendMessage = (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!chatInput.trim()) return;

    const userMsg = chatInput.toLowerCase();
    setMessages(prev => [...prev, { role: 'user', text: chatInput }]);
    setChatInput("");

    setTimeout(() => {
      let botResponse = "I'm not sure about that. Try asking about 'skills', 'projects', or 'contact'.";

      if (userMsg.includes("skill") || userMsg.includes("tech") || userMsg.includes("know")) {
        const skills = Object.values(resume.skills || {}).flat().join(", ");
        botResponse = `Harshit is proficient in: ${skills}.`;
      } else if (userMsg.includes("project") || userMsg.includes("build") || userMsg.includes("work")) {
        botResponse = `He has built awesome projects like ${resume.projects?.[0]?.title || "Portfolio"} and others involving ${resume.projects?.[0]?.tech?.join(", ") || "React"}.`;
      } else if (userMsg.includes("contact") || userMsg.includes("email") || userMsg.includes("reach")) {
        botResponse = `You can reach him at ${resume.basics?.email} or call ${resume.basics?.phone}.`;
      } else if (userMsg.includes("education") || userMsg.includes("study") || userMsg.includes("college")) {
        botResponse = `He is studying at ${resume.education?.[0]?.institution} pursuing ${resume.education?.[0]?.degree}.`;
      } else if (userMsg.includes("hi") || userMsg.includes("hello")) {
        botResponse = "Hi there! How can I help you explore Harshit's profile?";
      }

      setMessages(prev => [...prev, { role: 'bot', text: botResponse }]);
    }, 600);
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (!resume || !resume.basics) {
    return (
      <div className="min-h-screen bg-black text-white flex items-center justify-center">
        <div className="animate-pulse text-2xl font-bold tracking-widest text-gray-500">LOADING...</div>
      </div>
    );
  }

  return (
    <div 
      className="bg-black min-h-screen relative selection:bg-red-500/30 selection:text-red-200 overflow-hidden"
      onMouseMove={handleMouseMove}
    >
      
      {/* GRID BACKGROUND */}
      <div className="fixed inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* SPOTLIGHT */}
      <div 
        className="pointer-events-none fixed inset-0 z-0 transition-opacity duration-300"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(59, 130, 246, 0.1), transparent 80%)`,
          willChange: "background"
        }}
      />

      {/* PROGRESS BAR */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1.5 bg-gradient-to-r from-red-600 to-purple-600 origin-left z-50 shadow-[0_0_20px_rgba(220,38,38,0.7)]"
        style={{ scaleX }}
      />

      <motion.main 
        initial="hidden"
        animate="visible"
        variants={containerVariants}
        className="relative z-10 text-gray-300 px-6 py-16 md:px-20 md:py-24 max-w-[95rem] mx-auto font-sans"
      >
        
        {/* POPUP */}
        <AnimatePresence>
          {copied && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.8 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.8 }}
              className="fixed bottom-12 right-12 bg-zinc-900 text-white px-6 py-3 rounded-xl font-bold shadow-2xl z-50 flex items-center gap-3 border border-zinc-700"
            >
              <span className="text-green-400 text-xl">✓</span> Email Copied!
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* HEADER */}
        <motion.header variants={itemVariants} className="flex flex-col lg:flex-row justify-between items-start mb-24">
          <div className="space-y-6">
            <h1 className="text-6xl md:text-8xl font-black text-white tracking-tighter leading-none">
              {resume.basics.name}
              <span className="text-red-600">.</span>
            </h1>
            
            <div className="text-2xl md:text-3xl text-gray-400 font-medium leading-relaxed space-y-1">
               {resume.basics.phone && <p className="hover:text-white transition-colors">{resume.basics.phone},</p>}
               {resume.basics.email && <p className="hover:text-white transition-colors">{resume.basics.email}</p>}
               <p className="text-gray-600 hover:text-red-500 transition-colors cursor-default">2k23/cs/172.</p> 
            </div>
          </div>
          
          <div className="mt-12 lg:mt-0 flex flex-col items-start lg:items-end gap-4">
             {/* Download Button */}
             <motion.a 
                href="/resume.pdf" 
                target="_blank"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 text-lg font-bold text-black bg-white border-2 border-white px-6 py-3 rounded-full hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]"
             >
                <Icons.Download /> Download CV
             </motion.a>
             <span className="text-lg font-medium text-gray-500 border border-zinc-800 px-6 py-2 rounded-full">
                Available for work
             </span>
          </div>
        </motion.header>

        <motion.hr variants={itemVariants} className="border-zinc-800 border-t-2 mb-24" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* LEFT SIDEBAR */}
          <aside className="lg:col-span-4 h-fit lg:sticky lg:top-24">
            <motion.div 
              variants={itemVariants} 
              className="space-y-12 p-10 rounded-3xl border border-zinc-800 bg-zinc-900/50 backdrop-blur-md"
            >
              <p className="text-xl md:text-2xl leading-relaxed text-gray-400 font-light">
                 <span className="text-white font-medium">Hello! </span>
                 {resume.basics.summary || "I am a Computer Science undergraduate at Delhi Technological University (DTU)."}
              </p>

              <div className="flex flex-col space-y-6">
                {resume.basics.email && (
                  <button onClick={copyEmail} className="flex items-center gap-4 text-lg font-bold text-gray-400 hover:text-white transition-colors group">
                     <span className="p-3 rounded-xl bg-black border border-zinc-800 group-hover:border-red-500 transition-colors"><Icons.Mail /></span>
                     {resume.basics.email} 
                  </button>
                )}
                {resume.basics.phone && (
                  <a href={`tel:${resume.basics.phone}`} className="flex items-center gap-4 text-lg font-bold text-gray-400 hover:text-white transition-colors group">
                    <span className="p-3 rounded-xl bg-black border border-zinc-800 group-hover:border-green-500 transition-colors"><Icons.Phone /></span>
                    {resume.basics.phone}
                  </a>
                )}
                <a href={resume.basics.url || "#"} className="flex items-center gap-4 text-lg font-bold text-gray-400 hover:text-white transition-colors group">
                  <span className="p-3 rounded-xl bg-black border border-zinc-800 group-hover:border-blue-500 transition-colors"><Icons.Link /></span>
                  LinkedIn 
                </a>
              </div>
            </motion.div>
          </aside>

          {/* RIGHT CONTENT */}
          <section className="lg:col-span-8 space-y-32">
            
            {/* Education */}
            <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-red-600"></span> Education
              </h2>
              <div className="space-y-12">
                {resume.education.map((edu: any, i: number) => (
                  <motion.div key={i} whileHover="hover" variants={cardHover} className="p-10 -mx-10 rounded-3xl border border-transparent transition-colors">
                    <h3 className="text-3xl font-bold text-white mb-2">{edu.degree}</h3>
                    <div className="text-xl text-zinc-400 flex flex-wrap gap-3 items-center">
                      <span className="font-semibold text-zinc-300">{edu.institution}</span>
                      <span className="w-1.5 h-1.5 rounded-full bg-red-600"></span>
                      <span className="text-zinc-500">{edu.duration}</span>
                    </div>
                    <p className="mt-6 text-lg font-mono text-red-400/80 bg-red-900/10 inline-block px-4 py-2 rounded-lg border border-red-900/20">{edu.score}</p>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Internships (ADDED BACK) */}
            <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-blue-600"></span> Internships
              </h2>
              <div className="space-y-12">
                {resume.internships.map((intern: any, i: number) => (
                  <motion.div key={i} whileHover="hover" variants={cardHover} className="p-10 -mx-10 rounded-3xl border border-transparent transition-colors">
                    <div className="flex justify-between items-baseline mb-4">
                       <h3 className="text-3xl font-bold text-white group-hover:text-blue-400 transition-colors">{intern.role}</h3>
                       <span className="text-lg font-mono text-zinc-500">{intern.duration}</span>
                    </div>
                    <p className="text-xl text-zinc-400 mb-6 font-medium">{intern.company}</p>
                    <ul className="space-y-3">
                      {(intern.description ?? []).map((d: string, j: number) => (
                        <li key={j} className="text-lg text-zinc-400 leading-relaxed flex items-start gap-3">
                          <span className="mt-2.5 min-w-[6px] h-[6px] bg-zinc-700 rounded-full group-hover:bg-blue-500 transition-colors"></span>
                          {d}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Projects */}
            <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-purple-600"></span> Projects
              </h2>
              <div className="grid grid-cols-1 gap-10">
                {resume.projects.map((p: any, i: number) => (
                  <motion.div key={i} whileHover="hover" variants={cardHover} className="p-10 rounded-3xl border border-zinc-800 bg-zinc-900/20 backdrop-blur-sm">
                    <div className="flex justify-between items-start mb-6">
                       <h3 className="text-3xl font-bold text-white">{p.title}</h3>
                       <span className="text-zinc-500 group-hover:text-white transition-colors"><Icons.Arrow /></span>
                    </div>
                    <p className="text-xl text-zinc-400 leading-relaxed mb-8">{p.description}</p>
                    <div className="flex flex-wrap gap-3">
                      {(p.tech ?? []).map((t: string, j: number) => (
                        <span key={j} className="text-sm font-bold tracking-wider text-zinc-300 bg-black border border-zinc-800 px-4 py-2 rounded-lg uppercase">{t}</span>
                      ))}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.section>

            {/* Skills */}
            <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-green-600"></span> Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(resume.skills).map(([k, v]: any) => (
                  <div key={k} className="p-8 rounded-3xl bg-zinc-900/10 border border-zinc-800/50">
                    <h3 className="text-xl font-bold text-zinc-200 mb-6 capitalize">{k}</h3>
                    <div className="flex flex-wrap gap-3">
                      {(v ?? []).map((s: string, i: number) => (
                         <motion.span key={i} whileHover={{ scale: 1.05, backgroundColor: "#fff", color: "#000" }} transition={{ duration: 0.1 }} className="text-base font-medium text-zinc-400 bg-black px-4 py-2 rounded-lg cursor-default border border-zinc-800">{s}</motion.span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.section>

             {/* Achievements */}
            <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-yellow-600"></span> Achievements
              </h2>
              <ul className="space-y-6">
                {(resume.achievements ?? []).map((a: string, i: number) => (
                  <li key={i} className="text-xl text-zinc-300 leading-relaxed flex items-start gap-4">
                      <span className="mt-2 min-w-[8px] h-[8px] bg-yellow-600 rounded-full shadow-[0_0_10px_rgba(202,138,4,0.5)]"></span>
                      {a}
                  </li>
                ))}
              </ul>
            </motion.section>

             {/* Responsibility */}
             <motion.section variants={itemVariants}>
              <h2 className="text-sm font-black text-zinc-500 uppercase tracking-[0.3em] mb-12 flex items-center gap-4">
                <span className="h-px w-12 bg-blue-600"></span> Responsibility
              </h2>
              <div className="space-y-12">
                {resume.positions_of_responsibility.map((p: any, i: number) => (
                  <motion.div key={i} whileHover="hover" variants={cardHover} className="p-10 -mx-10 rounded-3xl border border-transparent">
                    <h3 className="text-2xl font-bold text-white">{p.role}</h3>
                    <p className="text-blue-400 text-lg mt-2 mb-4 font-mono">{p.organization}</p>
                    <ul className="space-y-3">
                      {(p.description ?? []).map((d: string, j: number) => (
                        <li key={j} className="text-lg text-zinc-400 flex items-start gap-4 leading-relaxed">
                           <span className="mt-2.5 min-w-[6px] h-[6px] bg-zinc-700 rounded-full"></span>
                           {d}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </motion.section>

          </section>
        </div>

        {/* --- FOOTER --- */}
        <motion.footer variants={itemVariants} className="mt-32 border-t border-zinc-800 pt-16 pb-8 text-center">
            <p className="text-zinc-500 text-lg">Designed & Built by <span className="text-white font-bold">{resume.basics.name}</span></p>
            <p className="text-zinc-600 text-sm mt-2">© 2026. All rights reserved.</p>
        </motion.footer>

        {/* --- AI CHATBOT (Bottom Right) --- */}
        <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
          
          <AnimatePresence>
            {isChatOpen && (
              <motion.div
                initial={{ opacity: 0, y: 20, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.9 }}
                className="w-80 md:w-96 bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col"
              >
                {/* Chat Header */}
                <div className="bg-zinc-800/50 p-4 border-b border-zinc-800 flex justify-between items-center backdrop-blur-md">
                   <div className="flex items-center gap-2">
                     <span className="text-blue-400"><Icons.Bot /></span>
                     <span className="font-bold text-white">AI Assistant</span>
                   </div>
                   <button onClick={() => setIsChatOpen(false)} className="text-gray-400 hover:text-white"><Icons.Close /></button>
                </div>

                {/* Chat Messages */}
                <div className="h-64 overflow-y-auto p-4 space-y-3 bg-black/50">
                  {messages.map((msg, i) => (
                    <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-xl text-sm ${msg.role === 'user' ? 'bg-blue-600 text-white' : 'bg-zinc-800 text-gray-300'}`}>
                        {msg.text}
                      </div>
                    </div>
                  ))}
                  <div ref={chatEndRef}></div>
                </div>

                {/* Chat Input */}
                <form onSubmit={handleSendMessage} className="p-3 bg-zinc-900 border-t border-zinc-800 flex gap-2">
                  <input 
                    type="text" 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="Ask about skills..." 
                    className="flex-1 bg-black border border-zinc-800 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-blue-500"
                  />
                  <button type="submit" className="bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-500">
                    <Icons.Send />
                  </button>
                </form>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Floating Action Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsChatOpen(!isChatOpen)}
            className="w-14 h-14 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-[0_0_20px_rgba(37,99,235,0.5)] border-2 border-white/10"
          >
             {isChatOpen ? <Icons.Close /> : <Icons.Sparkles />}
          </motion.button>
        </div>

      </motion.main>
    </div>
  );
}