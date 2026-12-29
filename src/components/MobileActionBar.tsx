import React from 'react';
import { Download, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { ButtonLink } from './ui';

/**
 * Sticky mobile-only bottom action bar for one-tap Resume download and Contact.
 */
const MobileActionBar: React.FC = () => {
  const handleContactClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div
      aria-label="Quick actions"
      className="fixed bottom-0 inset-x-0 z-40 md:hidden bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-t border-gray-200 dark:border-gray-800 px-4 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]"
    >
      <div className="flex items-center gap-3 max-w-md mx-auto">
        <ButtonLink
          href={PROFILE.resumeUrl}
          download={PROFILE.resumeDownloadName}
          variant="primary"
          size="md"
          className="flex-1"
        >
          <Download className="w-4 h-4" aria-hidden="true" />
          <span>Resume</span>
        </ButtonLink>

        <ButtonLink
          href="#contact"
          onClick={handleContactClick}
          variant="secondary"
          size="md"
          className="flex-1"
        >
          <Mail className="w-4 h-4" aria-hidden="true" />
          <span>Contact</span>
        </ButtonLink>
      </div>
    </div>
  );
};

export default MobileActionBar;
