// src/components/layout/Header.jsx
import profile from '../../data/profile.json';

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background border-b border-border">
      <div className="container mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* ... 左側 Logo 和標題 (保持不變) ... */}
        <a href="#home" className="flex items-center gap-3">
          <div className="w-4 h-4 bg-primary"></div>
          
          <div className="flex items-baseline gap-2">
            <h1 className="text-xl font-bold text-foreground">{profile.name}</h1>
            <p className="text-base text-muted-foreground tracking-widest">/ {profile.title}</p>
          </div>
        </a>
        
        {/* 步驟 1: 調整 <nav> 中 <a> 標籤的順序 */}
        <nav className="hidden md:flex items-center gap-8">
          {/* 1. ABOUT ME (保持不變) */}
          <a href="#home" className="text-sm font-medium text-primary hover:text-primary/80 transition-colors">
            ABOUT ME
          </a>
          
          {/* 2. PROJECTS (從第三位移到第二位) */}
          <a href="#projects" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            PROJECTS
          </a>

          {/* 3. EXPERIENCE (從第二位移到第三位) */}
          <a href="#experience" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            EXPERIENCE
          </a>
          
          {/* 4. CONTACT (保持不變) */}
          <a href="#contact" className="text-sm font-medium text-foreground hover:text-primary transition-colors">
            CONTACT
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;