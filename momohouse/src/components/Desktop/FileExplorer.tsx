import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { toast } from 'sonner';

// 文件和文件夹类型定义
interface FileItem {
  id: string;
  name: string;
  type: 'file' | 'folder';
  icon: string;
  color: string;
  lastModified?: string;
}

// 图片类型定义
interface ImageItem {
  id: string;
  name: string;
  description: string;
  url: string;
}

const FileExplorer: React.FC = () => {
  const navigate = useNavigate();
  
  // 模拟文件和文件夹数据 - 只包含备忘录、图片、客户联系方式、案件报告四个项目
  const [files, setFiles] = useState<FileItem[]>([
    {
      id: 'notepad',
      name: '备忘录',
      type: 'file',
      icon: 'fa-sticky-note',
      color: 'bg-[#F4B7D9]',
      lastModified: '今天 10:29'
    },
    {
      id: 'folder-images',
      name: '图片',
      type: 'folder',
      icon: 'fa-images',
      color: 'bg-green-500',
      lastModified: '昨天 15:45'
    }
  ]);
  
   // 定义两张图片数据
  const images: ImageItem[] = [
    {
      id: 'image-cat',
      name: '我最爱的宝宝',
      description: '', // 移除了"一只简笔画美短猫咪"描述
      url: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=simple%20sketch%20of%20American%20Shorthair%20cat%2C%20minimalist%2C%20cute%20expression%2C%20pastel%20colors%2C%20paper%20texture&sign=46b244a94f0133a24a47e0607002ad27"
    },
    {
      id: 'image-cake',
      name: '难忘的一天',
      description: '拍摄日期：2月17日',
      url: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=birthday%20cake%20with%20candles%2C%20delicious%2C%20colorful%2C%20happy%20occasion%2C%20bright%20lighting&sign=e3ae0aa4391bc87a9f1d732ba55f815d"
    }
  ];
  
  // 状态管理：控制备忘录、账户密码文档和图片查看器的显示
  const [showNotepad, setShowNotepad] = useState(false);
  const [showAccountDoc, setShowAccountDoc] = useState(false);
  const [showImageViewer, setShowImageViewer] = useState(false);
  
  // 返回桌面
  const handleBackToDesktop = () => {
    navigate('/desktop');
  };
  
  // 点击备忘录按钮
  const handleOpenNotepad = () => {
    setShowNotepad(true);
  };
  
  // 点击账户密码按钮
  const handleOpenAccountDoc = () => {
    setShowNotepad(false);
    setShowAccountDoc(true);
  };
  
  // 关闭文档
  const handleCloseDoc = () => {
    setShowNotepad(false);
    setShowAccountDoc(false);
    setShowImageViewer(false);
  };
  
  // 打开图片查看器
  const handleOpenImageViewer = () => {
    setShowImageViewer(true);
  };
  
  // 点击文件或文件夹
  const handleItemClick = (item: FileItem) => {
    if (item.id === 'notepad') {
      // 如果点击的是备忘录文件，打开备忘录
      setShowNotepad(true);
    } else if (item.id === 'folder-images') {
      // 如果点击的是图片文件夹，打开图片查看器
      handleOpenImageViewer();
    } else {
      toast(`已打开文件: ${item.name}`, {
        position: 'bottom-right',
        duration: 2000,
        className: 'bg-white text-gray-800 border border-gray-200 shadow-lg'
      });
    }
  };
  
  return (
    <div className="relative w-screen h-screen overflow-hidden flex flex-col bg-gray-100">
      {/* 标题栏 */}
      <div className="bg-gray-800 text-white p-3 flex items-center justify-between z-10">
        <div className="flex items-center gap-2">
          <i className="fas fa-folder-open"></i>
          <h1 className="text-lg font-semibold">文件资源管理器</h1>
        </div>
        <div className="flex items-center">
          <button 
            className="text-white hover:bg-gray-700 p-2 rounded"
            onClick={handleBackToDesktop}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>
      
      {/* 文件显示区域 - 以网格形式展示四个按钮 */}
      <div className="flex-1 overflow-auto p-6 flex items-center justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-2xl w-full">
          {files.map((item) => (
            <motion.div
              key={item.id}
              className={`bg-white rounded-xl p-6 shadow-md cursor-pointer border border-gray-200 hover:border-gray-300 flex items-center gap-4`}
              whileHover={{ y: -4, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleItemClick(item)}
            >
              <div className={`${item.color} w-12 h-12 rounded-lg flex items-center justify-center flex-shrink-0`}>
                <i className={`fas ${item.icon} text-white text-xl`}></i>
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-800 text-lg">{item.name}</h3>
                <p className="text-sm text-gray-500 mt-1">{item.lastModified}</p>
                <p className="text-xs text-gray-400 mt-1">
                  {item.type === 'file' ? '文件' : '文件夹'}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* 状态栏 */}
      <div className="bg-gray-200 p-2 text-sm text-gray-600 border-t border-gray-300">
        <div className="flex justify-between">
          <span>共 {files.length} 个项目</span>
          <span>上次更新: {new Date().toLocaleDateString('zh-CN')}</span>
        </div>
      </div>
      
      {/* 备忘录模态框 */}
      {showNotepad && (
        <motion.div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseDoc}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-2xl w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <i className="fas fa-sticky-note text-[#F4B7D9] mr-2"></i>
                备忘录
              </h2>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={handleCloseDoc}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="border-t border-gray-200 pt-4">
              <p className="text-gray-600 mb-4">这里保存着一些重要的信息和提醒事项。</p>
              
              <motion.button
                className="w-full bg-green-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleOpenAccountDoc}
              >
                <i className="fas fa-user-lock"></i>
                <span>账户密码</span>
              </motion.button>
            </div>
          </motion.div>
        </motion.div>
      )}
      
      {/* 账户密码文档模态框 */}
      {showAccountDoc && (
        <motion.div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseDoc}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-lg w-full shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <i className="fas fa-file-alt text-blue-500 mr-2"></i>
                账户信息文档
              </h2>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={handleCloseDoc}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="border-t border-gray-200 pt-4 bg-gray-50 rounded-lg p-4">
              <div className="mb-4">
                <p className="text-gray-700 font-medium mb-2">账户：</p>
                <p className="text-lg font-semibold text-green-600">ee123</p>
              </div>
              
              <div>
                <p className="text-gray-700 font-medium mb-2">密码：</p>
                <p className="text-lg text-blue-600">我最爱的动物和我的生日（小写字母＋数字）</p>
              </div>
              
              <div className="mt-6 text-gray-500 text-sm italic border-t border-gray-200 pt-4">
                <p>提示：请记住这个密码，它将用于登录ee聊天系统。</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* 图片查看器模态框 */}
      {showImageViewer && (
        <motion.div 
          className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={handleCloseDoc}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-4xl w-full max-h-[90vh] overflow-auto shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-semibold text-gray-800 flex items-center">
                <i className="fas fa-images text-green-500 mr-2"></i>
                图片查看器
              </h2>
              <button 
                className="text-gray-500 hover:text-gray-700"
                onClick={handleCloseDoc}
              >
                <i className="fas fa-times"></i>
              </button>
            </div>
            
            <div className="space-y-8">
              {images.map((image) => (
                <motion.div 
                  key={image.id}
                  className="bg-gray-50 rounded-xl overflow-hidden shadow-md"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-gray-800 mb-1">{image.name}</h3>
                    <p className="text-gray-600 text-sm">{image.description}</p>
                  </div>
                  <div className="relative h-72 bg-gray-100 flex items-center justify-center">
                    <img 
                      src={image.url} 
                      alt={image.name}
                      className="max-w-full max-h-full object-contain"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default FileExplorer;