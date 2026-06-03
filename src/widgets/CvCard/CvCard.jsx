import './CvCard.css';
import { motion } from 'framer-motion';

export const CvCard = () => {
  return (
    <motion.div
      className="cv-container"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* HEADER SECTION */}
      <header className="cv-top-header">
        <div className="cv-header-content">
          <div className="cv-avatar-new">
            <img src="/image123.jpg" alt="Profile" />
          </div>
          <div className="cv-title-area-new">
            <h1>Alexander Paliy</h1>
            <div style={{ display: 'flex', alignItems: 'stretch', gap: '20px', marginTop: '10px' }}>
              <p className="cv-objective-new" style={{ flex: 1, margin: 0, display: 'flex', alignItems: 'center' }}>
                As an electronics engineer, I possess a solid foundation that enables me to implement projects far beyond the scope of electronics itself:
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '8px', flexShrink: 0 }}>
                <span className="cv-domain-tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Business</span>
                <span className="cv-domain-tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Analytics</span>
                <span className="cv-domain-tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>Web Development</span>
                <span className="cv-domain-tag" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>AI Solutions</span>
              </div>
            </div>
          </div>
        </div>

        {/* HORIZONTAL CONTACTS */}
        <div className="cv-contacts-bar">
          <ul className="cv-contact-list-horizontal" style={{ justifyContent: 'center', gap: '50px' }}>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cv-icon"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg> Email: 4674396a@gmail.com</li>
            <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="cv-icon"><line x1="22" y1="2" x2="11" y2="13"></line><polygon points="22 2 15 22 11 13 2 9 22 2"></polygon></svg> Telegram: @Beaver19785</li>
          </ul>
        </div>
      </header>

      {/* 2 COLUMNS LAYOUT */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px', flex: 1 }}>

        {/* TOP ROW: AI (Left) + Exp/Edu (Right) */}
        <div className="cv-columns-wrapper-new" style={{ alignItems: 'stretch' }}>

          <aside className="cv-sidebar-new">
            <section className="cv-section cv-ai-focus-section" style={{ marginBottom: 0, height: '100%', boxSizing: 'border-box', position: 'relative', overflow: 'hidden' }}>
              <img src="/ai_logo.png" alt="" style={{ position: 'absolute', top: 0, right: 0, width: '150px', height: '120px', objectFit: 'contain', opacity: 1, maskImage: 'linear-gradient(to left, rgba(0,0,0,1) 40%, transparent 100%)', WebkitMaskImage: 'linear-gradient(to left, rgba(0,0,0,1) 40%, transparent 100%)', pointerEvents: 'none', mixBlendMode: 'darken' }} />
              <h3 style={{ marginLeft: '-15px', marginTop: 0 }}>AI Experience</h3>
              <div className="cv-ai-focus-card">
                <div className="cv-ai-item">
                  <div className="cv-ai-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z" /><path d="M6 12v5c3 3 9 3 12 0v-5" /></svg></div>
                  <div className="cv-ai-item-content">
                    <h4>Completed diploma project on the topic:</h4>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <a href="https://ela.kpi.ua/items/9c6cf8b6-8313-4cb3-8b48-dd071224f8aa" target="_blank" rel="noreferrer">
                        "Using neural networks for Alzheimer's disease diagnosis"
                      </a>
                      <a href="https://ela.kpi.ua/items/9c6cf8b6-8313-4cb3-8b48-dd071224f8aa" target="_blank" rel="noreferrer" title="Download" style={{ display: 'inline-flex', flexShrink: 0 }}>
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ width: '24px', height: '24px', color: '#059669' }}><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>
                      </a>
                    </div>
                  </div>
                </div>

                <div className="cv-ai-item">
                  <div className="cv-ai-item-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect><path d="M10 4v4"></path><path d="M2 8h20"></path><path d="M6 4v4"></path></svg></div>
                  <div className="cv-ai-item-content">
                    <h4>Development of AI-powered web applications:</h4>
                    <ul className="cv-ai-projects" style={{ marginTop: "6px" }}>
                      <li><a href="https://www.sunberg.be/" target="_blank" rel="noreferrer">https://www.sunberg.be/</a></li>
                      <li><a href="https://alexandr123123123.github.io/tempelor-website/" target="_blank" rel="noreferrer">https://alexandr123123123.github.io/tempelor-website/</a></li>
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </aside>

          {/* RIGHT COLUMN */}
          <main className="cv-main-column-new">
            <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', height: '100%', backgroundColor: 'rgba(217, 70, 239, 0.02)', padding: '0 20px', borderRadius: '10px', border: '1px solid rgba(217, 70, 239, 0.6)' }}>

              <section className="cv-section" style={{ marginBottom: 0 }}>
                <h3 style={{ fontSize: '15px', marginTop: 0 }}>Commercial Experience</h3>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', rowGap: '8px', columnGap: '20px', marginTop: '15px' }}>
                  <div style={{ fontSize: '11px', color: '#06b6d4', fontWeight: '500', marginBottom: '-6px' }}>2022</div>
                  <div style={{ fontSize: '11px', color: '#06b6d4', fontWeight: '500', marginBottom: '-6px' }}>2023</div>

                  <div style={{ gridColumn: '1 / -1', position: 'relative', height: '8px', display: 'flex', alignItems: 'center' }}>
                    <div style={{ position: 'absolute', top: '50%', left: '0', right: '0', height: '1px', background: 'linear-gradient(90deg, #06b6d4 0%, #06b6d4 85%, transparent 100%)', transform: 'translateY(-50%)' }}></div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', columnGap: '20px', width: '100%', position: 'absolute', top: 0, left: 0, height: '100%' }}>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#06b6d4', zIndex: 1 }}></div>
                      </div>
                      <div style={{ display: 'flex', alignItems: 'center' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#06b6d4', zIndex: 1 }}></div>
                      </div>
                    </div>
                  </div>

                  <div style={{ fontWeight: '600', color: '#6b7280', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '-4px' }}>Bank</div>
                  <div style={{ fontWeight: '600', color: '#6b7280', fontSize: '13px', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '-4px' }}>IT Company</div>

                  <div style={{ marginTop: '-6px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#111827' }}>Forward Bank</div>
                    <div style={{ fontSize: '13px', color: '#4b5563', marginTop: '2px' }}>Data Analyst</div>
                  </div>
                  <div style={{ marginTop: '-6px' }}>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#111827' }}>IT Specialist</div>
                    <div style={{ fontSize: '13px', color: '#4b5563', marginTop: '2px' }}>Data Analyst</div>
                  </div>
                </div>
              </section>
              <section className="cv-section" style={{ marginTop: "20px", marginBottom: 0 }}>
                <h3 style={{ fontSize: '15px' }}>Education</h3>
                <div style={{ marginTop: '15px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <img src="/NTUU_KPI_logo.png" alt="KPI" style={{ width: '40px', height: '40px', objectFit: 'contain', flexShrink: 0 }} />
                  <div>
                    <div style={{ fontWeight: 'bold', fontSize: '16px', color: '#111827' }}>Kyiv Polytechnic Institute</div>
                    <div style={{ fontSize: '13px', color: '#4b5563', marginTop: '2px' }}>Micro- and Nanosystems Engineering</div>
                  </div>
                </div>
              </section>
            </div>
          </main>
        </div>

        {/* BOTTOM ROW: Skills (Full Width) */}
        <section className="cv-section" style={{ marginTop: 0, marginBottom: 0, flex: 1, display: 'flex', flexDirection: 'column' }}>
          <h3 style={{ textAlign: 'center' }}>Skills</h3>
          <div className="cv-skills-cloud" style={{ gap: "25px 25px", padding: "30px 10px", marginTop: "20px", marginBottom: "20px", flex: 1, alignContent: 'space-evenly' }}>
            <span className="cv-skill-badge cv-skill-large cv-skill-accent" style={{ transform: "rotate(-4deg)", marginTop: "10px" }}>Neural Networks</span>
            <span className="cv-skill-badge" style={{ transform: "rotate(7deg)", alignSelf: "flex-end", marginBottom: "5px" }}>JavaScript</span>
            <span className="cv-skill-badge cv-skill-medium" style={{ transform: "rotate(-3deg)", marginTop: "-5px" }}>Python</span>
            <span className="cv-skill-badge cv-skill-large cv-skill-accent" style={{ transform: "rotate(5deg)", marginBottom: "15px" }}>AI Agents</span>
            <span className="cv-skill-badge" style={{ transform: "rotate(-8deg)", marginTop: "15px" }}>SQL</span>
            <span className="cv-skill-badge cv-skill-medium" style={{ transform: "rotate(6deg)", alignSelf: "flex-start" }}>Power BI</span>
            <span className="cv-skill-badge cv-skill-small" style={{ transform: "rotate(-5deg)", marginBottom: "10px" }}>C</span>
            <span className="cv-skill-badge cv-skill-medium" style={{ transform: "rotate(2deg)", marginTop: "10px" }}>Data Analysis</span>
            <span className="cv-skill-badge" style={{ transform: "rotate(-6deg)" }}>Full-stack Web</span>
            <span className="cv-skill-badge cv-skill-small" style={{ transform: "rotate(9deg)", marginTop: "-10px" }}>Micro & Nanosystems</span>
          </div>
        </section>

      </div>





      {/* Full width bottom section */}
      <section className="cv-full-width-section" style={{ marginTop: 'auto' }}>
        <h3 className="cv-full-width-title">Principles of Work</h3>
        <div className="cv-principles-grid">
          <div className="cv-principle-card" style={{ display: 'flex', padding: 0, overflow: 'hidden', alignItems: 'stretch' }}>
            <img src="/solonin.jpg" alt="Mark Solonin" style={{ width: '90px', objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ padding: '15px 20px', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
              <h4 style={{ margin: '0 0 4px 0' }}>“The best is the enemy of good”</h4>
              <p style={{ margin: '0 0 8px 0', fontSize: '13px', color: '#6b7280' }}>from Mark Solonin's transmission series</p>
              <a href="https://www.youtube.com/watch?v=WMkJwT_pdFw" target="_blank" rel="noreferrer" className="cv-principle-link" style={{ fontSize: '13px', wordBreak: 'break-all' }}>
                Link to video quote ➔
              </a>
            </div>
          </div>
          <div className="cv-principle-card" style={{ borderLeft: '4px solid #b380ff', border: '1px solid rgba(184,128,255,0.4)', boxShadow: '0 0 8px rgba(184,128,255,0.4), inset 0 0 6px rgba(184,128,255,0.1)' }}>
            <h4 style={{ margin: '0 0 4px 0', fontSize: '20px' }}>“A complex task is a set of simple ones”</h4>
          </div>
        </div>
      </section>
    </motion.div>
  );
};
