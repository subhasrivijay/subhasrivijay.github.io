import { useEffect, useState } from "react";
import styles from "./Home.module.css";

export default function Home() {
  const [activeSection, setActiveSection] = useState("hero");
  const [showScrollTop, setShowScrollTop] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 120;
      setShowScrollTop(window.scrollY > 500);

      const sections = ["hero", "skills", "resume", "projects", "experience"];
      for (const section of [...sections].reverse()) {
        const el = document.getElementById(section);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(section);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll);resume
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={styles.root}>
      <header className={styles.navbar}>
        <div className={styles.brand}>Subhasri Vijay</div>
        <nav className={styles.navLinks}>
          <button
            className={`${styles.navLink} ${activeSection === "hero" ? styles.navLinkActive : ""}`}
            onClick={() => scrollToSection("hero")}
          >
            Overview
          </button>
          <button
            className={`${styles.navLink} ${activeSection === "skills" ? styles.navLinkActive : ""}`}
            onClick={() => scrollToSection("skills")}
          >
            Skills
          </button>
          <button
            className={`${styles.navLink} ${activeSection === "resume" ? styles.navLinkActive : ""}`}
            onClick={() => scrollToSection("resume")}
          >
            Resume
          </button>
          <button
            className={`${styles.navLink} ${activeSection === "projects" ? styles.navLinkActive : ""}`}
            onClick={() => scrollToSection("projects")}
          >
            Projects
          </button>
          <button
            className={`${styles.navLink} ${activeSection === "experience" ? styles.navLinkActive : ""}`}
            onClick={() => scrollToSection("experience")}
          >
            Experience
          </button>
        </nav>
        <div className={styles.navSocials}>
          <a
            href="https://github.com/subhasrivijay"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label="GitHub"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
            </svg>
          </a>
          <a
            href="https://linkedin.com/in/subhasri-vijay-811a0620a"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.socialIcon}
            aria-label="LinkedIn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
          </a>
          <a
            href="mailto:subhasrivijay@gmail.com"
            className={styles.socialIcon}
            aria-label="Email"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="20" height="20">
              <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
            </svg>
          </a>
        </div>
      </header>

      <div className={styles.bgOrbOne}></div>
      <div className={styles.bgOrbTwo}></div>
      <div className={styles.bgOrbThree}></div>

      <section id="hero" className={styles.hero}>
        <div className={styles.heroText}>
          <div className={styles.roleEyebrow}>
            M.S.E. &amp; B.S. in Computer Science · Johns Hopkins University
          </div>
          <h1 className={styles.title}>
            <span className={styles.name}>Subhasri Vijay</span>
          </h1>
          <p className={styles.roleSubtitle}>
            Deep Learning Researcher &amp; Software Engineer
          </p>

          <div className={styles.highlights}>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot}></span>
              <span className={styles.highlightText}>
                Software Engineering Intern @ Inflection Medicine
                <span className={styles.currentBadge}>Active</span>
              </span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot}></span>
              <span className={styles.highlightText}>
                Surgical Vision &amp; Foundation Models @ Wilmer Eye Institute (MIDL, ISBI, AUPO, ICASSP 2027)
              </span>
            </div>
            <div className={styles.highlightItem}>
              <span className={styles.highlightDot}></span>
              <span className={styles.highlightText}>
                Masson Research Fellow · Joel Dean Teaching Award · Co-Founder, RescueReady
              </span>
            </div>
          </div>

          <div className={styles.descriptionWrap}>
            <p className={styles.description}>
              Computer science graduate (B.S. May 2025, M.S.E. May 2026) from Johns Hopkins University focused on deep learning, computer vision foundation models, and reliable software and data systems.
            </p>
            <p className={styles.description}>
              My research and engineering span fine-tuning vision architectures (JHU VPT (JEPA) and CS-MAE) on surgical video datasets to building production automation, Databricks and AWS workflows, REST APIs, and auditable clinical software.
            </p>
          </div>

          <div className={styles.heroActions}>
            <button
              className={`${styles.btnBase} ${styles.primaryBtn}`}
              onClick={() => scrollToSection("experience")}
            >
              View Research &amp; Engineering
            </button>
            <button
              className={`${styles.btnBase} ${styles.secondaryBtn}`}
              onClick={() => scrollToSection("resume")}
            >
              Inspect Resume
            </button>
          </div>
        </div>

        <div className={styles.heroCard}>
          <img src="/Subhasri.jpeg" alt="Subhasri Vijay" className={styles.avatar} />
          <div className={styles.heroCardOverlay}>
            <div className={styles.heroCardMeta}>
              <span className={styles.metaPrimary}>Deep Learning · Software · Full-Stack</span>
            </div>
          </div>
        </div>
      </section>

      <section id="skills" className={styles.section}>
        <div className={styles.skillsContainer}>
          <h2 className={styles.skillsTitle}>Technical Stack &amp; Core Competencies</h2>
          <div className={styles.skillsGrid}>
            <div className={styles.skillCategory}>
              <h3 className={styles.skillCategoryTitle}>Deep Learning &amp; Vision</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>PyTorch</span>
                <span className={styles.skillTag}>TensorFlow</span>
                <span className={styles.skillTag}>Computer Vision</span>
                <span className={styles.skillTag}>Foundation Models (JEPA, MAE)</span>
                <span className={styles.skillTag}>Model Evaluation &amp; Metrics</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3 className={styles.skillCategoryTitle}>Languages</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>Python</span>
                <span className={styles.skillTag}>TypeScript</span>
                <span className={styles.skillTag}>JavaScript</span>
                <span className={styles.skillTag}>Java</span>
                <span className={styles.skillTag}>C/C++</span>
                <span className={styles.skillTag}>SQL</span>
                <span className={styles.skillTag}>R</span>
                <span className={styles.skillTag}>MATLAB</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3 className={styles.skillCategoryTitle}>Software &amp; APIs</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>React</span>
                <span className={styles.skillTag}>Hono</span>
                <span className={styles.skillTag}>REST APIs</span>
                <span className={styles.skillTag}>Node.js</span>
                <span className={styles.skillTag}>SQLite</span>
                <span className={styles.skillTag}>HTML/CSS</span>
              </div>
            </div>
            <div className={styles.skillCategory}>
              <h3 className={styles.skillCategoryTitle}>Cloud, Data &amp; Engineering Tools</h3>
              <div className={styles.skillTags}>
                <span className={styles.skillTag}>AWS (Lambda, Secrets Manager, CloudWatch, IAM/SSO)</span>
                <span className={styles.skillTag}>Databricks</span>
                <span className={styles.skillTag}>NumPy</span>
                <span className={styles.skillTag}>Pandas</span>
                <span className={styles.skillTag}>Git</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="resume" className={styles.section}>
        <div className={styles.sectionCard}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Curriculum Vitae &amp; Resume</h2>
            <p className={styles.sectionSubtitle}>
              Complete 1-page technical resume covering JHU M.S.E./B.S. CS education, research, production engineering, and publications.
            </p>
          </div>

          <div className={styles.pdfWrapper}>
            <iframe
              src={`${import.meta.env.BASE_URL}Subhasri_Vijay_Resume.pdf`}
              title="Subhasri Vijay Resume"
              className={styles.resumePdf}
            />
          </div>

          <div className={styles.resumeActions}>
            <a
              href={`${import.meta.env.BASE_URL}Subhasri_Vijay_Resume.pdf`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.btnBase} ${styles.primaryBtn} ${styles.mobilePdfLink}`}
            >
              Open Resume in New Tab
            </a>
            <a
              href={`${import.meta.env.BASE_URL}Subhasri_Vijay_Resume.pdf`}
              download
              className={`${styles.btnBase} ${styles.secondaryBtn}`}
            >
              Download PDF
            </a>
          </div>
        </div>
      </section>

      <section id="projects" className={styles.section}>
        <div className={styles.sectionCard}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Selected Systems &amp; Projects</h2>
            <p className={styles.sectionSubtitle}>
              End-to-end software architectures, applied AI tools, and technical prototypes.
            </p>
          </div>

          <div className={styles.cardStack}>
            <article className={`${styles.infoCard} ${styles.infoCardProduct}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.productTag}`}>Full-Stack · Applied AI</div>
                <h3>RescueReady</h3>
                <p className={styles.cardSubtitle}>Protocol-driven emergency simulation platform for EMTs</p>
                <p className={styles.cardDescription}>
                  Co-founded and architected an emergency response training application pairing dynamic AI scenarios with structured user progress and clinical feedback workflows.
                </p>
                <ul className={styles.bulletList}>
                  <li>Engineered React, TypeScript, and SQLite frontend with a Hono RESTful API backend</li>
                  <li>Implemented authentication, multi-user progress tracking, station-based training, and feedback controls</li>
                  <li>Validated requirements through discovery sessions with BCoFD, BCFD, South Branch EMS, and ProTransport-1</li>
                  <li>Awarded 3rd Place at HopStart General Ventures and the Pava Center for Entrepreneurship Award</li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="https://www.cs.jhu.edu/news/from-classroom-to-crisis/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    JHU CS Feature
                  </a>
                  <a
                    href="/RescueReady.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    Architecture &amp; Poster
                  </a>
                </div>
              </div>

              <div className={styles.cardMedia}>
                <video
                  className={styles.projectVideo}
                  controls
                  poster="/RR.jpg"
                  preload="none"
                >
                  <source src="RescueReady-Demo-7_24-2.mov" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </article>

            <article className={`${styles.infoCard} ${styles.infoCardResearch}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.researchTag}`}>Python · Speech &amp; Audio</div>
                <h3>CAREATHON</h3>
                <p className={styles.cardSubtitle}>
                  Multimodal communication interface for speech and hearing accessibility
                </p>
                <p className={styles.cardDescription}>
                  Built a Python communication utility integrating speech recognition, speech synthesis, and translation to support accessible real-time dialogue.
                </p>
                <ul className={styles.bulletList}>
                  <li>Implemented speech-to-text, text-to-speech, and translation pipelines in Python</li>
                  <li>Designed an accessible interface tailored to low-friction conversational turn-taking</li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="https://github.com/subhasrivijay/CAREATHON"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    Repository on GitHub
                  </a>
                </div>
              </div>
               <div className={styles.cardMedia}>
              <img
                  src="/Careathon.jpg"
                  alt="Careathon"
                  className={styles.cardImage}
                  loading="lazy"
                />
              </div>
            </article>

            <article className={`${styles.infoCard} ${styles.infoCardTeaching}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.teachingTag}`}>Python · Desktop Utility</div>
                <h3>IMAZER</h3>
                <p className={styles.cardSubtitle}>
                  Batch-capable image resizing utility with a graphical interface
                </p>
                <p className={styles.cardDescription}>
                  Developed a desktop image resizing application in Python supporting common image formats through a straightforward graphical interface.
                </p>
                <ul className={styles.bulletList}>
                  <li>Built a graphical interface for fast format-aware image resizing</li>
                  <li>Structured modular image processing routines in Python</li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="https://github.com/subhasrivijay/IMAZER"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    Repository on GitHub
                  </a>
                </div>
              </div>

              <div className={styles.cardMedia}>
                <video
                  className={styles.projectVideo}
                  controls
                  poster="/Imazer.jpg"
                  preload="none"
                >
                  <source src="Video Project 1.mp4" type="video/mp4" />
                  Your browser does not support the video tag.
                </video>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section id="experience" className={styles.section}>
        <div className={styles.sectionCard}>
          <div className={styles.sectionHeader}>
            <h2 className={styles.sectionTitle}>Experience &amp; Research</h2>
            <p className={styles.sectionSubtitle}>
              Production software engineering, deep learning research, and computer science instruction.
            </p>
          </div>

          <div className={styles.cardStack}>
            <article className={`${styles.infoCard} ${styles.infoCardWork}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.workTag}`}>Software &amp; Data Systems</div>
                <h3>Software Engineering Intern</h3>
                <p className={styles.cardSubtitle}>
                  Inflection Medicine · July 2026 – Present
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    Built the <strong>Virtual Clinical Team (VCT)</strong> headless bot watching Personalization Portal (PPS) and querying Test Configuration Service (TCS) to gate automated guidance by MRN, removing manual bottlenecks for commercial demos and acting as a pre-clinical sandbox on every deploy.
                  </li>
                  <li>
                    Integrated 5 non-publication evidence sources (ClinicalTrials.gov, DrugBank, GeneReviews, advocacy orgs, specialty consults) into the Clinical Guidance Engine (CGE) across REST APIs, React UI, and Databricks pipelines.
                  </li>
                  <li>
                    Implemented curator backfill workflows to expand GAP knowledge outside live cases, alongside bot job orchestration and production audit logs tracing human vs. automated actions.
                  </li>
                </ul>
              </div>
            </article>

            <article className={`${styles.infoCard} ${styles.infoCardResearch}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.researchTag}`}>Deep Learning Research</div>
                <h3>Cataract Research Assistant</h3>
                <p className={styles.cardSubtitle}>
                  Wilmer Eye Institute · Jan 2022 – May 2026
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    Fine-tuned cataract-pretrained <strong>JHU VPT (JEPA)</strong> and <strong>CS-MAE</strong> backbones (including MLP, attention, and positional-encoding variants) for main incision and capsulorhexis skill assessment across <strong>Dataset 99</strong> and <strong>C101</strong>, outperforming baseline architectures.
                  </li>
                  <li>
                    Evaluated binary and multi-label surgical skill classification, achieving <strong>0.73</strong> sensitivity / <strong>0.80</strong> specificity (<strong>0.76</strong> AUC) on main incision with CS-MAE, <strong>0.786</strong> sensitivity / <strong>0.770</strong> specificity on Dataset 99 capsulorhexis with JHU VPT (JEPA), and up to <strong>0.76 / 0.821</strong> (CF) and <strong>0.70 / 0.873</strong> (FC) on multi-label Dataset 99 capsulorhexis.
                  </li>
                  <li>
                    Curated 30+ cataract surgery videos with clinicians and analyzed six surgeon-specific ground-truth strategies and model behaviors to strengthen evaluation rigor and interpretability.
                  </li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="/ISBI2025.jpg"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    ISBI 2025 Poster
                  </a>
                </div>
              </div>

              <div className={styles.cardMedia}>
                <img
                  src="/Present.jpg"
                  alt="Presenting research"
                  className={styles.cardImage}
                  loading="lazy"
                />
              </div>
            </article>

            <article className={`${styles.infoCard} ${styles.infoCardTeaching}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.teachingTag}`}>CS Instruction</div>
                <h3>Head Teaching Assistant</h3>
                <p className={styles.cardSubtitle}>
                  EN.601.226 Data Structures · Feb 2024 – May 2026
                </p>
                <ul className={styles.bulletList}>
                  <li>
                    Led 50+ weekly office hours, mentoring students on algorithmic design, memory/data structure trade-offs, and debugging complex implementations.
                  </li>
                  <li>
                    Graded 100+ project submissions and 200+ exam submissions, authored rubrics, and analyzed grading statistics to maintain consistent evaluation standards.
                  </li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="https://www.cs.jhu.edu/news/faculty-students-receive-joel-dean-excellence-in-teaching-awards/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    Joel Dean Teaching Award
                  </a>
                </div>
              </div>

              <div className={styles.cardMedia}>
                <img
                  src="/TA.jpg"
                  alt="Teaching Assistant"
                  className={styles.cardImage}
                  loading="lazy"
                />
              </div>
            </article>

            <article className={`${styles.infoCard} ${styles.infoCardProduct}`}>
              <div className={styles.cardText}>
                <div className={`${styles.cardTag} ${styles.productTag}`}>Engineering &amp; Product</div>
                <h3>Co-Founder: RescueReady</h3>
                <p className={styles.cardSubtitle}>Jan 2025 – Sep 2025</p>
                <ul className={styles.bulletList}>
                  <li>
                    Built the full-stack React, TypeScript, and SQLite web platform and Hono RESTful API backend, implementing authentication, multi-user progress tracking, station-based training, and feedback controls alongside a co-founder&apos;s AI pipeline.
                  </li>
                  <li>
                    Conducted joint discovery interviews with medical directors, QA/QI leads, and EMTs across BCoFD, BCFD, South Branch EMS, and ProTransport-1; won 3rd Place at HopStart General Ventures and the Pava Center for Entrepreneurship Award.
                  </li>
                </ul>
                <div className={styles.linkRow}>
                  <a
                    href="https://hub.jhu.edu/2025/07/01/students-develop-emergency-response-tech/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    JHU Hub Article
                  </a>
                  <a
                    href="/RescueReady.png"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.inlineLink}
                  >
                    Poster
                  </a>
                </div>
              </div>

              <div className={styles.cardMedia}>
                <img
                  src="/RR.jpg"
                  alt="RescueReady"
                  className={styles.cardImage}
                  loading="lazy"
                />
              </div>
            </article>
          </div>

          <div className={styles.publications}>
            <h3 className={styles.subSectionTitle}>Publications &amp; Posters</h3>

            <div className={styles.pubStack}>
              <div className={styles.pubCard}>
                <div className={styles.pubLeft}>
                  <span className={`${styles.pubTag} ${styles.paperTag}`}>Under Review</span>
                  <span className={styles.pubTitle}>
                    &quot;Medical Video Deepfake Detection: A Multimodal Benchmark with Implicit Neural Temporal Representations&quot;
                  </span>
                </div>
                <div className={styles.pubRight}>
                  <span className={styles.pubVenue}>ICASSP 2027</span>
                </div>
              </div>

              <a
                href="https://openreview.net/pdf?id=QbBPeAIdrk"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pubCard}
              >
                <div className={styles.pubLeft}>
                  <span className={`${styles.pubTag} ${styles.paperTag}`}>Paper</span>
                  <span className={styles.pubTitle}>
                    &quot;A Vision Foundation Model for Cataract Surgery Using Joint-Embedding Predictive Architecture&quot;
                  </span>
                </div>
                <div className={styles.pubRight}>
                  <span className={styles.pubVenue}>MIDL 2025</span>
                </div>
              </a>

              <a
                href="/Subhasri_ISBI_2025_Poster.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.pubCard}
              >
                <div className={styles.pubLeft}>
                  <span className={`${styles.pubTag} ${styles.posterTag}`}>Poster</span>
                  <span className={styles.pubTitle}>
                    &quot;Surgical Skill Assessment of Cataract Videos&quot;
                  </span>
                </div>
                <div className={styles.pubRight}>
                  <span className={styles.pubVenue}>ISBI 2025</span>
                </div>
              </a>

              <div className={styles.pubCard}>
                <div className={styles.pubLeft}>
                  <span className={`${styles.pubTag} ${styles.posterTag}`}>Poster</span>
                  <span className={styles.pubTitle}>
                    &quot;Can AI accurately answer: Who is the expert surgeon?&quot;
                  </span>
                </div>
                <div className={styles.pubRight}>
                  <span className={styles.pubVenue}>AUPO 2024</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <div className={styles.footerBrand}>
            <span className={styles.footerName}>Subhasri Vijay</span>
            <span className={styles.footerTagline}>Deep Learning Researcher &amp; Software Engineer · JHU M.S.E. / B.S. CS</span>
          </div>

          <div className={styles.footerLinks}>
            <a
              href="https://github.com/subhasrivijay"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
              </svg>
              GitHub
            </a>
            <a
              href="https://linkedin.com/in/subhasri-vijay-811a0620a"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.footerLink}
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              LinkedIn
            </a>
            <a href="mailto:subhasrivijay@gmail.com" className={styles.footerLink}>
              <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 0 1 0 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L5.455 4.64 12 9.548l6.545-4.91 1.528-1.145C21.69 2.28 24 3.434 24 5.457z" />
              </svg>
              Email
            </a>
          </div>
        </div>
      </footer>

      <button
        className={`${styles.scrollToTop} ${showScrollTop ? styles.scrollToTopVisible : ""}`}
        onClick={scrollToTop}
        aria-label="Scroll to top"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
          <path d="M7.41 15.41L12 10.83l4.59 4.58L18 14l-6-6-6 6z" />
        </svg>
      </button>
    </div>
  );
}