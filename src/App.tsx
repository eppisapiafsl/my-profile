import { useCallback, useState } from '@lynx-js/react';

import resumePdf from './assets/Resumen2026.pdf';
import { i18n } from './localization/i18n.js';
import type { Locale, TranslationCatalog } from './localization/types.js';

import './App.css';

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

const formatNumber = (value: number, locale: Locale) =>
  String(value).replace(/\B(?=(\d{3})+(?!\d))/g, locale === 'es' ? '.' : ',');

export function App() {
  const [lightTheme, setLightTheme] = useState(false);
  const [locale, setLocale] = useState<Locale>('en');
  const t = (key: string) => i18n.t(key);
  const translateObject = <T,>(key: string) =>
    i18n.t(key, { returnObjects: true }) as T;
  const heroSkills =
    translateObject<TranslationCatalog['hero']['skills']>('hero.skills');

  const toggleTheme = useCallback(() => {
    'background only';
    setLightTheme((currentTheme) => !currentTheme);
  }, []);

  const scrollToSection = useCallback((sectionId: string) => {
    'background only';
    lynx
      .createSelectorQuery()
      .select(`#${sectionId}`)
      .invoke({
        method: 'scrollIntoView',
        params: {
          scrollIntoViewOptions: {
            block: 'start',
            behavior: 'smooth',
          },
        },
      })
      .exec();
  }, []);

  const toggleLocale = useCallback(async () => {
    'background only';
    const nextLocale: Locale = locale === 'en' ? 'es' : 'en';
    await i18n.changeLanguage(nextLocale);
    setLocale(nextLocale);
  }, [locale]);

  return (
    <scroll-view className="page-scroll" scroll-y>
      <view
        className={`site-shell ${lightTheme ? 'theme-light' : 'theme-dark'}`}
      >
        <view className="topbar">
          <view className="wordmark">
            <text className="wordmark-mark">EP</text>
            <text className="wordmark-name">Eduardo Pisapia</text>
          </view>
          <view className="topbar-nav">
            <view
              className="topbar-nav-item"
              bindtap={() => scrollToSection('impact')}
            >
              <a className="topbar-nav-link" href="#impact">
                <text>{t('navigation.impact')}</text>
              </a>
            </view>
            <view
              className="topbar-nav-item"
              bindtap={() => scrollToSection('experience')}
            >
              <a className="topbar-nav-link" href="#experience">
                <text>{t('navigation.experience')}</text>
              </a>
            </view>
            <view
              className="topbar-nav-item"
              bindtap={() => scrollToSection('focus-areas')}
            >
              <a className="topbar-nav-link" href="#focus-areas">
                <text>{t('navigation.focusAreas')}</text>
              </a>
            </view>
            <view
              className="topbar-nav-item"
              bindtap={() => scrollToSection('writing')}
            >
              <a className="topbar-nav-link" href="#writing">
                <text>{t('navigation.writing')}</text>
              </a>
            </view>
            <a className="topbar-nav-link" href="#contact">
              <text>{t('navigation.contact')}</text>
            </a>
          </view>
          <view
            className="locale-toggle"
            bindtap={toggleLocale}
            aria-label={
              locale === 'en'
                ? t('controls.switchToSpanish')
                : t('controls.switchToEnglish')
            }
          >
            <text className="locale-current">{locale.toUpperCase()}</text>
            <text className="locale-separator">/</text>
            <text className="locale-next">{locale === 'en' ? 'ES' : 'EN'}</text>
          </view>
          <view
            className="theme-toggle"
            bindtap={toggleTheme}
            aria-label={`${t('controls.theme')}: ${lightTheme ? t('controls.darkTheme') : t('controls.lightTheme')}`}
          >
            <text className="theme-toggle-text">
              {lightTheme
                ? `◐  ${t('controls.darkTheme')}`
                : `◑  ${t('controls.lightTheme')}`}
            </text>
          </view>
        </view>

        <view className="hero">
          <view className="hero-copy">
            <text className="eyebrow">{t('hero.eyebrow')}</text>
            <text className="hero-title">
              {t('hero.titleLineOne')}
              {'\n'}
              <text className="hero-title-accent">
                {t('hero.titleLineTwo')}
              </text>
            </text>
            <text className="hero-intro">{t('hero.introduction')}</text>
            <view className="hero-availability">
              <view className="status-dot" />
              <text className="hero-availability-text">
                {t('hero.availability')}
              </text>
              <a
                className="hero-resume-button"
                href={resumePdf}
                download="Resumen2026.pdf"
                aria-label={t('hero.downloadResume')}
              >
                <svg
                  className="hero-resume-icon"
                  content={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M12 3v11m0 0 4-4m-4 4-4-4M5 17v3h14v-3" stroke="#211A08" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
                />
                <text className="hero-resume-label">{t('hero.resumeLabel')}</text>
              </a>
            </view>

   
            <view className="hero-social-links">
                            <a
              className="hero-email-link"
              href="mailto:eppisapia@gmail.com"
              aria-label={`${t('hero.emailCta')}: eppisapia@gmail.com`}
            >
              <svg
                className="hero-email-icon"
                content={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none"><path d="M4 8v17" stroke="#4285F4" stroke-width="4" stroke-linecap="round"/><path d="m4 8 12 10L28 8" stroke="#EA4335" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M28 8v17" stroke="#34A853" stroke-width="4" stroke-linecap="round"/><path d="M4 25h24" stroke="#FBBC04" stroke-width="4" stroke-linecap="round"/></svg>`}
              />
              <text className="hero-email-link-text">eppisapia@gmail.com</text>
            </a>
              <a
                className="hero-secondary-link hero-icon-link"
                href="tel:+17868490106"
                aria-label={`${t('hero.phoneLabel')}: +1 (786) 849-0106`}
              >
                <svg
                  className="hero-social-icon hero-phone-icon"
                  content={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none"><path d="M7.1 3.8h2.6l1.2 4-1.8 1.5a14 14 0 0 0 5.6 5.6l1.5-1.8 4 1.2v2.6a2 2 0 0 1-2.2 2A16 16 0 0 1 5.1 6a2 2 0 0 1 2-2.2Z" stroke="#20262A" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`}
                />
                <text>+1 (786) 849-0106</text>
              </a>
              <a
                className="hero-secondary-link hero-icon-link"
                href="https://www.linkedin.com/in/eduardo-pisapia-423912138"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.linkedinLabel')}
              >
                <svg
                  className="hero-social-icon hero-linkedin-icon"
                  content={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path fill="#0A66C2" d="M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z"/><path fill="#fff" d="M6.2 9.2h2.6v8.6H6.2V9.2Zm1.3-4.1a1.5 1.5 0 1 1 0 3 1.5 1.5 0 0 1 0-3Zm3 4.1H13v1.2c.4-.7 1.2-1.5 2.8-1.5 2.7 0 3.2 1.8 3.2 4v4.9h-2.6v-4.4c0-1.1 0-2.1-1.4-2.1s-1.6 1-1.6 2.1v4.4h-2.6V9.2Z"/></svg>`}
                />
                <text>LinkedIn ↗</text>
              </a>
              <a
                className="hero-secondary-link hero-icon-link"
                href="https://github.com/eppisapiafsl"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t('hero.githubLabel')}
              >
                <svg
                  className="hero-social-icon hero-github-icon"
                  content={`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="8" fill="#fff"/><path fill="#20262A" d="M16 5a11 11 0 0 0-3.5 21.4c.55.1.75-.25.75-.53v-1.84c-3.07.67-3.72-1.3-3.72-1.3-.5-1.27-1.23-1.61-1.23-1.61-1-.69.08-.68.08-.68 1.1.08 1.68 1.12 1.68 1.12.98 1.67 2.57 1.19 3.2.91.1-.71.38-1.2.7-1.48-2.45-.28-5.02-1.23-5.02-5.47 0-1.21.43-2.2 1.13-2.97-.11-.28-.5-1.41.1-2.94 0 0 .92-.3 3.02 1.13a10.5 10.5 0 0 1 5.5 0c2.1-1.43 3.02-1.13 3.02-1.13.6 1.53.22 2.66.11 2.94.71.77 1.13 1.76 1.13 2.97 0 4.25-2.57 5.18-5.03 5.45.4.34.75 1.02.75 2.06v3.06c0 .29.2.64.76.53A11 11 0 0 0 16 5Z"/></svg>`}
                />
                <text>GitHub ↗</text>
              </a>
            </view>
         
          </view>
          <view
            className="hero-capabilities"
            aria-label={t('hero.illustrationLabel')}
          >
            <view className="capabilities-heading">
              <text className="capabilities-title">
                {t('hero.illustrationCaption')}
              </text>
              <text className="capabilities-count">{t('hero.skillCount')}</text>
            </view>
            <view className="capability-list">
              {heroSkills.map((skill) => (
                <view className="capability-row" key={skill.label}>
                  <view className="capability-copy">
                    <text className="capability-label">{skill.label}</text>
                    <text className="capability-detail">{skill.detail}</text>
                  </view>
                </view>
              ))}
            </view>
          </view>
        </view>

        <view className="signal-strip impact-showcase" id="impact">
          <text className="signal-label">{t('impact.heading')}</text>
          <view className="project-grid">
            {translateObject<TranslationCatalog['impact']['projects']>(
              'impact.projects',
            ).map((project, index) => (
              <view className="project-card" key={project.name}>
                <text className="project-index">0{index + 1}</text>
                <text className="project-name">{project.name}</text>
                <text className="project-description">
                  {project.description}
                </text>
              </view>
            ))}
          </view>
        </view>

        <view className="work-section" id="experience">
          <view className="section work-heading">
            <view>
              <text className="section-kicker">{t('experience.kicker')}</text>
              <text className="section-title">{t('experience.title')}</text>
            </view>
            <text className="section-aside">{t('experience.aside')}</text>
          </view>
          {translateObject<TranslationCatalog['experience']['entries']>(
            'experience.entries',
          ).map((item, index) => (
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

        <view className="section about-section">
          <view className="section-heading">
            <text className="section-kicker">{t('about.kicker')}</text>
            <text className="section-title">{t('about.title')}</text>
          </view>
          <view className="about-copy">
            <text className="body-copy">{t('about.paragraphOne')}</text>
            <text className="body-copy">{t('about.paragraphTwo')}</text>
            <view className="principles">
              {translateObject<TranslationCatalog['about']['principles']>(
                'about.principles',
              ).map((principle) => (
                <text className="principle" key={principle}>
                  {principle}
                </text>
              ))}
            </view>
          </view>
        </view>

        <view className="section toolkit-section" id="focus-areas">
          <view className="section-heading">
            <text className="section-kicker">{t('toolkit.kicker')}</text>
            <text className="section-title">{t('toolkit.title')}</text>
          </view>
          <view className="tool-groups">
            {translateObject<TranslationCatalog['toolkit']['groups']>(
              'toolkit.groups',
            ).map((group) => (
              <view className="tool-group" key={group.label}>
                <text className="tool-label">{group.label}</text>
                <text className="tool-list">{group.items}</text>
              </view>
            ))}
          </view>
        </view>

        <view className="github-section">
          <view className="section github-layout">
            <view className="github-summary">
              <text className="section-kicker">{t('github.kicker')}</text>
              <text className="section-title">{t('github.title')}</text>
              <text className="github-total">
                {formatNumber(githubContributionTotal, locale)}
              </text>
              <text className="github-total-label">
                {t('github.totalLabel')}
              </text>
              <text className="github-definition-note">
                {t('github.definition')}
              </text>
              <text className="github-source-note">
                {t('github.accountNote')}
              </text>
              <view className="github-profile-links">
                <a
                  className="github-profile-link"
                  href="https://github.com/eppisapiafsl"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('github.mainAccountLabel')}
                >
                  <text className="github-profile-link-text">
                    {t('github.mainAccount')}
                  </text>
                </a>
                <a
                  className="github-profile-link"
                  href="https://github.com/eppisapia-legacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t('github.legacyAccountLabel')}
                >
                  <text className="github-profile-link-text">
                    {t('github.legacyAccount')}
                  </text>
                </a>
              </view>
            </view>
            <view className="github-chart" aria-label={t('github.chartLabel')}>
              {githubActivity.map((year) => (
                <view
                  className="github-year-row"
                  key={year.year}
                  aria-label={`${year.year}: ${formatNumber(year.contributions, locale)} ${t('github.contributionsWord')}`}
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
                    {formatNumber(year.contributions, locale)}
                  </text>
                  <view className="github-row-tooltip">
                    <text className="github-tooltip-heading">
                      {year.year} · {formatNumber(year.contributions, locale)}{' '}
                      {t('github.tooltipTotal')}
                    </text>
                    <text className="github-tooltip-copy">
                      {t('github.tooltipDefinition')}
                    </text>
                    <text className="github-tooltip-copy">
                      {t('github.tooltipCategories')}
                    </text>
                    <text className="github-tooltip-note">
                      {t('github.tooltipLimitation')}
                    </text>
                  </view>
                </view>
              ))}
              <text className="github-visibility-note">
                {t('github.visibilityNote')}
              </text>
              <text className="github-snapshot-note">
                {t('github.snapshotNote')}
              </text>
            </view>
          </view>
        </view>

        <view className="writing-section" id="writing">
          <view className="section writing-heading">
            <view>
              <text className="section-kicker">{t('writing.kicker')}</text>
              <text className="section-title">{t('writing.title')}</text>
              <text className="writing-intro">{t('writing.introduction')}</text>
            </view>
            <text className="writing-count">{t('writing.count')}</text>
          </view>
          <view className="article-list">
            {translateObject<TranslationCatalog['writing']['articles']>(
              'writing.articles',
            ).map((article, index) => (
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

        <view className="contact-section" id="contact">
          <text className="section-kicker contact-kicker">
            {t('contact.kicker')}
          </text>
          <text className="contact-title">{t('contact.title')}</text>
          <text className="contact-copy">{t('contact.introduction')}</text>
          <view className="contact-details">
            <text className="contact-email" text-selection>
              eppisapia@gmail.com
            </text>
            <a
              className="contact-link"
              href="https://www.linkedin.com/in/eduardo-pisapia-423912138"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('contact.linkedinLabel')}
            >
              <text className="contact-social">LinkedIn ↗</text>
            </a>
            <a
              className="contact-link"
              href="https://github.com/eppisapiafsl"
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('contact.githubLabel')}
            >
              <text className="contact-social">GitHub ↗</text>
            </a>
          </view>
          <view className="footer-line">
            <text className="footer-name">Eduardo Pisapia</text>
            <text className="footer-note">{t('contact.footer')}</text>
          </view>
        </view>
      </view>
    </scroll-view>
  );
}
