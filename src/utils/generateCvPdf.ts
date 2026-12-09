import { jsPDF } from 'jspdf';
import {
  ALL_SKILLS,
  EXPERIENCES,
  PROFILE,
  SKILL_GROUPS,
} from '../data/profileData';

export type CvTemplate = 'executive' | 'modern' | 'ats';
export type AccentTheme = 'cobalt' | 'slate' | 'forest' | 'burgundy';

interface PdfOptions {
  template?: CvTemplate;
  accent?: AccentTheme;
  showAvailability?: boolean;
  includePhoto?: boolean;
}

const PDF_COLORS: Record<
  AccentTheme,
  {
    primary: [number, number, number];
    sidebar: [number, number, number];
    soft: [number, number, number];
  }
> = {
  cobalt: {
    primary: [29, 78, 216],
    sidebar: [15, 23, 42],
    soft: [239, 246, 255],
  },
  slate: {
    primary: [15, 23, 42],
    sidebar: [10, 15, 28],
    soft: [241, 245, 249],
  },
  forest: {
    primary: [6, 95, 70],
    sidebar: [6, 44, 34],
    soft: [236, 253, 245],
  },
  burgundy: {
    primary: [136, 19, 55],
    sidebar: [28, 25, 23],
    soft: [255, 241, 242],
  },
};

async function loadCroppedPortraitDataUrl(src: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = 360;
        const canvas = document.createElement('canvas');
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        const minSide = Math.min(img.width, img.height);
        const sx = (img.width - minSide) / 2;
        const sy = Math.max(0, (img.height - minSide) * 0.12);
        ctx.drawImage(img, sx, sy, minSide, minSide, 0, 0, size, size);
        resolve(canvas.toDataURL('image/jpeg', 0.9));
      } catch {
        resolve(null);
      }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

export async function downloadCvPdf(options: PdfOptions = {}): Promise<void> {
  const {
    template = 'executive',
    accent = 'cobalt',
    showAvailability = true,
    includePhoto = true,
  } = options;

  const palette = PDF_COLORS[accent];
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const portraitDataUrl =
    includePhoto && template !== 'ats'
      ? await loadCroppedPortraitDataUrl(PROFILE.portraitPhoto)
      : null;

  if (template === 'executive') {
    const sidebarW = 68;
    const mainX = sidebarW + 10;
    const mainW = 210 - mainX - 12;

    // Dark Sidebar background
    doc.setFillColor(...palette.sidebar);
    doc.rect(0, 0, sidebarW, 297, 'F');

    let sideY = 16;
    if (portraitDataUrl) {
      doc.addImage(portraitDataUrl, 'JPEG', 14, sideY, 40, 40);
      sideY += 48;
    }

    // Contact block
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text('CONTACT', 12, sideY);
    sideY += 5.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(241, 245, 249);
    const contactLines = [
      PROFILE.location,
      PROFILE.phone,
      PROFILE.email,
      'Portfolio links available on request',
    ];
    contactLines.forEach((line) => {
      const wrapped = doc.splitTextToSize(line, sidebarW - 22);
      doc.text(wrapped, 12, sideY);
      sideY += wrapped.length * 4 + 2;
    });

    // Education
    sideY += 4;
    doc.setDrawColor(71, 85, 105);
    doc.line(12, sideY, sidebarW - 10, sideY);
    sideY += 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(148, 163, 184);
    doc.text('EDUCATION', 12, sideY);
    sideY += 5.5;

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(9);
    doc.text(PROFILE.education.degree, 12, sideY);
    sideY += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setTextColor(203, 213, 225);
    doc.setFontSize(8.5);
    doc.text(PROFILE.education.institution, 12, sideY);
    sideY += 4.2;
    doc.text(PROFILE.education.year, 12, sideY);

    // Core Skills
    sideY += 6;
    doc.line(12, sideY, sidebarW - 10, sideY);
    sideY += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.2);
    doc.setTextColor(148, 163, 184);
    doc.text('CORE SKILLS', 12, sideY);
    sideY += 5;

    SKILL_GROUPS.forEach((group) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8);
      doc.setTextColor(255, 255, 255);
      doc.text(group.title, 12, sideY);
      sideY += 3.6;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(7.6);
      doc.setTextColor(203, 213, 225);
      group.items.forEach((skill) => {
        const wrapped = doc.splitTextToSize(`• ${skill}`, sidebarW - 22);
        doc.text(wrapped, 12, sideY);
        sideY += wrapped.length * 3.3 + 0.5;
      });
      sideY += 2;
    });

    if (showAvailability) {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.8);
      doc.setTextColor(255, 255, 255);
      doc.text('AVAILABILITY', 12, 279);
      doc.setFont('helvetica', 'normal');
      doc.setTextColor(203, 213, 225);
      const availWrapped = doc.splitTextToSize(
        'Immediate start · Open to remote Shopify & e-commerce roles globally.',
        sidebarW - 22
      );
      doc.text(availWrapped, 12, 283.5);
    }

    // Main Right Column
    let mainY = 20;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(15, 23, 42);
    doc.text(PROFILE.name, mainX, mainY);
    mainY += 6.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...palette.primary);
    const roleWrapped = doc.splitTextToSize(PROFILE.targetRoles.join('  ·  '), mainW);
    doc.text(roleWrapped, mainX, mainY);
    mainY += roleWrapped.length * 4 + 3;

    doc.setDrawColor(...palette.primary);
    doc.setLineWidth(0.4);
    doc.line(mainX, mainY, 198, mainY);
    mainY += 7;

    // Summary
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('PROFESSIONAL SUMMARY', mainX, mainY);
    mainY += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(51, 65, 85);
    const summaryLines = doc.splitTextToSize(PROFILE.summary, mainW);
    doc.text(summaryLines, mainX, mainY);
    mainY += summaryLines.length * 4.3 + 7;

    // Experience
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('PROFESSIONAL EXPERIENCE', mainX, mainY);
    mainY += 6;

    EXPERIENCES.forEach((exp) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(10);
      doc.setTextColor(15, 23, 42);
      doc.text(`${exp.role}, ${exp.company}`, mainX, mainY);

      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(100, 116, 139);
      doc.text(exp.period, 198, mainY, { align: 'right' });
      mainY += 5;

      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      exp.highlights.forEach((bullet) => {
        const bLines = doc.splitTextToSize(`• ${bullet}`, mainW - 2);
        doc.text(bLines, mainX + 1, mainY);
        mainY += bLines.length * 4.1 + 1.2;
      });
      mainY += 4;
    });

    // Projects
    doc.setDrawColor(226, 232, 240);
    doc.line(mainX, mainY, 198, mainY);
    mainY += 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('PROJECTS & VENTURE WORK', mainX, mainY);
    mainY += 5.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Shop Link — E-Commerce Technology Startup', mainX, mainY);
    mainY += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const shopLinkLines = doc.splitTextToSize(
      'Building an e-commerce technology startup centered on streamlined storefront links, structured catalog management, and automated merchant workflows.',
      mainW
    );
    doc.text(shopLinkLines, mainX, mainY);
    mainY += shopLinkLines.length * 4.1 + 3.5;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text('Practical Website / Web-App Development Work', mainX, mainY);
    mainY += 4.3;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const webWorkLines = doc.splitTextToSize(
      'Built websites and web-based systems through practical development work applying frontend/backend fundamentals and AI workflow tooling.',
      mainW
    );
    doc.text(webWorkLines, mainX, mainY);
  } else if (template === 'modern') {
    // Top Color Header
    const headerH = 44;
    doc.setFillColor(...palette.primary);
    doc.rect(0, 0, 210, headerH, 'F');

    const textStartX = portraitDataUrl ? 44 : 14;
    if (portraitDataUrl) {
      doc.addImage(portraitDataUrl, 'JPEG', 14, 9, 24, 24);
    }

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(22);
    doc.setTextColor(255, 255, 255);
    doc.text(PROFILE.name, textStartX, 19);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.5);
    doc.setTextColor(241, 245, 249);
    doc.text(PROFILE.targetRoles.join('  |  '), textStartX, 25.5);

    doc.setFontSize(8.5);
    const contactBar = `${PROFILE.location}  ·  ${PROFILE.phone}  ·  ${PROFILE.email}${
      showAvailability ? '  ·  Available Immediately' : ''
    }`;
    doc.text(contactBar, 14, 38);

    // Summary box
    let y = headerH + 8;
    doc.setFillColor(...palette.soft);
    const summaryLines = doc.splitTextToSize(PROFILE.summary, 174);
    const boxH = summaryLines.length * 4.3 + 12;
    doc.roundedRect(14, y, 182, boxH, 2, 2, 'F');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(...palette.primary);
    doc.text('PROFESSIONAL SUMMARY', 18, y + 6);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(30, 41, 59);
    doc.text(summaryLines, 18, y + 11.5);

    y += boxH + 8;

    // 2 columns below
    const leftX = 14;
    const leftW = 114;
    const rightX = 136;
    const rightW = 60;

    let ly = y;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('PROFESSIONAL EXPERIENCE', leftX, ly);
    doc.setDrawColor(...palette.primary);
    doc.line(leftX, ly + 1.5, leftX + leftW, ly + 1.5);
    ly += 7;

    EXPERIENCES.forEach((exp) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(15, 23, 42);
      doc.text(`${exp.role} — ${exp.company}`, leftX, ly);
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(100, 116, 139);
      doc.text(exp.period, leftX + leftW, ly, { align: 'right' });
      ly += 4.8;

      doc.setFontSize(8.8);
      doc.setTextColor(51, 65, 85);
      exp.highlights.forEach((b) => {
        const bLines = doc.splitTextToSize(`• ${b}`, leftW - 2);
        doc.text(bLines, leftX + 1, ly);
        ly += bLines.length * 4 + 1;
      });
      ly += 3.5;
    });

    ly += 2;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('PROJECTS', leftX, ly);
    doc.line(leftX, ly + 1.5, leftX + leftW, ly + 1.5);
    ly += 7;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text('Shop Link (Startup)', leftX, ly);
    ly += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    const sl = doc.splitTextToSize(
      'Building an e-commerce technology startup focused on storefront connectivity and automated operations.',
      leftW
    );
    doc.text(sl, leftX, ly);
    ly += sl.length * 4 + 3;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.2);
    doc.setTextColor(15, 23, 42);
    doc.text('Practical Website / Web-App Development Work', leftX, ly);
    ly += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(51, 65, 85);
    const pw = doc.splitTextToSize(
      'Built websites and web-based systems through practical development work.',
      leftW
    );
    doc.text(pw, leftX, ly);

    // Right Column
    let ry = y;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('TECHNICAL & OPS SKILLS', rightX, ry);
    doc.line(rightX, ry + 1.5, rightX + rightW, ry + 1.5);
    ry += 7;

    SKILL_GROUPS.forEach((group) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(8.8);
      doc.setTextColor(15, 23, 42);
      doc.text(group.title, rightX, ry);
      ry += 4.2;
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.3);
      doc.setTextColor(51, 65, 85);
      group.items.forEach((item) => {
        const lines = doc.splitTextToSize(`· ${item}`, rightW);
        doc.text(lines, rightX, ry);
        ry += lines.length * 3.8 + 0.8;
      });
      ry += 3;
    });

    ry += 3;
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text('EDUCATION', rightX, ry);
    doc.line(rightX, ry + 1.5, rightX + rightW, ry + 1.5);
    ry += 7;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.setTextColor(15, 23, 42);
    doc.text(PROFILE.education.degree, rightX, ry);
    ry += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(51, 65, 85);
    doc.text(PROFILE.education.institution, rightX, ry);
    ry += 4.2;
    doc.text(PROFILE.education.year, rightX, ry);
  } else {
    // ATS Clean Single-Column
    const marginX = 16;
    const width = 210 - marginX * 2;
    let y = 18;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(20);
    doc.setTextColor(15, 23, 42);
    doc.text(PROFILE.name, marginX, y);
    y += 6;

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(...palette.primary);
    doc.text(PROFILE.targetRoles.join('  |  '), marginX, y);
    y += 5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.8);
    doc.setTextColor(71, 85, 105);
    doc.text(
      `${PROFILE.location} · ${PROFILE.phone} · ${PROFILE.email}${
        showAvailability ? ' · Available Immediately (Remote)' : ''
      }`,
      marginX,
      y
    );
    y += 4;
    doc.setDrawColor(148, 163, 184);
    doc.line(marginX, y, 210 - marginX, y);
    y += 7;

    const addSectionTitle = (title: string) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.5);
      doc.setTextColor(15, 23, 42);
      doc.text(title.toUpperCase(), marginX, y);
      doc.setDrawColor(203, 213, 225);
      doc.line(marginX, y + 1.5, 210 - marginX, y + 1.5);
      y += 6.5;
    };

    addSectionTitle('Professional Summary');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(51, 65, 85);
    const sumLines = doc.splitTextToSize(PROFILE.summary, width);
    doc.text(sumLines, marginX, y);
    y += sumLines.length * 4.3 + 6;

    addSectionTitle('Core Skills');
    const skillLines = doc.splitTextToSize(ALL_SKILLS.join(' · '), width);
    doc.text(skillLines, marginX, y);
    y += skillLines.length * 4.3 + 6;

    addSectionTitle('Professional Experience');
    EXPERIENCES.forEach((exp) => {
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(9.8);
      doc.setTextColor(15, 23, 42);
      doc.text(
        `${exp.role}, ${exp.company}${exp.location ? ` (${exp.location})` : ''}`,
        marginX,
        y
      );
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.8);
      doc.setTextColor(71, 85, 105);
      doc.text(exp.period, 210 - marginX, y, { align: 'right' });
      y += 4.8;

      doc.setFontSize(9);
      doc.setTextColor(51, 65, 85);
      exp.highlights.forEach((b) => {
        const bLines = doc.splitTextToSize(`• ${b}`, width - 3);
        doc.text(bLines, marginX + 2, y);
        y += bLines.length * 4.2 + 1;
      });
      y += 3.5;
    });

    y += 2;
    addSectionTitle('Projects');
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    const proj1 = doc.splitTextToSize(
      'Shop Link: Building an e-commerce technology startup for storefront connectivity and automated operations.',
      width
    );
    doc.text(proj1, marginX, y);
    y += proj1.length * 4.2 + 2.5;
    const proj2 = doc.splitTextToSize(
      'Practical Website / Web-App Development Work: Built websites and web-based systems through practical development work.',
      width
    );
    doc.text(proj2, marginX, y);
    y += proj2.length * 4.2 + 6;

    addSectionTitle('Education');
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    doc.text(`${PROFILE.education.degree}, ${PROFILE.education.institution}`, marginX, y);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9);
    doc.setTextColor(71, 85, 105);
    doc.text(PROFILE.education.year, 210 - marginX, y, { align: 'right' });
  }

  doc.save('Abdulmalik_Kolawole_CV.pdf');
}
