import path from 'path';
import fs from 'fs/promises';
import crypto from 'crypto';
import { safeName } from './security';

const root = process.env.STORAGE_DIR
  ? path.resolve(process.env.STORAGE_DIR)
  : path.join(process.cwd(), 'storage');

function supabaseStorageConfig() {
  const url =
    process.env.SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL;

  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  const bucket = process.env.SUPABASE_STORAGE_BUCKET || 'client-files';

  if (!url || !key) {
    return null;
  }

  return {
    url: url.replace(/\/$/, ''),
    key,
    bucket,
  };
}

export const allowed = new Set([
  '.stl',
  '.step',
  '.stp',
  '.sldprt',
  '.sldasm',
  '.obj',
  '.3mf',
  '.pdf',
  '.zip',
  '.png',
  '.jpg',
  '.jpeg',
  '.webp',
]);

export const ACCEPT = [...allowed].join(',');

const MIME: Record<string, string> = {
  '.pdf': 'application/pdf',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.zip': 'application/zip',
};

function storageObjectUrl(
  config: { url: string; bucket: string },
  name: string,
): string {
  return (
    `${config.url}/storage/v1/object/` +
    `${encodeURIComponent(config.bucket)}/` +
    name.split('/').map(encodeURIComponent).join('/')
  );
}

function storageHeaders(key: string) {
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
  };
}

export function validateUpload(file: File): string {
  const ext = path.extname(file.name).toLowerCase();

  if (!allowed.has(ext)) {
    throw new Error('TYPE_NOT_ALLOWED');
  }

  const max = Number(process.env.MAX_UPLOAD_MB || 50) * 1024 * 1024;

  if (file.size > max) {
    throw new Error('FILE_TOO_LARGE');
  }

  if (file.size === 0) {
    throw new Error('FILE_EMPTY');
  }

  return ext;
}

export async function saveUpload(file: File) {
  const ext = validateUpload(file);

  const stored = `${crypto.randomUUID()}-${safeName(file.name)}`;
  const bytes = Buffer.from(await file.arrayBuffer());
  const config = supabaseStorageConfig();

  if (config) {
    const response = await fetch(
      storageObjectUrl(config, stored),
      {
        method: 'POST',
        headers: {
          ...storageHeaders(config.key),
          'Content-Type':
            MIME[ext] || 'application/octet-stream',
          'x-upsert': 'false',
        },
        body: bytes,
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      console.error(
        'SUPABASE STORAGE UPLOAD ERROR:',
        response.status,
        await response.text().catch(() => ''),
      );

      throw new Error('STORAGE_UPLOAD_FAILED');
    }
  } else {
    await fs.mkdir(root, { recursive: true });
    await fs.writeFile(path.join(root, stored), bytes);
  }

  return {
    storedName: stored,
    originalName: file.name.slice(0, 200),
    mimeType: MIME[ext] || 'application/octet-stream',
    size: file.size,
  };
}

export async function readStored(name: string): Promise<Buffer> {
  const safe = path.basename(name);
  const config = supabaseStorageConfig();

  if (config) {
    const response = await fetch(
      storageObjectUrl(config, safe),
      {
        headers: storageHeaders(config.key),
        cache: 'no-store',
      },
    );

    if (!response.ok) {
      console.error(
        'SUPABASE STORAGE READ ERROR:',
        response.status,
      );

      throw new Error('STORAGE_READ_FAILED');
    }

    return Buffer.from(await response.arrayBuffer());
  }

  return fs.readFile(path.join(root, safe));
}

export async function removeStored(name: string): Promise<void> {
  const safe = path.basename(name);
  const config = supabaseStorageConfig();

  if (config) {
    try {
      const response = await fetch(
        storageObjectUrl(config, safe),
        {
          method: 'DELETE',
          headers: storageHeaders(config.key),
          cache: 'no-store',
        },
      );

      if (!response.ok) {
        console.error(
          'SUPABASE STORAGE DELETE ERROR:',
          response.status,
        );

        throw new Error('STORAGE_DELETE_FAILED');
      }
    } catch (error) {
      console.error('SUPABASE STORAGE DELETE ERROR:', error);
      throw error;
    }

    return;
  }

  try {
    await fs.unlink(path.join(root, safe));
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;

    if (code !== 'ENOENT') {
      throw error;
    }
  }
}

export function uploadError(error: unknown): string {
  const message =
    error instanceof Error ? error.message : '';

  if (message === 'TYPE_NOT_ALLOWED') {
    return (
      'Format non accepté. Formats possibles : STL, STEP, STP, ' +
      'SLDPRT, SLDASM, OBJ, 3MF, PDF, ZIP, PNG, JPG, WebP.'
    );
  }

  if (message === 'FILE_TOO_LARGE') {
    return `Fichier trop lourd (${process.env.MAX_UPLOAD_MB || 50} Mo maximum par fichier).`;
  }

  if (message === 'FILE_EMPTY') {
    return 'Le fichier est vide.';
  }

  if (message === 'STORAGE_UPLOAD_FAILED') {
    return 'Impossible de sauvegarder le fichier. Réessaie plus tard.';
  }

  return 'Une erreur est survenue lors du traitement du fichier.';
}