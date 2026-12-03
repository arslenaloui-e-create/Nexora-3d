
import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { contactSchema } from '@/lib/validators';
import { rateLimit } from '@/lib/rate-limit';
import { adminInbox, escapeHtml, sendMail } from '@/lib/mail';
import { notifyAdmins } from '@/lib/notify';
import { apiError, clientIp, jsonError } from '@/lib/api';
import { saveUpload, uploadError } from '@/lib/files';

export async function POST(req: Request) {
  try {
    if (!rateLimit(`contact:${clientIp(req)}`, 5, 60_000)) {
      return jsonError(
        'Trop de messages envoyés. Réessayez dans une minute.',
        429,
      );
    }

    const contentType = req.headers.get('content-type') || '';
    let payload: Record<string, string> = {};
    let attachedFiles: File[] = [];

    if (contentType.includes('multipart/form-data')) {
      const fd = await req.formData();

      payload = {
        name: String(fd.get('name') ?? ''),
        email: String(fd.get('email') ?? ''),
        phone: String(fd.get('phone') ?? ''),
        subject: String(fd.get('subject') ?? ''),
        budget: String(fd.get('budget') ?? ''),
        message: String(fd.get('message') ?? ''),
        website: String(fd.get('website') ?? ''),
      };

      attachedFiles = fd
        .getAll('files')
        .filter((f): f is File => f instanceof File && f.size > 0)
        .slice(0, 5);
    } else {
      payload = await req.json();
    }

    const d = contactSchema.parse(payload);

    if (d.website) {
      return NextResponse.json({ message: 'Message envoyé.' });
    }

    // Enregistrement des pièces jointes
    const savedAttachments: {
      originalName: string;
      storedName: string;
      size: number;
    }[] = [];

    for (const file of attachedFiles) {
      try {
        const stored = await saveUpload(file);
        savedAttachments.push(stored);
      } catch (err) {
        return jsonError(uploadError(err), 400);
      }
    }

    // Ajout du budget et des fichiers au message enregistré
    const extraParts: string[] = [];

    if (d.budget) {
      extraParts.push(`Budget indicatif : ${d.budget}`);
    }

    if (savedAttachments.length) {
      extraParts.push(
        `Fichiers joints (${savedAttachments.length}) : ${savedAttachments
          .map((a) => `${a.originalName} [${a.storedName}]`)
          .join(', ')}`,
      );
    }

    const storedMessage = extraParts.length
      ? `${d.message}\n\n---\n${extraParts.join('\n')}`
      : d.message;

    // Enregistrement du message en base de données
    const row = await db.contactMessage.create({
      data: {
        name: d.name,
        email: d.email,
        phone: d.phone || null,
        subject: d.subject,
        message: storedMessage,
      },
    });

    // Notification interne : son échec ne doit pas bloquer le formulaire
    try {
      await notifyAdmins(
        'CONTACT',
        `Nouveau message de ${row.name} : ${row.subject}`,
      );
    } catch (error) {
      console.error('CONTACT_INTERNAL_NOTIFICATION_FAILED', {
        messageId: row.id,
      });
    }

    // Envoi de l'e-mail à l'administration
    const emailSent = await sendMail(
      adminInbox(),
      `Contact — ${row.subject}`,
      `
        <h2>Nouveau message depuis le site Nexora 3D</h2>
        <p><strong>Nom :</strong> ${escapeHtml(row.name)}</p>
        <p><strong>E-mail :</strong> ${escapeHtml(row.email)}</p>
        ${row.phone ? `<p><strong>Téléphone :</strong> ${escapeHtml(row.phone)}</p>` : ''}
        <p><strong>Sujet :</strong> ${escapeHtml(row.subject)}</p>
        ${d.budget ? `<p><strong>Budget :</strong> ${escapeHtml(d.budget)}</p>` : ''}
        <p><strong>Message :</strong></p>
        <p style="white-space:pre-wrap">${escapeHtml(d.message)}</p>
        ${
          savedAttachments.length
            ? `<p><strong>Fichiers joints :</strong> ${savedAttachments
                .map((a) => escapeHtml(a.originalName))
                .join(', ')}</p>`
            : ''
        }
      `,
    );

    if (!emailSent) {
      console.error('CONTACT_EMAIL_FAILED', {
        messageId: row.id,
      });
    }

    return NextResponse.json({
      message:
        'Message envoyé. Nous vous répondons par email, en général sous 24 h.',
    });
  } catch (e) {
    return apiError(e, 'Envoi impossible pour le moment.');
  }
}
