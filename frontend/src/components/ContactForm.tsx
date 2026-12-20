'use client';

import { useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';

const SUBJECT_OPTIONS = [
    'Question Générale',
    'Don & Construction',
    'Intention de Prière',
    'Baptême / Mariage',
];

function getInitialSubject(param: string | null): string {
    if (param === 'priere') return 'Intention de Prière';
    if (param === 'don') return 'Don & Construction';
    return SUBJECT_OPTIONS[0];
}

export default function ContactForm() {
    const searchParams = useSearchParams();
    const [fullName, setFullName] = useState('');
    const [phone, setPhone] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState(() => getInitialSubject(searchParams.get('sujet')));
    const [message, setMessage] = useState('');
    const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
    const [feedback, setFeedback] = useState('');

    const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setStatus('submitting');
        setFeedback('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fullName, phone, email, subject, message }),
            });
            const data = (await response.json()) as { message?: string; error?: string };

            if (!response.ok) {
                setStatus('error');
                setFeedback(data.error || "Impossible d'envoyer le message.");
                return;
            }

            setStatus('success');
            setFeedback(data.message || 'Votre message a bien été envoyé.');
            setFullName('');
            setPhone('');
            setEmail('');
            setMessage('');
        } catch {
            setStatus('error');
            setFeedback("Erreur réseau : impossible de joindre le serveur.");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-6" noValidate>
            {status === 'success' && (
                <div
                    role="status"
                    className="p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm font-medium"
                >
                    {feedback}
                </div>
            )}

            {status === 'error' && (
                <div
                    role="alert"
                    className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-sm font-medium"
                >
                    {feedback}
                </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold uppercase text-gray-500 mb-2">
                        Nom Complet *
                    </label>
                    <input
                        id="contact-name"
                        name="fullName"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        className="w-full bg-white text-slate-900 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                        placeholder="Jean Kodjo"
                    />
                </div>
                <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold uppercase text-gray-500 mb-2">
                        Téléphone
                    </label>
                    <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full bg-white text-slate-900 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                        placeholder="+228 90 00 00 00"
                    />
                </div>
            </div>

            <div>
                <label htmlFor="contact-email" className="block text-xs font-bold uppercase text-gray-500 mb-2">
                    Email *
                </label>
                <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white text-slate-900 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                    placeholder="nom@exemple.com"
                />
            </div>

            <div>
                <label htmlFor="contact-subject" className="block text-xs font-bold uppercase text-gray-500 mb-2">
                    Sujet
                </label>
                <select
                    id="contact-subject"
                    name="subject"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    className="w-full bg-white text-slate-900 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none"
                >
                    {SUBJECT_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                            {option}
                        </option>
                    ))}
                </select>
            </div>

            <div>
                <label htmlFor="contact-message" className="block text-xs font-bold uppercase text-gray-500 mb-2">
                    Message *
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-white text-slate-900 border border-gray-200 p-4 rounded-xl focus:ring-2 focus:ring-gold outline-none h-32"
                    placeholder="Votre message ou intention de prière..."
                />
            </div>

            <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full bg-deep-red text-white py-4 rounded-xl font-bold text-lg hover:bg-slate-800 disabled:opacity-60 transition-all shadow-lg hover:shadow-xl cursor-pointer"
            >
                {status === 'submitting' ? 'Envoi en cours...' : 'Envoyer le message'}
            </button>
        </form>
    );
}
