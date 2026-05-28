'use client';

import { useEffect } from 'react';

/**
 * BootstrapClient is a client-side component that dynamically imports
 * Bootstrap's JavaScript bundle to enable interactive components
 * (modals, tooltips, dropdowns, etc.) in Next.js.
 */
export default function BootstrapClient() {
  useEffect(() => {
    import('bootstrap/dist/js/bootstrap.bundle.min.js');
  }, []);

  return null;
}
