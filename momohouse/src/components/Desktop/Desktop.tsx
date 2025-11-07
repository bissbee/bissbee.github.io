import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import DesktopIcon from './DesktopIcon';
import Taskbar from './Taskbar';
import { desktopIcons } from './mockData';
import { useNavigate } from 'react-router-dom';

const Desktop: React.FC = () => {
  const navigate = useNavigate();
  
  // 可爱猫咪简笔画背景图片地址
  const catBackground = "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=cute%20cat%20doodle%2C%20simple%20sketch%2C%20pastel%20colors%2C%20happy%20expression%2C%20minimal%20art%2C%20white%20background&sign=f55c27f824ead675e4e8492d4f317dc3";
  
  // 页面加载后，如果还没有标记已查看消息，则设置新消息标记
  useEffect(() => {
    // 检查localStorage中是否已查看消息通知
    const hasViewedMessage = localStorage.getItem('hasViewedMessage');
    
    // 如果没有查看过消息，并且没有设置新消息标记，则设置新消息标记
    if (!hasViewedMessage && !localStorage.getItem('hasNewMessage')) {
      localStorage.setItem('hasNewMessage', 'true');
    }
  }, []);
  
  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {/* 猫咪简笔画背景 - 确保在不同屏幕尺寸下都能正确显示 */}
      <div className="absolute inset-0 z-0">
        <img 
          src={catBackground} 
          alt="可爱猫咪简笔画背景" 
          className="w-full h-full object-cover"
        />
      </div>

      {/* 桌面图标区域 - 使用响应式网格布局 */}
      <div className="relative w-full h-full p-8 flex items-center justify-center z-10">
        <div className="w-full max-w-3xl">
          {/* 在移动端显示为2列布局，在平板和桌面显示为4列布局 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
            {desktopIcons.map((icon) => (
              <DesktopIcon 
                key={icon.id} 
                icon={icon} 
                onClick={() => {
                  // 如果是ee聊天图标，检查是否已登录过，如果是则直接跳转到聊天界面
                  if (icon.id === 'ee-chat') {
                    const isLoggedIn = localStorage.getItem('eeChatIsLoggedIn') === 'true';
                    if (isLoggedIn) {
                      navigate('/chat');
                    } else {
                      navigate('/email-login');
                    }
                  }
                  // 如果是我的文件图标，则跳转到文件资源管理器页面
                  else if (icon.id === 'my-files') {
                    navigate('/file-explorer');
                  }
                  // 如果是导航图标，则跳转到导航页面
                  else if (icon.id === 'browser') {
                    navigate('/navigation');
                  }
                  // 如果是ee侦探系统图标，则跳转到侦探系统页面
                  else if (icon.id === 'ee-detective') {
                    navigate('/detective-system');
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* 任务栏 */}
      <Taskbar />
    </div>
  );
};

export default Desktop;