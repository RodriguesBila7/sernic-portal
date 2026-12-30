import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { SedeBanner } from './components/SedeBanner';
import { ThemeBanner } from './components/ThemeBanner';
import { ContactosSection } from './components/sections/ContactosSection';
import { DenunciaSection } from './components/sections/DenunciaSection';
import { DireccoesSection } from './components/sections/DireccoesSection';
import { InicioSection } from './components/sections/InicioSection';
import { InvestigacaoSection } from './components/sections/InvestigacaoSection';
import { LegislacaoSection } from './components/sections/LegislacaoSection';
import { NoticiasSection } from './components/sections/NoticiasSection';
import { ProcuradosSection } from './components/sections/ProcuradosSection';
import { SobreSection } from './components/sections/SobreSection';
import {
  FALLBACK_DIRECCOES,
  FALLBACK_LEGISLACAO,
  FALLBACK_NOTICIAS,
  FALLBACK_PISTAS,
  FALLBACK_PROCURADOS,
  FALLBACK_PROVINCIAS,
} from './data/fallback';
import { UI_COPY, type Lang, type ThemeMode } from './data/i18n';
import { isSectionId, SECTIONS, type SectionId } from './data/sections';
import { playTone, setSoundEnabled } from './lib/audio';
import { isSupabaseConfigured, supabase } from './lib/supabase';
import type {
  Direccao,
  Legislacao,
  Noticia,
  PistaInvestigacao,
  Procurado,
  Provincia,
} from './types/database';

function getSectionFromHash(): SectionId {
  const raw = window.location.hash.replace(/^#/, '');
  return isSectionId(raw) ? raw : 'inicio';
}

function getInitialTheme(): ThemeMode {
  try {
    const saved = window.localStorage.getItem('sernic_theme');
    if (saved === 'dark' || saved === 'light') return saved;
  } catch {
    // ignore storage errors
  }
  return 'light';
}

function getInitialLang(): Lang {
  try {
    const saved = window.localStorage.getItem('sernic_lang');
    if (saved === 'pt' || saved === 'en') return saved;
  } catch {
    // ignore storage errors
  }
  return 'pt';
}

export function App() {
  const mainRef = useRef<HTMLElement>(null);
  const [activeSection, setActiveSection] = useState<SectionId>(() => getSectionFromHash());
  const [soundOn, setSoundOn] = useState(true);
  const [theme, setTheme] = useState<ThemeMode>(() => getInitialTheme());
  const [lang, setLang] = useState<Lang>(() => getInitialLang());

  const [provincias, setProvincias] = useState<Provincia[]>(FALLBACK_PROVINCIAS);
  const [direccoes, setDireccoes] = useState<Direccao[]>(FALLBACK_DIRECCOES);
  const [procurados, setProcurados] = useState<Procurado[]>(FALLBACK_PROCURADOS);
  const [pistas, setPistas] = useState<PistaInvestigacao[]>(FALLBACK_PISTAS);
  const [noticias, setNoticias] = useState<Noticia[]>(FALLBACK_NOTICIAS);
  const [legislacao, setLegislacao] = useState<Legislacao[]>(FALLBACK_LEGISLACAO);

  // Persist & apply theme mode on <html>
  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('sernic_theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Persist & apply language on <html>
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem('sernic_lang', lang);
    } catch {
      // ignore storage errors
    }
  }, [lang]);

  // Sync live data from Supabase PostgreSQL
  useEffect(() => {
    if (!isSupabaseConfigured || !supabase) return;
    let cancelled = false;
    const client = supabase;

    async function loadData() {
      const [provRes, dirRes, procRes, pistaRes, notRes, legRes] = await Promise.all([
        client.from('provincias').select('*').order('ordem', { ascending: true }),
        client.from('direccoes').select('*').eq('ativo', true),
        client
          .from('procurados')
          .select('*, provincias(nome)')
          .eq('publicado', true)
          .order('created_at', { ascending: false }),
        client
          .from('pistas_investigacao')
          .select('*')
          .eq('ativo', true)
          .order('numero', { ascending: true }),
        client
          .from('noticias')
          .select('*')
          .eq('publicado', true)
          .order('publicado_em', { ascending: false }),
        client
          .from('legislacao')
          .select('*')
          .eq('publicado', true)
          .order('ordem', { ascending: true }),
      ]);

      if (cancelled) return;

      if (!provRes.error && provRes.data?.length) {
        setProvincias(provRes.data);
        if (!dirRes.error && dirRes.data?.length) {
          const orderMap = new Map(provRes.data.map((p) => [p.id, p.ordem]));
          setDireccoes(
            [...dirRes.data].sort(
              (a, b) => (orderMap.get(a.provincia_id) ?? 99) - (orderMap.get(b.provincia_id) ?? 99)
            )
          );
        }
      } else if (!dirRes.error && dirRes.data?.length) {
        setDireccoes(dirRes.data);
      }

      if (!procRes.error && procRes.data) {
        const mapped: Procurado[] = procRes.data.map((row) => {
          const provJoin = row.provincias as { nome?: string } | null;
          return {
            id: row.id,
            codigo_ficha: row.codigo_ficha,
            nome: row.nome,
            crime: row.crime,
            descricao: row.descricao,
            provincia_id: row.provincia_id,
            provincia_nome: provJoin?.nome,
            foto_url: row.foto_url,
            selo: row.selo,
            status: row.status,
            publicado: row.publicado,
            created_at: row.created_at,
            updated_at: row.updated_at,
          };
        });
        setProcurados(mapped);
      }

      if (!pistaRes.error && pistaRes.data?.length) {
        setPistas(pistaRes.data);
      }

      if (!notRes.error && notRes.data?.length) {
        setNoticias(notRes.data);
      }

      if (!legRes.error && legRes.data?.length) {
        setLegislacao(legRes.data);
      }
    }

    void loadData();
    return () => {
      cancelled = true;
    };
  }, []);

  // Toggle visible section class to match prototype CSS transitions
  useEffect(() => {
    const mainEl = mainRef.current;
    if (!mainEl) return;
    mainEl.querySelectorAll('section').forEach((sec) => {
      sec.classList.toggle('on', sec.id === activeSection);
    });
  }, [activeSection]);

  // Hash navigation with View Transitions API support
  useEffect(() => {
    const handleHashChange = () => {
      const next = getSectionFromHash();
      const apply = () => {
        flushSync(() => setActiveSection(next));
        window.scrollTo(0, 0);
      };

      const docWithVT = document as Document & {
        startViewTransition?: (cb: () => void) => unknown;
      };
      if (docWithVT.startViewTransition) {
        docWithVT.startViewTransition(apply);
      } else {
        apply();
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Global keyboard shortcuts: ArrowLeft / ArrowRight to switch sections
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const tag = (document.activeElement?.tagName ?? '').toUpperCase();
      if (/^(INPUT|TEXTAREA|SELECT)$/.test(tag)) return;

      const delta = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (delta !== 0) {
        const currentIndex = SECTIONS.findIndex((s) => s.id === activeSection);
        const nextIndex = (currentIndex + delta + SECTIONS.length) % SECTIONS.length;
        window.location.hash = SECTIONS[nextIndex].id;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection]);

  // Global click sound + coral ripple wave (.onda)
  useEffect(() => {
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      const interactive = target?.closest('a,button,select');
      if (interactive) {
        playTone(interactive.tagName === 'A' ? 1100 : 750);
      }
      if (e.detail > 0) {
        const wave = document.createElement('span');
        wave.className = 'onda';
        wave.style.left = `${e.clientX}px`;
        wave.style.top = `${e.clientY}px`;
        document.body.append(wave);
        window.setTimeout(() => wave.remove(), 500);
      }
    };

    window.addEventListener('click', handleClick, true);
    return () => window.removeEventListener('click', handleClick, true);
  }, []);

  const handleToggleSound = useCallback(() => {
    setSoundOn((prev) => {
      const next = !prev;
      setSoundEnabled(next);
      if (next) playTone(900);
      return next;
    });
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  const handleNavigate = useCallback((id: SectionId) => {
    window.location.hash = id;
  }, []);

  const t = UI_COPY[lang];

  return (
    <>
      <div className="aviso">{t.notice}</div>

      <Header
        activeSection={activeSection}
        soundOn={soundOn}
        theme={theme}
        lang={lang}
        onToggleSound={handleToggleSound}
        onToggleTheme={handleToggleTheme}
        onChangeLang={setLang}
        onNavigate={handleNavigate}
      />

      {activeSection === 'inicio' ? (
        <SedeBanner lang={lang} onNavigate={handleNavigate} />
      ) : null}

      <ThemeBanner activeSection={activeSection} lang={lang} />

      <main ref={mainRef}>
        <InicioSection lang={lang} onNavigate={handleNavigate} />
        <InvestigacaoSection pistas={pistas} lang={lang} />
        <ProcuradosSection procurados={procurados} provincias={provincias} lang={lang} />
        <DenunciaSection provincias={provincias} lang={lang} />
        <NoticiasSection noticias={noticias} lang={lang} />
        <DireccoesSection direccoes={direccoes} lang={lang} />
        <LegislacaoSection legislacao={legislacao} lang={lang} />
        <ContactosSection lang={lang} />
        <SobreSection lang={lang} />
      </main>

      <Footer lang={lang} onNavigate={handleNavigate} />
    </>
  );
}
