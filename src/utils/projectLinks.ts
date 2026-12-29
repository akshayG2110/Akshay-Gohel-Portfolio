import type { Project, ProjectScreenshot } from '../data/projects';

export type ProjectLinkKind =
  | 'github'
  | 'liveDemo'
  | 'website'
  | 'companyWebsite'
  | 'clientWebsite'
  | 'documentation'
  | 'apiDocumentation'
  | 'appStore'
  | 'playStore'
  | 'videoDemo'
  | 'other';

export interface ResolvedProjectLink {
  kind: ProjectLinkKind;
  label: string;
  url: string;
  primary?: boolean;
}

const BLOCKED_PLACEHOLDERS = new Set(['#', 'about:blank', 'tbd', 'n/a']);

/**
 * Validates that a string is a safe, absolute HTTP or HTTPS URL.
 * Rejects empty values, placeholders, relative paths, and unsafe protocols (javascript:, data:, etc.).
 */
export function isValidExternalUrl(raw?: string | null): raw is string {
  if (!raw) return false;
  const trimmed = raw.trim();
  if (!trimmed || BLOCKED_PLACEHOLDERS.has(trimmed.toLowerCase())) return false;

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Resolves only the links that are:
 * 1. Valid absolute HTTP/HTTPS URLs
 * 2. Explicitly allowed by per-project visibility flags
 * 3. Not suppressed by confidentiality policies (private repo / private live app URLs)
 */
export function getVisibleProjectLinks(project: Project): ResolvedProjectLink[] {
  const { links, visibility, confidentiality } = project;
  const resolved: ResolvedProjectLink[] = [];

  const allowPrivateUrls = !confidentiality.isConfidential;

  const pushIfAllowed = (
    kind: ProjectLinkKind,
    label: string,
    url: string | undefined,
    allowed: boolean,
    primary = false
  ) => {
    if (!allowed || !isValidExternalUrl(url)) return;
    resolved.push({ kind, label, url: url.trim(), primary });
  };

  pushIfAllowed(
    'github',
    'GitHub Repository',
    links.github,
    visibility.showGithub && allowPrivateUrls
  );

  pushIfAllowed(
    'liveDemo',
    'Live Demo',
    links.liveDemo,
    visibility.showLiveDemo && allowPrivateUrls,
    true
  );

  pushIfAllowed(
    'website',
    'Visit Website',
    links.website,
    Boolean(visibility.showWebsite)
  );

  pushIfAllowed(
    'companyWebsite',
    'Company Website',
    links.companyWebsite,
    Boolean(visibility.showCompanyWebsite)
  );

  pushIfAllowed(
    'clientWebsite',
    'Client Website',
    links.clientWebsite,
    Boolean(visibility.showClientWebsite)
  );

  pushIfAllowed(
    'documentation',
    'Documentation',
    links.documentation,
    Boolean(visibility.showDocumentation)
  );

  pushIfAllowed(
    'apiDocumentation',
    'API Documentation',
    links.apiDocumentation,
    Boolean(visibility.showApiDocumentation)
  );

  pushIfAllowed(
    'appStore',
    'App Store',
    links.appStore,
    Boolean(visibility.showAppStore)
  );

  pushIfAllowed(
    'playStore',
    'Google Play',
    links.playStore,
    Boolean(visibility.showPlayStore)
  );

  pushIfAllowed(
    'videoDemo',
    'Watch Demo',
    links.videoDemo,
    Boolean(visibility.showVideoDemo)
  );

  if (visibility.showOtherLinks !== false && Array.isArray(links.other)) {
    for (const item of links.other) {
      if (item && item.label.trim() && isValidExternalUrl(item.url)) {
        resolved.push({
          kind: 'other',
          label: item.label.trim(),
          url: item.url.trim(),
        });
      }
    }
  }

  return resolved;
}

/**
 * Returns true only when the project explicitly enables showing the confidentiality notice
 * and provides non-empty notice copy.
 */
export function shouldShowConfidentialityNotice(project: Project): boolean {
  return (
    project.visibility.showConfidentialityNotice &&
    Boolean(project.confidentiality.notice?.trim())
  );
}

/**
 * Returns only authorized screenshots (explicitly enabled and non-empty src).
 */
export function getVisibleScreenshots(project: Project): ProjectScreenshot[] {
  if (!project.visibility.showScreenshots || !Array.isArray(project.screenshots)) {
    return [];
  }
  return project.screenshots.filter((s) => Boolean(s?.src?.trim()));
}

/**
 * Formats approved organization attribution (company/client name) if explicitly enabled.
 */
export function getApprovedOrganizationLabel(project: Project): string | null {
  const parts: string[] = [];
  if (project.visibility.showCompanyName && project.companyName?.trim()) {
    parts.push(project.companyName.trim());
  }
  if (project.visibility.showClientName && project.clientName?.trim()) {
    parts.push(project.clientName.trim());
  }
  return parts.length > 0 ? parts.join(' · ') : null;
}
