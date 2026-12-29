import ComingSoonPage from '@/components/coming-soon-page';

export const metadata = { title: 'Open Source Projects' };

export default function Page() {
  return (
    <ComingSoonPage
      eyebrow="Open Source"
      title="Projects"
      description="Open-source projects will be listed here."
    />
  );
}
