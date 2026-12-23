import {useEffect, useRef, useState, type ReactNode} from 'react';
import {motion, useReducedMotion, useScroll} from 'motion/react';
import {ACHIEVEMENTS_DATA, CONTACT_DATA, HERO_DATA, JOURNEY_DATA, PROJECTS_DATA, SITE_META} from './data/portfolioData';

// Tâm tự điền các đoạn này. Để trống thì web không hiện gì.
const STORY_MONEY = ''; // một lần thấy quyết định tài chính không giống sách dạy
const STORY_BNPL = ''; // phần Tâm phụ trách và chỗ khó nhất
const STORY_COUNTER = ''; // một cảnh ở quầy giao dịch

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
  vec3 col=mix(vec3(.70,.85,.95),vec3(.93,.97,.995),smoothstep(0.,1.,depth));
  vec3 light=normalize(vec3(.35,.75,.55));
  col+=(dot(n,light)-.55)*vec3(.34,.28,.20);
  col+=vec3(1.)*pow(max(dot(reflect(-light,n),vec3(0,0,1)),0.),28.)*.55;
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
  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 h-full w-full bg-[#D5EBF8]" />;
}

const NAV = [['gioi-thieu', 'Mình'], ['du-an', 'Việc đã làm'], ['hanh-trinh', 'Đường đi'], ['dau-an', 'Bằng cấp'], ['lien-he', 'Liên hệ']];
const WRAP = 'mx-auto w-full max-w-[1080px] px-5 sm:px-8';
const BUTTON = 'inline-block rounded-[8px] border border-[#103B62] px-5 py-3 font-semibold transition-colors';

const shot = (id: string) => PROJECTS_DATA.items.find((p) => p.id === id)?.imageUrl;
const PROJECTS: {title: string; text: string; image?: string | null; steps?: string[]}[] = [
  {title: 'Video Studio', image: shot('video-studio'), text: 'Làm một video tài chính bằng tay tốn thời gian, và video sau dễ lệch giọng với video trước. Mình nối n8n, API và vài công cụ AI thành một dây chuyền: kịch bản, phản biện, chia cảnh, giọng đọc tiếng Việt, dựng. Giờ đưa kịch bản vào là ra video. Cái khó hơn làm ra một video là làm ra được cái tiếp theo, ổn định như vậy.'},
  {title: 'Ai sắp rời ngân hàng?', image: shot('academic'), text: 'Với khoảng 100.000 bản ghi khách hàng mô phỏng bằng GAN, mình cho bốn mô hình thi nhau đoán ai sẽ rời đi. Đoán được chưa đủ, nên mình dùng SHAP để hỏi mô hình vì sao, rồi chia nhóm khách bằng K-Means để nghĩ cách giữ từng nhóm.'},
  {title: 'Mua trước, trả sau: ai trả được?', text: `Trong đồ án nhóm về BNPL, bọn mình dựng thẻ điểm tín dụng từ LightGBM và Logistic Regression, chọn biến và mã hoá WOE. ${STORY_BNPL}`},
  {title: 'VN Stock Scanner', steps: ['Vĩ mô', 'Cơ bản', 'Kỹ thuật', 'Đánh giá tổng hợp'], text: 'Mình chán cảnh mở từng mã ra xem, nên đang làm một công cụ lọc qua bốn lớp: vĩ mô, cơ bản, kỹ thuật, rồi đánh giá tổng hợp. Nó còn là nguyên mẫu. Nó thu hẹp danh sách, còn quyết định vẫn là của người dùng.'},
  {title: 'SpendAI', steps: ['Chụp hoá đơn', 'AI đọc giúp', 'Còn tiêu được bao nhiêu'], text: 'Ý tưởng của nhóm mình: chụp hoá đơn, AI đọc giúp, và mỗi ngày bạn biết còn tiêu được bao nhiêu thì an toàn. Mình giữ ghế CFO, lo phần dòng tiền. SpendAI đang ở giai đoạn ý tưởng.'},
];

const PATH: {title: string; text: string; image?: string | null}[] = [
  {title: 'Đại học Tài chính – Marketing', text: 'Ngành Công nghệ tài chính. Ở đây mình học về thị trường vốn và cách đọc dữ liệu.'},
  {title: 'Vietcombank, PGD Nhà Bè', image: JOURNEY_DATA.find((j) => j.id === 'vietcombank')?.imageUrl, text: `Kỳ kiến tập, mình quan sát khách dùng VCB Digibank và viết báo cáo về trải nghiệm của họ. Một ứng dụng nhiều tính năng vẫn vô ích nếu người dùng chưa đủ tin để bấm. ${STORY_COUNTER}`},
  {title: 'VPS, rồi KBSV (09–12/2026)', text: 'Ở VPS, mình đào vào ngành thép và tập giải ngân trên danh mục mô phỏng. Sang KBSV, làm cùng Digital Customer Centre, mình nghe nhà đầu tư cần gì. Bài phân tích có cơ sở đến đâu cũng phải đến được đúng người, theo cách họ hiểu.'},
  {title: 'Phía trước: 04/2027', text: 'Mình dự kiến tốt nghiệp. Mình muốn đi tiếp ở chỗ tài chính, công nghệ và dữ liệu gặp nhau.'},
];

// Mỗi phần là một độ sâu
function Depth({id, title, tone, children}: {id: string; title: string; tone: string; children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current!;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      el.animate([{opacity: 0, transform: 'translateY(20px)'}, {opacity: 1, transform: 'none'}], {duration: 900, easing: 'ease-out'});
      watch.disconnect();
    });
    watch.observe(el);
    return () => watch.disconnect();
  }, []);
  return (
    <section id={id} className={`py-20 sm:py-28 ${tone}`}>
      <div ref={ref} className={WRAP}>
        <h2 className="mb-12 max-w-[760px] font-display text-[32px] font-bold leading-[1.3] sm:text-[40px]">{title}</h2>
        {children}
      </div>
    </section>
  );
}

// Đường dọc mảnh chạy xuống theo cuộn
function Trail({children}: {children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  const still = useReducedMotion();
  const {scrollYProgress} = useScroll({target: ref, offset: ['start 75%', 'end 60%']});
  return (
    <div ref={ref} className="relative pl-6 sm:pl-10">
      <motion.div aria-hidden="true" className="absolute inset-y-0 left-0 w-px origin-top bg-[#80BCE4]" style={{scaleY: still ? 1 : scrollYProgress}} />
      {children}
    </div>
  );
}

// Bấm ảnh bằng cấp để phóng to
function Zoom({src, alt, onClose}: {src: string; alt: string; onClose: () => void}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => ref.current?.showModal(), []);
  return (
    <dialog ref={ref} onClose={onClose} onClick={() => ref.current?.close()} aria-label={alt} className="m-auto max-h-[90vh] max-w-[92vw] bg-transparent backdrop:bg-[#071C35]/85">
      <button type="button" className="block cursor-pointer" aria-label="Đóng">
        <img src={src} alt={alt} className="max-h-[88vh] w-auto rounded-[8px]" />
      </button>
    </dialog>
  );
}

export default function App() {
  const [zoom, setZoom] = useState<{src: string; alt: string} | null>(null);
  const proofs = ACHIEVEMENTS_DATA.filter((a) => a.imageUrl);

  return (
    <div className="bg-[#071C35] text-[16px] leading-[1.8]">
      <header className="sticky top-0 z-50 border-b border-[#103B62]/10 bg-white/90 text-[#071C35] backdrop-blur">
        <nav className={`${WRAP} flex items-center gap-5 overflow-x-auto whitespace-nowrap py-3 text-[13px] font-medium sm:gap-7`}>
          <a href="#hero" className="mr-auto py-1 font-display text-[16px] font-bold">{SITE_META.monogram}</a>
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className="py-1 hover:text-[#2675AD]">{label}</a>)}
        </nav>
      </header>

      <main>
        <div id="hero" className="relative flex min-h-[calc(100svh-54px)] items-center text-[#071C35]">
          <DeepWater />
          <div className={`${WRAP} pointer-events-none relative grid items-center gap-10 py-14 md:grid-cols-[1fr_340px]`}>
            <div>
              <h1 className="font-display text-[52px] font-bold leading-[1.2] sm:text-[80px]">{HERO_DATA.name}</h1>
              <p className="mt-5 max-w-[560px] font-display text-[20px] leading-[1.6] sm:text-[28px]">Mình học tài chính, rồi bị cuốn vào câu hỏi: đằng sau mỗi con số, người ta đã quyết định thế nào?</p>
              <p className="mt-6 text-[13px] font-semibold text-[#103B62]">FinTech · Dữ liệu · AI Automation</p>
              <p lang="en" className="text-[13px] text-[#103B62]">Beneath the Surface.</p>
              <a href="#gioi-thieu" className={`${BUTTON} pointer-events-auto mt-8 bg-[#103B62] text-white hover:bg-[#071C35]`}>Xuống xem cùng mình</a>
            </div>
            <img src={HERO_DATA.portraitUrl} alt={HERO_DATA.portraitAlt} className="mx-auto w-full max-w-[340px] rounded-[16px] shadow-[0_24px_48px_rgba(7,28,53,0.2)]" />
          </div>
        </div>

        <Depth id="gioi-thieu" title="Mình đến vì tài chính, ở lại vì con người" tone="bg-gradient-to-b from-[#E6F3FB] to-[#C4E1F3] text-[#071C35]">
          <div className="max-w-[640px] space-y-5 text-[18px]">
            <p>Lúc chọn FinTech, thứ kéo mình đến là tài chính. Càng học, mình càng hay dừng lại ở những chỗ khác: dữ liệu, công nghệ, và tâm lý của người đang cầm tiền.</p>
            {STORY_MONEY && <p>{STORY_MONEY}</p>}
            <p>Từ đó mình giữ một thói quen: hỏi trước, tin sau. Một ý tưởng nghe hay đến đâu cũng phải đứng được trước dữ liệu. Nếu bằng chứng nói mình sai, mình sửa.</p>
          </div>
          <blockquote className="mx-auto mt-24 mb-4 max-w-[820px] text-center font-display text-[28px] italic leading-[1.6] sm:text-[36px]">{HERO_DATA.quote}</blockquote>
        </Depth>
        <div aria-hidden="true" className="h-24 bg-gradient-to-b from-[#C4E1F3] to-[#1C5684]" />

        <Depth id="du-an" title="Những thứ mình đã thử làm ra" tone="bg-gradient-to-b from-[#1C5684] to-[#144269] text-white">
          <div className="space-y-20">
            {PROJECTS.map((p, i) => {
              const visual = p.image || p.steps;
              return (
                <article key={p.title} className={`grid items-center gap-8 ${visual ? (i === 0 ? 'lg:grid-cols-[3fr_2fr]' : 'lg:grid-cols-2') : ''}`}>
                  {p.image && <img src={p.image} alt={p.title} loading="lazy" className={`w-full rounded-[12px] ${i % 2 ? 'lg:order-last' : ''}`} />}
                  {p.steps && (
                    <ol className={`space-y-2 ${i % 2 ? 'lg:order-last' : ''}`}>
                      {p.steps.map((step, n) => (
                        <li key={step} className="mx-auto rounded-[8px] border border-[#80BCE4] py-3 text-center" style={{width: `${100 - n * 9}%`}}>{step}</li>
                      ))}
                    </ol>
                  )}
                  <div className={visual ? '' : 'max-w-[640px] lg:ml-auto'}>
                    <h3 className={`mb-4 font-display font-semibold leading-[1.4] ${i === 0 ? 'text-[32px]' : 'text-[28px]'}`}>{p.title}</h3>
                    <p className="text-white/90">{p.text}</p>
                  </div>
                </article>
              );
            })}
          </div>
        </Depth>

        <Depth id="hanh-trinh" title="Đi từ lớp học ra quầy giao dịch, rồi đến bảng giá" tone="bg-gradient-to-b from-[#144269] to-[#0E2F51] text-white">
          <Trail>
            <ol className="space-y-16">
              {PATH.map((step) => (
                <li key={step.title} className="relative grid items-start gap-6 md:grid-cols-[1fr_320px]">
                  <span aria-hidden="true" className="absolute top-3 -left-[29px] h-2.5 w-2.5 rounded-full bg-[#80BCE4] sm:-left-[45px]" />
                  <div>
                    <h3 className="mb-2 font-display text-[20px] font-semibold leading-[1.5]">{step.title}</h3>
                    <p className="max-w-[600px] text-white/90">{step.text}</p>
                  </div>
                  {step.image && <img src={step.image} alt={step.title} loading="lazy" className="w-full rounded-[12px]" />}
                </li>
              ))}
            </ol>
          </Trail>
        </Depth>

        <Depth id="dau-an" title="Vài thứ mình mang theo" tone="bg-gradient-to-b from-[#0E2F51] to-[#071C35] text-white">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 font-display text-[20px]">
            {['GPA 3.43/4.00', 'TOEIC 680 L&R, 320 S&W', 'MOS Word 1000', 'MOS Excel 980', 'Blockchain Fundamentals'].map((t) => <li key={t}>{t}</li>)}
          </ul>
          {proofs.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-4 md:grid-cols-3">
              {proofs.map((a) => (
                <button key={a.id} type="button" onClick={() => setZoom({src: a.imageUrl!, alt: a.title})} className="cursor-pointer text-left">
                  <img src={a.imageUrl!} alt={a.imageAlt} loading="lazy" className="aspect-[4/3] w-full rounded-[8px] bg-white object-contain" />
                  <span className="mt-2 block text-[13px] text-[#80BCE4]">{a.title}</span>
                </button>
              ))}
            </div>
          )}
        </Depth>

        <div id="lien-he" className="relative text-[#071C35]">
          <DeepWater />
          <div className={`${WRAP} pointer-events-none relative py-28`}>
            <h2 className="max-w-[700px] font-display text-[32px] font-bold leading-[1.35] sm:text-[40px]">Lên mặt nước rồi, mình nói chuyện nhé</h2>
            <p className="mt-5 max-w-[560px] text-[18px]">Bạn đang làm FinTech, đầu tư hay dữ liệu, hoặc chỉ có một ý tưởng muốn đem ra mổ xẻ? Gửi mình vài dòng.</p>
            <div className="pointer-events-auto mt-10 flex flex-wrap gap-3">
              <a href={`mailto:${CONTACT_DATA.email}`} className={`${BUTTON} bg-[#103B62] text-white hover:bg-[#071C35]`}>Viết cho Tâm</a>
              {CONTACT_DATA.socialLinks.map((l) => (
                <a key={l.id} href={l.href} target="_blank" rel="noreferrer" className={`${BUTTON} bg-white/70 hover:bg-white`}>{l.label}</a>
              ))}
            </div>
          </div>
        </div>
      </main>

      <footer className="bg-[#071C35] py-6 text-[13px] text-[#9BAFC0]"><div className={WRAP}>{SITE_META.copyright}</div></footer>
      {zoom && <Zoom {...zoom} onClose={() => setZoom(null)} />}
    </div>
  );
}
