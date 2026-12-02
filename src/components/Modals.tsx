import { useEffect, useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  Download,
  FileText,
  Layers,
  X,
} from 'lucide-react';
import type {
  Locale,
  MediaItem,
  NewsArticle,
  RegistrationFormInput,
  RegistrationRecord,
  SportCategory,
  University,
} from '../types/games';
import { RULEBOOK_DOCUMENTS } from '../data/gamesData';
import { validateRegistrationForm } from '../utils/gamesLogic';
import { SafeImage } from './SafeImage';

interface BaseModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  maxWidthClass?: string;
}

function ModalShell({
  open,
  onClose,
  title,
  children,
  maxWidthClass = 'max-w-2xl',
}: BaseModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-xs"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`flex max-h-[90vh] w-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl dark:border-slate-800 dark:bg-[#111827] ${maxWidthClass}`}
      >
        <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        <div className="overflow-y-auto p-6">{children}</div>
      </div>
    </div>
  );
}

/* 1. ATHLETE & TEAM REGISTRATION MODAL */
interface RegistrationModalProps {
  open: boolean;
  locale: Locale;
  universities: University[];
  sports: SportCategory[];
  registrations: RegistrationRecord[];
  onClose: () => void;
  onRegister: (entry: RegistrationFormInput) => RegistrationRecord;
}

export function RegistrationModal({
  open,
  locale,
  universities,
  sports,
  registrations,
  onClose,
  onRegister,
}: RegistrationModalProps) {
  const [form, setForm] = useState<RegistrationFormInput>({
    fullName: '',
    universityCode: 'RMU',
    role: 'athlete',
    sportId: 'football',
    email: '',
    studentOrStaffId: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [latestPass, setLatestPass] = useState<RegistrationRecord | null>(null);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validation = validateRegistrationForm(form, locale);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }
    setErrors({});
    const record = onRegister(form);
    setLatestPass(record);
    setForm({
      fullName: '',
      universityCode: form.universityCode,
      role: 'athlete',
      sportId: form.sportId,
      email: '',
      studentOrStaffId: '',
    });
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      title={
        locale === 'th'
          ? 'ลงทะเบียนนักกีฬา ผู้ฝึกสอน และเจ้าหน้าที่ทีม (ครั้งที่ 47)'
          : 'Athlete, Coach & Official Registration (47th Games)'
      }
    >
      {latestPass && (
        <div
          role="status"
          className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-50 p-4 text-sm text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-100"
        >
          <div className="flex items-start gap-2.5">
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <div>
              <p className="font-semibold">
                {locale === 'th'
                  ? 'ลงทะเบียนสำเร็จ! ออกรหัสประจำตัวดิจิทัลเรียบร้อยแล้ว'
                  : 'Registration Confirmed! Digital Accreditation Pass Issued'}
              </p>
              <p className="mt-1 font-mono text-xs tabular-nums">
                ID: {latestPass.id} · {latestPass.fullName} ({latestPass.universityCode})
              </p>
            </div>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-fullname"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'ชื่อ-นามสกุล' : 'Full Name'}
            </label>
            <input
              id="reg-fullname"
              type="text"
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              placeholder={locale === 'th' ? 'เช่น ธนากร สุขสวัสดิ์' : 'e.g. Thanakorn Suksawat'}
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            {errors.fullName && (
              <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                {errors.fullName}
              </p>
            )}
          </div>

          <div>
            <label
              htmlFor="reg-id"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'รหัสนักศึกษา / รหัสบุคลากร' : 'Student / Staff ID'}
            </label>
            <input
              id="reg-id"
              type="text"
              value={form.studentOrStaffId}
              onChange={(e) => setForm({ ...form, studentOrStaffId: e.target.value })}
              placeholder="66010112045"
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 font-mono text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            {errors.studentOrStaffId && (
              <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                {errors.studentOrStaffId}
              </p>
            )}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-uni"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'มหาวิทยาลัยราชภัฏต้นสังกัด' : 'Rajabhat University'}
            </label>
            <select
              id="reg-uni"
              value={form.universityCode}
              onChange={(e) => setForm({ ...form, universityCode: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {universities.map((u) => (
                <option key={u.code} value={u.code}>
                  {u.code} — {u.name[locale]}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-sport"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'ชนิดกีฬาที่ลงทะเบียน' : 'Sport Category'}
            </label>
            <select
              id="reg-sport"
              value={form.sportId}
              onChange={(e) => setForm({ ...form, sportId: e.target.value })}
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              {sports.map((s) => (
                <option key={s.id} value={s.id}>
                  {s.name[locale]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="reg-role"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'บทบาทการเข้าร่วม' : 'Delegation Role'}
            </label>
            <select
              id="reg-role"
              value={form.role}
              onChange={(e) =>
                setForm({ ...form, role: e.target.value as RegistrationFormInput['role'] })
              }
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            >
              <option value="athlete">{locale === 'th' ? 'นักกีฬา (Athlete)' : 'Athlete'}</option>
              <option value="coach">
                {locale === 'th' ? 'ผู้ฝึกสอน / ผู้จัดการทีม (Coach)' : 'Coach / Team Manager'}
              </option>
              <option value="official">
                {locale === 'th' ? 'กรรมการ / เจ้าหน้าที่เทคนิค (Official)' : 'Official / Referee'}
              </option>
            </select>
          </div>

          <div>
            <label
              htmlFor="reg-email"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
            >
              {locale === 'th' ? 'อีเมลสถาบัน' : 'Institutional Email'}
            </label>
            <input
              id="reg-email"
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="student@rmu.ac.th"
              className="mt-1.5 h-10 w-full rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-900 dark:text-white"
            />
            {errors.email && (
              <p className="mt-1 text-xs font-medium text-[#DC2626] dark:text-[#F87171]">
                {errors.email}
              </p>
            )}
          </div>
        </div>

        <button
          type="submit"
          className="inline-flex h-11 w-full items-center justify-center rounded-xl bg-[#065F46] px-4 text-sm font-semibold text-white transition-colors hover:bg-[#0F766E]"
        >
          {locale === 'th' ? 'ยืนยันการลงทะเบียนและออกบัตรดิจิทัล' : 'Submit Registration & Issue Pass'}
        </button>
      </form>

      {registrations.length > 0 && (
        <div className="mt-6 border-t border-slate-200 pt-4 dark:border-slate-800">
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {locale === 'th'
              ? `รายการลงทะเบียนล่าสุดในเซสชันนี้ (${registrations.length})`
              : `Recent Registrations This Session (${registrations.length})`}
          </p>
          <ul className="mt-2 divide-y divide-slate-100 text-xs dark:divide-slate-800">
            {registrations.slice(0, 4).map((r) => (
              <li key={r.id} className="flex items-center justify-between py-2">
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  {r.fullName} · {r.universityCode}
                </span>
                <span className="font-mono text-slate-500 tabular-nums">{r.id}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </ModalShell>
  );
}

/* 2. EVENT RULEBOOKS & SYSTEM ARCHITECTURE BLUEPRINT MODAL */
interface BlueprintModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function BlueprintModal({ open, locale, onClose }: BlueprintModalProps) {
  const [tab, setTab] = useState<'rulebooks' | 'architecture'>('rulebooks');
  const [downloadedId, setDownloadedId] = useState<string | null>(null);

  const handleDownloadRulebook = (code: string, title: string) => {
    const content = `47th Rajabhat University Northeastern Region Student Games 2027 — RMU\nDocument: ${code}\nTitle: ${title}\nHost: Rajabhat Maha Sarakham University (RMU)\n`;
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${code}.txt`;
    a.click();
    URL.revokeObjectURL(url);
    setDownloadedId(code);
  };

  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      title={
        locale === 'th'
          ? 'คู่มือการแข่งขันและสถาปัตยกรรมแพลตฟอร์ม (RMU Games 47)'
          : 'Official Rulebooks & Platform Architecture Blueprint'
      }
    >
      <div
        role="tablist"
        className="mb-6 inline-flex rounded-xl bg-slate-100 p-1 dark:bg-slate-800"
      >
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'rulebooks'}
          onClick={() => setTab('rulebooks')}
          className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
            tab === 'rulebooks'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <FileText className="h-3.5 w-3.5" />
          <span>{locale === 'th' ? 'ระเบียบและคู่มือการแข่งขัน' : 'Official Rulebooks'}</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'architecture'}
          onClick={() => setTab('architecture')}
          className={`inline-flex h-9 items-center gap-2 rounded-lg px-4 text-xs font-semibold transition-colors ${
            tab === 'architecture'
              ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
              : 'text-slate-600 dark:text-slate-400'
          }`}
        >
          <Layers className="h-3.5 w-3.5" />
          <span>{locale === 'th' ? 'สถาปัตยกรรมระบบและ UX' : 'IA, UX Flows & Design Tokens'}</span>
        </button>
      </div>

      {tab === 'rulebooks' ? (
        <div className="divide-y divide-slate-200 dark:divide-slate-800">
          {RULEBOOK_DOCUMENTS.map((doc) => (
            <div
              key={doc.id}
              className="flex flex-col justify-between gap-3 py-4 sm:flex-row sm:items-center"
            >
              <div>
                <p className="font-mono text-xs font-semibold text-[#065F46] dark:text-[#34D399]">
                  {doc.code} · {doc.pages} {locale === 'th' ? 'หน้า' : 'pages'} · {doc.size}
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {doc.title[locale]}
                </p>
                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                  {doc.updated[locale]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleDownloadRulebook(doc.code, doc.title[locale])}
                className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 text-xs font-semibold text-slate-800 hover:border-[#065F46] hover:text-[#065F46] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
              >
                <Download className="h-3.5 w-3.5" />
                <span>
                  {downloadedId === doc.code
                    ? locale === 'th'
                      ? 'ดาวน์โหลดแล้ว'
                      : 'Downloaded'
                    : locale === 'th'
                      ? 'ดาวน์โหลด'
                      : 'Download'}
                </span>
              </button>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-5 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              1. Information Architecture & Sitemap
            </h3>
            <p className="mt-1 text-xs">
              Home Hub (/) → Hero & Executive KPIs → Quick Access Bento → Match Center (#schedule) →
              Live Scoreboard (#live) → Medal Analytics (#medals) → 18 Sports Directory (#sports) →
              RMU Campus Venues (#venues) → 2027 Roadmap (#timeline) → Editorial News (#news) → Media
              Center (#media) → 11-University Partners (#partners) → Command & Support (#contact).
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              2. Core UX Journeys (Spectators vs. Athletes & Officials)
            </h3>
            <p className="mt-1 text-xs">
              <strong>Spectators (1–2 clicks courtside):</strong> Hero CTA → Filter Today&apos;s
              Matches by University/Sport → Watch Live Set-by-Set Scoreboard → Check Medal Table or
              Venue Directions.
              <br />
              <strong>Athletes, Coaches & Officials:</strong> Top Bar Register CTA → Validate Student
              ID & Delegation → Receive Digital Pass → Access Technical Rulebooks & Campus Shuttle
              Map.
            </p>
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              3. Design Tokens & Responsive Breakpoints
            </h3>
            <p className="mt-1 font-mono text-xs">
              Primary #065F46 / #0F766E · Gold #F59E0B · Live Crimson #DC2626 · Canvas #F8FAFC /
              #090D16 · Type: IBM Plex Sans Thai + Plus Jakarta Sans + IBM Plex Mono (tabular-nums) ·
              Grid: Mobile 390px (1-col) / Tablet 768px (2-col) / Desktop 1440px (1200px container,
              12-col).
            </p>
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* 3. LINE OFFICIAL QR CODE MODAL */
interface LineQrModalProps {
  open: boolean;
  locale: Locale;
  onClose: () => void;
}

export function LineQrModal({ open, locale, onClose }: LineQrModalProps) {
  return (
    <ModalShell
      open={open}
      onClose={onClose}
      maxWidthClass="max-w-sm"
      title={locale === 'th' ? 'LINE Official · @rmugames47' : 'LINE Official Account · @rmugames47'}
    >
      <div className="flex flex-col items-center text-center">
        <div className="rounded-2xl border border-slate-200 bg-white p-5">
          {/* Crisp deterministic SVG QR Pattern */}
          <svg viewBox="0 0 120 120" className="h-44 w-44" aria-label="LINE Official QR Code">
            <rect width="120" height="120" fill="#FFFFFF" />
            <rect x="8" y="8" width="28" height="28" rx="4" fill="#065F46" />
            <rect x="14" y="14" width="16" height="16" rx="2" fill="#FFFFFF" />
            <rect x="18" y="18" width="8" height="8" rx="1" fill="#065F46" />

            <rect x="84" y="8" width="28" height="28" rx="4" fill="#065F46" />
            <rect x="90" y="14" width="16" height="16" rx="2" fill="#FFFFFF" />
            <rect x="94" y="18" width="8" height="8" rx="1" fill="#065F46" />

            <rect x="8" y="84" width="28" height="28" rx="4" fill="#065F46" />
            <rect x="14" y="90" width="16" height="16" rx="2" fill="#FFFFFF" />
            <rect x="18" y="94" width="8" height="8" rx="1" fill="#065F46" />

            <rect x="44" y="12" width="8" height="8" fill="#0F172A" />
            <rect x="60" y="12" width="8" height="16" fill="#0F172A" />
            <rect x="44" y="28" width="16" height="8" fill="#0F172A" />
            <rect x="12" y="44" width="16" height="8" fill="#0F172A" />
            <rect x="36" y="44" width="8" height="24" fill="#0F172A" />
            <rect x="52" y="44" width="16" height="16" rx="3" fill="#F59E0B" />
            <rect x="76" y="44" width="12" height="8" fill="#0F172A" />
            <rect x="96" y="44" width="12" height="20" fill="#0F172A" />
            <rect x="12" y="60" width="16" height="16" fill="#0F172A" />
            <rect x="52" y="68" width="24" height="8" fill="#0F172A" />
            <rect x="84" y="68" width="12" height="16" fill="#0F172A" />
            <rect x="44" y="84" width="16" height="12" fill="#0F172A" />
            <rect x="68" y="84" width="8" height="24" fill="#0F172A" />
            <rect x="84" y="96" width="24" height="12" fill="#0F172A" />
            <rect x="44" y="102" width="16" height="6" fill="#0F172A" />
          </svg>
        </div>
        <p className="mt-4 font-mono text-sm font-bold text-[#065F46] dark:text-[#34D399]">
          @rmugames47
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {locale === 'th'
            ? 'สแกนเพื่อรับการแจ้งเตือนตารางแข่งขัน ผลคะแนนสด และประกาศฉุกเฉินจากกองอำนวยการ มรภ.มหาสารคาม'
            : 'Scan to receive live match alerts, campus shuttle updates, and official RMU Games bulletins.'}
        </p>
      </div>
    </ModalShell>
  );
}

/* 4. NEWS ARTICLE READER MODAL */
interface NewsReaderModalProps {
  article: NewsArticle | null;
  locale: Locale;
  onClose: () => void;
}

export function NewsReaderModal({ article, locale, onClose }: NewsReaderModalProps) {
  return (
    <ModalShell
      open={Boolean(article)}
      onClose={onClose}
      title={article ? article.title[locale] : ''}
    >
      {article && (
        <div>
          <div className="mb-4 aspect-[16/9] overflow-hidden rounded-xl bg-slate-100 dark:bg-slate-900">
            <SafeImage
              src={article.image}
              alt={article.title[locale]}
              className="h-full w-full object-cover"
              fallbackTitle={article.title[locale]}
            />
          </div>
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            {article.date[locale]} · {article.readTimeMinutes}{' '}
            {locale === 'th' ? 'นาทีในการอ่าน' : 'min read'}
          </p>
          <p className="mt-3 text-base font-medium leading-relaxed text-slate-800 dark:text-slate-100">
            {article.summary[locale]}
          </p>
          <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            {article.body.map((paragraph, idx) => (
              <p key={idx}>{paragraph[locale]}</p>
            ))}
          </div>
        </div>
      )}
    </ModalShell>
  );
}

/* 5. MEDIA LIGHTBOX MODAL */
interface MediaLightboxModalProps {
  item: MediaItem | null;
  locale: Locale;
  onClose: () => void;
}

export function MediaLightboxModal({ item, locale, onClose }: MediaLightboxModalProps) {
  return (
    <ModalShell
      open={Boolean(item)}
      onClose={onClose}
      maxWidthClass="max-w-3xl"
      title={item ? item.title[locale] : ''}
    >
      {item && (
        <div>
          <div className="overflow-hidden rounded-xl bg-slate-950">
            <SafeImage
              src={item.image}
              alt={item.title[locale]}
              className="max-h-[60vh] w-full object-contain"
              fallbackTitle={item.title[locale]}
            />
          </div>
          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm text-slate-700 dark:text-slate-200">{item.caption[locale]}</p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                {item.date[locale]} · {item.credit}
              </p>
            </div>
            {item.image && (
              <a
                href={item.image}
                download={`${item.id}.jpg`}
                className="inline-flex h-10 shrink-0 items-center gap-2 rounded-xl bg-[#065F46] px-4 text-xs font-semibold text-white hover:bg-[#0F766E]"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>{locale === 'th' ? 'ดาวน์โหลดภาพความละเอียดสูง' : 'Download High-Res'}</span>
              </a>
            )}
          </div>
        </div>
      )}
    </ModalShell>
  );
}
