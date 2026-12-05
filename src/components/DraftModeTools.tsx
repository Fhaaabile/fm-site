'use client';

import { useEffect, useState, type ReactNode } from 'react';
import { useToastOptional } from '@fhaaabile/fm-design-system';

const NOTICE_ID = 'draft-mode';

/**
 * Outils du mode brouillon. Dans l'Aperçu du studio (page dans un cadre ou ouverte par le studio) : repères cliquables
 * sur chaque texte. Ailleurs, le mode brouillon peut rester actif après un passage dans l'Aperçu : pas de repères, qui
 * suivent chaque texte au défilement et le rendent saccadé, mais une notification qui le signale et permet d'en sortir.
 * Les repères (`<VisualEditing />`, composant serveur) arrivent en enfants depuis la mise en page.
 */
export function DraftModeTools({ children }: { children: ReactNode }) {
  const [inPreview, setInPreview] = useState<boolean | null>(null);
  const toasts = useToastOptional();

  useEffect(() => {
    setInPreview(window.self !== window.top || window.opener !== null);
  }, []);

  useEffect(() => {
    if (inPreview !== false || !toasts) return;
    toasts.toast({
      id: NOTICE_ID,
      tone: 'info',
      title: 'Aperçu des brouillons',
      description: 'Le contenu non publié est affiché.',
      action: { label: 'Quitter', onClick: () => window.location.assign('/api/draft-mode/disable') },
      duration: Infinity,
      dismissible: false,
    });
    return () => toasts.dismiss(NOTICE_ID);
  }, [inPreview, toasts]);

  return inPreview ? children : null;
}
