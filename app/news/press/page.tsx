import ComingSoonPage from '@/components/coming-soon-page';

export const metadata = { title: 'Press Releases' };

export default function Page() {
  return (
    <ComingSoonPage
      eyebrow="Newsroom"
      title="Press Releases"
      description="Official press releases will be published here."
    />
  );
}
