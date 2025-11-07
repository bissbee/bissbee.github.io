import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useContext } from 'react';
import { AuthContext } from '@/contexts/authContext';

const EmailLogin: React.FC = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(AuthContext);
  
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [showPasswordHint, setShowPasswordHint] = useState(false);

  // 当用户进入登录页面时，立即设置通知已处理的标记
  useEffect(() => {
    localStorage.setItem('hasClickedEmailNotification', 'true');
    // 清除新消息标记
    localStorage.setItem('hasNewMessage', 'false');
    localStorage.setItem('hasViewedMessage', 'true');
    
    // 检查是否已经登录过，如果是则直接跳转到聊天页面
    const isLoggedIn = localStorage.getItem('eeChatIsLoggedIn') === 'true';
    if (isLoggedIn) {
      navigate('/chat');
    }
  }, [navigate]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 简单的表单验证
    if (!email || !password) {
      setError('请输入账号和密码');
      return;
    }
    
    // 验证账号和密码
    if (email === 'ee123' && password === 'mao217') {
      // 登录成功 - 进入聊天界面
      setIsAuthenticated(true);
      // 设置标记，表示消息通知已处理
      localStorage.setItem('hasClickedEmailNotification', 'true');
      // 设置持久化登录状态
      localStorage.setItem('eeChatIsLoggedIn', 'true');
      navigate('/chat');
    } else {
      setError('账号或密码错误');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center p-4 relative">
      <motion.div 
        className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-green-600 px-6 py-8">
          <h1 className="text-2xl font-bold text-white text-center">ee聊天登录</h1>
        </div>
        
        <div className="p-6">
          {error && (
            <div className="bg-red-100 text-red-700 p-3 rounded-lg mb-4 text-sm">
              {error}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
                账号
              </label>
              <input
                type="text"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500"
            placeholder="请输入账号"
          />
            </div>
            
            <div className="mb-6">
              <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1">
                密码
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                placeholder="请输入密码"
              />
            </div>
            
            <motion.button
              type="submit"
              className="w-full bg-green-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-green-700 transition-colors"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              登录
            </motion.button>
          </form>
          
          <div className="mt-6 text-center text-sm text-gray-500">
            <p>还没有账号？ <a href="#" className="text-blue-600 hover:underline">立即注册</a></p>
             <p className="mt-2">
               <a 
                 href="#" 
                 className="text-blue-600 hover:underline"
                 onClick={(e) => {
                   e.preventDefault();
                   setShowPasswordHint(true);
                 }}
               >
                 忘记密码？
               </a>
             </p>
           </div>
        </div>
      </motion.div>
      
      {/* 居中显示的忘记密码提示 */}
      {showPasswordHint && (
        <motion.div 
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setShowPasswordHint(false)}
        >
          <motion.div 
            className="bg-white rounded-xl p-6 max-w-xs w-full text-center shadow-2xl"
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            onClick={(e) => e.stopPropagation()}
          >
            <i className="fas fa-folder text-yellow-500 text-4xl mb-4"></i>
            <h3 className="text-lg font-semibold text-gray-800 mb-2">提示</h3>
            <p className="text-gray-600 mb-4">去我的文件找找吧（密码提示：小写字母＋数字，六位）</p>
             <button 
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
              onClick={() => setShowPasswordHint(false)}
            >
              确定
            </button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default EmailLogin;