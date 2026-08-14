import { invitationConfig } from '../config';
import type { Copy } from '../i18n';

/**
 * Builds the printable programme.
 *
 * jsPDF is imported lazily inside the function (~129KB gzipped), so it is only
 * fetched by guests who actually tap the button and the main bundle grows by a
 * few KB rather than by a whole PDF engine.
 */

const CREAM: [number, number, number] = [251, 249, 245];
const INK: [number, number, number] = [26, 24, 21];
const GOLD: [number, number, number] = [156, 119, 51];
const MUTED: [number, number, number] = [110, 102, 92];

/**
 * jsPDF's built-in fonts are Latin-1 only. An emoji does not merely fail to
 * draw — it corrupts and stretches the entire text run it appears in. Every
 * string drawn into the document goes through here first.
 */
function clean(value: string): string {
  return (
    value
      .replace(/[\u{1F000}-\u{1FAFF}\u{2190}-\u{27BF}\u{FE00}-\u{FE0F}\u{2B00}-\u{2BFF}]/gu, '')
      // Typographic punctuation has no Latin-1 code point, so it would be
      // dropped by the strip below. Transliterate rather than lose it —
      // otherwise "— made by …" prints as "made by …".
      .replace(/[—–]/g, '-')
      .replace(/[‘’]/g, "'")
      .replace(/[“”]/g, '"')
      .replace(/…/g, '...')
      .replace(/[^\x20-\xFF]/g, '')
      .replace(/\s+/g, ' ')
      .trim()
  );
}

export async function downloadProgramPdf(t: Copy): Promise<void> {
  const { jsPDF } = await import('jspdf');

  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const margin = 18;
  const contentWidth = pageWidth - margin * 2;

  let y = 0;

  const paintPage = () => {
    doc.setFillColor(...CREAM);
    doc.rect(0, 0, pageWidth, pageHeight, 'F');
    doc.setFontSize(8);
    doc.setTextColor(...MUTED);
    doc.setFont('helvetica', 'italic');
    doc.text(clean(invitationConfig.creatorCredit), pageWidth / 2, pageHeight - 10, {
      align: 'center',
    });
  };

  const newPage = () => {
    doc.addPage();
    paintPage();
    y = margin + 6;
  };

  /** Adds a page when `needed` millimetres will not fit below the footer. */
  const room = (needed: number) => {
    if (y + needed > pageHeight - 20) newPage();
  };

  const rule = (width = contentWidth, gapAfter = 8) => {
    doc.setDrawColor(...GOLD);
    doc.setLineWidth(0.3);
    doc.line(margin, y, margin + width, y);
    y += gapAfter;
  };

  const heading = (text: string, size = 13) => {
    room(16);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(size);
    doc.setTextColor(...GOLD);
    doc.text(clean(text), margin, y);
    y += size * 0.45 + 3;
  };

  const line = (text: string, size = 10, italic = false) => {
    doc.setFont('helvetica', italic ? 'italic' : 'normal');
    doc.setFontSize(size);
    doc.setTextColor(...INK);
    const wrapped = doc.splitTextToSize(clean(text), contentWidth) as string[];
    for (const row of wrapped) {
      room(8);
      doc.text(row, margin, y);
      y += size * 0.42 + 1.6;
    }
  };

  paintPage();

  // ---- Cover block -------------------------------------------------------
  y = 46;
  doc.setFont('times', 'bold');
  doc.setFontSize(26);
  doc.setTextColor(...INK);
  doc.text(clean(t.hero.title), pageWidth / 2, y, { align: 'center' });
  y += 10;

  doc.setFont('times', 'italic');
  doc.setFontSize(13);
  doc.setTextColor(...MUTED);
  doc.text(clean(t.hero.subtitle), pageWidth / 2, y, { align: 'center' });
  y += 10;

  doc.setDrawColor(...GOLD);
  doc.setLineWidth(0.4);
  doc.line(pageWidth / 2 - 26, y, pageWidth / 2 + 26, y);
  y += 12;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.setTextColor(...INK);
  for (const row of [
    t.scoop.dateDisplay,
    t.scoop.timeDisplay,
    invitationConfig.venue,
    invitationConfig.address,
  ]) {
    doc.text(clean(row), pageWidth / 2, y, { align: 'center' });
    y += 6.5;
  }
  y += 12;

  // ---- Running order -----------------------------------------------------
  heading(t.theNight.heading);
  rule();
  invitationConfig.program.forEach((item, i) => {
    room(9);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...GOLD);
    doc.text(clean(item.time), margin, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(11);
    doc.setTextColor(...INK);
    doc.text(clean(t.programTitles[i] ?? item.title), margin + 26, y);
    y += 8;
  });
  y += 8;

  // ---- Dress code --------------------------------------------------------
  room(40);
  heading(t.dressCode.heading);
  rule();
  line(t.dressCode.styleAlert, 10, true);
  y += 2;
  line(
    `${t.dressCode.women}: ${t.dressCode.womenColors.join(', ')}`,
    10,
  );
  line(`${t.dressCode.men}: ${t.dressCode.menColors.join(', ')}`, 10);
  y += 10;

  // ---- Entourage ---------------------------------------------------------
  const groups: Array<{ title: string; names: string[] }> = [
    { title: t.roses.label, names: invitationConfig.roses },
    { title: t.gossips.label, names: invitationConfig.gossipsAndShots.names },
    { title: t.gifts.label, names: invitationConfig.giftBearers },
    { title: t.blueBills.label, names: invitationConfig.billBearers },
  ];

  for (const group of groups) {
    if (group.names.length === 0) continue;
    const rows = Math.ceil(group.names.length / 2);
    room(18 + rows * 6.5);
    heading(group.title);
    rule();

    const columnWidth = contentWidth / 2;
    const startY = y;
    let maxY = y;
    group.names.forEach((name, i) => {
      const column = i < rows ? 0 : 1;
      const rowIndex = i - column * rows;
      const x = margin + column * columnWidth;
      const rowY = startY + rowIndex * 6.5;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(10);
      doc.setTextColor(...MUTED);
      doc.text(`${i + 1}.`, x, rowY);
      doc.setTextColor(...INK);
      doc.text(clean(name), x + 8, rowY);
      maxY = Math.max(maxY, rowY);
    });
    y = maxY + 12;
  }

  doc.save('shai-birthday-programme.pdf');
}
