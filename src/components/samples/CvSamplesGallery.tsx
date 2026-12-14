import { FileText, Maximize2 } from 'lucide-react';
import { CvSampleItem } from '../../data/samples/types';

interface CvSamplesGalleryProps {
  items: CvSampleItem[];
  conceptBadge: string;
  isEnglish: boolean;
  inspectLabel?: string;
  onInspect?: (item: CvSampleItem) => void;
}

export function renderCvSheet(cv: CvSampleItem) {
  switch (cv.id) {
    /* 01. MINIMAL: Single-column ivory editorial with subtle champagne rules */
    case 'minimal':
      return (
        <div
          className="flex-1 rounded border p-5 shadow-sm sm:p-6"
          style={{
            backgroundColor: '#FAF7F1',
            borderColor: 'rgba(17, 19, 21, 0.14)',
            color: '#14171A',
          }}
        >
          <div className="border-b pb-4" style={{ borderColor: 'rgba(143, 115, 71, 0.35)' }}>
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="text-lg font-semibold tracking-tight text-[#111315]">
                  {cv.fullName}
                </h4>
                <p className="mt-0.5 text-xs font-medium text-[#8F7347]">{cv.role}</p>
              </div>
              <FileText className="h-4 w-4 shrink-0 text-[#8F7347]/75" aria-hidden="true" />
            </div>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-[#4A5058]">
              <span>{cv.location}</span>
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</span>
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</span>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
              {cv.summaryTitle}
            </p>
            <p className="mt-1.5 text-xs leading-[1.65] text-[#2B3036]">{cv.summary}</p>
          </div>

          <div className="mt-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
              {cv.experienceTitle}
            </p>
            <div className="mt-2 space-y-3">
              {cv.experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="text-xs font-semibold text-[#111315]">
                      {exp.role} · <span className="font-normal text-[#4A5058]">{exp.company}</span>
                    </p>
                    <span dir="ltr" className="font-mono-tech text-[10px] text-[#6E747C] [unicode-bidi:isolate]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 text-[11px] leading-[1.55] text-[#4A5058]">
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="flex items-start gap-2">
                        <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#8F7347]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div
            className="mt-4 grid grid-cols-1 gap-3 border-t pt-3.5 sm:grid-cols-2"
            style={{ borderColor: 'rgba(17, 19, 21, 0.1)' }}
          >
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
                {cv.educationTitle}
              </p>
              <p className="mt-1 text-[11px] font-medium text-[#111315]">{cv.education.degree}</p>
              <p className="text-[10.5px] text-[#565D66]">
                {cv.education.school} ({cv.education.period})
              </p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
                {cv.skillsTitle}
              </p>
              <p className="mt-1 font-mono-tech text-[11px] leading-[1.65] text-[#2B3036]">
                {cv.skills.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      );

    /* 02. EXECUTIVE: Dark charcoal sidebar + crisp governance white column */
    case 'executive':
      return (
        <div
          className="grid flex-1 grid-cols-1 overflow-hidden rounded border shadow-sm sm:grid-cols-12"
          style={{ borderColor: 'rgba(17, 19, 21, 0.18)' }}
        >
          <div className="flex flex-col justify-between gap-4 bg-[#161A20] p-4 text-[#EFE6D5] sm:col-span-5 sm:p-5">
            <div>
              <p className="font-mono-tech text-[10px] tracking-[0.16em] text-[#C2A678]">
                EXECUTIVE DOSSIER
              </p>
              <h4 className="mt-2 text-lg font-semibold leading-snug text-[#FAF7F1]">{cv.fullName}</h4>
              <p className="mt-1 text-[11.5px] text-[#C2A678]">{cv.role}</p>
              <div className="mt-4 space-y-1.5 border-t border-white/10 pt-3 text-[10.5px] text-[#B4BBC4]">
                <p>{cv.location}</p>
                <p dir="ltr" className="font-mono-tech break-all [unicode-bidi:isolate]">{cv.email}</p>
                <p dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</p>
              </div>
              <div className="mt-4 border-t border-white/10 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C2A678]">
                  {cv.skillsTitle}
                </p>
                <ul className="mt-2 space-y-1 text-[11px] text-[#DCE1E7]">
                  {cv.skills.map((s, i) => (
                    <li key={i} className="flex items-center gap-2">
                      <span aria-hidden="true" className="h-1 w-2.5 shrink-0 bg-[#C2A678]/70" />
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            {cv.extraItems && (
              <div className="border-t border-white/10 pt-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#C2A678]">
                  {cv.extraTitle}
                </p>
                <ul className="mt-1.5 space-y-0.5 text-[10.5px] text-[#B4BBC4]">
                  {cv.extraItems.map((l, i) => <li key={i}>{l}</li>)}
                </ul>
              </div>
            )}
          </div>

          <div className="bg-white p-4 text-[#14171A] sm:col-span-7 sm:p-5">
            <div>
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
                {cv.summaryTitle}
              </p>
              <p className="mt-1.5 text-[11.5px] leading-[1.65] text-[#2B3036]">{cv.summary}</p>
            </div>
            <div className="mt-4 border-t border-black/10 pt-3.5">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
                {cv.experienceTitle}
              </p>
              <div className="mt-2 space-y-3">
                {cv.experience.map((exp, idx) => (
                  <div key={idx}>
                    <div className="flex flex-wrap items-baseline justify-between gap-1">
                      <p className="text-xs font-semibold text-[#111315]">{exp.role}</p>
                      <span dir="ltr" className="font-mono-tech text-[10px] text-[#6E747C] [unicode-bidi:isolate]">
                        {exp.period}
                      </span>
                    </div>
                    <p className="text-[11px] font-medium text-[#8F7347]">{exp.company}</p>
                    <ul className="mt-1 space-y-1 text-[10.5px] leading-[1.55] text-[#4A5058]">
                      {exp.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <span aria-hidden="true" className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#161A20]" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-4 border-t border-black/10 pt-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.08em] text-[#8F7347]">
                {cv.educationTitle}
              </p>
              <p className="mt-1 text-[11px] font-semibold text-[#111315]">{cv.education.degree}</p>
              <p className="text-[10.5px] text-[#565D66]">
                {cv.education.school} ·{' '}
                <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.education.period}</span>
              </p>
            </div>
          </div>
        </div>
      );

    /* 03. MODERN: Architectural dark top band + 2-column grid matrix below */
    case 'modern':
      return (
        <div className="flex flex-1 flex-col overflow-hidden rounded border border-black/15 bg-white shadow-sm">
          <div className="bg-[#1B2028] px-5 py-4 text-[#F8F6F2]">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h4 className="text-lg font-semibold tracking-tight">{cv.fullName}</h4>
              <span dir="ltr" className="font-mono-tech text-[10px] text-[#C2A678] [unicode-bidi:isolate]">
                {cv.phone}
              </span>
            </div>
            <p className="mt-0.5 text-xs text-[#C2A678]">{cv.role}</p>
            <div className="mt-2.5 flex flex-wrap gap-3 border-t border-white/10 pt-2 text-[10.5px] text-[#B8C0CC]">
              <span>{cv.location}</span>
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</span>
            </div>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 p-5 text-[#14171A] sm:grid-cols-12">
            <div className="space-y-4 sm:col-span-7">
              <div>
                <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#1B2028]">
                  {cv.experienceTitle}
                </p>
                <div className="mt-2 space-y-3 border-s-2 border-[#C2A678]/60 ps-3">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx}>
                      <p className="text-xs font-semibold text-[#111315]">{exp.role}</p>
                      <p className="text-[10.5px] font-medium text-[#8F7347]">
                        {exp.company} · <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{exp.period}</span>
                      </p>
                      <ul className="mt-1 space-y-1 text-[10.5px] text-[#4A5058]">
                        {exp.points.map((pt, pIdx) => <li key={pIdx}>— {pt}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-3 rounded bg-[#F5F4F0] p-3.5 sm:col-span-5">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8F7347]">
                  {cv.summaryTitle}
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#2B3036]">{cv.summary}</p>
              </div>
              <div className="border-t border-black/10 pt-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8F7347]">
                  {cv.skillsTitle}
                </p>
                <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                  {cv.skills.map((s, i) => (
                    <span
                      key={i}
                      className="rounded border border-black/10 bg-white px-2 py-1 text-[10px] font-medium text-[#1B2028]"
                    >
                      {s}
                    </span>
                  ))}
                </div>
              </div>
              <div className="border-t border-black/10 pt-2.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#8F7347]">
                  {cv.educationTitle}
                </p>
                <p className="mt-1 text-[11px] font-semibold text-[#111315]">{cv.education.degree}</p>
                <p className="text-[10px] text-[#565D66]">{cv.education.school}</p>
              </div>
            </div>
          </div>
        </div>
      );

    /* 04. CREATIVE: Asymmetric warm stone canvas + bronze studio strip + exhibitions */
    case 'creative':
      return (
        <div className="flex flex-1 overflow-hidden rounded border border-[#8F7347]/30 bg-[#F6EFE6] text-[#1D1B18] shadow-sm">
          <div className="w-2.5 shrink-0 bg-[#8F7347]" aria-hidden="true" />
          <div className="flex-1 p-5 sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#1D1B18]/15 pb-3">
              <div>
                <span className="font-mono-tech text-[9.5px] uppercase tracking-[0.2em] text-[#8F7347]">
                  ART DIRECTION · PORTFOLIO CV
                </span>
                <h4 className="mt-1 text-xl font-bold tracking-tight text-[#14120F]">
                  {cv.fullName}
                </h4>
                <p className="text-xs font-medium text-[#5E4A2A]">{cv.role}</p>
              </div>
              <div className="text-end text-[10.5px] text-[#555049]">
                <p>{cv.location}</p>
                <p dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</p>
              </div>
            </div>

            <p className="mt-3.5 border-s-2 border-[#8F7347] ps-3 text-[11.5px] leading-relaxed text-[#2F2C27]">
              {cv.summary}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-12">
              <div className="sm:col-span-7">
                <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8F7347]">
                  {cv.experienceTitle}
                </p>
                <div className="mt-2 space-y-2.5">
                  {cv.experience.map((exp, idx) => (
                    <div key={idx} className="rounded bg-white/75 p-2.5">
                      <div className="flex items-baseline justify-between gap-2">
                        <span className="text-xs font-semibold">{exp.role}</span>
                        <span dir="ltr" className="font-mono-tech text-[9.5px] text-[#6E675D] [unicode-bidi:isolate]">
                          {exp.period}
                        </span>
                      </div>
                      <p className="text-[10.5px] text-[#8F7347]">{exp.company}</p>
                      <p className="mt-1 text-[10.5px] text-[#45413B]">{exp.points[0]}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3 sm:col-span-5">
                {cv.extraItems && (
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8F7347]">
                      {cv.extraTitle}
                    </p>
                    <ul className="mt-1.5 space-y-1 text-[10.5px] text-[#2F2C27]">
                      {cv.extraItems.map((ex, i) => <li key={i}>◆ {ex}</li>)}
                    </ul>
                  </div>
                )}
                <div className="border-t border-[#1D1B18]/10 pt-2.5">
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.14em] text-[#8F7347]">
                    {cv.skillsTitle}
                  </p>
                  <p className="mt-1 text-[10.5px] font-medium leading-relaxed text-[#14120F]">
                    {cv.skills.join(' / ')}
                  </p>
                </div>
                <div className="border-t border-[#1D1B18]/10 pt-2">
                  <p className="text-[10px] font-semibold text-[#14120F]">{cv.education.degree}</p>
                  <p className="text-[10px] text-[#5E584F]">{cv.education.school}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      );

    /* 05. CORPORATE: Pinstripe slate ledger with formal KPI boxes */
    case 'corporate':
      return (
        <div className="flex flex-1 flex-col rounded border border-[#1E293B]/20 bg-[#FFFFFF] p-5 text-[#0F172A] shadow-sm sm:p-6">
          <div className="border-y-2 border-[#1E293B] bg-[#F1F5F9] px-3.5 py-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h4 className="text-base font-bold tracking-tight text-[#0F172A]">{cv.fullName}</h4>
                <p className="text-[11.5px] font-semibold text-[#475569]">{cv.role}</p>
              </div>
              <div className="text-end text-[10px] text-[#475569]">
                <p>{cv.location}</p>
                <p dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</p>
                <p dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</p>
              </div>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 border-b border-slate-200 pb-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#1E293B]">
                {cv.summaryTitle}
              </p>
            </div>
            <div className="sm:col-span-9">
              <p className="text-[11px] leading-relaxed text-[#334155]">{cv.summary}</p>
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 border-b border-slate-200 pb-3.5 sm:grid-cols-12">
            <div className="sm:col-span-3">
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#1E293B]">
                {cv.experienceTitle}
              </p>
            </div>
            <div className="space-y-3 sm:col-span-9">
              {cv.experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap justify-between gap-2 text-xs font-bold text-[#0F172A]">
                    <span>{exp.role} — {exp.company}</span>
                    <span dir="ltr" className="font-mono-tech text-[10px] font-normal text-[#64748B] [unicode-bidi:isolate]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 space-y-0.5 text-[10.5px] text-[#475569]">
                    {exp.points.map((pt, pIdx) => <li key={pIdx}>• {pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5 grid grid-cols-1 gap-3 sm:grid-cols-12">
            <div className="sm:col-span-6">
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#1E293B]">
                {cv.educationTitle}
              </p>
              <p className="mt-1 text-[11px] font-semibold">{cv.education.degree}</p>
              <p className="text-[10px] text-[#64748B]">{cv.education.school} · {cv.education.period}</p>
            </div>
            <div className="sm:col-span-6">
              <p className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#1E293B]">
                {cv.skillsTitle}
              </p>
              <p className="mt-1 text-[10.5px] font-medium text-[#334155]">
                {cv.skills.join(' | ')}
              </p>
            </div>
          </div>
        </div>
      );

    /* 06. ACADEMIC: Centered scholar monograph featuring publications & research */
    case 'academic':
      return (
        <div className="flex flex-1 flex-col rounded border border-[#D4CEC2] bg-[#FCFBF7] p-5 text-[#1A1C1E] shadow-sm sm:p-6">
          <div className="border-b-4 border-double border-[#8F7347]/50 pb-4 text-center">
            <p className="font-mono-tech text-[9.5px] uppercase tracking-[0.22em] text-[#8F7347]">
              CURRICULUM VITAE · RESEARCH MONOGRAPH
            </p>
            <h4 className="mt-1.5 text-lg font-semibold text-[#111315]">{cv.fullName}</h4>
            <p className="mt-0.5 text-xs text-[#4A5058]">{cv.role}</p>
            <p className="mt-1.5 text-[10px] text-[#6E747C]">
              {cv.location} · <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</span>
            </p>
          </div>

          <div className="mt-4 rounded border border-[#E5DEC9] bg-[#F7F3E9] p-3">
            <p className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#7A613A]">
              {cv.summaryTitle}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#2C2F33]">{cv.summary}</p>
          </div>

          <div className="mt-4">
            <p className="border-b border-[#D4CEC2] pb-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#111315]">
              {cv.educationTitle}
            </p>
            <div className="mt-2 flex flex-wrap justify-between gap-2 text-[11px]">
              <span className="font-semibold">{cv.education.degree}</span>
              <span dir="ltr" className="font-mono-tech text-[10px] text-[#6E747C] [unicode-bidi:isolate]">
                {cv.education.period}
              </span>
            </div>
            <p className="text-[10.5px] text-[#565D66]">{cv.education.school}</p>
          </div>

          <div className="mt-4">
            <p className="border-b border-[#D4CEC2] pb-1 text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#111315]">
              {cv.experienceTitle}
            </p>
            {cv.experience.map((exp, idx) => (
              <div key={idx} className="mt-2">
                <p className="text-[11px] font-semibold">
                  {exp.role} · <span className="font-normal text-[#565D66]">{exp.company}</span>
                </p>
                <ul className="mt-1 space-y-0.5 text-[10.5px] text-[#4A5058]">
                  {exp.points.map((pt, pIdx) => <li key={pIdx}>▪ {pt}</li>)}
                </ul>
              </div>
            ))}
          </div>

          {cv.extraItems && (
            <div className="mt-4 border-t border-[#D4CEC2] pt-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.08em] text-[#7A613A]">
                {cv.extraTitle}
              </p>
              <ul className="mt-1.5 space-y-1 font-mono-tech text-[10px] text-[#3B3F45]">
                {cv.extraItems.map((pub, i) => <li key={i}>[{i + 1}] {pub}</li>)}
              </ul>
            </div>
          )}
        </div>
      );

    /* 07. ATS-FRIENDLY: Zero visual clutter, crisp monochrome high-contrast scannability */
    case 'ats':
      return (
        <div className="flex flex-1 flex-col rounded border border-neutral-300 bg-white p-5 text-black shadow-sm sm:p-6">
          <div className="border-b-2 border-black pb-2.5">
            <h4 className="text-lg font-bold text-black">{cv.fullName}</h4>
            <p className="text-xs font-semibold text-neutral-700">{cv.role}</p>
            <p className="mt-1 text-[10.5px] text-neutral-600">
              {cv.location} | <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</span> |{' '}
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</span>
            </p>
          </div>

          <div className="mt-3">
            <p className="border-b border-neutral-300 pb-0.5 text-[10.5px] font-bold uppercase tracking-wide">
              {cv.summaryTitle}
            </p>
            <p className="mt-1.5 text-[11px] leading-relaxed text-neutral-800">{cv.summary}</p>
          </div>

          <div className="mt-3.5">
            <p className="border-b border-neutral-300 pb-0.5 text-[10.5px] font-bold uppercase tracking-wide">
              {cv.experienceTitle}
            </p>
            <div className="mt-2 space-y-2.5">
              {cv.experience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-wrap justify-between gap-2 text-[11.5px] font-bold">
                    <span>{exp.role}, {exp.company}</span>
                    <span dir="ltr" className="font-mono-tech text-[10px] font-normal [unicode-bidi:isolate]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 list-disc ps-4 text-[10.5px] text-neutral-800">
                    {exp.points.map((pt, pIdx) => <li key={pIdx}>{pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5">
            <p className="border-b border-neutral-300 pb-0.5 text-[10.5px] font-bold uppercase tracking-wide">
              {cv.educationTitle}
            </p>
            <p className="mt-1 text-[11px]">
              <strong>{cv.education.degree}</strong> — {cv.education.school} ({cv.education.period})
            </p>
          </div>

          <div className="mt-3.5">
            <p className="border-b border-neutral-300 pb-0.5 text-[10.5px] font-bold uppercase tracking-wide">
              {cv.skillsTitle}
            </p>
            <p className="mt-1 text-[10.5px] text-neutral-800">{cv.skills.join(', ')}</p>
          </div>
        </div>
      );

    /* 08. GRADUATE: Education & Academic Honors spotlighted at the top */
    case 'graduate':
      return (
        <div className="flex flex-1 flex-col rounded border border-slate-300 bg-[#FAFBFC] p-5 text-[#14171A] shadow-sm sm:p-6">
          <div className="rounded bg-[#E9EEF4] p-3.5">
            <h4 className="text-lg font-bold text-[#0F172A]">{cv.fullName}</h4>
            <p className="text-xs font-medium text-[#3B526B]">{cv.role}</p>
            <div className="mt-2 flex flex-wrap gap-3 text-[10px] text-[#475569]">
              <span>{cv.location}</span>
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.email}</span>
              <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</span>
            </div>
          </div>

          {/* Education Priority Banner */}
          <div className="mt-4 rounded border-s-4 border-[#3B526B] bg-white p-3 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <p className="font-mono-tech text-[10px] font-bold uppercase tracking-wider text-[#3B526B]">
              {cv.educationTitle}
            </p>
            <p className="mt-1 text-xs font-bold text-[#0F172A]">{cv.education.degree}</p>
            <p className="text-[10.5px] text-[#475569]">
              {cv.education.school} · <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.education.period}</span>
            </p>
          </div>

          <div className="mt-3.5">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#3B526B]">
              {cv.summaryTitle}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#334155]">{cv.summary}</p>
          </div>

          <div className="mt-3.5">
            <p className="text-[10.5px] font-bold uppercase tracking-wider text-[#3B526B]">
              {cv.experienceTitle}
            </p>
            <div className="mt-1.5 space-y-2.5">
              {cv.experience.map((exp, idx) => (
                <div key={idx} className="rounded border border-slate-200 bg-white p-2.5">
                  <div className="flex flex-wrap justify-between gap-2 text-[11px] font-semibold">
                    <span>{exp.role} · {exp.company}</span>
                    <span dir="ltr" className="font-mono-tech text-[10px] text-[#64748B] [unicode-bidi:isolate]">
                      {exp.period}
                    </span>
                  </div>
                  <p className="mt-1 text-[10.5px] text-[#475569]">{exp.points[0]}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-3.5 border-t border-slate-200 pt-3">
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#3B526B]">
              {cv.skillsTitle}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5">
              {cv.skills.map((s, i) => (
                <span key={i} className="rounded bg-[#E9EEF4] px-2 py-0.5 font-mono-tech text-[10px] text-[#1E293B]">
                  {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    /* 09. TECHNICAL: Dark Obsidian developer spec-sheet with monospace stack badges */
    case 'technical':
      return (
        <div className="flex flex-1 flex-col rounded border border-[#2C333F] bg-[#10141A] p-5 text-[#E5E7EB] shadow-sm sm:p-6">
          <div className="border-b border-white/10 pb-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span dir="ltr" className="font-mono-tech text-[9.5px] text-[#C2A678] [unicode-bidi:isolate]">
                SYS.SPEC // ENGINEER
              </span>
              <span dir="ltr" className="font-mono-tech text-[9.5px] text-[#9CA3AF] [unicode-bidi:isolate]">
                {cv.email}
              </span>
            </div>
            <h4 className="mt-1.5 text-lg font-semibold text-[#F9FAFB]">{cv.fullName}</h4>
            <p className="font-mono-tech text-[11.5px] text-[#C2A678]">{cv.role}</p>
            <p className="mt-1 text-[10.5px] text-[#9CA3AF]">{cv.location}</p>
          </div>

          <div className="mt-3.5">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C2A678]">
              {cv.skillsTitle}
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {cv.skills.map((tech, i) => (
                <span
                  key={i}
                  dir="ltr"
                  className="rounded border border-[#C2A678]/35 bg-[#181E26] px-2 py-0.5 font-mono-tech text-[10px] text-[#EFE6D5] [unicode-bidi:isolate]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C2A678]">
              {cv.summaryTitle}
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-[#D1D5DB]">{cv.summary}</p>
          </div>

          <div className="mt-4 space-y-2.5">
            <p className="font-mono-tech text-[10px] uppercase tracking-wider text-[#C2A678]">
              {cv.experienceTitle}
            </p>
            {cv.experience.map((exp, idx) => (
              <div key={idx} className="rounded border border-white/10 bg-[#161B22] p-3">
                <div className="flex flex-wrap justify-between gap-2 text-[11px] font-semibold text-white">
                  <span>{exp.role} · {exp.company}</span>
                  <span dir="ltr" className="font-mono-tech text-[10px] text-[#C2A678] [unicode-bidi:isolate]">
                    {exp.period}
                  </span>
                </div>
                <ul className="mt-1.5 space-y-0.5 font-mono-tech text-[10px] text-[#B8C0CC]">
                  {exp.points.map((pt, pIdx) => <li key={pIdx}>&gt; {pt}</li>)}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-4 border-t border-white/10 pt-2.5 text-[10.5px] text-[#9CA3AF]">
            <span className="font-semibold text-[#EFE6D5]">{cv.education.degree}</span> — {cv.education.school}
          </div>
        </div>
      );

    /* 10. ELEGANT: Framed champagne-gold Parisian editorial sheet */
    case 'elegant':
      return (
        <div className="flex flex-1 flex-col rounded border border-[#C2A678]/50 bg-[#FBF8F2] p-2.5 text-[#181613] shadow-sm">
          <div className="flex-1 rounded border border-[#C2A678]/40 p-4 sm:p-5">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#C2A678]" aria-hidden="true" />
              <span className="font-mono-tech text-[9px] uppercase tracking-[0.25em] text-[#8F7347]">
                DOSSIER · VIP
              </span>
              <span className="h-px w-8 bg-[#C2A678]" aria-hidden="true" />
            </div>

            <div className="mt-2.5 text-center">
              <h4 className="text-lg font-semibold tracking-wide text-[#141210]">{cv.fullName}</h4>
              <p className="mt-0.5 text-xs font-medium text-[#8F7347]">{cv.role}</p>
              <p className="mt-1 text-[10px] text-[#665F54]">
                {cv.location} · <span dir="ltr" className="font-mono-tech [unicode-bidi:isolate]">{cv.phone}</span>
              </p>
            </div>

            <div className="mt-4 border-y border-[#C2A678]/35 py-3 text-center">
              <p className="text-[11px] leading-relaxed text-[#38332C]">{cv.summary}</p>
            </div>

            <div className="mt-4 space-y-2.5">
              <p className="text-center font-mono-tech text-[9.5px] uppercase tracking-[0.18em] text-[#8F7347]">
                {cv.experienceTitle}
              </p>
              {cv.experience.map((exp, idx) => (
                <div key={idx} className="rounded bg-white/80 p-3 text-start">
                  <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold">
                    <span>{exp.role} · {exp.company}</span>
                    <span dir="ltr" className="font-mono-tech text-[10px] text-[#8F7347] [unicode-bidi:isolate]">
                      {exp.period}
                    </span>
                  </div>
                  <ul className="mt-1 space-y-1 text-[10.5px] text-[#4C463D]">
                    {exp.points.map((pt, pIdx) => <li key={pIdx}>— {pt}</li>)}
                  </ul>
                </div>
              ))}
            </div>

            <div className="mt-4 grid grid-cols-1 gap-3 border-t border-[#C2A678]/35 pt-3 text-center sm:grid-cols-2 sm:text-start">
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#8F7347]">
                  {cv.educationTitle}
                </p>
                <p className="mt-0.5 text-[11px] font-medium">{cv.education.degree}</p>
                <p className="text-[10px] text-[#665F54]">{cv.education.school}</p>
              </div>
              <div>
                <p className="text-[9.5px] font-semibold uppercase tracking-wider text-[#8F7347]">
                  {cv.skillsTitle}
                </p>
                <p className="mt-0.5 text-[10.5px] text-[#38332C]">{cv.skills.join(' · ')}</p>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

export function CvSamplesGallery({
  items,
  conceptBadge,
  isEnglish,
  inspectLabel,
  onInspect,
}: CvSamplesGalleryProps) {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
      {items.map((cv) => (
        <article
          key={cv.id}
          className="studio-card flex flex-col overflow-hidden rounded-2xl border p-4 sm:p-5"
          style={{
            backgroundColor: 'var(--bg-elevated)',
          }}
        >
          {/* Card Header with Number, Style Name & Concept Label */}
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span
                dir="ltr"
                className="font-mono-tech tabular-nums text-[11px] font-semibold [unicode-bidi:isolate]"
                style={{ color: 'var(--accent-champagne-ink)' }}
              >
                #{cv.index}
              </span>
              <span
                className="text-xs font-semibold"
                style={{ color: 'var(--ink-primary)' }}
              >
                {cv.styleTag}
              </span>
            </div>
            <span
              dir="ltr"
              className="font-mono-tech tabular-nums text-[11px] font-medium [unicode-bidi:isolate]"
              style={{ color: 'var(--accent-champagne-ink)' }}
            >
              {cv.tierLabel}
            </span>
          </div>

          {/* Distinct Structural CV Layout Sheet */}
          {renderCvSheet(cv)}

          {/* Footer Description + View Details Trigger */}
          <div className="mt-3 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <p
                className={`text-xs ${isEnglish ? 'leading-[1.6]' : 'leading-[1.8]'}`}
                style={{ color: 'var(--ink-secondary)' }}
              >
                {cv.captionNote}
              </p>
              <p
                className="font-mono-tech text-[10px]"
                style={{ color: 'var(--ink-muted)' }}
              >
                {conceptBadge}
              </p>
            </div>

            {onInspect && inspectLabel && (
              <button
                type="button"
                onClick={() => onInspect(cv)}
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-3.5 py-1.5 text-[11px] font-semibold transition-colors hover:border-[var(--accent-champagne)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-champagne)]"
                style={{
                  borderColor: 'var(--border-champagne)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--ink-primary)',
                }}
              >
                <Maximize2 className="h-3 w-3 shrink-0" aria-hidden="true" />
                <span>{inspectLabel}</span>
              </button>
            )}
          </div>
        </article>
      ))}
    </div>
  );
}
