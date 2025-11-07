import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const StoryPage: React.FC = () => {
  const navigate = useNavigate();
  
  // 故事梗概内容
  const storySummary = "你叫ee，是一位爱猫如命的侦探。";
  const storyParagraph = "你的侦探事务所平时主要接一些寻找宠物丢失或调查伴侣出轨的委托，不过你更享受帮人找回毛孩子的过程。 因为对毛孩子有特别的亲和力，你在宠物主人圈里渐渐有了名气。";
	const storyText = "这一天，一位张姓影后找到了你，带着天价酬劳，请你找回她丢失的猫女儿吱吱……"

  // 下一页按钮点击处理
  const handleNextPage = () => {
    // 设置初始状态：有新消息，但未查看
    localStorage.setItem('hasNewMessage', 'true');
    localStorage.removeItem('hasViewedMessage');
    localStorage.removeItem('hasClickedEmailNotification');
    navigate('/desktop');
  };

  return (
    <div className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-purple-50 to-blue-50">
      {/* 故事梗概内容 - 添加猫咪耳朵 */}
      <motion.div 
        className="relative z-10 max-w-2xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        {/* 猫咪耳朵简笔画 - 位于文字框顶部 */}
        <div className="flex justify-center -mb-4 z-20">
          <motion.div 
            className="relative"
            initial={{ scale: 0, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            {/* 灰粉色猫耳朵 - 参考用户提供的简笔画风格 */}
            <svg width="200" height="60" viewBox="0 0 200 60">
              
              {/* 左耳朵 - 圆润版本 */}
              <motion.path
                d="M20,40 Q30,15 40,12 Q50,15 60,40"
                fill="#F4B7D9"
                stroke="#F4B7D9"
                strokeWidth="6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              
              {/* 左耳朵内侧 - 完全在外部轮廓内 */}
              <motion.path
                d="M30,30 Q35,20 40,18 Q45,20 50,30"
                fill="#F9D6E6"
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
              
              {/* 右耳朵 - 圆润版本 */}
              <motion.path
                d="M140,40 Q150,15 160,12 Q170,15 180,40"
                fill="#F4B7D9"
                stroke="#F4B7D9"
                strokeWidth="6"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.6 }}
              />
              
              {/* 右耳朵内侧 - 完全在外部轮廓内 */}
              <motion.path
                d="M150,30 Q155,20 160,18 Q165,20 170,30"
                fill="#F9D6E6"
                stroke="none"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 1.2 }}
              />
            </svg>
          </motion.div>
        </div>
        
        {/* 内容文本框 */}
        <div className="relative bg-white/90 backdrop-blur-sm p-8 pt-12 rounded-2xl shadow-xl border-2 border-purple-100">
          <h1 className="text-3xl font-bold text-center mb-6 text-purple-700">故事开始</h1>
          
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {storySummary}
          </p>
          <p className="text-lg text-gray-700 leading-relaxed mb-6">
            {storyParagraph}
          </p>
          
          <p className="text-lg text-gray-700 leading-relaxed">
            {storyText}
          </p>
          
          {/* 下一页按钮 - 位于文字右下角 */}
          <div className="absolute bottom-0 right-0 transform translate-x-2 translate-y-2">
            <motion.button
              onClick={handleNextPage}
              className="bg-[#F4B7D9] text-white font-medium px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>下一页</span>
              <i className="fas fa-arrow-right"></i>
            </motion.button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default StoryPage;