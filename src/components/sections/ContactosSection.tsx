import { useState, type FormEvent } from 'react';
import { UI_COPY, type Lang } from '../../data/i18n';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';

interface ContactosSectionProps {
  lang: Lang;
}

export function ContactosSection({ lang }: ContactosSectionProps) {
  const t = UI_COPY[lang];
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback(null);

    if (!isSupabaseConfigured || !supabase) {
      setFeedback({ kind: 'err', text: t.denErrConfig });
      return;
    }

    setSubmitting(true);
    try {
      const { data, error } = await supabase.rpc('enviar_mensagem_contacto', {
        p_nome: nome.trim(),
        p_email: email.trim(),
        p_mensagem: mensagem.trim(),
      });

      if (error) {
        setFeedback({ kind: 'err', text: error.message || t.contErrFail });
        return;
      }

      const protocolo = data?.[0]?.protocolo;
      setFeedback({
        kind: 'ok',
        text: protocolo ? `${t.contOkPrefix} ${protocolo}.` : t.contOkGeneric,
      });
      setNome('');
      setEmail('');
      setMensagem('');
    } catch {
      setFeedback({ kind: 'err', text: t.contErrNet });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contactos" data-t="Contactos">
      <h1>{t.contTitle}</h1>

      <div className="grid">
        <div className="ficha">
          <h3>{t.contAddress}</h3>
          Rua John Issa, Maputo
        </div>
        <div className="ficha">
          <h3>{t.contPhone}</h3>
          <a href="tel:21421824">21421824</a>
        </div>
        <div className="ficha">
          <h3>{t.contEmail}</h3>
          <a href="mailto:denuncias@sernic.gov.mz">denuncias@sernic.gov.mz</a>
        </div>
      </div>

      <div className="duas">
        <form id="fc" onSubmit={handleSubmit}>
          <h3>{t.contFormTitle}</h3>
          <label>
            {t.contName}
            <input
              required
              minLength={2}
              maxLength={160}
              value={nome}
              onChange={(e) => setNome(e.target.value)}
            />
          </label>
          <label>
            Email
            <input
              type="email"
              required
              maxLength={200}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </label>
          <label>
            {t.contMessage}
            <textarea
              rows={5}
              required
              minLength={5}
              maxLength={5000}
              value={mensagem}
              onChange={(e) => setMensagem(e.target.value)}
            />
          </label>
          <button type="submit" disabled={submitting}>
            {submitting ? t.contSending : t.contSend}
          </button>

          {feedback ? (
            <p
              id="okc"
              role="status"
              className={feedback.kind === 'ok' ? 'status-ok' : 'status-err'}
            >
              {feedback.text}
            </p>
          ) : (
            <p id="okc" role="status" />
          )}
        </form>

        <div className="ficha">
          <h3>{t.contDirections}</h3>
          <p>Rua John Issa, Maputo.</p>
          <a
            href="https://www.google.com/maps/search/?api=1&query=SERNIC+Rua+John+Issa+Maputo"
            target="_blank"
            rel="noopener noreferrer"
          >
            {t.contMapLink}
          </a>
        </div>
      </div>
    </section>
  );
}
