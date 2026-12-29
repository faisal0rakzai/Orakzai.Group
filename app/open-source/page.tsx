import ComingSoonPage from '@/components/coming-soon-page';

export const metadata = { title: 'Open Source' };

export default function Page() {
  return (
    <ComingSoonPage
      eyebrow="Open Source"
      title="Open Source at Orakzai"
      description="The group's open-source activities are maintained separately from its business entities."
    />
  );
}
