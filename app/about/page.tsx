import ComingSoonPage from '@/components/coming-soon-page';

export const metadata = { title: 'About' };

export default function AboutPage() {
  return (
    <ComingSoonPage
      eyebrow="About"
      title="The story behind the group"
      description="Who we are, what guides us and how the group is organised."
    />
  );
}
