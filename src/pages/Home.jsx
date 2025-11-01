// src/pages/Home.jsx
import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import ProfileCard from '../components/sections/ProfileCard';
import Projects from '../components/sections/Projects';
import Experience from '../components/sections/Experience';
import Contact from '../components/sections/Contact';
import { Button } from '../components/ui/Button';
import profile from '../data/profile.json';

const Home = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="grid md:grid-cols-12 min-h-screen">
          
          <div className="bg-[#e6dacf] flex items-center md:justify-end p-8 md:p-12 md:col-span-5 relative">
            <ProfileCard profile={profile} />
          </div>
          
          <div className="bg-background flex items-center justify-center p-8 md:p-12 md:col-span-7">
            <div className="max-w-lg w-full">
              <h1 className="text-7xl md:text-8xl font-bold text-foreground mb-6">
                Hello
              </h1>
              <h2 className="text-2xl md:text-3l font-normal text-foreground mb-8">
                Here's who I am & what I do
              </h2>
              <div className="flex flex-wrap gap-4 mb-10">
                
                {/* 步驟 1: 簡化 href 邏輯 (移除 .replace) 並保留 'download' */}
                <a 
                  href={import.meta.env.BASE_URL + profile.resumeUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  download
                >
                  <Button variant="hero" size="lg">RESUME</Button>
                </a>
                <a href="#projects">
                  <Button variant="outline" size="lg">PROJECTS</Button>
                </a>
              </div>
              <p className="space-y-4 text-foreground leading-relaxed">
                {profile.bio}
              </p>
            </div>
          </div>
        </section>

        {/* Other Sections */}
        <Projects />
        <Experience />
        <Contact />
      </main>
      
      <Footer />
    </div>
  );
};

export default Home;