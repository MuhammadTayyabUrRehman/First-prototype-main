type LegalDocument = { title: string; approved: boolean; updated?: string; sections: { heading: string; body: string }[] }
// DRAFT STRUCTURE ONLY. Populate from company-approved copy; never publish draft terms.
// Review: controller/contact, processing, providers, retention, rights, cookies/storage,
// website use, third-party links and applicable terms. No legal substance is invented.
export const legalDocuments: Record<string, LegalDocument> = {
  '/privacy': { title: 'PRIVACY', approved: false, sections: [] },
  '/cookies': { title: 'COOKIES', approved: false, sections: [] },
  '/terms': { title: 'TERMS', approved: false, sections: [] },
}
