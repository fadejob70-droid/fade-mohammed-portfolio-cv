import { ArrowDown, ArrowUpLeft, Github, Linkedin, Mail, MessageCircle, MonitorSmartphone, Code2, Layers3 } from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';
import type { LucideIcon } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';

type PortfolioContent = {
  profile: {
    name: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    whatsapp: string;
    cvUrl: string;
    imageUrl: string;
  };
  projects: Array<{
    id: string;
    title: string;
    category: string;
    description: string;
    detail?: string;
    year: string;
    tags: string[];
    accent: string;
    githubUrl?: string;
    liveUrl?: string;
  }>;
  skills: Array<{ id: string; name: string; note: string; level: number; color: string }>;
  experiences?: Array<{ id: string; title: string; company: string; startDate: string; endDate: string; description: string; current: boolean }>;
  education?: Array<{ id: string; institution: string; degree: string; field: string; startDate: string; endDate: string; coursework: string }>;
  certificates?: Array<{ id: string; title: string; issuer: string; issueDate: string; verificationUrl: string }>;
};

const categoryLabels: Record<string, string> = {
  'Web applications': 'تطبيقات الويب',
  'Mobile applications': 'تطبيقات الجوال',
  Systems: 'الأنظمة',
};
const projectText: Record<string, { description: string; detail: string }> = {
  pulseboard: {
    description: 'لوحة تشغيلية هادئة تساعد الفرق على التركيز على المعلومات المهمة.',
    detail: 'يستكشف المشروع كيفية تقديم البيانات المعقدة بشكل واضح وسريع الفهم.',
  },
  fieldnote: {
    description: 'تجربة جوال لتسجيل الملاحظات والصور والمهام الميدانية.',
    detail: 'يحوّل المشروع سير العمل الميداني المتشعب إلى خطوات بسيطة ومركزة.',
  },
  atlasops: {
    description: 'نظام إداري يربط بين الفرق والعمليات وقياس التقدم.',
    detail: 'يعرض المشروع بنية نظام مرنة بحدود واضحة بين مكوناته.',
  },
  'luma-commerce': {
    description: 'واجهة متجر تركز على اكتشاف المنتجات بسرعة وبأسلوب تحريري.',
    detail: 'يوضح المشروع كيف تتكامل أنظمة التصميم مع قرارات الأداء.',
  },
};
const skillText: Record<string, { name: string; note: string }> = {
  flutter: { name: 'Flutter و Dart', note: 'تطوير تطبيقات الجوال' },
  react: { name: 'React و TypeScript', note: 'واجهات واضحة وسهلة الاستخدام' },
  node: { name: 'واجهات Node.js', note: 'خدمات برمجية موثوقة' },
  uiux: { name: 'تصميم تجربة المستخدم', note: 'من الفكرة إلى أدق التفاصيل' },
  database: { name: 'إدارة قواعد البيانات', note: 'تنظيم البيانات وبناء النماذج' },
  git: { name: 'Git وإدارة الإصدارات', note: 'تطوير مستمر وتسليم موثوق' },
};

export default function ArabicPublicSite({ content }: { content: PortfolioContent }) {
  const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <div className="arabic-site" dir="rtl">
      <header className="site-nav">
        <Link to="/" className="wordmark">
          <span className="logo-mark">FMJ</span>
          <span>فادي <b>محمد جباره</b></span>
        </Link>
        <nav className="nav-links arabic-nav-links">
          <button onClick={() => scrollTo('about')}>نبذة عني</button>
          <button onClick={() => scrollTo('skills')}>المهارات</button>
          <button onClick={() => scrollTo('journey')}>المسيرة</button>
          <button onClick={() => scrollTo('work')}>المشاريع</button>
          <button onClick={() => scrollTo('contact')}>تواصل معي</button>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap arabic-hero" id="home">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-dot" /> مهندس تقنية ومطوّر برمجيات <span className="eyebrow-line" /> اليمن</div>
            <h1>فادي محمد<br /><span>جباره</span></h1>
            <div className="hero-role">مهندس تقنية المعلومات ومطوّر تطبيقات</div>
            <p className="hero-lede">أصمّم وأطوّر حلولاً برمجية عملية، من تطبيقات الجوال المدروسة إلى أنظمة الويب الموثوقة.</p>
            <div className="hero-actions">
              <button className="button button-primary" onClick={() => scrollTo('work')}>استكشف أعمالي <ArrowDown size={17} /></button>
              <button className="button button-ghost" onClick={() => scrollTo('contact')}>لنتحدث عن مشروعك</button>
              {content.profile.cvUrl && <a className="button button-ghost" href={content.profile.cvUrl} target="_blank" rel="noreferrer">تحميل السيرة الذاتية</a>}
            </div>
            <div className="hero-meta"><span><span className="status-dot" /> متاح لمشاريع مختارة</span></div>
          </div>
          <div className="hero-visual">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-card card-glow">
              <div className="card-topline"><span>الملف الشخصي / 001</span><span>2026</span></div>
              <div className="avatar-placeholder">
                {content.profile.imageUrl
                  ? <img className="profile-photo avatar-photo" src={content.profile.imageUrl} alt={`صورة ${content.profile.name}`} />
                  : <span className="avatar-initials">FMJ</span>}
              </div>
              <div className="hero-card-bottom"><span>هندسة برمجية<br /><b>بهدف واضح.</b></span><ArrowUpLeft size={25} /></div>
            </div>
            <div className="floating-note note-one"><span className="note-icon"><Code2 size={16} /></span><span>كود واضح<br /><b>نتائج ملموسة</b></span></div>
          </div>
        </section>

        <section className="signal-strip">
          <div><span className="strip-label">التركيز الحالي</span><strong>بناء واجهات مفيدة للأفكار المعقدة.</strong></div>
          <div className="strip-metrics">
            <span><b>{String(content.projects.length).padStart(2, '0')}</b> مشاريع</span>
            <span><b>{String(content.skills.length).padStart(2, '0')}</b> مهارات</span>
          </div>
        </section>

        <section className="section-wrap section-block" id="about">
          <SectionHeader index="01" kicker="نبذة مختصرة" title={<>تقنية أقرب<br /><em>إلى احتياجات الناس.</em></>} />
          <div className="about-grid">
            <div className="about-statement">
              <p className="large-copy">تكون التقنية مفيدة حين تجعل حياة الناس وعملهم أسهل.</p>
              <p className="muted-copy">أعمل على تحويل الأفكار والاحتياجات الواقعية إلى تجارب رقمية واضحة وموثوقة.</p>
              <button className="text-link" onClick={() => scrollTo('contact')}>تواصل معي <ArrowUpLeft size={16} /></button>
            </div>
            <div className="about-aside">
              <div className="aside-line"><span>01</span><p>فهم المشكلة الحقيقية</p></div>
              <div className="aside-line"><span>02</span><p>تبسيط تجربة الاستخدام</p></div>
              <div className="aside-line"><span>03</span><p>تسليم حلول تستحق الاعتماد</p></div>
            </div>
          </div>
        </section>

        <section className="section-wrap section-block skills-section" id="skills">
          <SectionHeader index="02" kicker="مهارات تقنية" title={<>أدوات متنوعة<br /><em>لهدف واحد.</em></>} intro="خبرة عملية في تطوير تطبيقات الجوال والويب والأنظمة." />
          <div className="skills-layout">
            <div className="skills-lead">
              <div className="skill-orb"><Layers3 size={29} /><span>مهارات<br /><b>{String(content.skills.length).padStart(2, '0')}</b></span></div>
              <p>اختيار الأداة المناسبة لصنع تجربة أفضل.</p>
              <span className="tiny-label">جوال · ويب · أنظمة</span>
            </div>
            <div className="skills-list">
              {content.skills.map((skill) => (
                <div className="skill-row" key={skill.id}>
                  <div className="skill-icon" style={{ color: skill.color }}><Code2 size={18} /></div>
                  <div className="skill-name"><strong>{skillText[skill.id]?.name ?? skill.name}</strong><span>{skillText[skill.id]?.note ?? skill.note}</span></div>
                  <div className="skill-bar"><span style={{ width: `${skill.level}%`, background: skill.color }} /></div>
                  <b className="skill-percent">{skill.level}%</b>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-wrap section-block journey-section" id="journey">
          <SectionHeader index="03" kicker="المسيرة" title={<>خبرات تتطور<br /><em>مع كل تجربة.</em></>} />
          <div className="timeline">
            {content.experiences?.length
              ? content.experiences.map((item) => (
                <div className="timeline-item" key={item.id}>
                  <div className={`timeline-icon ${item.current ? 'current' : ''}`}><Code2 size={18} /></div>
                  <div className="timeline-content">
                    <span className="timeline-year">{item.startDate || 'البداية'} — {item.current ? 'حتى الآن' : item.endDate || ''}</span>
                    <h3>{item.title}{item.company ? ` · ${item.company}` : ''}</h3>
                    <p>{item.description}</p>
                  </div>
                </div>
              ))
              : <div className="timeline-item"><div className="timeline-icon current"><Code2 size={18} /></div><div className="timeline-content"><span className="timeline-year">2025 — حتى الآن</span><h3>مطور برمجيات مستقل</h3><p>تطوير الخبرة في Flutter وReact وتصميم الأنظمة والتفكير بالمنتج.</p></div></div>}
            {content.education?.map((item) => (
              <div className="timeline-item" key={item.id}>
                <div className="timeline-icon"><Layers3 size={18} /></div>
                <div className="timeline-content">
                  <span className="timeline-year">{item.startDate || 'الدراسة'} — {item.endDate}</span>
                  <h3>{item.degree}{item.field ? ` · ${item.field}` : ''}</h3>
                  <p>{item.institution}{item.coursework ? ` — ${item.coursework}` : ''}</p>
                </div>
              </div>
            ))}
          </div>
          {Boolean(content.certificates?.length) && <div className="certificate-strip">{content.certificates?.map((item) => <a key={item.id} href={item.verificationUrl || '#journey'} target={item.verificationUrl ? '_blank' : undefined} rel={item.verificationUrl ? 'noreferrer' : undefined}><strong>{item.title}</strong><span>{item.issuer}{item.issueDate ? ` · ${item.issueDate}` : ''}</span></a>)}</div>}
        </section>

        <section className="section-wrap section-block work-section" id="work">
          <SectionHeader index="04" kicker="أعمال مختارة" title={<>أفكار تحولت<br /><em>إلى منتجات.</em></>} intro="نماذج من المشاريع والتجارب البرمجية." />
          <div className="project-grid">
            {content.projects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-visual" style={{ '--project-accent': project.accent } as CSSProperties}>
                  <div className="project-window"><div className="window-dots"><i /><i /><i /></div><div className="window-lines"><span /><span /><span /><span /></div></div>
                  <span className="project-year">{project.year}</span>
                </div>
                <div className="project-content">
                  <span className="article-tag">{categoryLabels[project.category] ?? project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{projectText[project.id]?.description ?? project.description}</p>
                  <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                  <div className="project-actions"><Link className="text-link" to={`/project/${project.id}`}>تفاصيل المشروع <ArrowUpLeft size={16} /></Link></div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section-wrap section-block" id="services">
          <SectionHeader index="05" kicker="مجالات العمل" title={<>من الفكرة الأولى<br /><em>إلى الحل المتكامل.</em></>} />
          <div className="service-grid">
            <ServiceCard title="تطوير تطبيقات الجوال" copy="تطبيقات Flutter تركّز على احتياجات المستخدم وسهولة الاستخدام." icon={MonitorSmartphone} />
            <ServiceCard title="تجارب الويب" copy="واجهات React سريعة ومتجاوبة تساعد المنتجات على النمو." icon={Code2} />
            <ServiceCard title="الأنظمة وواجهات API" copy="خدمات وتكاملات عملية تدعم منتجات رقمية موثوقة." icon={Layers3} />
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-grid">
            <div>
              <span className="eyebrow"><span className="eyebrow-dot" /> لنبنِ شيئاً مفيداً</span>
              <h2>هل لديك فكرة<br /><em>تستحق التنفيذ؟</em></h2>
              <p className="muted-copy">يسعدني معرفة المزيد عن مشروعك وكيف يمكنني مساعدتك.</p>
              <div className="contact-links">
                <a href={`mailto:${content.profile.email}`}><Mail size={17} /> {content.profile.email}</a>
                <a href={content.profile.whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} /> واتساب <span>{content.profile.phone}</span></a>
                <a href={content.profile.github} target="_blank" rel="noreferrer"><Github size={17} /> GitHub</a>
                <a href={content.profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17} /> LinkedIn</a>
              </div>
            </div>
            <div className="arabic-contact-note"><span className="section-kicker">شكراً لزيارتك</span><p className="large-copy">يسعدني أن نتواصل ونتعاون على مشروعك القادم.</p></div>
          </div>
        </section>
      </main>
      <footer className="site-footer">
        <div className="section-wrap footer-inner">
          <div><Link to="/" className="wordmark"><span className="logo-mark">FMJ</span><span>فادي <b>محمد جباره</b></span></Link><p>برمجيات هادفة، من الفكرة إلى الإطلاق.</p></div>
          <div className="footer-right"><span>© 2026 فادي محمد جباره</span><button onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>العودة للأعلى <ArrowUpLeft size={15} /></button></div>
        </div>
      </footer>
    </div>
  );
}

export function ArabicProjectDetail({ content }: { content: PortfolioContent }) {
  const { id } = useParams();
  const project = content.projects.find((item) => item.id === id);
  if (!project) {
    return <div className="not-found arabic-site" dir="rtl"><span>404</span><h1>المشروع غير موجود.</h1><Link to="/">العودة للرئيسية <ArrowUpLeft size={16} /></Link></div>;
  }
  const translated = projectText[project.id];

  return (
    <div className="detail-page arabic-site" dir="rtl">
      <header className="site-nav">
        <Link to="/" className="wordmark"><span className="logo-mark">FMJ</span><span>فادي <b>محمد جباره</b></span></Link>
        <Link className="button button-ghost" to="/"><ArrowUpLeft size={16} /> العودة للمشاريع</Link>
      </header>
      <main className="section-wrap detail-main">
        <Link className="back-link" to="/"><ArrowUpLeft size={15} /> جميع المشاريع</Link>
        <div className="detail-heading">
          <span className="article-tag">{categoryLabels[project.category] ?? project.category}</span>
          <h1>{project.title}</h1>
          <p>{translated?.description ?? project.description}</p>
        </div>
        <div className="detail-hero" style={{ '--project-accent': project.accent } as CSSProperties}>
          <div className="detail-art"><div className="detail-orbit" /><div className="detail-code"><span>const</span> idea = <b>useful</b>();<br /><span>return</span> idea.withIntent();</div></div>
          <span>{project.year} / {categoryLabels[project.category] ?? project.category}</span>
        </div>
        <div className="detail-copy-grid">
          <div><span className="section-kicker">نبذة عن المشروع</span><h2>حلول عملية<br /><em>بتفاصيل مدروسة.</em></h2></div>
          <div>
            <p className="large-copy">{translated?.detail ?? project.detail ?? project.description}</p>
            <div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            <div className="detail-links">
              {project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" className="button button-ghost"><Github size={15} /> مستودع GitHub</a>}
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" className="button button-primary">عرض المشروع</a>}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function SectionHeader({ index, kicker, title, intro }: { index: string; kicker: string; title: ReactNode; intro?: string }) {
  return <div className="section-header"><div className="section-index">{index}<span /></div><div><span className="section-kicker">{kicker}</span><h2>{title}</h2></div>{intro && <p className="section-intro">{intro}</p>}</div>;
}

function ServiceCard({ title, copy, icon: Icon }: { title: string; copy: string; icon: LucideIcon }) {
  return <article className="service-card"><Icon size={25} /><h3>{title}</h3><p>{copy}</p></article>;
}
