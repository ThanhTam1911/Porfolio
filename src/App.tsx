import {useEffect, useRef, useState, type ReactNode} from 'react';
import {MotionConfig} from 'motion/react';
import {WaterCanvas} from './components/WaterCanvas';
import {WaterReveal, WaveSectionDivider} from './components/WaterElements';
import {
  ACHIEVEMENTS_DATA, ABOUT_DATA, CONTACT_DATA, HERO_DATA,
  JOURNEY_DATA, NAV_ITEMS, PROJECTS_DATA, SITE_META,
} from './data/portfolioData';

// Một bộ kiểu dùng chung cho cả trang
const WRAP = 'mx-auto w-full max-w-[1040px] px-5 sm:px-8';
const CARD = 'rounded-[16px] border border-[#DDF2FA] bg-white p-6 sm:p-8 transition duration-300 hover:-translate-y-1 hover:border-[#83C5E8] hover:shadow-[0_12px_32px_rgba(18,59,93,0.1)]';
const H3 = 'font-display font-semibold text-[20px] leading-[1.35] text-[#123B5D]';
const SMALL = 'text-[13px] font-semibold text-[#256D9C]';
const BUTTON = 'inline-block rounded-[8px] border border-[#256D9C] px-5 py-3 font-semibold';

const MIST = '#F5FAFC';

function Section({id, title, intro, white = false, children}: {id: string; title: string; intro: string; white?: boolean; children: ReactNode}) {
  return (
    <>
    <WaveSectionDivider topColor={white ? MIST : '#FFFFFF'} bottomColor={white ? '#FFFFFF' : MIST} variant={white ? 'gentle' : 'reverse'} />
    <section id={id} className={`py-14 sm:py-20 ${white ? 'bg-white' : ''}`}>
      <WaterReveal className={WRAP}>
        <h2 className="font-display font-bold text-[32px] leading-[1.25] text-[#123B5D]">{title}</h2>
        <svg viewBox="0 0 64 10" className="my-3 h-[10px] w-16" aria-hidden="true">
          <path d="M1,5 q8,-6 16,0 t16,0 t16,0 t14,0" fill="none" stroke="#256D9C" strokeWidth="2" />
        </svg>
        <p className="mb-10 max-w-[620px] text-[#56718A]">{intro}</p>
        {children}
      </WaterReveal>
    </section>
    </>
  );
}

// Mỗi bằng cấp đi cùng điều mà nó cho biết
const PROOF = [
  {title: 'Nền tảng chuyên ngành', note: 'Kết quả học ngành Công nghệ Tài chính.', ids: ['gpa']},
  {title: 'Tiếng Anh', note: 'Bốn kỹ năng nghe, đọc, nói, viết theo chuẩn TOEIC.', ids: ['toeic-lr', 'toeic-sw']},
  {title: 'Công cụ văn phòng', note: 'Soạn báo cáo và xử lý bảng tính.', ids: ['mos-word', 'mos-excel']},
  {title: 'Công nghệ mới', note: 'Kiến thức cơ bản về blockchain.', ids: ['blockchain']},
];

// Popup dùng chung cho dự án và bằng cấp
function Popup({title, onClose, children}: {title: string; onClose: () => void; children: ReactNode}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);
  return (
    <dialog
      ref={ref}
      onClose={onClose}
      onClick={(e) => e.target === e.currentTarget && ref.current?.close()}
      aria-label={title}
      className="popup m-auto max-h-[85vh] w-[calc(100%-32px)] max-w-[640px] rounded-[16px] bg-white text-[#29465C] backdrop:bg-[#123B5D]/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 className={H3}>{title}</h3>
          <button type="button" onClick={() => ref.current?.close()} className={`${SMALL} cursor-pointer`}>Đóng</button>
        </div>
        {children}
      </div>
    </dialog>
  );
}

export default function App() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [project, setProject] = useState<(typeof PROJECTS_DATA.items)[number] | null>(null);
  const [proof, setProof] = useState<(typeof ACHIEVEMENTS_DATA)[number] | null>(null);

  return (
    <MotionConfig reducedMotion="user">
    <style>{`@keyframes pop{from{opacity:0;transform:translateY(24px) scale(.94)}}.popup[open]{animation:pop .45s cubic-bezier(.22,1,.36,1)}`}</style>
    <div className="bg-[#F5FAFC] text-[16px] leading-[1.7] text-[#29465C]">
      <header className="sticky top-0 z-50 border-b border-[#DDF2FA] bg-white/90 backdrop-blur">
        <nav className={`${WRAP} flex items-center gap-6 overflow-x-auto whitespace-nowrap py-4`}>
          <a href="#hero" className="mr-auto font-display font-bold text-[#123B5D]">{SITE_META.monogram}</a>
          {NAV_ITEMS.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-[13px] font-medium hover:text-[#256D9C]">{n.label}</a>
          ))}
        </nav>
      </header>

      <main>
        <div id="hero" ref={heroRef} className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0">
            <WaterCanvas interactionRef={heroRef} />
          </div>
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F5FAFC]/90 via-[#F5FAFC]/60 to-transparent" />
          <div className={`${WRAP} relative grid items-center gap-10 py-16 sm:py-24 md:grid-cols-[1fr_300px]`}>
          <div>
            <p className={SMALL}>{HERO_DATA.eyebrow}</p>
            <h1 className="my-3 font-display font-bold text-[44px] leading-[1.15] text-[#123B5D] sm:text-[56px]">{HERO_DATA.name}</h1>
            <p className="max-w-[540px] text-[20px] leading-[1.6]">
              Sinh viên Công nghệ Tài chính, đang học cách dùng dữ liệu và AI để hiểu những quyết định tài chính.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#du-an" className={`${BUTTON} bg-[#256D9C] text-white`}>Xem dự án</a>
              <a href="#lien-he" className={`${BUTTON} text-[#256D9C]`}>Liên hệ</a>
            </div>
          </div>
          <img src={HERO_DATA.portraitUrl} alt={HERO_DATA.portraitAlt} className="animate-float-gentle mx-auto aspect-[4/5] w-full max-w-[300px] rounded-[48%_52%_45%_55%/55%_48%_52%_45%] object-cover shadow-[0_24px_48px_rgba(18,59,93,0.18)]" />
          </div>
        </div>

        <Section white id="gioi-thieu" title="Mình là ai" intro="Điều mình quan tâm và cách mình làm việc.">
          <div className="grid gap-4 md:grid-cols-2">
            <div className={`${CARD} space-y-4`}>
              <h3 className={H3}>Vì sao là FinTech</h3>
              <p>{ABOUT_DATA.paragraphs[1]}</p>
              <p className="font-display italic text-[#123B5D]">{HERO_DATA.quote}</p>
            </div>
            <div className={CARD}>
              <h3 className={H3}>{ABOUT_DATA.thinkingTitle}</h3>
              <ul className="mt-4 list-disc space-y-2 pl-5">
                {ABOUT_DATA.thinkingPrinciples.map((p) => <li key={p.number}>{p.text}</li>)}
              </ul>
              <p className={`${SMALL} mt-6`}>{ABOUT_DATA.valuesTitle}: {ABOUT_DATA.values.join(', ').toLowerCase()}.</p>
            </div>
          </div>
        </Section>

        <Section id="du-an" title="Mình đã làm gì" intro={PROJECTS_DATA.intro}>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {PROJECTS_DATA.items.map((p) => (
              <article key={p.id} className={CARD}>
                <p className={SMALL}>{p.status}</p>
                <h3 className={`${H3} my-2`}>{p.title}</h3>
                {!p.isIllustration && p.imageUrl && (
                  <a href={p.imageUrl} target="_blank" rel="noreferrer">
                    <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" className="my-4 aspect-[16/9] w-full rounded-[8px] border border-[#DDF2FA] object-cover object-top" />
                  </a>
                )}
                <p>{p.description}</p>
                {p.lesson && <p className="mt-4 border-l-2 border-[#256D9C] pl-4">{p.lesson}</p>}
                <button type="button" onClick={() => setProject(p)} className={`${BUTTON} mt-5 cursor-pointer text-[#256D9C] hover:bg-[#DDF2FA]`}>Xem chi tiết</button>
              </article>
            ))}
          </div>
        </Section>

        <Section white id="hanh-trinh" title="Mình học được gì qua từng chặng" intro="Mỗi chặng gồm việc mình làm và điều mình rút ra.">
          <ol className="space-y-4 border-l-2 border-[#83C5E8] pl-5 sm:pl-8">
            {JOURNEY_DATA.map((j) => (
              <li key={j.id} className={`${CARD} relative`}>
                <span aria-hidden="true" className="absolute -left-[27px] top-9 h-3 w-3 rounded-full bg-[#256D9C] sm:-left-[39px]" />
                <h3 className={H3}>{j.title}</h3>
                {j.period && <p className={SMALL}>{j.period}</p>}
                <p className="mt-3">{j.description}</p>
                {j.lesson && <p className="mt-4 border-l-2 border-[#256D9C] pl-4">{j.lesson}</p>}
              </li>
            ))}
          </ol>
        </Section>

        <Section id="dau-an" title="Năng lực đã được kiểm chứng" intro="Các kết quả và chứng chỉ, xếp theo năng lực mà chúng thể hiện.">
          <div className="grid gap-4 sm:grid-cols-2">
            {PROOF.map((group) => (
              <div key={group.title} className={CARD}>
                <h3 className={H3}>{group.title}</h3>
                <p className="text-[#56718A]">{group.note}</p>
                <ul className="mt-4 divide-y divide-[#DDF2FA]">
                  {ACHIEVEMENTS_DATA.filter((a) => group.ids.includes(a.id)).map((a) => (
                    <li key={a.id}>
                      <button type="button" onClick={() => setProof(a)} className="flex w-full cursor-pointer flex-wrap justify-between gap-x-4 rounded-[8px] px-2 py-3 text-left hover:bg-[#DDF2FA]">
                        <span>{a.title}</span>
                        <span className="font-semibold text-[#123B5D]">{a.displayValue}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Section>

        <Section white id="lien-he" title={CONTACT_DATA.heading} intro={CONTACT_DATA.body}>
          <div className="flex flex-wrap gap-3">
            <a href={`mailto:${CONTACT_DATA.email}`} className={`${BUTTON} bg-[#256D9C] text-white`}>{CONTACT_DATA.email}</a>
            {CONTACT_DATA.socialLinks.map((l) => (
              <a key={l.id} href={l.href} target="_blank" rel="noreferrer" className={`${BUTTON} text-[#256D9C]`}>{l.label}</a>
            ))}
          </div>
        </Section>
      </main>

      <footer className={`${WRAP} py-6 text-[13px] text-[#56718A]`}>{SITE_META.copyright}</footer>

      {project && (
        <Popup title={project.title} onClose={() => setProject(null)}>
          <dl className="space-y-4">
            {[...(project.subProjects ?? []).map((x) => ({label: x.title, value: x.description})), ...project.bullets].map((b) => (
              <div key={b.label}><dt className="font-semibold text-[#123B5D]">{b.label}</dt><dd>{b.value}</dd></div>
            ))}
          </dl>
        </Popup>
      )}
      {proof && (
        <Popup title={proof.title} onClose={() => setProof(null)}>
          <p className="mb-4 font-display text-[32px] font-bold text-[#123B5D]">{proof.displayValue}</p>
          {proof.imageUrl ? (
            <img src={proof.imageUrl} alt={proof.imageAlt} className="w-full rounded-[8px]" />
          ) : (
            <p className="text-[#56718A]">Ảnh minh chứng đang được cập nhật.</p>
          )}
        </Popup>
      )}
    </div>
    </MotionConfig>
  );
}
