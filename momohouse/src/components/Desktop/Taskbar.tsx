import React from 'react';
import { pinnedApps } from './mockData';
import { motion } from 'framer-motion';

const Taskbar: React.FC = () => {
  // 使用固定的日期和时间，不随系统时间变化
  const fixedDateTime = new Date("2025-11-06 19:42:45");

  // 格式化时间和日期
  const formattedTime = fixedDateTime.toLocaleTimeString('zh-CN', { 
    hour: '2-digit', 
    minute: '2-digit' 
  });
  
  const formattedDate = fixedDateTime.toLocaleDateString('zh-CN', {
    year: 'numeric',
    month: 'numeric',
    day: 'numeric'
  });

  return (
    <div className="fixed bottom-0 left-0 right-0 h-16 bg-gray-900/80 border-t border-gray-700 flex items-center justify-between px-4 z-50">
      {/* 左侧 - 开始菜单 */}
      <motion.div 
        className="w-12 h-12 rounded flex items-center justify-center bg-gray-800 cursor-pointer"
        whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
      >
        <i className="fab fa-windows text-white text-2xl"></i>
      </motion.div>

      {/* 中间 - 固定的应用程序 */}
      <div className="flex items-center space-x-2 md:space-x-3">
        {pinnedApps.map((app) => (
          <motion.div 
            key={app.id}
            className="w-12 h-12 rounded flex items-center justify-center cursor-pointer"
            whileHover={{ backgroundColor: 'rgba(255, 255, 255, 0.1)' }}
          >
            <i className={`fas ${app.icon} text-white text-lg`}></i>
          </motion.div>
        ))}
      </div>

      {/* 右侧 - 系统托盘 */}
      <div className="flex items-center space-x-4">
        {/* 语言指示器 - 在移动设备上隐藏 */}
        <div className="text-white text-sm hidden sm:block">中</div>
        
        {/* 音量图标 */}
        <i className="fas fa-volume-up text-white"></i>
        
        {/* 网络图标 */}
        <i className="fas fa-wifi text-white"></i>
        
        {/* 时间和日期 */}
        <div className="text-white text-center text-sm">
          <div>{formattedTime}</div>
          <div className="text-xs">{formattedDate}</div>
        </div>
        
        {/* 显示桌面按钮 */}
        <div className="w-px h-8 bg-gray-700 ml-1"></div>
      </div>
    </div>
  );
};

export default Taskbar;