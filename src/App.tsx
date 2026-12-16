import { useCallback, useState } from '@lynx-js/react';

import './App.css';

const impactStats = [
  { value: '1M+', label: 'people supported' },
  { value: '99.95%', label: 'crash-free sessions' },
  { value: '40%', label: 'faster build cycles' },
  { value: '100+', label: 'engineers enabled' },
];

const githubActivity = [
  { year: '2026', contributions: 39 },
  { year: '2025', contributions: 1741 },
  { year: '2024', contributions: 1567 },
  { year: '2023', contributions: 2707 },
  { year: '2022', contributions: 1706 },
  { year: '2021', contributions: 416 },
];

const githubContributionTotal = githubActivity.reduce(
  (total, year) => total + year.contributions,
  0,
);
const highestYearlyContributionCount = Math.max(
  ...githubActivity.map((year) => year.contributions),
);

const experience = [
  {
    period: '2026 — NOW',
    company: 'Independent',
    role: 'Senior Software Engineer · Full Stack & Mobile',
    detail:
      'Partnering with teams to design and deliver web, mobile, and backend solutions, from architecture and implementation through integration and release.',
    outcome: 'Product delivery & mobile operations',
  },
  {
    period: '2021 — 2025',
    company: 'Hinge Health',
    role: 'Senior Software Engineer · Mobile Platform',
    detail:
      'Co-founded Mobile Operations and Developer Experience, shaping the systems, standards, and workflows behind a 100+ contributor mobile organization.',
    outcome: 'Startup: 1–2 min → ~10 sec · Merge time: −60%',
  },
  {
    period: '2020 — 2021',
    company: 'BITA',
    role: 'Full Stack Software Engineer',
    detail:
      'Built event-driven financial data services and real-time investment index experiences, from RabbitMQ pipelines to market visualization dashboards.',
    outcome: 'Real-time market data & analytics',
  },
  {
    period: '2016 — 2020',
    company: 'Product teams in fintech & social',
    role: 'Senior Software Engineer',
    detail:
      'Shipped mobile products across healthcare, social, and banking, including a peer-to-peer payment app built for millions of customers.',
    outcome: 'Mobile products built for scale',
  },
];

const articles = [
  {
    category: 'MOBILE OPERATIONS',
    title: 'A release process people can trust',
    summary:
      'A field guide to release ownership, predictable CI, and the small operational habits that make mobile delivery calmer.',
    status: 'IN THE WORKS',
  },
  {
    category: 'PLATFORM ENGINEERING',
    title: 'What changes when a mobile team grows past 100 engineers?',
    summary:
      'The platform decisions, release habits, and shared ownership that help a mobile organization scale without slowing down.',
    status: 'PLANNED',
  },
  {
    category: 'PERFORMANCE',
    title: 'From a two-minute startup to ten seconds',
    summary:
      'A practical look at profiling startup paths, finding architectural bottlenecks, and improving the first moment of an app.',
    status: 'PLANNED',
  },
  {
    category: 'ENGINEERING CULTURE',
    title: 'Developer experience is a product with engineers as its users',
    summary:
      'How thoughtful tooling, CI, and clear defaults can make quality the easiest path for a growing team.',
    status: 'PLANNED',
  },
];

export function App() {
  const [warmTheme, setWarmTheme] = useState(false);

  const toggleTheme = useCallback(() => {
    'background only';
    setWarmTheme((currentTheme) => !currentTheme);
  }, []);

  return (
    <scroll-view className="page-scroll" scroll-y>
      <view className={`site-shell ${warmTheme ? 'theme-warm' : 'theme-dark'}`}>
        <view className="topbar">
          <view className="wordmark">
            <text className="wordmark-mark">EP</text>
            <text className="wordmark-name">Eduardo Pisapia</text>
          </view>
          <view className="topbar-note">
            <view className="status-dot" />
            <text className="topbar-note-text">
              MOBILE PLATFORM ENGINEERING
            </text>
          </view>
          <view className="theme-toggle" bindtap={toggleTheme}>
            <text className="theme-toggle-text">
              {warmTheme ? '◐  Warm' : '◑  Dark'}
            </text>
          </view>
        </view>

        <view className="hero">
          <view className="hero-copy">
            <text className="eyebrow">
              SOFTWARE ENGINEER · PLATFORM BUILDER
            </text>
            <text className="hero-title">
              I make mobile teams{'\n'}
              <text className="hero-title-accent">move with confidence.</text>
            </text>
            <text className="hero-intro">
              I’m Eduardo, a software engineer with 10+ years building mobile
              platforms, developer experiences, and reliable products for
              millions of people.
            </text>
            <view className="hero-actions">
              <text className="hero-email" text-selection>
                eppisapia@gmail.com ↗
              </text>
              <text className="hero-link">Scroll to explore ↓</text>
            </view>
          </view>
          <view
            className="hero-art"
            aria-label="Abstract illustration of a growing platform"
          >
            <view className="art-orbit orbit-one" />
            <view className="art-orbit orbit-two" />
            <view className="art-core">
              <text className="art-core-text">EP</text>
            </view>
            <view className="art-node node-one" />
            <view className="art-node node-two" />
            <view className="art-node node-three" />
            <text className="art-caption">SYSTEMS THAT SCALE</text>
            <text className="art-index">01 / 04</text>
          </view>
        </view>

        <view className="signal-strip">
          <text className="signal-label">A DECADE OF BUILDING</text>
          <view className="stat-grid">
            {impactStats.map((stat) => (
              <view className="stat" key={stat.label}>
                <text className="stat-value">{stat.value}</text>
                <text className="stat-label">{stat.label}</text>
              </view>
            ))}
          </view>
        </view>

        <view className="section about-section">
          <view className="section-heading">
            <text className="section-kicker">01 — A LITTLE ABOUT ME</text>
            <text className="section-title">
              Good platforms make great work feel easier.
            </text>
          </view>
          <view className="about-copy">
            <text className="body-copy">
              I work where product engineering meets the systems that help teams
              ship. My career has taken me from secure banking and real-time
              financial platforms to digital healthcare at a million-user scale.
            </text>
            <text className="body-copy">
              At Hinge Health, I helped grow mobile operations and developer
              experience across a 100+ engineer ecosystem. I care about
              architecture that lasts, releases people can trust, and tools that
              give engineers more room to do their best work.
            </text>
            <view className="principles">
              <text className="principle">
                01 Build for the people using it
              </text>
              <text className="principle">02 Make quality the default</text>
              <text className="principle">03 Improve the whole system</text>
            </view>
          </view>
        </view>

        <view className="work-section">
          <view className="section work-heading">
            <view>
              <text className="section-kicker">02 — SELECTED EXPERIENCE</text>
              <text className="section-title">A few chapters so far.</text>
            </view>
            <text className="section-aside">Platform · Mobile · Fintech</text>
          </view>
          {experience.map((item, index) => (
            <view className="experience-row" key={item.company}>
              <text className="experience-index">0{index + 1}</text>
              <text className="experience-period">{item.period}</text>
              <view className="experience-main">
                <text className="experience-company">{item.company}</text>
                <text className="experience-role">{item.role}</text>
                <text className="experience-detail">{item.detail}</text>
              </view>
              <view className="experience-outcome">
                <text className="outcome-mark">↗</text>
                <text className="outcome-text">{item.outcome}</text>
              </view>
            </view>
          ))}
        </view>

        <view className="github-section">
          <view className="section github-layout">
            <view className="github-summary">
              <text className="section-kicker">03 — OPEN SOURCE ACTIVITY</text>
              <text className="section-title">A six-year trail.</text>
              <text className="github-total">
                {githubContributionTotal.toLocaleString()}
              </text>
              <text className="github-total-label">
                GitHub profile contributions · 2021–2026
              </text>
              <text className="github-definition-note">
                Each bar is the year’s total contribution events, not just
                commits. Hover a bar for details.
              </text>
              <text className="github-source-note">
                Annual totals combine eppisapiafsl and eppisapia-legacy where
                both have activity. The 2021 total includes one contribution
                from the legacy account. 2026 is year to date.
              </text>
              <view className="github-profile-links">
                <a
                  className="github-profile-link"
                  href="https://github.com/eppisapiafsl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View main GitHub profile (opens in a new tab)"
                >
                  <text className="github-profile-link-text">
                    Main account ↗
                  </text>
                </a>
                <a
                  className="github-profile-link"
                  href="https://github.com/eppisapia-legacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View legacy GitHub profile (opens in a new tab)"
                >
                  <text className="github-profile-link-text">
                    Legacy account ↗
                  </text>
                </a>
              </view>
            </view>
            <view
              className="github-chart"
              aria-label="Yearly GitHub contribution totals, 2026 through 2021"
            >
              {githubActivity.map((year) => (
                <view
                  className="github-year-row"
                  key={year.year}
                  aria-label={`${year.year}: ${year.contributions.toLocaleString()} total GitHub contributions`}
                >
                  <text className="github-year">{year.year}</text>
                  <view className="github-track">
                    <view
                      className="github-fill"
                      style={{
                        width: `${(year.contributions / highestYearlyContributionCount) * 100}%`,
                      }}
                    />
                  </view>
                  <text className="github-count">
                    {year.contributions.toLocaleString()}
                  </text>
                  <view className="github-row-tooltip">
                    <text className="github-tooltip-heading">
                      {year.year} · {year.contributions.toLocaleString()}{' '}
                      contributions
                    </text>
                    <text className="github-tooltip-copy">
                      This is the annual GitHub contribution-calendar total, not
                      a commit count.
                    </text>
                    <text className="github-tooltip-copy">
                      GitHub can count commits, pull requests, issues, reviews,
                      and repository creation or forks.
                    </text>
                    <text className="github-tooltip-note">
                      This snapshot provides the total, not separate counts by
                      category.
                    </text>
                  </view>
                </view>
              ))}
              <text className="github-visibility-note">
                These are GitHub contribution counts. Blank stretches can
                reflect work in private GitLab repositories; those reports
                aren’t publicly available and are outside my control.
              </text>
              <text className="github-snapshot-note">
                Snapshot retrieved December 16, 2026 · 2026 is year to date
              </text>
            </view>
          </view>
        </view>

        <view className="section toolkit-section">
          <view className="section-heading">
            <text className="section-kicker">04 — MY TOOLKIT</text>
            <text className="section-title">The right tool for the layer.</text>
          </view>
          <view className="tool-groups">
            <view className="tool-group">
              <text className="tool-label">MOBILE & PRODUCT</text>
              <text className="tool-list">
                React Native · Expo · TypeScript · React
              </text>
            </view>
            <view className="tool-group">
              <text className="tool-label">PLATFORM & DELIVERY</text>
              <text className="tool-list">
                CI/CD · Fastlane · GitHub Actions · Developer Experience
              </text>
            </view>
            <view className="tool-group">
              <text className="tool-label">BACKEND & DATA</text>
              <text className="tool-list">
                Node.js · NestJS · GraphQL · PostgreSQL · RabbitMQ
              </text>
            </view>
            <view className="tool-group">
              <text className="tool-label">QUALITY & INSIGHT</text>
              <text className="tool-list">
                Jest · Detox · Sentry · Mixpanel · Performance
              </text>
            </view>
          </view>
        </view>

        <view className="writing-section">
          <view className="section writing-heading">
            <view>
              <text className="section-kicker">05 — NOTES FROM THE FIELD</text>
              <text className="section-title">Writing in progress.</text>
              <text className="writing-intro">
                Ideas I’m shaping into practical guides for the engineering
                community.
              </text>
            </view>
            <text className="writing-count">01—03 / 2026</text>
          </view>
          <view className="article-list">
            {articles.map((article, index) => (
              <view className="article-card" key={article.title}>
                <view className="article-meta">
                  <text className="article-category">{article.category}</text>
                  <text className="article-number">0{index + 1}</text>
                </view>
                <text className="article-title">{article.title}</text>
                <text className="article-summary">{article.summary}</text>
                <text className="article-status">{article.status}</text>
              </view>
            ))}
          </view>
        </view>

        <view className="contact-section">
          <text className="section-kicker contact-kicker">
            HAVE A GOOD PROBLEM TO SOLVE?
          </text>
          <text className="contact-title">
            Let’s build something that lasts.
          </text>
          <text className="contact-copy">
            Open to thoughtful conversations about mobile platforms, developer
            experience, and engineering leadership.
          </text>
          <view className="contact-details">
            <text className="contact-email" text-selection>
              eppisapia@gmail.com
            </text>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/eduardo-pisapia-423912138"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile (opens in a new tab)"
            >
              <text className="contact-social">LinkedIn ↗</text>
            </a>
            <a
              className="contact-link"
              href="https://github.com/eppisapiafsl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile (opens in a new tab)"
            >
              <text className="contact-social">GitHub ↗</text>
            </a>
          </view>
          <view className="footer-line">
            <text className="footer-name">Eduardo Pisapia</text>
            <text className="footer-note">Designed with care · 2026</text>
          </view>
        </view>
      </view>
    </scroll-view>
  );
}
