import { useState, type FormEvent } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import type { Provincia } from '../../types/database';

interface DenunciaSectionProps {
  provincias: Provincia[];
  lang: Lang;
}

export function DenunciaSection({ provincias, lang }: DenunciaSectionProps) {
  const t = UI_COPY[lang];
  const [provinciaId, setProvinciaId] = useState('');
  const [descricao, setDescricao] = useState('');
  const [contacto, setContacto] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    const parsedProvId = Number(provinciaId);
    if (!parsedProvId) {
      setFeedback({ kind: 'err', text: t.denErrProv });
      return;
    }

    if (descricao.trim().length < 10) {
      setFeedback({ kind: 'err', text: t.denErrLen });
      return;
    }

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({ kind: 'err', text: t.denErrConfig });
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('criar_denuncia', {
        p_provincia_id: parsedProvId,
        p_descricao: descricao.trim(),
        p_contacto_opcional: contacto.trim() || undefined,
      });

      if (error) {
        setFeedback({ kind: 'err', text: error.message || t.denErrFail });
        return;
      }

      const protocolo = data?.[0]?.protocolo;
      setFeedback({
        kind: 'ok',
        text: protocolo
          ? `${t.denOkPrefix} ${protocolo}. ${t.denOkSuffix}`
          : t.denOkGeneric,
      });
      setProvinciaId('');
      setDescricao('');
      setContacto('');
    } catch {
      setFeedback({ kind: 'err', text: t.denErrNet });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="denuncia" data-t="Denúncia">
      <h1>{t.denTitle}</h1>
      <p>{t.denLead}</p>

      <form id="f" onSubmit={handleSubmit}>
        <label>
          {t.denProvince}
          <select
            id="prov2"
            required
            value={provinciaId}
            onChange={(e) => setProvinciaId(e.target.value)}
          >
            <option value="">{t.denChoose}</option>
            {provincias.map((prov) => (
              <option key={prov.id} value={String(prov.id)}>
                {prov.nome}
              </option>
            ))}
          </select>
        </label>

        <label>
          {t.denWhat}
          <textarea
            rows={5}
            required
            minLength={10}
            maxLength={5000}
            value={descricao}
            onChange={(e) => setDescricao(e.target.value)}
          />
        </label>

        <label>
          {t.denContact}
          <input
            maxLength={200}
            value={contacto}
            onChange={(e) => setContacto(e.target.value)}
          />
        </label>

        <button type="submit" disabled={submitting}>
          {submitting ? t.denSubmitting : t.denSubmit}
        </button>

        {feedback ? (
          <p
            id="ok"
            role="status"
            className={feedback.kind === 'ok' ? 'status-ok' : 'status-err'}
          >
            {feedback.text}
          </p>
        ) : (
          <p id="ok" role="status" />
        )}
      </form>
    </section>
  );
}
