import { Metadata } from 'next';
import NewHero from '@/components/landing-page/components/new-hero';

export const metadata: Metadata = {
  title: 'Paint Nite | New Landing Page',
  description: 'Join 10M+ painters at Paint Nite - the original paint and sip!',
};

export default function Home() {
  return (
    <main>
      <NewHero />
    </main>
  );
}
