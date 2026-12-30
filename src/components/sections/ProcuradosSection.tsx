import { useMemo, useState } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import { normalizeText } from '../../data/sections';
import type { Procurado, Provincia } from '../../types/database';

interface ProcuradosSectionProps {
  procurados: Procurado[];
  provincias: Provincia[];
  lang: Lang;
}

export function ProcuradosSection({ procurados, provincias, lang }: ProcuradosSectionProps) {
  const t = UI_COPY[lang];
  const [query, setQuery] = useState('');
  const [selectedProvId, setSelectedProvId] = useState('');

  const provinceNameById = useMemo(() => {
    const map = new Map<number, string>();
    for (const p of provincias) {
      map.set(p.id, p.nome);
    }
    return map;
  }, [provincias]);

  const filtered = useMemo(() => {
    const q = normalizeText(query.trim());
    return procurados.filter((item) => {
      const provName = item.provincia_nome ?? provinceNameById.get(item.provincia_id) ?? '';
      const matchesText = !q || normalizeText(`${item.nome} ${item.crime}`).includes(q);
      const matchesProv = !selectedProvId || String(item.provincia_id) === selectedProvId;
      return matchesText && matchesProv && Boolean(provName || true);
    });
  }, [procurados, query, selectedProvId, provinceNameById]);

  return (
    <section id="procurados" data-t="Procurados">
      <h1>{t.procTitle}</h1>
      <p>{t.procLead}</p>

      <div className="filtros">
        <input
          id="q"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t.procSearchPlaceholder}
          aria-label={t.procSearchAria}
        />
        <select
          id="prov"
          value={selectedProvId}
          onChange={(e) => setSelectedProvId(e.target.value)}
          aria-label={t.procProvinceAria}
        >
          <option value="">{t.procAllProvinces}</option>
          {provincias.map((prov) => (
            <option key={prov.id} value={String(prov.id)}>
              {prov.nome}
            </option>
          ))}
        </select>
      </div>

      <div className="grid" id="lista">
        {filtered.length > 0 ? (
          filtered.map((item) => {
            const provName = item.provincia_nome ?? provinceNameById.get(item.provincia_id) ?? '';
            return (
              <article key={item.id} className="ficha">
                <div className="foto">
                  {item.foto_url ? (
                    <img src={item.foto_url} alt={item.nome} />
                  ) : (
                    t.procNoPhoto
                  )}
                </div>
                <span className="selo">{item.selo}</span>
                <h3>{item.nome}</h3>
                {item.crime}
                <br />
                {provName}
              </article>
            );
          })
        ) : (
          <p>{t.procEmpty}</p>
        )}
      </div>
    </section>
  );
}
