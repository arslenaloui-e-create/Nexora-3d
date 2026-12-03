import { db } from '@/lib/db';
import { getSite } from '@/lib/site';
import { getLabEntries, getPortfolio } from '@/lib/portfolio';
import HeroSection from '@/components/sections/HeroSection';
import AboutSection from '@/components/sections/AboutSection';
import ServicesSection from '@/components/sections/ServicesSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import ProcessSection from '@/components/sections/ProcessSection';
import LabSection from '@/components/sections/LabSection';
import ContactSection from '@/components/sections/ContactSection';

export default async function Home() {
  const [site, items] = await Promise.all([
    getSite(),
    getPortfolio(),
    db.fAQ
      .findMany({
        where: { visible: true },
        orderBy: [{ sortOrder: 'asc' }, { createdAt: 'asc' }],
        take: 4,
        select: { id: true, question: true, answer: true },
      })
      .catch(() => []),
  ]);

  const labItems = getLabEntries(items);

  return (
    <main className="relative">
      {/* 01 — Hero */}
      <HeroSection />

      {/* 02 — About */}
      <AboutSection />

      {/* 03 — Services */}
      <ServicesSection />

      {/* 04 — Projects */}
      <ProjectsSection items={items} total={items.length} />

      {/* 05 — Process */}
      <ProcessSection />

      {/* 06 — Nexora Lab */}
      <LabSection items={labItems} />

      {/* 07 — Contact */}
      <ContactSection site={site} />
    </main>
  );
}
