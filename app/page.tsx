 "use client";

import { useEffect, useState } from "react";
import styles from "./page.module.css";

const stack = [
  ["01", "Sensors", "ESP32 / LoRaWAN / BLE"],
  ["02", "Connectivity", "MQTT / WiFi / Edge AI"],
  ["03", "Industry", "MES / MOM / Automation"],
  ["04", "Cloud", "Azure / Dashboards / Analytics"],
];

const interests = [
  ["01", "Climate", "Building systems for cleaner air and climate resilience."],
  ["02", "Open data", "Making environmental measurements transparent and useful."],
  ["03", "Citizenship", "Turning distributed sensor networks into shared knowledge."],
];

const experience = [
  {
    period: "2025 — NOW",
    company: "Accenture",
    role: "MES/MoM Engineer",
    detail:
      "Critical Manufacturing MES platform for international high-tech projects, including Micron semiconductor operations.",
  },
  {
    period: "2020 — NOW",
    company: "Accenture",
    role: "Information Technology Specialist",
    detail:
      "Complex software solutions, customer-led development, performance improvement and innovative problem resolution.",
  },
  {
    period: "2018 — 2020",
    company: "Accenture",
    role: "Senior Software Developer",
    detail: "Customer-focused software development and delivery in complex technical environments.",
  },
  {
    period: "2014 — 2018",
    company: "Emerson",
    role: "Control System Engineer",
    detail: "Industrial control systems and automation engineering.",
  },
  {
    period: "2010 — 2014",
    company: "Fast Automation / Fast-Est",
    role: "Control System Engineer",
    detail: "Software, FAT/SAT execution, commissioning and post-startup technical assistance.",
  },
  {
    period: "2023 — 2024",
    company: "OpenAQ",
    role: "Brand Ambassador",
    detail: "Air-quality advocacy, open environmental data and community engagement.",
  },
];

const education = [
  {
    period: "2026 —",
    place: "Babeș-Bolyai University",
    course: "PhD in Environmental Science",
  },
  {
    period: "2023",
    place: "The Open University",
    course: "Microcredential · Sustainability Studies",
  },
  {
    period: "2009 — 2011",
    place: "Technical University “Gheorghe Asachi”",
    course: "Master’s · Industrial Wireless Systems",
  },
  {
    period: "2005 — 2009",
    place: "Technical University “Gheorghe Asachi”",
    course: "BSc · Automation & Computer Science",
  },
  {
    period: "2000 — 2004",
    place: "Stefan Procopiu High School",
    course: "BSc · Automatics & Electronics",
  },
];

export default function Home() {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const timeoutId = window.setTimeout(() => {
      const stored = window.localStorage.getItem("alex-theme");
      if (stored === "dark" || stored === "light") {
        setTheme(stored);
        document.documentElement.dataset.theme = stored;
      } else {
        setTheme("light");
        document.documentElement.dataset.theme = "light";
      }
    }, 0);

    return () => window.clearTimeout(timeoutId);
  }, []);

  function toggleTheme() {
    const nextTheme = theme === "light" ? "dark" : "light";
    setTheme(nextTheme);
    document.documentElement.dataset.theme = nextTheme;
    window.localStorage.setItem("alex-theme", nextTheme);
  }

  return (
    <div className={styles.page}>
      <header className={styles.nav}>
        <a className={styles.brand} href="#top" aria-label="Alexandru Luchiian, back to top">
          <span>AL</span>
          <small>Alexandru Luchiian</small>
        </a>
        <nav aria-label="Primary navigation">
          <a href="#work">Work</a>
          <a href="#citysense">CitySense</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
        </nav>
        <div className={styles.navActions}>
          <a
            className={styles.navLinkedin}
            href="https://www.linkedin.com/in/alexandru-luchiian/"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn <span aria-hidden="true">↗</span>
          </a>
          <button
            className={styles.themeToggle}
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} theme`}
          >
            <span aria-hidden="true">{theme === "light" ? "☾" : "☀"}</span>
          </button>
        </div>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroCopy}>
            <p className={styles.kicker}>PHD STUDENT / SMART CITIES / AIR QUALITY</p>
            <p className={styles.nameLabel}>Alexandru Luchiian</p>
            <h1>
              Cities for
              <span>people.</span>
            </h1>
            <p className={styles.heroText}>
              I design live environmental systems for healthier cities —
              connecting distributed sensors, air-quality data and local
              intelligence to help people make better decisions.
            </p>
            <div className={styles.heroActions}>
              <a className={styles.primaryButton} href="#work">
                Explore my work <span aria-hidden="true">↓</span>
              </a>
              <a
                className={styles.textLink}
                href="https://www.linkedin.com/in/alexandru-luchiian/"
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          <div className={styles.portrait} aria-label="Stylized smart city sensor network">
            <div className={styles.smartCity} aria-hidden="true">
              <div className={styles.citySky}>
                <span>LIVE SYSTEM</span>
                <b>CLUJ-NAPOCA</b>
              </div>
              <svg className={styles.cityNetwork} viewBox="0 0 520 430" role="presentation">
                <g className={styles.districtBlocks}>
                  <g className={styles.house}><rect x="42" y="92" width="62" height="38" rx="3" /><path d="M38 92 L73 58 L108 92 Z" /></g>
                  <g className={styles.house}><rect x="130" y="72" width="48" height="58" rx="3" /><path d="M124 72 L154 44 L184 72 Z" /></g>
                  <g className={styles.building}><rect x="190" y="55" width="34" height="75" rx="3" /><rect x="198" y="67" width="7" height="8" /><rect x="210" y="67" width="7" height="8" /></g>
                  <g className={styles.house}><rect x="246" y="96" width="66" height="34" rx="3" /><path d="M240 96 L279 64 L318 96 Z" /></g>
                  <g className={styles.building}><rect x="348" y="56" width="94" height="74" rx="3" /><rect x="358" y="68" width="10" height="12" /><rect x="378" y="68" width="10" height="12" /><rect x="398" y="68" width="10" height="12" /></g>
                  <g className={styles.house}><rect x="58" y="194" width="84" height="48" rx="3" /><path d="M52 194 L100 158 L148 194 Z" /></g>
                  <g className={styles.building}><rect x="178" y="170" width="62" height="72" rx="3" /><rect x="190" y="182" width="10" height="12" /><rect x="218" y="182" width="10" height="12" /></g>
                  <g className={styles.house}><rect x="268" y="188" width="98" height="54" rx="3" /><path d="M262 188 L317 148 L372 188 Z" /></g>
                  <g className={styles.building}><rect x="398" y="168" width="58" height="74" rx="3" /><rect x="408" y="180" width="9" height="11" /><rect x="437" y="180" width="9" height="11" /></g>
                  <g className={styles.house}><rect x="92" y="300" width="74" height="58" rx="3" /><path d="M86 300 L129 260 L172 300 Z" /></g>
                  <g className={styles.building}><rect x="190" y="286" width="112" height="72" rx="3" /><rect x="202" y="298" width="10" height="11" /><rect x="224" y="298" width="10" height="11" /><rect x="246" y="298" width="10" height="11" /></g>
                  <g className={styles.house}><rect x="328" y="286" width="78" height="72" rx="3" /><path d="M322 286 L367 250 L412 286 Z" /></g>
                </g>
                <g className={styles.cityRoads}>
                  <path d="M0 151 C110 151 132 151 520 151" />
                  <path d="M0 251 C125 251 160 251 520 251" />
                  <path d="M170 0 C170 88 170 124 170 430" />
                  <path d="M327 0 C327 92 327 176 327 430" />
                  <path d="M-20 350 C120 300 275 300 540 350" />
                </g>
                <g className={styles.dataLinks}>
                  <path d="M74 198 L198 198 L198 290 L358 290 L358 344" />
                  <path d="M178 90 L274 90 L274 204 L430 204" />
                  <path d="M128 330 L232 330 L232 198 L398 198" />
                </g>
                <g className={styles.sensorNodes}>
                  <circle className={styles.sensorGreen} cx="74" cy="198" r="7" />
                  <circle className={styles.sensorYellow} cx="178" cy="90" r="7" />
                  <circle className={styles.sensorGreen} cx="274" cy="204" r="7" />
                  <circle className={styles.sensorRed} cx="398" cy="198" r="7" />
                  <circle className={styles.sensorGreen} cx="128" cy="330" r="7" />
                  <circle className={styles.sensorYellow} cx="358" cy="290" r="7" />
                  <circle className={styles.sensorRed} cx="358" cy="344" r="7" />
                </g>
                <g className={styles.cityCars}>
                  <g className={styles.carOne}>
                    <rect x="145" y="143" width="22" height="11" rx="4" />
                    <rect x="150" y="139" width="12" height="7" rx="2" />
                    <circle cx="150" cy="155" r="3" /><circle cx="162" cy="155" r="3" />
                  </g>
                  <g className={styles.carTwo}>
                    <rect x="285" y="244" width="24" height="11" rx="4" />
                    <rect x="290" y="240" width="13" height="7" rx="2" />
                    <circle cx="291" cy="256" r="3" /><circle cx="304" cy="256" r="3" />
                  </g>
                  <g className={styles.carThree}>
                    <rect x="382" y="347" width="21" height="11" rx="4" />
                    <rect x="386" y="343" width="12" height="7" rx="2" />
                    <circle cx="387" cy="359" r="3" /><circle cx="399" cy="359" r="3" />
                  </g>
                </g>
              </svg>
              <div className={styles.cityStatus}>
                <span>AIR QUALITY</span>
                <strong>GOOD</strong>
                <small><i /> 250+ sensors</small>
              </div>
            </div>
            <div className={styles.locationTag}>
              <span className={styles.liveDot} />
              BUILDING FOR IMPACT
            </div>
          </div>
        </section>

        <section className={styles.stackSection} id="about">
          <div className={styles.sectionHeading}>
            <p>01 / FOCUS</p>
            <h2>From sensor<br />to system.</h2>
          </div>
          <div className={styles.stackGrid}>
            {stack.map(([number, title, tools]) => (
              <article className={styles.stackCard} key={title}>
                <span>LAYER_{number}</span>
                <h3>{title}</h3>
                <p>{tools}</p>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.workSection} id="work">
          <div className={styles.sectionHeading}>
            <p>02 / WORK</p>
            <h2>Selected direction</h2>
          </div>

          <div className={styles.workList}>
            <article className={styles.workCard}>
              <div className={styles.workMeta}>
                <p>INDUSTRY / MES</p>
                <span>01</span>
              </div>
              <div className={styles.workContent}>
                <h3>Manufacturing intelligence</h3>
                <p>
                  Developing and deploying MES/MOM solutions for advanced manufacturing,
                  including workflow digitalization, operator interfaces and C# business logic.
                  Recent work supports multi-site semiconductor operations.
                </p>
                <div className={styles.tags}>
                  <span>Critical Manufacturing</span>
                  <span>C#</span>
                  <span>Azure DevOps</span>
                </div>
              </div>
              <div className={styles.workVisual} aria-hidden="true">
                <div className={styles.orbitOne} />
                <div className={styles.orbitTwo} />
                <span>BUILD</span>
              </div>
            </article>

            <article className={styles.workCard}>
              <div className={styles.workMeta}>
                <p>SMART CITY / AIR QUALITY</p>
                <span>02</span>
              </div>
              <div className={styles.workContent}>
                <h3>Cluj CitySense</h3>
                <p>
                  The living map of Cluj: a local urban intelligence platform for
                  air quality, noise, temperature, humidity and UV, with neighborhood
                  scores and contextual recommendations for people moving through the city.
                </p>
                <div className={styles.tags}>
                  <span>CitySense</span>
                  <span>PM2.5</span>
                  <span>Smart cities</span>
                </div>
                <a
                  className={styles.caseLink}
                  href="https://cluj.citysense.ro/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View live platform <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className={styles.signalVisual} aria-hidden="true">
                <i /><i /><i /><i /><i /><i /><i /><i />
              </div>
            </article>
          </div>
        </section>

        <section className={styles.citySection} id="citysense">
          <div className={styles.cityHeading}>
            <p>02.1 / FEATURED PROJECT</p>
            <h2>Cluj<br /><em>CitySense</em></h2>
            <a
              href="https://cluj.citysense.ro/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Open live map ↗
            </a>
          </div>

          <div className={styles.cityDashboard}>
            <div className={styles.cityToolbar}>
              <span>CLUJ-NAPOCA</span>
              <span>LOCAL NETWORK / LIVE</span>
            </div>
            <div className={styles.cityMap}>
              <div className={styles.mapRoadA} />
              <div className={styles.mapRoadB} />
              <div className={styles.mapRoadC} />
              <div className={styles.mapRoadD} />
              <div className={styles.mapDistrict}>CENTRU</div>
              <span className={`${styles.mapSensor} ${styles.sensorOne}`}><b>PM2.5</b><small>GOOD</small></span>
              <span className={`${styles.mapSensor} ${styles.sensorTwo}`}><b>NOISE</b><small>54 dB</small></span>
              <span className={`${styles.mapSensor} ${styles.sensorThree}`}><b>UV</b><small>LOW</small></span>
              <span className={`${styles.mapSensor} ${styles.sensorFour}`}><b>AIR</b><small>LIVE</small></span>
            </div>
            <div className={styles.cityMetrics}>
              <div><span>URBAN SCORE</span><strong>GOOD</strong></div>
              <div><span>SENSOR NETWORK</span><strong>250+</strong></div>
              <div><span>PROFILES</span><strong>PEOPLE</strong></div>
            </div>
          </div>
        </section>

        <section className={styles.timelineSection} id="experience">
          <div className={styles.timelineHeading}>
            <p>03 / EXPERIENCE</p>
            <h2>Industry to<br /><em>environment.</em></h2>
          </div>
          <div className={styles.timelineList}>
            {experience.map((item, index) => (
              <article className={styles.timelineItem} key={`${item.company}-${item.period}`}>
                <span className={styles.timelineNumber}>{String(index + 1).padStart(2, "0")}</span>
                <div className={styles.timelineDate}>{item.period}</div>
                <div className={styles.timelineRole}>
                  <p>{item.company}</p>
                  <h3>{item.role}</h3>
                  <span>{item.detail}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.educationSection} id="education">
          <div className={styles.educationHeading}>
            <p>04 / FOUNDATION</p>
            <h2>Always<br /><em>learning.</em></h2>
          </div>
          <div className={styles.educationList}>
            {education.map((item) => (
              <article key={`${item.place}-${item.period}`}>
                <span>{item.period}</span>
                <div>
                  <h3>{item.course}</h3>
                  <p>{item.place}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={styles.outsideSection} id="outside">
          <div className={styles.outsideIntro}>
            <p>03 / OUTSIDE</p>
            <h2>Measure.<br />Share.</h2>
          </div>
          <div className={styles.interestGrid}>
            {interests.map(([number, title, description]) => (
              <article key={title}>
                <span>{number}</span>
                <h3>{title}</h3>
                <p>{description}</p>
              </article>
            ))}
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <p>Have a project or a good idea?</p>
        <a
          href="https://www.linkedin.com/in/alexandru-luchiian/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Let&apos;s connect <span aria-hidden="true">↗</span>
        </a>
        <small>© 2026 Alexandru Luchiian</small>
      </footer>
    </div>
  );
}
