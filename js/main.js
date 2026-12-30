'use strict';

const GITHUB_USER = 'uphill1';
const THEME_KEY = 'codyssey-portfolio-theme';
const HEADER_OFFSET = 60;
const BACK_TO_TOP_OFFSET = 300;
const REVEAL_THRESHOLD = 0.2;

const root = document.documentElement;
const systemTheme = window.matchMedia('(prefers-color-scheme: dark)');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const themeToggle = document.querySelector('#theme-toggle');
const themeIcon = themeToggle.querySelector('.theme-icon');
const header = document.querySelector('.site-header');
const menuToggle = document.querySelector('#menu-toggle');
const menu = document.querySelector('#site-menu');
const backToTop = document.querySelector('#back-to-top');

function readThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' || saved === 'light' ? saved : null;
  } catch {
    return null;
  }
}

let themePreference = readThemePreference();

function renderTheme() {
  const theme = themePreference ?? (systemTheme.matches ? 'dark' : 'light');
  root.dataset.theme = theme;
  themeToggle.setAttribute('aria-pressed', String(theme === 'dark'));
  themeIcon.textContent = theme === 'dark' ? '☀' : '☾';
}

themeToggle.addEventListener('click', () => {
  themePreference = root.dataset.theme === 'dark' ? 'light' : 'dark';
  renderTheme();
  try {
    localStorage.setItem(THEME_KEY, themePreference);
  } catch {
    // 저장소를 사용할 수 없어도 현재 페이지에서는 테마를 전환한다.
  }
});

systemTheme.addEventListener('change', renderTheme);
renderTheme();

function renderMenu(isOpen) {
  menu.classList.toggle('active', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? '메뉴 닫기' : '메뉴 열기');
}

menuToggle.addEventListener('click', () => renderMenu(!menu.classList.contains('active')));
document.querySelectorAll('.navigation a').forEach((link) => {
  link.addEventListener('click', () => renderMenu(false));
});

document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape' && menu.classList.contains('active')) {
    renderMenu(false);
    menuToggle.focus();
  }
});

window.matchMedia('(min-width: 768px)').addEventListener('change', () => renderMenu(false));

function renderScrollState() {
  header.classList.toggle('scrolled', window.scrollY >= HEADER_OFFSET);
  backToTop.hidden = window.scrollY < BACK_TO_TOP_OFFSET;
}

window.addEventListener('scroll', renderScrollState, { passive: true });
backToTop.addEventListener('click', () => {
  document.querySelector('.wordmark').focus({ preventScroll: true });
  window.scrollTo({ top: 0 });
});
renderScrollState();

if ('IntersectionObserver' in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(({ isIntersecting, target }) => {
      if (!isIntersecting) return;
      target.classList.remove('reveal-pending');
      target.classList.add('reveal-visible');
      revealObserver.unobserve(target);
    });
  }, { threshold: REVEAL_THRESHOLD });

  document.querySelectorAll('[data-reveal]').forEach((element) => {
    element.classList.add('reveal-pending');
    revealObserver.observe(element);
  });
}

const typingLine = document.querySelector('#typing-line');

if (!reducedMotion.matches) {
  const sentence = typingLine.textContent;
  let length = 0;
  typingLine.textContent = '';
  const timer = window.setInterval(() => {
    length += 1;
    typingLine.textContent = sentence.slice(0, length);
    if (length === sentence.length) window.clearInterval(timer);
  }, 55);
}

const projectState = document.querySelector('#project-state');
const projectStatus = document.querySelector('#project-status');
const projectGrid = document.querySelector('#project-grid');
const retryButton = document.querySelector('#project-retry');
const filters = document.querySelector('#project-filters');

const projects = {
  status: 'idle',
  repositories: [],
  language: '',
  rateLimited: false,
};

const htmlEntities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => htmlEntities[character]);
}

function repositoryCard({ name, description, language, stargazers_count: stars }) {
  const repositoryUrl = `https://github.com/${encodeURIComponent(GITHUB_USER)}/${encodeURIComponent(name)}`;

  return `
    <article class="project-card">
      <h3><a href="${escapeHtml(repositoryUrl)}">${escapeHtml(name)}<span aria-hidden="true">↗</span></a></h3>
      <p>${escapeHtml(description || '저장소 설명이 없습니다.')}</p>
      <div class="project-meta">
        <span class="repo-language">${escapeHtml(language || '언어 미지정')}</span>
        <span><span aria-hidden="true">★</span><span class="visually-hidden">별 </span> ${Number(stars) || 0}</span>
      </div>
    </article>`;
}

function renderFilters() {
  const languages = [...new Set(projects.repositories.map(({ language }) => language).filter(Boolean))]
    .sort((first, second) => first.localeCompare(second));
  filters.hidden = projects.status !== 'success' || languages.length === 0;

  if (filters.hidden) {
    filters.replaceChildren();
    return;
  }

  filters.innerHTML = ['', ...languages].map((language) => `
    <button type="button" class="button button-secondary filter-button" data-language="${escapeHtml(language)}"
      aria-pressed="${language === projects.language}">${escapeHtml(language || '전체')}</button>
  `).join('');
}

function renderProjects() {
  const { status, repositories, language, rateLimited } = projects;
  const visibleRepos = language ? repositories.filter((repo) => repo.language === language) : repositories;
  const showCards = status === 'success' && visibleRepos.length > 0;

  projectGrid.hidden = !showCards;
  projectGrid.setAttribute('aria-busy', String(status === 'loading'));
  projectGrid.innerHTML = showCards ? visibleRepos.map(repositoryCard).join('') : '';
  retryButton.hidden = status !== 'error';

  switch (status) {
    case 'loading':
      projectStatus.textContent = '프로젝트를 불러오는 중…';
      break;
    case 'error':
      projectStatus.textContent = rateLimited
        ? '프로젝트를 불러올 수 없습니다. GitHub 요청 한도에 도달했습니다. 잠시 후 다시 시도해 주세요.'
        : '프로젝트를 불러올 수 없습니다. 잠시 후 다시 시도해 주세요.';
      break;
    case 'success':
      projectStatus.textContent = showCards ? `프로젝트 ${visibleRepos.length}개` : '표시할 프로젝트가 없습니다.';
      break;
    default:
      projectStatus.textContent = '';
  }

  projectState.classList.toggle('visually-hidden', showCards);
}

async function loadProjects() {
  if (projects.status === 'loading') return;

  projects.status = 'loading';
  projects.language = '';
  projects.rateLimited = false;
  renderFilters();
  renderProjects();

  try {
    const repositories = [];
    const endpoint = new URL(`https://api.github.com/users/${encodeURIComponent(GITHUB_USER)}/repos`);
    endpoint.search = new URLSearchParams({ type: 'owner', sort: 'updated', per_page: '100' });
    let page = 1;
    let hasNextPage;

    do {
      endpoint.searchParams.set('page', String(page));
      const response = await fetch(endpoint, {
        headers: { Accept: 'application/vnd.github+json' },
        signal: AbortSignal.timeout(12000),
      });
      if (!response.ok) {
        projects.rateLimited = [403, 429].includes(response.status);
        throw new Error(`GitHub API: ${response.status}`);
      }

      const batch = await response.json();
      if (!Array.isArray(batch)) throw new Error('GitHub API returned an unexpected response');
      repositories.push(...batch);
      hasNextPage = response.headers.get('link')?.includes('rel="next"') ?? false;
      page += 1;
    } while (hasNextPage);

    projects.repositories = repositories;
    projects.status = 'success';
  } catch {
    projects.repositories = [];
    projects.status = 'error';
  }

  renderFilters();
  renderProjects();
}

filters.addEventListener('click', ({ target }) => {
  const button = target.closest('button[data-language]');
  if (!button) return;

  projects.language = button.dataset.language;
  filters.querySelectorAll('button').forEach((filter) => {
    filter.setAttribute('aria-pressed', String(filter.dataset.language === projects.language));
  });
  renderProjects();
});

retryButton.addEventListener('click', loadProjects);
loadProjects();

const form = document.querySelector('#contact-form');
const formStatus = document.querySelector('#form-status');
const formFields = [...form.querySelectorAll('input, textarea')];
const checkedFields = new Set();
const formErrors = {};

function validateField(field) {
  const value = field.value.trim();
  const label = field.labels[0].textContent;
  if (!value) return `${label} 항목을 입력해 주세요.`;

  if (field.type === 'email' && (field.validity.typeMismatch || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value))) {
    return '이메일 주소를 올바른 형식으로 입력해 주세요.';
  }

  return '';
}

function updateField(field) {
  formErrors[field.name] = validateField(field);
  const error = formErrors[field.name];
  field.setAttribute('aria-invalid', String(Boolean(error)));
  document.getElementById(field.getAttribute('aria-describedby')).textContent = error;
}

formFields.forEach((field) => {
  field.addEventListener('blur', () => {
    if (!field.value.trim() && !checkedFields.has(field)) return;
    checkedFields.add(field);
    updateField(field);
  });
  field.addEventListener('input', () => {
    formStatus.textContent = '';
    if (checkedFields.has(field)) updateField(field);
  });
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.textContent = '';
  formFields.forEach((field) => {
    checkedFields.add(field);
    updateField(field);
  });

  const firstInvalidField = formFields.find(({ name }) => formErrors[name]);
  if (firstInvalidField) {
    firstInvalidField.focus();
    return;
  }

  form.reset();
  checkedFields.clear();
  formFields.forEach((field) => field.removeAttribute('aria-invalid'));
  formStatus.textContent = '입력하신 내용을 확인했습니다. 문의는 전송되지 않았습니다.';
});

form.noValidate = true;
form.querySelector('button[type="submit"]').disabled = false;
