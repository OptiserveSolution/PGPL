import { Contact, type ContactPrefill } from '../components/Contact';
import { PageHeader } from '../components/PageHeader';
import type { PageRoute } from '../utils/router';

interface ContactPageProps {
  prefill: ContactPrefill | null;
  onNavigate: (route: PageRoute) => void;
}

export function ContactPage({ prefill, onNavigate }: ContactPageProps) {
  return (
    <>
      <PageHeader
        kicker="Contact Us"
        title="Office Information & Institutional Enquiries"
        description="Connect with Prosperity Growth Partners Ltd. through the Prosperity Holdings Ltd. group office in New Baneshwor, Kathmandu for investor briefings, governance enquiries, or strategic business discussions."
        breadcrumbLabel="Contact Us"
        onNavigate={onNavigate}
      />

      <Contact prefill={prefill} />
    </>
  );
}
