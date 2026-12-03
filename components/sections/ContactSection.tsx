'use client';

import { useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion } from 'framer-motion';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Paperclip,
  Phone,
  Send,
  X,
} from 'lucide-react';
import { contactSchema } from '@/lib/validators';
import type { Site } from '@/lib/site';

export interface ContactSectionProps {
  site?: Partial<Site>;
}

const SUBJECT_OPTIONS = [
  'Conception mécanique',
  'CAO & Modélisation 3D',
  'Rétroconception',
  'Prototypage rapide',
  'Impression 3D',
  'Robotique & Systèmes techniques',
  'Partenariat / R&D',
  'Autre demande',
] as const;

const BUDGET_OPTIONS = [
  'Moins de 500 TND',
  '500 – 1 500 TND',
  '1 500 – 5 000 TND',
  'Plus de 5 000 TND',
  'À définir ensemble',
] as const;

const DEFAULT_SITE = {
  email: 'contactnexora3d@gmail.com',
  phone: '+216 90 508 409',
  phone2: '+216 29 013 136',
  whatsapp: '21690508409',
  linkedin: 'https://www.linkedin.com/in/arslen-aloui-137a95389/',
  instagram: 'https://www.instagram.com/nexora_studio_3d',
};

const ACCEPT_CONTACT = '.stl,.step,.stp,.sldprt,.sldasm,.obj,.3mf,.pdf,.zip,.png,.jpg,.jpeg,.webp';

type FormValues = {
  name: string;
  email: string;
  phone: string;
  subject: string;
  budget: string;
  message: string;
  website: string;
};

type FieldErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: '',
  email: '',
  phone: '',
  subject: '',
  budget: '',
  message: '',
  website: '',
};

export function ContactSection({ site }: ContactSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const contactInfo = {
    email: site?.email || DEFAULT_SITE.email,
    phone: site?.phone || DEFAULT_SITE.phone,
    phone2: site?.phone2 ?? DEFAULT_SITE.phone2,
    whatsapp: site?.whatsapp || DEFAULT_SITE.whatsapp,
    linkedin: site?.linkedin || DEFAULT_SITE.linkedin,
    instagram: site?.instagram || DEFAULT_SITE.instagram,
  };

  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [files, setFiles] = useState<File[]>([]);
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [loading, setLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    kind: 'success' | 'error';
    text: string;
  } | null>(null);

  const telHref = (value: string) => `tel:${value.replace(/[^\d+]/g, '')}`;
  const whatsappUrl = `https://wa.me/${contactInfo.whatsapp}?text=${encodeURIComponent(
    'Bonjour Nexora 3D, je souhaite échanger au sujet d’un projet.',
  )}`;

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (statusMessage) {
      setStatusMessage(null);
    }
  };

  const handleFilesChange = (incoming: FileList | null) => {
    if (!incoming) return;
    const picked = Array.from(incoming).slice(0, 5);
    setFiles(picked);
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (loading) return;

    setStatusMessage(null);

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const nextErrors: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof FormValues | undefined;
        if (key && !nextErrors[key]) {
          nextErrors[key] = issue.message;
        }
      }
      setFieldErrors(nextErrors);
      setStatusMessage({
        kind: 'error',
        text: 'Veuillez corriger les champs signalés avant l’envoi.',
      });
      return;
    }

    setFieldErrors({});
    setLoading(true);

    try {
      let res: Response;
      if (files.length > 0) {
        const fd = new FormData();
        Object.entries(parsed.data).forEach(([k, v]) => {
          fd.append(k, String(v ?? ''));
        });
        files.forEach((f) => fd.append('files', f));
        res = await fetch('/api/contact', {
          method: 'POST',
          cache: 'no-store',
          body: fd,
        });
      } else {
        res = await fetch('/api/contact', {
          method: 'POST',
          cache: 'no-store',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify(parsed.data),
        });
      }

      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        setStatusMessage({
          kind: 'error',
          text:
            typeof data?.error === 'string' && data.error
              ? data.error
              : 'Envoi impossible pour le moment. Réessayez.',
        });
        setLoading(false);
        return;
      }

      setValues(INITIAL_VALUES);
      setFiles([]);
      if (fileInputRef.current) fileInputRef.current.value = '';
      setLoading(false);
      setStatusMessage({
        kind: 'success',
        text:
          typeof data?.message === 'string' && data.message
            ? data.message
            : 'Message envoyé. Nous vous répondons sous 24 h.',
      });
    } catch {
      setLoading(false);
      setStatusMessage({
        kind: 'error',
        text: 'Connexion au serveur impossible. Vérifiez votre réseau et réessayez.',
      });
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative py-20 sm:py-24 lg:py-32"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.55, ease: [0.16, 1, 0.3, 1] }
          }
          className="max-w-2xl"
        >
          <span className="mb-3 inline-block font-body text-xs font-medium uppercase tracking-[0.22em] text-nexora-primary">
            07 — CONTACT
          </span>
          <h2
            id="contact-heading"
            className="font-display text-3xl font-bold tracking-tight text-nexora-text sm:text-4xl lg:text-5xl"
          >
            Parlons de votre prochain projet
          </h2>
          <p className="mt-4 text-base leading-relaxed text-nexora-muted sm:text-lg">
            Une question technique, un besoin de conception CAO ou une pièce à imprimer ?
            Écrivez-nous directement ou joignez vos fichiers.
          </p>
        </motion.div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column — Contact Form */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              aria-busy={loading}
              className="rounded-2xl border border-nexora-border bg-nexora-card p-6 sm:p-8 shadow-[0_20px_50px_rgba(0,0,0,0.16)]"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div>
                  <label
                    htmlFor="home-contact-name"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Nom complet
                  </label>
                  <input
                    id="home-contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Votre nom"
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    disabled={loading}
                    aria-invalid={Boolean(fieldErrors.name)}
                    className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text placeholder:text-nexora-muted/70 focus:border-[#00A9FF] focus:outline-none"
                  />
                  {fieldErrors.name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="home-contact-email"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Email
                  </label>
                  <input
                    id="home-contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="vous@entreprise.com"
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    disabled={loading}
                    aria-invalid={Boolean(fieldErrors.email)}
                    className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text placeholder:text-nexora-muted/70 focus:border-[#00A9FF] focus:outline-none"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Phone (Optional) */}
                <div>
                  <label
                    htmlFor="home-contact-phone"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Téléphone{' '}
                    <span className="font-normal text-nexora-muted">(facultatif)</span>
                  </label>
                  <input
                    id="home-contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    placeholder="+216 ..."
                    value={values.phone}
                    onChange={(e) => handleChange('phone', e.target.value)}
                    disabled={loading}
                    aria-invalid={Boolean(fieldErrors.phone)}
                    className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text placeholder:text-nexora-muted/70 focus:border-[#00A9FF] focus:outline-none"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Subject / Type Select */}
                <div>
                  <label
                    htmlFor="home-contact-subject"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Type de projet
                  </label>
                  <select
                    id="home-contact-subject"
                    name="subject"
                    value={values.subject}
                    onChange={(e) => handleChange('subject', e.target.value)}
                    disabled={loading}
                    aria-invalid={Boolean(fieldErrors.subject)}
                    className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text focus:border-[#00A9FF] focus:outline-none"
                  >
                    <option value="">Choisir un type…</option>
                    {SUBJECT_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.subject}</p>
                  )}
                </div>
              </div>

              {/* Budget & File Upload */}
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="home-contact-budget"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Budget estimé{' '}
                    <span className="font-normal text-nexora-muted">(facultatif)</span>
                  </label>
                  <select
                    id="home-contact-budget"
                    name="budget"
                    value={values.budget}
                    onChange={(e) => handleChange('budget', e.target.value)}
                    disabled={loading}
                    className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text focus:border-[#00A9FF] focus:outline-none"
                  >
                    <option value="">Non précisé</option>
                    {BUDGET_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="home-contact-files"
                    className="mb-1.5 block text-sm font-semibold text-nexora-text"
                  >
                    Fichiers techniques{' '}
                    <span className="font-normal text-nexora-muted">(facultatif)</span>
                  </label>
                  <input
                    ref={fileInputRef}
                    id="home-contact-files"
                    name="files"
                    type="file"
                    multiple
                    accept={ACCEPT_CONTACT}
                    disabled={loading}
                    onChange={(e) => handleFilesChange(e.target.files)}
                    className="w-full rounded-xl border border-dashed border-nexora-border bg-nexora-bg px-3 py-2 text-xs text-nexora-muted"
                  />
                </div>
              </div>

              {files.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-2">
                  {files.map((file, idx) => (
                    <span
                      key={`${file.name}-${idx}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-nexora-border bg-nexora-bg px-2.5 py-1 text-xs text-nexora-text"
                    >
                      <Paperclip size={12} className="text-nexora-primary" />
                      <span className="max-w-[180px] truncate">{file.name}</span>
                      <button
                        type="button"
                        onClick={() => removeFile(idx)}
                        aria-label={`Retirer ${file.name}`}
                        className="text-nexora-muted hover:text-red-400"
                      >
                        <X size={13} />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Message */}
              <div className="mt-5">
                <label
                  htmlFor="home-contact-message"
                  className="mb-1.5 block text-sm font-semibold text-nexora-text"
                >
                  Description du projet
                </label>
                <textarea
                  id="home-contact-message"
                  name="message"
                  rows={5}
                  placeholder="Décrivez votre pièce, vos contraintes mécaniques, tolérances ou objectifs…"
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  disabled={loading}
                  aria-invalid={Boolean(fieldErrors.message)}
                  className="w-full rounded-xl border border-nexora-border bg-nexora-bg px-4 py-3 text-sm text-nexora-text placeholder:text-nexora-muted/70 focus:border-[#00A9FF] focus:outline-none"
                />
                {fieldErrors.message && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.message}</p>
                )}
              </div>

              {/* Honeypot hidden field */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="home-contact-website">Ne pas remplir</label>
                <input
                  id="home-contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={values.website}
                  onChange={(e) => handleChange('website', e.target.value)}
                />
              </div>

              {/* Status Banner */}
              {statusMessage && (
                <div
                  role={statusMessage.kind === 'error' ? 'alert' : 'status'}
                  className={`mt-5 flex items-start gap-3 rounded-xl border px-4 py-3 text-sm ${
                    statusMessage.kind === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-500'
                      : 'border-red-500/40 bg-red-500/10 text-red-400'
                  }`}
                >
                  {statusMessage.kind === 'success' ? (
                    <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  ) : (
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                  )}
                  <span>{statusMessage.text}</span>
                </div>
              )}

              {/* Actions */}
              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#00A9FF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_0_24px_rgba(0,169,255,0.28)] transition-all duration-200 hover:bg-[#20C4FF] hover:shadow-[0_0_32px_rgba(0,169,255,0.42)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <>
                      <Loader2 size={16} className="animate-spin" />
                      <span>Envoi en cours…</span>
                    </>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Envoyer le message</span>
                    </>
                  )}
                </button>

                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-nexora-primary transition-colors hover:text-nexora-secondary"
                >
                  <span>Plutôt une demande de devis ?</span>
                  <ArrowRight size={15} />
                </Link>
              </div>
            </form>
          </motion.div>

          {/* Right Column — Contact Details & Socials */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
            }
            className="flex flex-col justify-between gap-6 lg:col-span-5"
          >
            <div className="rounded-2xl border border-nexora-border bg-nexora-card p-6 sm:p-8">
              <span className="font-mono text-xs uppercase tracking-[0.18em] text-nexora-primary">
                Coordonnées directes
              </span>
              <h3 className="mt-2 font-display text-2xl font-bold text-nexora-text">
                Studio Nexora 3D
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-nexora-muted">
                Réponse rapide par email ou téléphone, en général sous 24 h ouvrées.
              </p>

              <ul className="mt-6 space-y-4">
                <li>
                  <a
                    href={`mailto:${contactInfo.email}`}
                    className="group flex items-start gap-3.5 rounded-xl border border-nexora-border bg-nexora-bg/70 p-4 transition-colors hover:border-nexora-primary/50"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nexora-card text-nexora-primary">
                      <Mail size={18} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs font-medium uppercase tracking-wider text-nexora-muted">
                        Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-semibold text-nexora-text transition-colors group-hover:text-nexora-primary">
                        {contactInfo.email}
                      </span>
                    </div>
                  </a>
                </li>

                <li>
                  <div className="flex items-start gap-3.5 rounded-xl border border-nexora-border bg-nexora-bg/70 p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nexora-card text-nexora-primary">
                      <Phone size={18} />
                    </span>
                    <div>
                      <span className="block text-xs font-medium uppercase tracking-wider text-nexora-muted">
                        Téléphone
                      </span>
                      <div className="mt-0.5 flex flex-col gap-1 text-sm font-semibold text-nexora-text">
                        <a
                          href={telHref(contactInfo.phone)}
                          className="transition-colors hover:text-nexora-primary"
                        >
                          {contactInfo.phone}
                        </a>
                        {contactInfo.phone2 && (
                          <a
                            href={telHref(contactInfo.phone2)}
                            className="transition-colors hover:text-nexora-primary"
                          >
                            {contactInfo.phone2}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </li>

                <li className="flex items-start gap-3.5 rounded-xl border border-nexora-border bg-nexora-bg/70 p-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-nexora-card text-nexora-accent">
                    <MapPin size={18} />
                  </span>
                  <div>
                    <span className="block text-xs font-medium uppercase tracking-wider text-nexora-muted">
                      Localisation
                    </span>
                    <span className="mt-0.5 block text-sm font-semibold text-nexora-text">
                      Tunis, Tunisie
                    </span>
                  </div>
                </li>
              </ul>

              {/* Social Links */}
              <div className="mt-6 border-t border-nexora-border pt-6">
                <span className="block text-xs font-medium uppercase tracking-wider text-nexora-muted">
                  Réseaux &amp; messagerie
                </span>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-nexora-border bg-nexora-bg px-4 py-2.5 text-sm font-semibold text-nexora-text transition-colors hover:border-[#25D366]/60 hover:text-[#25D366]"
                  >
                    <MessageSquare size={15} />
                    <span>WhatsApp</span>
                  </a>

                  <a
                    href={contactInfo.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-nexora-border bg-nexora-bg px-4 py-2.5 text-sm font-semibold text-nexora-text transition-colors hover:border-nexora-primary/60 hover:text-nexora-primary"
                  >
                    <span>Instagram</span>
                  </a>

                  <a
                    href={contactInfo.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-nexora-border bg-nexora-bg px-4 py-2.5 text-sm font-semibold text-nexora-text transition-colors hover:border-nexora-primary/60 hover:text-nexora-primary"
                  >
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Quick Quote Card */}
            <div className="rounded-2xl border border-nexora-border bg-nexora-card/90 p-6">
              <p className="font-display text-base font-bold text-nexora-text">
                Vous avez déjà vos fichiers STEP / STL ?
              </p>
              <p className="mt-1.5 text-sm text-nexora-muted">
                Déposez vos cotes, matériaux et quantités pour recevoir un devis
                structuré dans votre espace client.
              </p>
              <Link
                href="/quote"
                className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-nexora-primary transition-colors hover:text-nexora-secondary"
              >
                <span>Accéder au formulaire de devis</span>
                <ArrowRight size={15} />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
