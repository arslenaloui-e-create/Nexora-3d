import { db } from '@/lib/db';
import { pageUser } from '@/lib/guard';
import { PROJECT_STATUS, PROJECT_PROGRESS, label, date, dateTime } from '@/lib/labels';
import { Empty, PageHead, Pill, Progress } from '@/components/ui';
import FileList from '@/components/FileList';
import UploadForm from '@/components/UploadForm';

const WORKFLOW_STAGES = [
  { key: 'DRAFT', label: 'Analyse' },
  { key: 'IN_PROGRESS', label: 'Conception & Production' },
  { key: 'REVIEW', label: 'Validation' },
  { key: 'COMPLETED', label: 'Terminé' },
] as const;

const STAGE_ORDER: Record<string, number> = {
  DRAFT: 0,
  IN_PROGRESS: 1,
  REVIEW: 2,
  COMPLETED: 3,
  ARCHIVED: 3,
};

export default async function Projects() {
  const u = await pageUser('CLIENT');
  const rows = await db.project.findMany({
    where: { clientId: u.id },
    include: {
      history: { orderBy: { createdAt: 'desc' } },
      files: { include: { owner: { select: { role: true } } }, orderBy: { createdAt: 'desc' } },
    },
    orderBy: { updatedAt: 'desc' },
  });

  return (
    <>
      <PageHead title="Mes projets" text="L’avancement, les étapes franchies, l’historique et les fichiers de chaque projet." />
      {rows.length === 0 ? (
        <Empty
          title="Aucun projet pour l’instant."
          text="Un projet est créé par Nexora 3D quand votre devis est accepté. Vous pouvez commencer par une demande."
          href="/quote"
          action="Demander un devis"
        />
      ) : rows.map((p, i) => {
        const currentIdx = STAGE_ORDER[p.status] ?? 0;
        return (
          <details className="project" key={p.id} open={i === 0}>
            <summary>
              <div>
                <h3>{p.title}</h3>
                <span className="muted small">Mis à jour le {date(p.updatedAt)}</span>
              </div>
              <span className="actions">
                <span className="small muted">{PROJECT_PROGRESS[p.status]} %</span>
                <Pill map={PROJECT_STATUS} value={p.status} />
              </span>
              <div style={{ gridColumn: '1 / -1', display: 'grid', gap: 10 }}>
                <Progress status={p.status} />
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1">
                  {WORKFLOW_STAGES.map((stage, idx) => {
                    const reached = idx <= currentIdx;
                    const active = idx === currentIdx && p.status !== 'COMPLETED' && p.status !== 'ARCHIVED';
                    return (
                      <div
                        key={stage.key}
                        className={`flex items-center gap-2 rounded-lg border px-2.5 py-1.5 text-xs font-medium ${
                          active
                            ? 'border-nexora-primary/60 bg-nexora-primary-wash text-nexora-primary'
                            : reached
                              ? 'border-nexora-border bg-nexora-bg-secondary text-nexora-text'
                              : 'border-nexora-border/60 bg-transparent text-nexora-muted opacity-65'
                        }`}
                      >
                        <span
                          className={`h-2 w-2 rounded-full ${
                            active
                              ? 'bg-[#B6FF00] animate-pulse'
                              : reached
                                ? 'bg-nexora-primary'
                                : 'bg-nexora-border'
                          }`}
                        />
                        <span>{stage.label}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </summary>
            <div className="project-body">
              <p style={{ whiteSpace: 'pre-line' }}>{p.description}</p>
              <div className="grid-2">
                <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                  <h4 style={{ margin: 0 }}>Historique</h4>
                  <ol className="timeline">
                    {p.history.map(h => (
                      <li key={h.id}>
                        <strong>{label(PROJECT_STATUS, h.status)}</strong>
                        {h.note && <> — {h.note}</>}
                        <br />
                        <small>{dateTime(h.createdAt)}</small>
                      </li>
                    ))}
                  </ol>
                </div>
                <div style={{ display: 'grid', gap: 12, alignContent: 'start' }}>
                  <h4 style={{ margin: 0 }}>Fichiers du projet</h4>
                  <FileList files={p.files.map(f => ({ id: f.id, originalName: f.originalName, size: f.size, createdAt: f.createdAt, mine: f.ownerId === u.id, byNexora: f.owner.role === 'ADMIN' }))} />
                  <UploadForm projectId={p.id} label="Ajouter un fichier à ce projet" />
                </div>
              </div>
            </div>
          </details>
        );
      })}
    </>
  );
}
