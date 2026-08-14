import { useState } from 'react';
import { useT } from '../LanguageContext';
import { downloadProgramPdf } from '../lib/programPdf';
import { downloadIcs } from '../lib/calendarEvent';

export default function KeepACopy() {
  const t = useT();
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  const getProgramme = async () => {
    setBusy(true);
    setFailed(false);
    try {
      await downloadProgramPdf(t);
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="mt-16 flex flex-col items-center gap-4">
      <div className="flex w-full max-w-md flex-col gap-3 sm:flex-row sm:justify-center">
        <button
          type="button"
          onClick={getProgramme}
          disabled={busy}
          className="rounded-sm border border-gold/50 px-6 py-3 font-sans text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10 disabled:opacity-60"
        >
          {busy ? t.downloads.preparing : t.downloads.programme}
        </button>
        <button
          type="button"
          onClick={() => downloadIcs(t.hero.title)}
          className="rounded-sm border border-gold/50 px-6 py-3 font-sans text-[11px] uppercase tracking-widest2 text-gold transition-colors duration-300 hover:border-gold hover:bg-gold/10"
        >
          {t.downloads.calendar}
        </button>
      </div>

      <p className="max-w-sm text-center font-body text-sm text-onsurface/55">
        {t.downloads.hint}
      </p>

      {failed ? (
        <p role="alert" className="text-center font-sans text-[11px] text-neon-coral">
          {t.downloads.failed}
        </p>
      ) : null}
    </div>
  );
}
