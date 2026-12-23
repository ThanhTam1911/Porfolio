import {useEffect, useRef, useState, type ReactNode} from 'react';
import {ACHIEVEMENTS_DATA, CONTACT_DATA, JOURNEY_DATA, NAV_ITEMS, PROJECTS_DATA, SITE_META, ABOUT_DATA, HERO_DATA} from './data/portfolioData';

const SHADER = `precision highp float;
uniform vec2 res; uniform float t; uniform vec3 drop[8];
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float height(vec2 p){
  float h=0.,a=.5; vec2 q=p;
  for(int i=0;i<4;i++){h+=a*noise(q+vec2(t*.11,t*.07));q=mat2(1.6,1.2,-1.2,1.6)*q;a*=.48;}
  for(int i=0;i<8;i++){float age=t-drop[i].z; if(age>0.&&age<4.){
    float d=length(p/3.-drop[i].xy)-age*.22; h+=.11*sin(d*75.)*exp(-d*d*260.)*(1.-age/4.);}}
  return h;
}
void main(){
  vec2 uv=gl_FragCoord.xy/res.y; vec2 p=vec2(uv.x,uv.y*1.7)*3.; float e=.012;
  float h=height(p);
  vec3 n=normalize(vec3(h-height(p+vec2(e,0)),h-height(p+vec2(0,e)),e*2.2));
  float depth=gl_FragCoord.y/res.y;
  vec3 col=mix(vec3(.027,.11,.208),vec3(.063,.231,.384),smoothstep(0.,1.,depth));
  vec3 light=normalize(vec3(.35,.75,.55));
  col+=vec3(.15,.46,.68)*pow(max(dot(n,light),0.),5.)*.45;
  col+=vec3(.5,.74,.89)*pow(max(dot(reflect(-light,n),vec3(0,0,1)),0.),28.)*.7;
  float x=uv.x-(1.-depth)*.35;
  col+=vec3(.5,.74,.89)*pow(noise(vec2(x*7.,t*.12)),4.)*depth*depth*.35;
  gl_FragColor=vec4(col,1.);
}`;

// Mặt nước thật: khúc xạ, tia sáng, gợn sóng theo chuột
function DeepWater() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const gl = canvas.getContext('webgl');
    if (!gl) return;
    const program = gl.createProgram()!;
    [[gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0,1);}'], [gl.FRAGMENT_SHADER, SHADER]].forEach(([type, src]) => {
      const shader = gl.createShader(type as number)!;
      gl.shaderSource(shader, src as string);
      gl.compileShader(shader);
      gl.attachShader(program, shader);
    });
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return;
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    const uniform = (n: string) => gl.getUniformLocation(program, n);
    const drops = new Float32Array(24).fill(-99);
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const start = performance.now();
    let next = 0, last = 0, frame = 0, visible = true;
    const move = (e: PointerEvent) => {
      const now = (performance.now() - start) / 1000;
      if (e.type === 'pointermove' && now - last < 0.22) return;
      last = now;
      const box = canvas.getBoundingClientRect();
      drops.set([(e.clientX - box.left) / box.height, ((box.bottom - e.clientY) / box.height) * 1.7, now], (next++ % 8) * 3);
    };
    const draw = () => {
      if (visible) {
        const w = Math.round(canvas.clientWidth * 0.75), h = Math.round(canvas.clientHeight * 0.75);
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width = w;
          canvas.height = h;
          gl.viewport(0, 0, w, h);
        }
        gl.uniform2f(uniform('res'), w, h);
        gl.uniform1f(uniform('t'), (performance.now() - start) / 1000);
        gl.uniform3fv(uniform('drop'), drops);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      }
      if (!still) frame = requestAnimationFrame(draw);
    };
    const watch = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    watch.observe(canvas);
    const area = canvas.parentElement!;
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerdown', move);
    draw();
    return () => {
      cancelAnimationFrame(frame);
      watch.disconnect();
      area.removeEventListener('pointermove', move);
      area.removeEventListener('pointerdown', move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full bg-[#071C35]" />;
}

const WRAP = 'mx-auto w-full max-w-[1080px] px-5 sm:px-8';
const CARD = 'rounded-[12px] border border-[#80BCE4]/30 bg-white text-[#103B62] p-6 sm:p-8';
const H3 = 'font-display font-semibold text-[20px] leading-[1.35] text-[#071C35]';
const SMALL = 'text-[13px] font-semibold text-[#2675AD]';
const BUTTON = 'inline-block rounded-[8px] border px-5 py-3 font-semibold transition-colors';

function Section({id, title, lead, deep = false, children}: {id?: string; title: string; lead: string; deep?: boolean; children: ReactNode}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    // Nội dung nổi lên từ từ, một lần duy nhất
    const el = ref.current!.firstElementChild as HTMLElement;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.animate([{opacity: 0, transform: 'translateY(20px)'}, {opacity: 1, transform: 'none'}], {duration: 900, easing: 'ease-out'});
      watch.disconnect();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <section ref={ref} id={id} className={`py-20 sm:py-24 ${deep ? 'bg-gradient-to-b from-[#103B62] to-[#0B2A4A]' : 'bg-gradient-to-b from-[#CFE5F4] to-[#E2F0F9]'}`}>
      <div className={WRAP}>
        <h2 className={`font-display text-[32px] font-bold leading-[1.2] tracking-[-0.02em] sm:text-[40px] ${deep ? 'text-white' : 'text-[#071C35]'}`}>{title}</h2>
        <p className={`mt-3 mb-10 max-w-[620px] ${deep ? 'text-[#80BCE4]' : 'text-[#103B62]'}`}>{lead}</p>
        {children}
      </div>
    </section>
  );
}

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
  const [project, setProject] = useState<(typeof PROJECTS_DATA.items)[number] | null>(null);
  const [proof, setProof] = useState<(typeof ACHIEVEMENTS_DATA)[number] | null>(null);

  return (
    <div className="bg-[#EAF3F9] text-[16px] leading-[1.75] text-[#103B62]">
      <link rel="stylesheet" precedence="default" href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Manrope:wght@300;600;700&display=swap" />
      <style>{`:root{--font-display:Manrope,system-ui,sans-serif;--font-sans:Inter,system-ui,sans-serif}html{font-family:var(--font-sans)}@keyframes rise{from{opacity:0;transform:translateY(12px)}}.popup[open]{animation:rise .4s ease-out}`}</style>
      <header className="sticky top-0 z-50 bg-[#071C35]/90 text-white backdrop-blur">
        <nav className={`${WRAP} flex items-center gap-6 overflow-x-auto whitespace-nowrap py-4`}>
          <a href="#hero" className="mr-auto font-display font-bold">{SITE_META.monogram}</a>
          {NAV_ITEMS.map((n) => (
            <a key={n.id} href={`#${n.id}`} className="text-[13px] font-medium text-white/75 hover:text-white">{n.label}</a>
          ))}
        </nav>
      </header>

      <main>
        <div id="hero" className="relative flex min-h-[calc(100svh-60px)] items-center text-white">
          <DeepWater />
          <div className={`${WRAP} pointer-events-none relative py-20`}>
            <p className="text-[13px] font-semibold text-[#80BCE4]">{HERO_DATA.name} · {HERO_DATA.eyebrow}</p>
            <h1 lang="en" className="mt-5 font-display text-[48px] font-light leading-[1.05] tracking-[-0.03em] sm:text-[88px]">Beneath the Surface.</h1>
            <p lang="en" className="mt-3 font-display text-[20px] font-light text-[#80BCE4]">There is always more to discover.</p>
            <p className="mt-8 max-w-[520px] text-white/85">Mình quan tâm đến những điều nằm phía sau các vấn đề, nơi tài chính, dữ liệu và công nghệ có thể kết nối để tạo nên những giải pháp hữu ích.</p>
            <div className="pointer-events-auto mt-10 flex flex-wrap gap-3">
              <a href="#du-an" className={`${BUTTON} border-white bg-white text-[#071C35] hover:bg-[#80BCE4]`}>Xem dự án</a>
              <a href="#gioi-thieu" className={`${BUTTON} border-white/40 hover:bg-white/10`}>Hiểu thêm về mình</a>
            </div>
          </div>
        </div>

        <Section id="gioi-thieu" title="Mình là ai" lead="Điều mình quan tâm và cách mình làm việc.">
          <div className="grid gap-4 md:grid-cols-[260px_1fr_1fr]">
            <img src={HERO_DATA.portraitUrl} alt={HERO_DATA.portraitAlt} className="h-full max-h-[420px] w-full max-w-[300px] rounded-[12px] object-cover md:max-h-none" />
            <div className={`${CARD} space-y-4`}>
              <h3 className={H3}>Vì sao là FinTech</h3>
              <p>{ABOUT_DATA.paragraphs[1]}</p>
              <p className="font-display text-[#2675AD]">{HERO_DATA.quote}</p>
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

        <Section deep id="du-an" title="Mình đã làm gì" lead={PROJECTS_DATA.intro}>
          <div className="grid items-start gap-4 md:grid-cols-2">
            {PROJECTS_DATA.items.map((p) => (
              <article key={p.id} className={CARD}>
                <p className={SMALL}>{p.status}</p>
                <h3 className={`${H3} my-2`}>{p.title}</h3>
                {!p.isIllustration && p.imageUrl && (
                  <img src={p.imageUrl} alt={p.imageAlt} loading="lazy" className="my-4 aspect-[16/9] w-full rounded-[8px] border border-[#103B62]/15 object-cover object-top" />
                )}
                <p>{p.description}</p>
                {p.lesson && <p className="mt-4 border-l-2 border-[#2675AD] pl-4">{p.lesson}</p>}
                <button type="button" onClick={() => setProject(p)} className={`${BUTTON} mt-5 cursor-pointer border-[#2675AD] text-[#2675AD] hover:bg-[#EAF3F9]`}>Xem chi tiết</button>
              </article>
            ))}
          </div>
        </Section>

        <Section id="hanh-trinh" title="Mình học được gì qua từng chặng" lead="Mỗi chặng gồm việc mình làm và điều mình rút ra.">
          <ol className="space-y-4 border-l-2 border-[#2675AD]/50 pl-6 sm:pl-10">
            {JOURNEY_DATA.map((j) => (
              <li key={j.id} className={`${CARD} relative`}>
                <span aria-hidden="true" className="absolute top-9 -left-[31px] h-3 w-3 rounded-full bg-[#2675AD] sm:-left-[47px]" />
                <h3 className={H3}>{j.title}</h3>
                {j.period && <p className={SMALL}>{j.period}</p>}
                <p className="mt-3">{j.description}</p>
                {j.lesson && <p className="mt-4 border-l-2 border-[#2675AD] pl-4">{j.lesson}</p>}
              </li>
            ))}
          </ol>
        </Section>

        <Section deep id="dau-an" title="Năng lực đã được kiểm chứng" lead="Bấm vào từng mục để xem minh chứng.">
          <div className="grid gap-4 sm:grid-cols-2">
            {PROOF.map((group) => (
              <div key={group.title} className={CARD}>
                <h3 className={H3}>{group.title}</h3>
                <p>{group.note}</p>
                <div className="mt-4 divide-y divide-[#103B62]/15">
                  {ACHIEVEMENTS_DATA.filter((a) => group.ids.includes(a.id)).map((a) => (
                    <button key={a.id} type="button" onClick={() => setProof(a)} className="flex w-full cursor-pointer flex-wrap justify-between gap-x-4 rounded-[8px] px-2 py-3 text-left hover:bg-[#EAF3F9]">
                      <span>{a.title}</span>
                      <span className="font-semibold text-[#071C35]">{a.displayValue}</span>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Section>

        <div id="lien-he" className="relative text-white">
          <DeepWater />
          <div className={`${WRAP} pointer-events-none relative py-28`}>
            <h2 className="font-display text-[40px] font-light leading-[1.2]">The journey continues.</h2>
            <p className="mt-5 max-w-[560px] text-white/85">{CONTACT_DATA.body}</p>
            <div className="pointer-events-auto mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT_DATA.email}`} className={`${BUTTON} border-white bg-white text-[#071C35] hover:bg-[#80BCE4]`}>Gửi email</a>
              {CONTACT_DATA.socialLinks.map((l) => (
                <a key={l.id} href={l.href} target="_blank" rel="noreferrer" className={`${BUTTON} border-white/40 hover:bg-white/10`}>{l.label}</a>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#071C35] py-6 text-[13px] text-[#9BAFC0]"><div className={WRAP}>{SITE_META.copyright}</div></footer>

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
  );
}
