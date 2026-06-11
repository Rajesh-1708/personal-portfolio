import { Printer, Mail, Phone, MapPin, Linkedin, Github, ChevronLeft, Download, Globe } from "lucide-react";
import { motion } from "motion/react";
import { profileData, skillsData, experienceData, educationCertificationsData } from "../data";

interface ATSResumeProps {
  onBack: () => void;
}

export default function ATSResume({ onBack }: ATSResumeProps) {
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="min-h-screen bg-white text-zinc-900 py-10 px-4 sm:px-6 md:px-8 font-sans print:py-0 print:px-0">
      {/* Top Banner Control Panel (Hidden on Print) */}
      <div className="max-w-4xl mx-auto mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 print:hidden px-4 py-3 bg-zinc-50 border border-zinc-200 rounded-lg">
        <button
          id="ats-back-btn"
          onClick={onBack}
          className="flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900 transition-colors cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
          <span>Back to Portfolio</span>
        </button>
        <div className="flex items-center gap-3">
          <span className="text-xs text-zinc-500 font-mono">ATS-Optimized | Control+P to Save as PDF</span>
          <button
            id="ats-print-btn"
            onClick={handlePrint}
            className="flex items-center gap-2 px-4 py-2 text-sm font-semibold bg-zinc-900 text-white rounded hover:bg-zinc-800 transition-all cursor-pointer shadow-sm"
          >
            <Printer className="w-4 h-4" />
            <span>Print or Save PDF</span>
          </button>
        </div>
      </div>

      {/* Main Print Container & Sheet */}
      <motion.article 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-4xl mx-auto p-8 sm:p-12 md:p-16 border border-zinc-200 shadow-md rounded bg-white print:border-0 print:shadow-none print:p-0"
      >
        {/* Name and Header details */}
        <header className="border-b-2 border-zinc-900 pb-4 text-center">
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 uppercase">{profileData.name}</h1>
          <p className="text-lg font-medium text-zinc-700 mt-1 uppercase tracking-wide">{profileData.role}</p>
          
          {/* Metadata Coordinate list */}
          <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 mt-3 text-sm text-zinc-650">
            <span className="flex items-center gap-1.5 font-mono">
              <Mail className="w-3.5 h-3.5" />
              <a href={`mailto:${profileData.email}`} className="underline hover:text-zinc-900">{profileData.email}</a>
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <Phone className="w-3.5 h-3.5" />
              <span>{profileData.phone}</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <MapPin className="w-3.5 h-3.5" />
              <span>{profileData.location}</span>
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <Linkedin className="w-3.5 h-3.5" />
              <a href={profileData.linkedin} target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">LinkedIn</a>
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <Github className="w-3.5 h-3.5" />
              <a href={profileData.github} target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">GitHub</a>
            </span>
            <span className="flex items-center gap-1.5 font-mono">
              <Globe className="w-3.5 h-3.5" />
              <a href={profileData.portfolio} target="_blank" rel="noreferrer" className="underline hover:text-zinc-900">Portfolio</a>
            </span>
          </div>
        </header>

        {/* Profile Objective / Summary */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-300 pb-1">Professional Summary</h2>
          <p className="mt-2.5 text-sm text-zinc-700 leading-relaxed text-justify">
            {profileData.summary}
          </p>
        </section>

        {/* Core Expertise Taxonomy */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-300 pb-1">Technical Skills Profile</h2>
          <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-sm text-zinc-700">
            {Array.from(new Set(skillsData.map(s => s.category))).map((cat) => {
              const catSkills = skillsData.filter(s => s.category === cat).map(s => s.name).join(", ");
              return (
                <div key={cat} className="break-inside-avoid">
                  <p className="font-semibold text-zinc-800">{cat}:</p>
                  <p className="text-xs text-zinc-600 mt-0.5">{catSkills}</p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Full Experience node blocks */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-300 pb-1">Professional Work Experience</h2>
          
          <div className="mt-4 space-y-5">
            {experienceData.map((job) => (
              <div key={job.id} className="break-inside-avoid">
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between">
                  <h3 className="font-bold text-zinc-800 text-sm">
                    {job.role} — <span className="text-zinc-900 font-bold">{job.company}</span>
                  </h3>
                  <span className="text-xs font-mono text-zinc-600 sm:text-right">{job.duration} | {job.location}</span>
                </div>
                
                {/* Reponsibilities list */}
                <ul className="mt-2 list-disc list-outside pl-4 text-xs text-zinc-700 space-y-1">
                  {job.responsibilities.map((resp, i) => (
                    <li key={i}>{resp}</li>
                  ))}
                </ul>

                {/* KPI/Achievements */}
                <div className="mt-1.5 pl-4 border-l border-zinc-300">
                  <p className="text-xs font-semibold text-zinc-800 italic">Key Milestones & Quantifiable Results:</p>
                  <ul className="list-disc list-outside pl-4 text-xs text-zinc-700 space-y-0.5">
                    {job.achievements.map((ach, i) => (
                      <li key={i} className="text-zinc-800">{ach}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Credentials and Schools */}
        <section className="mt-6">
          <h2 className="text-base font-bold text-zinc-900 uppercase tracking-wider border-b border-zinc-300 pb-1">Education & Specialized Certifications</h2>
          
          <div className="mt-3.5 grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            {educationCertificationsData.map((item) => (
              <div key={item.id} className="text-xs text-zinc-700">
                <span className="font-bold text-zinc-800 uppercase block">{item.institution}</span>
                <span className="text-zinc-700 font-medium">{item.title}</span>
                <span className="text-zinc-500 font-mono block">
                  Conferred: {item.year} {item.credentialId ? `| License ID: ${item.credentialId}` : ""}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Explanatory print note */}
        <footer className="mt-10 border-t border-zinc-200 pt-3 text-center text-[10px] text-zinc-400 font-mono flex items-center justify-between">
          <span>Formatted strictly for standard Applicant Tracking System (ATS) parsers.</span>
          <span className="print:hidden">Generated via Anantha Rajesh Live Developer Portfolio Workspace</span>
        </footer>
      </motion.article>
    </div>
  );
}
