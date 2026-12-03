import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Conception mécanique, CAO 3D, rétroconception, prototypage, impression 3D et systèmes robotiques à Tunis. Tarifs sur devis.',
};

const services = [
  {
    code: 'SRV-01',
    title: 'Conception mécanique',
    subtitle: 'Mechanical Design',
    text: 'Étude cinématique, dimensionnement fonctionnel et conception d’ensembles mécaniques robustes prêts pour la fabrication.',
    items: [
      'Analyse des efforts, jeux et liaisons',
      'Dimensionnement de pièces fonctionnelles',
      'Choix des matériaux et tolérances',
      'Dossier prêt pour l’industrialisation',
    ],
  },
  {
    code: 'SRV-02',
    title: 'CAO & Modélisation 3D',
    subtitle: 'CAD & 3D Modeling',
    text: 'Création ou reprise de modèles paramétriques sous SolidWorks avec mise en plan cotée et exports multi-formats.',
    items: [
      'Modélisation paramétrique sous SolidWorks',
      'Assemblages multi-pièces et éclatés',
      'Exports STEP, STL, OBJ, 3MF et plans PDF',
      'Modification ou optimisation d’un modèle existant',
    ],
  },
  {
    code: 'SRV-03',
    title: 'Rétroconception',
    subtitle: 'Reverse Engineering',
    text: 'Relevé dimensionnel précis et reconstruction CAO fidèle de pièces existantes, cassées ou introuvables.',
    items: [
      'Prise de cotes et analyse géométrique',
      'Reconstruction paramétrique propre',
      'Renforcement des zones fragiles',
      'Réédition à l’unité ou en petite série',
    ],
  },
  {
    code: 'SRV-04',
    title: 'Prototypage rapide',
    subtitle: 'Prototyping',
    text: 'Validation rapide de forme, d’ergonomie et d’assemblage par itérations courtes avant de figer un design.',
    items: [
      'Itérations rapides CAO → pièce physique',
      'Tests d’ajustement et de montage',
      'Intégration électronique / capteurs',
      'Accompagnement jusqu’à la version finale',
    ],
  },
  {
    code: 'SRV-05',
    title: 'Impression 3D',
    subtitle: '3D Printing (FDM)',
    text: 'Fabrication additive haute précision avec contrôle dimensionnel avant remise et matériaux adaptés à l’usage.',
    items: [
      'Matériaux PLA, PETG, ABS et TPU technique',
      'Orientation et remplissage optimisés',
      'Post-traitement et ébavurage soignés',
      'Contrôle dimensionnel avant livraison',
    ],
  },
  {
    code: 'SRV-06',
    title: 'Robotique & Systèmes techniques',
    subtitle: 'Robotics & Embedded',
    text: 'Châssis de drones, pinces préhenseuses, effecteurs articulés et intégration mécanique de systèmes embarqués.',
    items: [
      'Châssis légers et structures ajourées',
      'Effecteurs, pinces et mécanismes articulés',
      'Intégration moteurs, capteurs et batteries',
      'Validation cinématique sous SolidWorks',
    ],
  },
];

export default function Services() {
  return (
    <main className="page">
      <div className="wrap">
        <header className="page-head">
          <span className="font-mono text-xs uppercase tracking-[0.2em] text-nexora-primary">
            NEXORA 3D // EXPERTISES
          </span>
          <h1>Services d&apos;ingénierie &amp; fabrication 3D</h1>
          <p className="lead">
            Vous choisissez ce que vous recevez : uniquement les fichiers CAO prêts à
            fabriquer, ou la pièce complète imprimée et contrôlée à Tunis.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <article
              key={s.code}
              className="group flex flex-col justify-between rounded-2xl border border-nexora-border bg-nexora-card p-6 sm:p-7 transition-all duration-300 hover:border-nexora-primary/60 hover:shadow-[0_0_28px_rgba(0,169,255,0.14)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-semibold text-nexora-primary">
                    {s.code}
                  </span>
                  <span className="text-[11px] uppercase tracking-wider text-nexora-muted">
                    {s.subtitle}
                  </span>
                </div>
                <h2 className="mt-3 font-display text-xl font-bold text-nexora-text group-hover:text-nexora-primary transition-colors">
                  {s.title}
                </h2>
                <p className="mt-2.5 text-sm text-nexora-muted leading-relaxed">
                  {s.text}
                </p>
                <ul className="mt-5 space-y-2 border-t border-nexora-border pt-4 text-sm text-nexora-muted">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        size={15}
                        className="mt-0.5 shrink-0 text-nexora-primary"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-3">
                <Link
                  href="/quote"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-nexora-primary hover:text-nexora-secondary transition-colors"
                >
                  <span>Chiffrer ce besoin</span>
                  <ArrowRight size={14} />
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-12 rounded-2xl border border-nexora-border bg-nexora-card p-6 sm:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="max-w-2xl">
            <h2 className="font-display text-xl font-bold text-nexora-text">
              Tarifs transparents sur devis
            </h2>
            <p className="mt-1.5 text-sm text-nexora-muted">
              Le chiffrage dépend de la complexité du modèle, du matériau, du volume
              imprimé et du délai souhaité. Formats acceptés : STL, STEP, SLDPRT,
              SLDASM, OBJ, 3MF, PDF, ZIP ou simple croquis coté.
            </p>
          </div>
          <div className="actions shrink-0">
            <Link className="btn btn-primary" href="/quote">
              Décrire mon projet
            </Link>
            <Link className="btn btn-quiet" href="/portfolio">
              Voir des exemples
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
}
