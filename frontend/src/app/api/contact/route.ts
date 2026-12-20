import { NextResponse } from 'next/server';

interface ContactPayload {
    fullName?: string;
    phone?: string;
    email?: string;
    subject?: string;
    message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
    try {
        const body = (await request.json()) as ContactPayload;
        const fullName = (body.fullName || '').trim();
        const phone = (body.phone || '').trim();
        const email = (body.email || '').trim();
        const subject = (body.subject || 'Question Générale').trim();
        const message = (body.message || '').trim();

        if (!fullName || fullName.length < 2) {
            return NextResponse.json(
                { error: 'Veuillez renseigner votre nom complet.' },
                { status: 400 }
            );
        }

        if (!email || !EMAIL_REGEX.test(email)) {
            return NextResponse.json(
                { error: 'Veuillez renseigner une adresse email valide.' },
                { status: 400 }
            );
        }

        if (!message || message.length < 10) {
            return NextResponse.json(
                { error: 'Votre message doit contenir au moins 10 caractères.' },
                { status: 400 }
            );
        }

        const payload = {
            fullName,
            phone,
            email,
            subject,
            message,
            receivedAt: new Date().toISOString(),
        };

        // Optional external webhook (e.g., Formspree, Make, n8n, or WordPress endpoint)
        const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
        if (webhookUrl) {
            const webhookRes = await fetch(webhookUrl, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload),
            });
            if (!webhookRes.ok) {
                console.error('[Contact Webhook Error]', webhookRes.status, webhookRes.statusText);
                return NextResponse.json(
                    { error: "Impossible de transmettre le message pour le moment. Veuillez réessayer." },
                    { status: 502 }
                );
            }
        } else {
            console.info('[Contact Paroisse]', JSON.stringify(payload));
        }

        return NextResponse.json({
            success: true,
            message: 'Merci ! Votre message a bien été transmis au secrétariat paroissial.',
        });
    } catch (error) {
        console.error('[Contact API Error]', error);
        return NextResponse.json(
            { error: 'Une erreur est survenue lors de l’envoi du message.' },
            { status: 500 }
        );
    }
}
