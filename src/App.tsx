import { useCallback, useState } from '@lynx-js/react';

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

  const toggleTheme = useCallback(() => {
    'background only';
    setLightTheme((currentTheme) => !currentTheme);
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
          <view className="topbar-note">
            <view className="status-dot" />
            <text className="topbar-note-text">{t('topbar.descriptor')}</text>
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
            <view className="hero-actions">
              <text className="hero-email" text-selection>
                eppisapia@gmail.com ↗
              </text>
              <text className="hero-link">{t('hero.scrollLink')}</text>
            </view>
          </view>
          <view className="hero-art" aria-label={t('hero.illustrationLabel')}>
            <view className="art-orbit orbit-one" />
            <view className="art-orbit orbit-two" />
            <view className="art-core">
              <text className="art-core-text">EP</text>
            </view>
            <view className="art-node node-one" />
            <view className="art-node node-two" />
            <view className="art-node node-three" />
            <text className="art-caption">{t('hero.illustrationCaption')}</text>
            <text className="art-index">01 / 04</text>
          </view>
        </view>

        <view className="signal-strip">
          <text className="signal-label">{t('impact.heading')}</text>
          <view className="stat-grid">
            {translateObject<TranslationCatalog['impact']['stats']>(
              'impact.stats',
            ).map((stat) => (
              <view className="stat" key={stat.label}>
                <text className="stat-value">{stat.value}</text>
                <text className="stat-label">{stat.label}</text>
              </view>
            ))}
          </view>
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

        <view className="work-section">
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

        <view className="section toolkit-section">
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

        <view className="writing-section">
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

        <view className="contact-section">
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
