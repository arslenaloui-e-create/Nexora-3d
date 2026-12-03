'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import Notice, { type NoticeState } from '@/components/Notice';

const SUBJECTS = [
  'Conception mécanique',
  'CAO & Modélisation 3D',
  'Rétroconception',
  'Prototypage rapide',
  'Impression 3D',
  'Robotique & Systèmes techniques',
  'Autre demande',
];

const BUDGETS = [
  'Moins de 500 TND',
  '500 – 1 500 TND',
  '1 500 – 5 000 TND',
  'Plus de 5 000 TND',
  'À définir ensemble',
];

const ACCEPT = '.stl,.step,.stp,.sldprt,.sldasm,.obj,.3mf,.pdf,.zip,.png,.jpg,.jpeg,.webp';

export default function ContactForm() {
  const [notice, setNotice] = useState<NoticeState>(null);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    const form = e.currentTarget;
    const fd = new FormData(form);
    const hasFiles = fd
      .getAll('files')
      .some((f) => f instanceof File && f.size > 0);

    setLoading(true);
    setNotice(null);

    try {
      const res = hasFiles
        ? await fetch('/api/contact', { method: 'POST', cache: 'no-store', body: fd })
        : await fetch('/api/contact', {
            method: 'POST',
            cache: 'no-store',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify(
              Object.fromEntries([...fd.entries()].filter(([k]) => k !== 'files')),
            ),
          });

      const data = await res.json().catch(() => ({}));
      setLoading(false);

      if (!res.ok) {
        setNotice({
          kind: 'error',
          text: data?.error || 'Envoi impossible pour le moment.',
        });
        return;
      }

      form.reset();
      if (fileRef.current) fileRef.current.value = '';
      setNotice({
        kind: 'ok',
        text: data?.message || 'Message envoyé. Nous vous répondons sous 24 h.',
      });
    } catch {
      setLoading(false);
      setNotice({ kind: 'error', text: 'Connexion au serveur impossible.' });
    }
  }

  return (
    <form
      className="panel form"
      onSubmit={submit}
      aria-busy={loading}
    >
      <div className="row2">
        <div className="field">
          <label htmlFor="c-name">Nom</label>
          <input
            id="c-name"
            name="name"
            autoComplete="name"
            required
            minLength={2}
            maxLength={120}
            disabled={loading}
            placeholder="Votre nom"
          />
        </div>

        <div className="field">
          <label htmlFor="c-email">Email</label>
          <input
            id="c-email"
            name="email"
            type="email"
            autoComplete="email"
            required
            disabled={loading}
            placeholder="vous@entreprise.com"
          />
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="c-phone">
            Téléphone <span className="opt">(facultatif)</span>
          </label>
          <input
            id="c-phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={30}
            disabled={loading}
            placeholder="+216 ..."
          />
        </div>

        <div className="field">
          <label htmlFor="c-subject">Type de projet</label>
          <select id="c-subject" name="subject" required defaultValue="" disabled={loading}>
            <option value="" disabled>Choisir…</option>
            {SUBJECTS.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>

      <div className="row2">
        <div className="field">
          <label htmlFor="c-budget">
            Budget indicatif <span className="opt">(facultatif)</span>
          </label>
          <select id="c-budget" name="budget" defaultValue="" disabled={loading}>
            <option value="">Non précisé</option>
            {BUDGETS.map((b) => (
              <option key={b} value={b}>{b}</option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="c-files">
            Fichiers <span className="opt">(facultatif)</span>
          </label>
          <input
            ref={fileRef}
            id="c-files"
            name="files"
            type="file"
            multiple
            accept={ACCEPT}
            disabled={loading}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="c-message">Description du projet</label>
        <textarea
          id="c-message"
          name="message"
          required
          minLength={10}
          maxLength={5000}
          disabled={loading}
          placeholder="Décrivez votre besoin, vos contraintes, tolérances ou délais…"
        />
      </div>

      <div hidden>
        <label>
          Ne pas remplir
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <Notice value={notice} />

      <div className="actions">
        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
          aria-disabled={loading}
        >
          {loading ? (
            <>
              <span className="btn-spinner" aria-hidden="true" />
              Envoi en cours…
            </>
          ) : (
            'Envoyer le message'
          )}
        </button>

        <Link className="link" href="/quote" aria-disabled={loading}>
          Plutôt une demande de devis ?
        </Link>
      </div>
    </form>
  );
}
