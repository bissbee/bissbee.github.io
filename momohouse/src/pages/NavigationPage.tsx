import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// 虚拟地点类型定义
interface Location {
  id: string;
  name: string;
  description: string;
  category: string;
  coordinates: {
    x: number;
    y: number;
  };
}

const NavigationPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null);
  const [showDirections, setShowDirections] = useState(false);
  const [isNavigating, setIsNavigating] = useState(false);

  // 虚拟地点数据 - 确保不使用现实地名
  const locations: Location[] = [
    {
      id: '1',
      name: '月光森林',
      description: '城市边缘的神秘森林，据说夜晚月光特别美丽',
      category: '自然景观',
      coordinates: { x: 200, y: 150 }
    },
    {
      id: '2',
      name: '星辰湖畔',
      description: '宁静的湖泊，湖水清澈见底，适合散步',
      category: '自然景观',
      coordinates: { x: 350, y: 100 }
    },
    {
      id: '3',
      name: '彩虹市集',
      description: '充满活力的市场，售卖各种特色商品',
      category: '商业中心',
      coordinates: { x: 150, y: 250 }
    },
    {
      id: '4',
      name: '水晶城堡',
      description: '现代化的建筑，城市的地标性景点',
      category: '地标建筑',
      coordinates: { x: 300, y: 300 }
    },
    {
      id: '5',
      name: '迷雾山脉',
      description: '云雾缭绕的山脉，登山爱好者的天堂',
      category: '自然景观',
      coordinates: { x: 100, y: 100 }
    },
    {
      id: '6',
      name: '默默之家',
      description: '位于郊外森林的废弃宠物收留所',
      category: '其他地点',
      coordinates: { x: 250, y: 180 }
    }
  ];

  // 过滤后的地点列表
  const filteredLocations = locations.filter(location => 
    location.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
    location.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // 处理选择地点
  const handleSelectLocation = (location: Location) => {
    setSelectedLocation(location);
    setShowDirections(true);
    
    // 移除了点击默默之家时的自动消失提示
  };

  // 开始导航
  const handleStartNavigation = () => {
    if (!selectedLocation) return;
    
    // 如果是默默之家，直接导航到新页面
    if (selectedLocation.name === '默默之家') {
      navigate('/momo-house');
    } else {
      setIsNavigating(true);
      
      // 模拟导航过程
      toast(`正在导航至 ${selectedLocation.name}...`, {
        position: 'bottom-right',
        className: 'bg-blue-600 text-white'
      });
      
      // 5秒后完成导航
      setTimeout(() => {
        setIsNavigating(false);
        toast(`已到达 ${selectedLocation.name}`, {
          position: 'bottom-right',
          className: 'bg-green-600 text-white'
        });
      }, 5000);
    }
  };

  // 返回桌面
  const handleBackToDesktop = () => {
    navigate('/desktop');
  };

  // 主要页面内容
  return (
    <div className="w-screen h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col overflow-hidden">
      {/* 标题栏 */}
      <div className="bg-blue-600 text-white p-4 flex items-center justify-between z-10 shadow-md">
        <div className="flex items-center gap-3">
          <i className="fas fa-compass text-2xl"></i>
          <h1 className="text-xl font-semibold">ee导航系统</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            className="text-white hover:bg-blue-700 p-2 rounded-full transition-colors"
            onClick={handleBackToDesktop}
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <button 
            className="text-white hover:bg-blue-700 p-2 rounded-full transition-colors"
            onClick={handleBackToDesktop}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>

      {/* 搜索栏 */}
      <div className="bg-white p-4 border-b border-gray-200">
        <div className="relative">
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="搜索目的地..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <i className="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
        </div>
      </div>

      {/* 主要内容区域 */}
      <div className="flex-1 overflow-hidden flex flex-col md:flex-row">
        {/* 地点列表 */}
        <div className="w-full md:w-1/3 lg:w-1/4 bg-white border-r border-gray-200 overflow-y-auto">
          <div className="p-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">探索地点</h2>
            
            {/* 分类筛选 */}
            <div className="flex flex-wrap gap-2 mb-4">
              {['全部', '自然景观', '商业中心', '地标建筑', '其他地点'].map(category => (
                <motion.button
                  key={category}
                  className={`px-3 py-1 text-sm rounded-full ${category === '全部' ? 'bg-blue-600 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {category}
                </motion.button>
              ))}
            </div>
            
            {/* 地点列表 */}
            <div className="space-y-3">
               {filteredLocations.map(location => (
                <motion.div
                  key={location.id}
                  className={`p-3 rounded-lg border ${
                    selectedLocation?.id === location.id 
                      ? 'border-blue-400 bg-blue-50' 
                      : location.name === '默默之家' && searchQuery.toLowerCase().includes('默默之家')
                        ? 'border-indigo-400 bg-indigo-50 ring-2 ring-indigo-200'
                        : 'border-gray-200 hover:border-blue-300'
                  }`}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => {
                    setSelectedLocation(location);
                    handleSelectLocation(location);
                  }}
                  animate={location.name === '默默之家' && searchQuery.toLowerCase().includes('默默之家') && !selectedLocation ? { 
                    boxShadow: ['0 0 0 0 rgba(99, 102, 241, 0)', '0 0 0 8px rgba(99, 102, 241, 0.2)', '0 0 0 0 rgba(99, 102, 241, 0)'] 
                  } : {}}
                  transition={location.name === '默默之家' && searchQuery.toLowerCase().includes('默默之家') && !selectedLocation ? { 
                    duration: 1.5, 
                    repeat: Infinity,
                    repeatType: "loop" 
                  } : {}}
                >
                  <h3 className="font-medium text-gray-800">{location.name}</h3>
                  <p className="text-sm text-gray-600 mt-1 line-clamp-1">{location.description}</p>
                  <span className="inline-block mt-2 text-xs px-2 py-1 bg-gray-100 text-gray-600 rounded-full">{location.category}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
        
        {/* 地图区域 */}
        <div className="flex-1 relative bg-gray-50 overflow-hidden">
          <div className="absolute inset-0 flex items-center justify-center">
            {/* 简易地图背景 */}
            <div className="relative w-full max-w-2xl h-full max-h-2xl">
              {/* 网格背景 */}
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyMjQsMjI0LDIyNCwwLjIpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>
              
              {/* 道路 */}
              <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                <path d="M50,200 L350,200" stroke="#ddd" strokeWidth="10" fill="none" strokeLinecap="round" />
                <path d="M200,50 L200,350" stroke="#ddd" strokeWidth="10" fill="none" strokeLinecap="round" />
                <path d="M100,100 L300,300" stroke="#ddd" strokeWidth="8" fill="none" strokeLinecap="round" />
              </svg>
              
              {/* 地点标记 */}
              {locations.map(location => (
                <motion.div
                  key={location.id}
                  className={`absolute transform -translate-x-1/2 -translate-y-1/2 cursor-pointer ${selectedLocation?.id === location.id ? 'z-10' : 'z-0'}`}
                  style={{ 
                    left: `${(location.coordinates.x / 400) * 100}%`, 
                    top: `${(location.coordinates.y / 400) * 100}%` 
                  }}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3 }}
                  whileHover={{ scale: 1.1 }}
                  onClick={() => {
                    setSelectedLocation(location);
                    handleSelectLocation(location);
                  }}
                >
                  <div className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    ${selectedLocation?.id === location.id 
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                      : 'bg-white text-blue-600 border-2 border-blue-600'}
                  `}>
                    <i className="fas fa-map-marker-alt"></i>
                  </div>
                  {selectedLocation?.id === location.id && (
                    <motion.div
                      className="absolute bottom-full left-1/2 transform -translate-x-1/2 -translate-y-2 bg-blue-600 text-white px-3 py-1 rounded-lg text-sm whitespace-nowrap"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                    >
                      {location.name}
                    </motion.div>
                  )}
                </motion.div>
              ))}
              
              {/* 起点标记 */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 z-20"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.3, delay: 0.2 }}
              >
                <div className="w-12 h-12 rounded-full bg-green-600 text-white flex items-center justify-center shadow-lg">
                  <i className="fas fa-location-arrow text-xl"></i>
                </div>
              </motion.div>
              
              {/* 导航路线 */}
              {showDirections && selectedLocation && (
                <svg className="absolute inset-0 w-full h-full z-10" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
                  <motion.path
                    d={`M200,200 L${selectedLocation.coordinates.x},${selectedLocation.coordinates.y}`}
                    stroke="#3B82F6"
                    strokeWidth="4"
                    fill="none"
                    strokeDasharray="10,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1 }}
                  />
                </svg>
              )}
            </div>
          </div>
          
          {/* 导航信息卡片 */}
           {selectedLocation && (
            <motion.div
              className={`absolute bottom-4 left-4 right-4 md:left-auto md:right-4 md:w-96 rounded-xl shadow-lg p-4 z-20 ${
                selectedLocation.name === '默默之家' 
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-600 text-white' 
                  : 'bg-white'
              }`}
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.3 }}
            >
              <h2 className={`text-xl font-semibold ${selectedLocation.name === '默默之家' ? 'text-white' : 'text-gray-800'}`}>
                {selectedLocation.name}
              </h2>
              <p className={`text-sm mt-1 ${selectedLocation.name === '默默之家' ? 'text-indigo-100' : 'text-gray-600'}`}>
                {selectedLocation.description}
              </p>
              <div className="flex items-center justify-between mt-4">
                <span className={`text-sm ${selectedLocation.name === '默默之家' ? 'text-indigo-100' : 'text-gray-500'}`}>
                  <i className="fas fa-road mr-1"></i> 约3.5公里
                </span>
                <motion.button
                  className={`px-6 py-3 rounded-lg font-medium flex items-center gap-2 ${
                    isNavigating 
                      ? 'bg-gray-500' 
                      : selectedLocation.name === '默默之家' 
                        ? 'bg-white text-indigo-600 hover:bg-indigo-50 shadow-lg' 
                        : 'bg-blue-600 text-white'
                  }`}
                  whileHover={!isNavigating ? { scale: 1.05 } : {}}
                  whileTap={!isNavigating ? { scale: 0.95 } : {}}
                  onClick={handleStartNavigation}
                  disabled={isNavigating}
                  animate={selectedLocation.name === '默默之家' && !isNavigating ? { 
                    boxShadow: ['0 4px 14px 0 rgba(0, 0, 0, 0.1)', '0 8px 28px 0 rgba(0, 0, 0, 0.2)', '0 4px 14px 0 rgba(0, 0, 0, 0.1)'] 
                  } : {}}
                  transition={selectedLocation.name === '默默之家' && !isNavigating ? { 
                    duration: 2, 
                    repeat: Infinity,
                    repeatType: "reverse" 
                  } : {}}
                >
                  {isNavigating ? (
                    <>
                      <i className="fas fa-spinner fa-spin"></i>
                      <span>导航中...</span>
                    </>
                  ) : (
                    <>
                      <i className={`fas fa-compass ${selectedLocation.name === '默默之家' ? 'text-indigo-600' : 'text-white'}`}></i>
                      <span className={selectedLocation.name === '默默之家' ? 'text-indigo-600 font-bold' : 'text-white'}>
                        {selectedLocation.name === '默默之家' ? '前往默默之家' : '开始导航'}
                      </span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NavigationPage;