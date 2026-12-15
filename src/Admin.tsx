import { useEffect, useState } from 'react';
import { Check, Link as LinkIcon, MessageSquare, Sparkles } from 'lucide-react';
import { PREFIXES, buildDisplayName } from './guest';

const BRIDE_NAME = 'Ruchini';
const GROOM_NAME = 'Avishka';

export default function Admin() {
  const [prefix, setPrefix] = useState<string>('Mr.');
  const [guestName, setGuestName] = useState('');
  const [generated, setGenerated] = useState<{ link: string; displayName: string } | null>(null);
  const [toast, setToast] = useState('');

  // The site locks page scrolling (html/body overflow: hidden) for the invitation; allow it here.
  useEffect(() => {
    const els = [document.documentElement, document.body];
    els.forEach((el) => (el.style.overflow = 'auto'));
    return () => els.forEach((el) => (el.style.overflow = ''));
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2000);
    return () => clearTimeout(t);
  }, [toast]);

  const generate = () => {
    const name = guestName.trim().replace(/\s+/g, ' ');
    if (!name) {
      setToast('Please enter a guest name');
      return;
    }
    const link = `${window.location.origin}/${encodeURIComponent(name)}?prefix=${encodeURIComponent(prefix)}`;
    setGenerated({ link, displayName: buildDisplayName(prefix, name) });
  };

  const message = generated
    ? `Dear ${generated.displayName} ❤️

With joyful hearts, we warmly invite you to celebrate one of the most special days of our lives as we begin our journey together.

Please view our wedding invitation and all the event details through the link below 🌐:

${generated.link}

Your presence would truly mean the world to us, and we would be honored to celebrate this beautiful moment together.

With love,
❤️ ${GROOM_NAME} & ${BRIDE_NAME}`
    : '';

  const copy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
    }
    setToast(label);
  };

  const inputCls = 'w-full p-4 rounded-xl border border-[#C0C0C0] focus:outline-none focus:border-[#996515] bg-[#FDF8F5] text-[#333333] font-medium transition-colors';

  return (
    <div className="min-h-screen bg-[#FDF8F5] p-6 md:p-12 font-sans text-[#3E2723]">
      <div className="max-w-3xl mx-auto bg-white p-8 md:p-12 rounded-3xl shadow-xl border border-[#996515]/20">
        <h1 className="text-4xl text-center font-playball text-[#996515] mb-2">Wedding Invitation</h1>
        <h2 className="text-xl text-center font-cinzel text-[#3E2723] mb-10 tracking-widest font-bold">Link Generator</h2>

        <form className="space-y-8" onSubmit={(e) => { e.preventDefault(); generate(); }}>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Select Prefix</label>
              <select value={prefix} onChange={(e) => setPrefix(e.target.value)} className={inputCls}>
                {PREFIXES.map((p) => <option key={p} value={p}>{p}</option>)}
              </select>
            </div>
            <div className="space-y-2 md:col-span-2">
              <label className="block text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Guest Name</label>
              <input type="text" placeholder="e.g. Sanjaya" value={guestName} onChange={(e) => setGuestName(e.target.value)} className={inputCls} />
            </div>
          </div>

          <button type="submit" className="w-full flex items-center justify-center gap-2 px-6 py-4 bg-[#996515] text-white font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#7a5111] transition-all shadow-lg">
            <Sparkles className="w-5 h-5" /> Generate Link
          </button>

          <div className="pt-6 border-t border-[#996515]/20 space-y-4">
            <h3 className="text-sm font-bold text-[#5C3A21] uppercase tracking-wider">Generated Link</h3>
            <div className="bg-[#FDF8F5] p-4 rounded-xl border border-[#C0C0C0] break-all text-sm text-[#333333]">
              {generated ? <a href={generated.link} target="_blank" rel="noreferrer" className="text-[#996515] underline">{generated.link}</a> : <span className="text-gray-400 italic">Click "Generate Link" to create the invitation link.</span>}
            </div>

            <h3 className="text-sm font-bold text-[#5C3A21] uppercase tracking-wider pt-2">Message Preview</h3>
            <div className="bg-[#FDF8F5] p-6 rounded-2xl border border-[#C0C0C0] whitespace-pre-wrap text-sm md:text-base text-[#333333] leading-relaxed">
              {generated ? message : <span className="text-gray-400 italic">The personalised message will appear here.</span>}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-end">
            <button type="button" onClick={() => generated && copy(generated.link, 'Link copied!')} disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-white border-2 border-[#996515] text-[#996515] font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#996515] hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed">
              <LinkIcon className="w-5 h-5" /> Copy Link Only
            </button>
            <button type="button" onClick={() => generated && copy(message, 'Message copied!')} disabled={!generated}
              className="flex items-center justify-center gap-2 px-6 py-4 bg-[#996515] text-white font-bold uppercase tracking-wider text-sm rounded-xl hover:bg-[#7a5111] transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed">
              <MessageSquare className="w-5 h-5" /> Copy Full Message
            </button>
          </div>
        </form>
      </div>

      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-[#3E2723] text-white text-sm px-5 py-3 rounded-full shadow-xl">
          <Check className="w-4 h-4" /> {toast}
        </div>
      )}
    </div>
  );
}
