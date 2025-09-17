// Main page for XP Todo Timer app
// Phase 2: UI Components & Layout Structure

import { Header } from '@/components/header';
import { MainLayout } from '@/components/main-layout';

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <MainLayout />
    </div>
  );
}
