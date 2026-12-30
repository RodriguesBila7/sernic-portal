import { useRef, useState, type CSSProperties, type PointerEvent } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import type { PistaInvestigacao } from '../../types/database';

interface InvestigacaoSectionProps {
  pistas: PistaInvestigacao[];
  lang: Lang;
}

export function InvestigacaoSection({ pistas, lang }: InvestigacaoSectionProps) {
  const t = UI_COPY[lang];
  const cenaRef = useRef<HTMLDivElement>(null);
  const [lightPos, setLightPos] = useState({ x: '50%', y: '50%' });
  const [seen, setSeen] = useState<Set<number>>(() => new Set());
  const [activeClue, setActiveClue] = useState<PistaInvestigacao | null>(null);

  const handlePointer = (e: PointerEvent<HTMLDivElement>) => {
    const rect = cenaRef.current?.getBoundingClientRect();
    if (!rect) return;
    setLightPos({
      x: `${e.clientX - rect.left}px`,
      y: `${e.clientY - rect.top}px`,
    });
  };

  const handleFocus = (e: React.FocusEvent<HTMLButtonElement>) => {
    const btn = e.currentTarget;
    setLightPos({
      x: `${btn.offsetLeft + 26}px`,
      y: `${btn.offsetTop + 28}px`,
    });
  };

  const handleSelect = (pista: PistaInvestigacao) => {
    setSeen((prev) => {
      const next = new Set(prev);
      next.add(pista.numero);
      return next;
    });
    setActiveClue(pista);
  };

  const total = pistas.length;
  const count = seen.size;

  return (
    <section id="investigacao" data-t="Investigação">
      <h1>{t.invTitle}</h1>
      <p>
        {t.invLead}{' '}
        <b id="conta">
          {count} {t.invOf} {total}
        </b>
      </p>

      <div
        ref={cenaRef}
        id="cena"
        style={{ '--x': lightPos.x, '--y': lightPos.y } as CSSProperties}
        onPointerMove={handlePointer}
        onPointerDown={handlePointer}
      >
        {pistas.map((pista) => {
          const isSeen = seen.has(pista.numero);
          return (
            <button
              key={pista.numero}
              type="button"
              className={isSeen ? 'visto' : undefined}
              style={{ left: `${pista.pos_left}%`, top: `${pista.pos_top}%` }}
              aria-label={`${t.invMarker} ${pista.numero}: ${pista.titulo}`}
              onFocus={handleFocus}
              onClick={() => handleSelect(pista)}
            >
              {pista.numero}
            </button>
          );
        })}
      </div>

      <div id="pista" aria-live="polite">
        {activeClue ? (
          <>
            <h3>{activeClue.titulo}</h3>
            <p>{activeClue.descricao}</p>
            {count === total && total > 0 ? (
              <p>
                <b>{t.invDone}</b> {t.invDonePrompt}{' '}
                <a href="#contactos">{t.invDoneLink}</a>.
              </p>
            ) : null}
          </>
        ) : (
          t.invStart
        )}
      </div>
    </section>
  );
}
