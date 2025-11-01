// src/components/sections/ProfileCard.jsx

// 匯入圖示 (保持不變)
import { Linkedin, Mail, Github } from "lucide-react";
import WhatsappIcon from '@/components/icon/whatsapp.png';

const ProfileCard = () => {
  return (
    <div className="bg-[#f4ece6] rounded-lg shadow-[0_4px_20px_rgba(0,0,0,0.08)] px-8 py-[120px] max-w-none md:max-w-none md:w-[380px] relative md:translate-x-[calc(50%-76px)]">
      <div className="flex flex-col items-center text-center">
        {/* ... 上方內容 (頭像, 姓名, 職稱) 保持不變 ... */}
        <div className="w-48 h-48 rounded-full overflow-hidden mb-[50px] bg-muted -mt-16">
          <img
            src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit-crop"
            alt="Profile"
            className="w-full h-full object-cover"
          />
        </div>
        
        <h2 className="text-[34px] font-bold text-foreground mb-[30px]">Liu Tse Wei</h2>
        
        <div className="flex flex-col items-center">
          <div className="w-12 h-[5px] bg-primary mb-[30px]"></div>
          <p className="text-base tracking-[0.2em] text-muted-foreground">DATA SCIENTIST</p>
        </div>
        
        {/* 圖示列 (保持置中和間距) */}
        <div className="absolute bottom-0 left-0 right-0 h-[57px] bg-background rounded-b-lg flex items-center justify-center gap-7">
          
          {/* 1. WhatsApp (連結保持不變) */}
          <a href="https://wa.me/886971719899?text='hello'" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
            <img src={WhatsappIcon} alt="WhatsApp" className="w-5 h-5" />
          </a>

          {/* 2. Email (連結保持不變) */}
          <a href="mailto:liutsewei@gmail.com" className="text-foreground hover:text-primary transition-colors">
            <Mail size={20} />
          </a>

          {/* 步驟 1: 更新 Github 連結 */}
          {/* 加入 target="_blank" rel="noopener noreferrer" 在新分頁開啟 */}
          <a href="https://github.com/Jerry-Tse/" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
            <Github size={20} />
          </a>

          {/* 步驟 2: 更新 LinkedIn 連結 */}
          {/* 加入 target="_blank" rel="noopener noreferrer" 在新分頁開啟 */}
          <a href="http://linkedin.com/in/liutsewei" target="_blank" rel="noopener noreferrer" className="text-foreground hover:text-primary transition-colors">
            <Linkedin size={20} />
          </a>
          
        </div>
      </div>
    </div>
  );
};

export default ProfileCard;