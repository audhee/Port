import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import SelectedWork from '@/components/SelectedWork';
import About from '@/components/About';
import Achievements from '@/components/Achievements';
import Skills from '@/components/Skills';
import GitHubActivity from '@/components/GitHubActivity';
import Contact from '@/components/Contact';
import CustomCursor from '@/components/CustomCursor';
import ResumeModal from '@/components/ResumeModal';

function App() {
  const [resumeOpen, setResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-canvas text-fg">
      <CustomCursor />
      <Navbar onOpenResume={() => setResumeOpen(true)} />
      <main className="overflow-x-clip">
        <Hero onOpenResume={() => setResumeOpen(true)} />
        <SelectedWork />
        <About />
        <Achievements />
        <Skills />
        <GitHubActivity />
        <Contact onOpenResume={() => setResumeOpen(true)} />
      </main>
      <ResumeModal open={resumeOpen} onClose={() => setResumeOpen(false)} />
    </div>
  );
}

export default App;
