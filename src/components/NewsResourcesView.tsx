import React from 'react';
import { NEWS_RESOURCES_DATA, OFFICIAL_EXTERNAL_LINKS } from '../data/news';
import { 
  Newspaper, 
  ExternalLink, 
  CheckCircle2, 
  Calendar, 
  Sparkles, 
  AlertCircle, 
  BookOpen,
  Layers,
  Award
} from 'lucide-react';

export const NewsResourcesView: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="max-w-3xl">
          <div className="inline-flex items-center space-x-1.5 px-2.5 py-1 rounded-md bg-blue-50 border border-blue-200 text-blue-700 text-xs font-bold uppercase tracking-wider mb-3">
            <Newspaper className="w-3.5 h-3.5" />
            <span>Curated Intelligence & Official Portals</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight mb-2">
            TCS NQT Intelligence, Pattern Updates & Sources
          </h1>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
            Curated analysis of the 2026 hiring cycle revisions, official TCS iON portal links, syllabus shifts, and verified candidate test experience reports.
          </p>
        </div>

        {/* Timestamp Disclaimer */}
        <div className="mt-6 pt-4 border-t border-slate-100 flex items-center space-x-2 text-xs text-slate-500">
          <Calendar className="w-4 h-4 text-blue-600 shrink-0" />
          <span>Last Verified & Updated: <strong className="text-slate-800">February 2026</strong> • Curated manually against TCS iON official directives.</span>
        </div>
      </div>

      {/* Official Primary Sources Section */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="p-2 rounded-lg bg-blue-50 border border-blue-200 text-blue-700">
            <ExternalLink className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Official Primary Portals</h2>
            <p className="text-xs text-slate-500">
              Direct authoritative links for registration, hall tickets, and application tracking
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {OFFICIAL_EXTERNAL_LINKS.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-5 rounded-xl bg-slate-50 border border-slate-200 hover:border-blue-400 hover:bg-white transition-all flex flex-col justify-between group shadow-2xs hover:shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-bold text-slate-900 group-hover:text-blue-600 transition-colors">
                    {link.title}
                  </h3>
                  <ExternalLink className="w-4 h-4 text-slate-400 group-hover:text-blue-600 transition-colors" />
                </div>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {link.description}
                </p>
              </div>

              <div className="text-[11px] font-bold text-blue-600 flex items-center space-x-1">
                <span>Visit Official Site</span>
                <span>→</span>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Curated Updates & Insights Feed */}
      <section className="bg-white rounded-2xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 rounded-lg bg-purple-50 border border-purple-200 text-purple-700">
            <Sparkles className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-lg font-bold text-slate-900">Pattern Shifts & Strategy Dossier</h2>
            <p className="text-xs text-slate-500">
              Actionable strategic insights grounded in verified exam hall telemetry
            </p>
          </div>
        </div>

        <div className="space-y-4">
          {NEWS_RESOURCES_DATA.map((item) => (
            <div
              key={item.id}
              className="p-5 sm:p-6 rounded-xl bg-slate-50 border border-slate-200 space-y-3"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] uppercase font-bold px-2 py-0.5 rounded bg-slate-200 text-slate-700">
                    {item.category}
                  </span>
                  {item.verifiedOfficial ? (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      Official Source
                    </span>
                  ) : (
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-amber-50 text-amber-700 border border-amber-200">
                      Candidate Reports
                    </span>
                  )}
                </div>
                <div className="text-xs text-slate-500 font-mono">
                  {item.date}
                </div>
              </div>

              <h3 className="text-base sm:text-lg font-bold text-slate-900">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                {item.summary}
              </p>

              <div className="p-3 rounded-lg bg-white border border-slate-200 text-xs">
                <span className="font-bold text-blue-700">Key Takeaway: </span>
                <span className="text-slate-800">{item.keyTakeaway}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Critical Preparation Advisory Callout */}
      <div className="p-5 rounded-2xl bg-blue-50/70 border border-blue-200 flex items-start space-x-3.5 text-xs text-slate-800">
        <AlertCircle className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <div className="font-bold text-slate-900 text-sm">Exam-Day Preparation Advisory</div>
          <p className="leading-relaxed text-slate-600">
            Always cross-verify test duration, camera requirements, and slot timings with the official hall ticket issued on your TCS iON candidate dashboard. Individual hiring drives (e.g. on-campus vs off-campus Smart/Digital drives) may feature calibrated subsection question counts.
          </p>
        </div>
      </div>
    </div>
  );
};
