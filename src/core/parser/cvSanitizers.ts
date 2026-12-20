import { CVData } from '../../types/cv';
import { cleanHumanText } from './metadataExtractor';
import { APP_LINKS } from '../../constants/links';

/**
 * Strips raw markdown headers (e.g. "## Professional Summary"), label prefixes ("**Summary:**"),
 * dividers, and markdown formatting wrappers from summary text.
 */
export function cleanSummary(summary: string): string {
  if (!summary) return '';
  let clean = summary.trim();

  // Strip markdown headers like "## Summary", "### Resumen Profesional"
  clean = clean.replace(/^#{1,6}\s+[^\n]*\n+/gm, '').trim();

  // Strip label prefixes like "**Summary:**", "**Summary**:", "**Resumen:**", "Summary:"
  clean = clean.replace(/^\*{0,2}(?:Resumen(?:\s+Profesional|\s+Ejecutivo)?|Professional\s+Summary|Executive\s+Summary|Perfil(?:\s+Profesional)?|Summary|Profil|Zusammenfassung|Sommario)(?::\*{0,2}|\*{0,2}:)\s*(\r?\n)?/i, '').trim();

  // Strip divider lines "---" or "==="
  clean = clean.replace(/^[-=_]{3,}\s*$/gm, '').trim();

  // Strip outer and inline markdown bolding, italics, and code markers
  clean = clean
    .replace(/\\([\[\]+*`_~\\-])/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\[\]]/g, '');

  // Strip any leftover leading asterisks, bullets, or headers
  clean = clean.replace(/^[*_`#\s]+/, '').replace(/[*_`\s]+$/, '').trim();

  return clean;
}

/**
 * Strips leading bullet characters (- , * , • , · , + , or 1. ) and markdown bolding from bullet text.
 */
export function cleanBulletText(bullet: string): string {
  if (!bullet) return '';
  return bullet
    .replace(/^(?:[-*•·+]|\d+\.)\s+/, '')
    .replace(/\\([\[\]+*`_~\\-])/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\[\]]/g, '')
    .trim();
}

/**
 * Cleans individual skill tag (stripping *, _, `, brackets, leading bullet dashes).
 */
export function cleanSkillItem(skill: string): string {
  if (!skill) return '';
  return skill
    .replace(/^[-*•·+]\s*/, '')
    .replace(/[*_`]/g, '')
    .replace(/[\[\]]/g, '')
    .trim();
}

/**
 * Cleans skill category title (stripping *, _, `, #, brackets, leading bullet dashes, trailing colons).
 */
export function cleanSkillCategory(category: string): string {
  if (!category) return '';
  return category
    .replace(/^[-*•·+]\s*/, '')
    .replace(/[*_`#]/g, '')
    .replace(/[\[\]]/g, '')
    .replace(/[:\s]+$/, '')
    .trim();
}

/**
 * Cleans education / certification item string into pure human-readable text.
 */
export function cleanEducationItem(item: string): string {
  if (!item) return '';
  let clean = item.replace(/^(?:[-–—•·+]|\*(?!\*))\s*/, '').trim();
  clean = clean.replace(/\[([^\]]+)\](?!\()/g, '$1');
  clean = clean
    .replace(/\\([\[\]+*`_~\\-])/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\[\]]/g, '')
    .trim();
  return clean;
}

/**
 * Cleans language item string into pure human-readable text (Language: Level).
 */
export function cleanLanguageItem(item: string): string {
  if (!item) return '';
  let clean = item.replace(/^(?:[-–—•·+]|\*(?!\*))\s*/, '').trim();
  clean = clean.replace(/\[([^\]]+)\](?!\()/g, '$1');
  clean = clean
    .replace(/\\([\[\]+*`_~\\-])/g, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/_([^_]+)_/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/[\[\]]/g, '')
    .trim();
  return clean;
}

/**
 * Regex matching availability patterns embedded in legal fields like workPermit or nationality.
 * Matches phrases like "– available now", "– Disponibilité immédiate", "– disponible de inmediato",
 * "– sofort verfügbar", "– disponibilité : 1 mois", "– availability: immediate", etc.
 */
export const EMBEDDED_AVAILABILITY_REGEX =
  /(?:^|[,•·|/–—-])\s*(?:(?:disponibilit[ée]|availability|verf[üu]gbarkeit|disponibilidad|disponibilit[àa])\s*[:：]?\s*([^,•·|/–—-][^,•·|/–—-]*)?|(?:disponible\s+(?:de\s+inmediato|ya|imm[ée]diatement|imm[ée]diate)|disponibilit[ée]\s+imm[ée]diate|available\s+(?:now|immediately)|immediately\s+available|immediate|sofort(?:\s+verf[üu]gbar)?|disponibile\s+subito))/gi;

/**
 * Strips embedded availability phrases from a string, returning the cleaned string and any detected availability.
 */
export function extractAndStripEmbeddedAvailability(text: string): { cleaned: string; detectedAvailability?: string } {
  if (!text || !text.trim()) return { cleaned: '' };

  let detectedAvailability: string | undefined;
  const matches = [...text.matchAll(EMBEDDED_AVAILABILITY_REGEX)];
  if (matches.length > 0) {
    const rawMatch = matches[0][0].replace(/^[•·/–—,\s|]+|[•·/–—,\s|]+$/g, '').trim();
    const valOnly = rawMatch.replace(/^(?:disponibilit[ée]|availability|verf[üu]gbarkeit|disponibilidad|disponibilit[àa])\s*[:：]?\s*/i, '').trim();
    detectedAvailability = valOnly || rawMatch;
  }

  const cleaned = text
    .replace(EMBEDDED_AVAILABILITY_REGEX, '')
    .replace(/^[•·/–—,\s|]+|[•·/–—,\s|]+$/g, '')
    .trim();

  return { cleaned, detectedAvailability };
}

/**
 * Regex matching origin prefixes across multiple languages (EN, FR, DE, ES, IT).
 */
export const ORIGIN_PREFIX_REGEX =
  /^\s*(?:place\s+of\s+origin|lieu\s+d['’]origine|originaire\s+de|lugar\s+de\s+origen|luogo\s+d['’]origine|heimatort|origin|origine|origen)\s*[:：]?\s*/i;

/**
 * Strips duplicate origin prefixes ("Place of Origin:", "Origin:", "Lieu d'origine:", etc.)
 * returning only the clean city/canton value (e.g. "Frutigen (BE)").
 */
export function cleanPlaceOfOrigin(val?: string): string {
  if (!val || !val.trim()) return '';
  let cleaned = cleanHumanText(val)
    .replace(/^[•·/–—,\s|]+|[•·/–—,\s|]+$/g, '')
    .trim();
  while (ORIGIN_PREFIX_REGEX.test(cleaned)) {
    cleaned = cleaned
      .replace(ORIGIN_PREFIX_REGEX, '')
      .replace(/^[•·/–—,\s|]+|[•·/–—,\s|]+$/g, '')
      .trim();
  }
  return cleaned;
}

/**
 * Sanitizes and enforces consistency across personal and legal metadata fields.
 * Guarantees:
 * 1. Zero availability leakage inside workPermit or nationality.
 * 2. If a specific availability exists (e.g. "since december 2026"), generic placeholders
 *    ("available now", "disponible ya", "disponibilité immédiate") are stripped completely.
 * 3. Zero duplicate origin prefixes in placeOfOrigin.
 * 4. Work permit and availability never contradict each other.
 */
export function sanitizeLegalMetadata<T extends Partial<CVData>>(data: T): T {
  if (!data) return data;

  const result: T = { ...data };

  let workPermit = data.workPermit ? cleanHumanText(data.workPermit) : undefined;
  let nationality = data.nationality ? cleanHumanText(data.nationality) : undefined;
  let availability = data.availability ? cleanHumanText(data.availability) : undefined;
  const placeOfOrigin = data.placeOfOrigin ? cleanPlaceOfOrigin(data.placeOfOrigin) : undefined;
  const civilStatus = data.civilStatus ? cleanHumanText(data.civilStatus) : undefined;
  const dateOfBirth = data.dateOfBirth ? cleanHumanText(data.dateOfBirth) : undefined;
  const drivingLicense = data.drivingLicense ? cleanHumanText(data.drivingLicense) : undefined;
  const references = data.references ? cleanHumanText(data.references) : undefined;

  // 1. Check for embedded availability in workPermit
  if (workPermit) {
    const { cleaned, detectedAvailability } = extractAndStripEmbeddedAvailability(workPermit);
    workPermit = cleaned || undefined;
    if (detectedAvailability && (!availability || !availability.trim())) {
      availability = detectedAvailability;
    }
  }

  // 2. Check for embedded availability in nationality
  if (nationality) {
    const { cleaned, detectedAvailability } = extractAndStripEmbeddedAvailability(nationality);
    nationality = cleaned || undefined;
    if (detectedAvailability && (!availability || !availability.trim())) {
      availability = detectedAvailability;
    }
  }

  // 3. Clean availability formatting
  if (availability) {
    availability = cleanHumanText(availability).replace(/^[•·/–—,\s|]+|[•·/–—,\s|]+$/g, '').trim();
  }

  if (workPermit !== undefined && workPermit.trim()) result.workPermit = workPermit; else delete result.workPermit;
  if (nationality !== undefined && nationality.trim()) result.nationality = nationality; else delete result.nationality;
  if (availability !== undefined && availability.trim()) result.availability = availability; else delete result.availability;
  if (placeOfOrigin !== undefined && placeOfOrigin.trim()) result.placeOfOrigin = placeOfOrigin; else delete result.placeOfOrigin;
  if (civilStatus !== undefined && civilStatus.trim()) result.civilStatus = civilStatus; else delete result.civilStatus;
  if (dateOfBirth !== undefined && dateOfBirth.trim()) result.dateOfBirth = dateOfBirth; else delete result.dateOfBirth;
  if (drivingLicense !== undefined && drivingLicense.trim()) result.drivingLicense = drivingLicense; else delete result.drivingLicense;
  if (references !== undefined && references.trim()) result.references = references; else delete result.references;

  return result;
}

/**
 * Normalizes all fields of CVData to ensure clean human-readable text
 * with no rogue underscores, clean monograms, and consistent structure.
 */
export function cleanCvData(data: CVData): CVData {
  if (!data) return data;

  const legalCleaned = sanitizeLegalMetadata(data);

  // Collect project URLs to prevent project live demos from leaking into candidate personal contacts
  const projectUrls = new Set<string>();
  const addProjectUrl = (u?: string) => {
    if (!u) return;
    const clean = u.trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    if (clean) projectUrls.add(clean);
  };
  for (const proj of data.projects || []) {
    addProjectUrl(proj.demoUrl);
    addProjectUrl(proj.repoUrl);
  }
  for (const exp of data.experience || []) {
    addProjectUrl(exp.demoUrl);
    addProjectUrl(exp.repoUrl);
  }

  const isProjectUrl = (c: { url?: string; label?: string }): boolean => {
    const rawUrl = (c.url || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    const rawLabel = (c.label || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/+$/, '');
    if (projectUrls.has(rawUrl) || projectUrls.has(rawLabel)) return true;
    for (const pUrl of projectUrls) {
      if (rawUrl && (rawUrl === pUrl || rawUrl.includes(pUrl) || pUrl.includes(rawUrl))) return true;
      if (rawLabel && (rawLabel === pUrl || rawLabel.includes(pUrl) || pUrl.includes(rawLabel))) return true;
    }
    return false;
  };

  return {
    ...data,
    ...legalCleaned,
    name: cleanHumanText(data.name || ''),
    title: cleanHumanText(data.title || ''),
    summary: cleanSummary(data.summary || ''),
    contacts: data.contacts
      ?.filter((c) => !isProjectUrl(c))
      .map((c) => {
        let resolvedUrl = c.url?.trim();
        const rawLbl = (c.label || '').trim();
        if (!resolvedUrl) {
          if (c.type === 'linkedin' || c.type === 'github' || c.type === 'globe') {
            if (rawLbl.includes('.') || rawLbl.startsWith('http')) {
              resolvedUrl = rawLbl.startsWith('http') ? rawLbl : `https://${rawLbl.replace(/^https?:\/\//, '')}`;
            }
          } else if (c.type === 'email' && rawLbl.includes('@')) {
            resolvedUrl = rawLbl.startsWith('mailto:') ? rawLbl : `mailto:${rawLbl.replace(/^mailto:/i, '')}`;
          }
        } else if ((c.type === 'linkedin' || c.type === 'github' || c.type === 'globe') && !resolvedUrl.startsWith('http')) {
          resolvedUrl = `https://${resolvedUrl}`;
        }
        return {
          ...c,
          label: c.type === 'location' || c.type === 'phone' || c.type === 'text'
            ? cleanHumanText(c.label || '')
            : cleanHumanText(c.label || '').replace(/\s+/g, c.type === 'email' ? '' : ' '),
          url: resolvedUrl,
        };
      }),
    skillGroups: data.skillGroups?.map((group) => ({
      ...group,
      category: cleanSkillCategory(group.category),
      skills: (group.skills || []).map(cleanSkillItem).filter(Boolean),
    })),
    experience: data.experience?.map((exp) => ({
      ...exp,
      company: cleanHumanText(exp.company || ''),
      role: cleanHumanText(exp.role || ''),
      location: exp.location ? cleanHumanText(exp.location) : exp.location,
      date: exp.date ? cleanHumanText(exp.date) : exp.date,
      bullets: (exp.bullets || []).map(cleanBulletText).filter(Boolean),
    })),
    projects: data.projects?.map((proj) => {
      let demoUrl = proj.demoUrl?.trim();
      let repoUrl = proj.repoUrl?.trim();

      if (!demoUrl && proj.location) {
        const demoM = proj.location.match(/\[(?:Live\s*Demo|Demo|Sitio|Web)[^\]]*\]\(([^)]+)\)/i) ||
                      proj.location.match(/https?:\/\/(?!github\.com)[^\s)\]•|]+/i);
        if (demoM) demoUrl = (demoM[1] || demoM[0]).trim();
      }
      if (!repoUrl && proj.location) {
        const repoM = proj.location.match(/\[(?:GitHub(?:\s*Repository)?|Repo|Source)[^\]]*\]\(([^)]+)\)/i) ||
                      proj.location.match(/https?:\/\/github\.com\/[^\s)\]•|]+/i);
        if (repoM) repoUrl = (repoM[1] || repoM[0]).trim();
      }

      const compLower = (proj.company || '').toLowerCase();
      if (compLower.includes('cv studio') || compLower.includes('tailor engine')) {
        if (!demoUrl) demoUrl = APP_LINKS.DEMO_URL;
        if (!repoUrl) repoUrl = APP_LINKS.GITHUB_REPO;
      }

      let cleanLoc = proj.location ? cleanHumanText(proj.location) : '';
      if (
        cleanLoc.includes('Live Demo') ||
        cleanLoc.includes('GitHub Repository') ||
        cleanLoc.startsWith('http') ||
        cleanLoc.includes('github.com') ||
        cleanLoc === 'Demo' ||
        cleanLoc === 'Repo'
      ) {
        cleanLoc = cleanLoc
          .replace(/\[([^\]]+)\]\([^)]+\)/g, '')
          .replace(/Live\s*Demo/gi, '')
          .replace(/GitHub(?:\s*Repository)?/gi, '')
          .replace(/https?:\/\/[^\s]+/g, '')
          .replace(/[•|·+–—/]/g, '')
          .trim();
      }
      if (/^[•|·+–—/\s]+$/.test(cleanLoc) || cleanLoc === '+' || cleanLoc === '-') {
        cleanLoc = '';
      }

      return {
        ...proj,
        company: cleanHumanText(proj.company || ''),
        role: cleanHumanText(proj.role || ''),
        location: cleanLoc || undefined,
        date: proj.date ? cleanHumanText(proj.date) : proj.date,
        demoUrl: demoUrl || undefined,
        repoUrl: repoUrl || undefined,
        bullets: (proj.bullets || []).map(cleanBulletText).filter(Boolean),
      };
    }),
    education: data.education?.map(cleanEducationItem).filter(Boolean),
    certifications: data.certifications?.map(cleanEducationItem).filter(Boolean),
    languages: data.languages?.map(cleanLanguageItem).filter(Boolean),
    customSections: data.customSections?.map((sec) => ({
      ...sec,
      title: cleanHumanText(sec.title),
      items: (sec.items || []).map(cleanBulletText).filter(Boolean),
    })),
  };
}
