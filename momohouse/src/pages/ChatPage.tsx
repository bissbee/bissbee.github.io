import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '@/contexts/authContext';

// 消息类型定义
interface Message {
  id: string;
  content: string;
  sender: 'user' | 'bot' | 'client' | 'system';
  timestamp: Date;
  isTransfer?: boolean;
  transferAmount?: number;
}

const ChatPage: React.FC = () => {
  const navigate = useNavigate();
  const { setIsAuthenticated } = useContext(AuthContext);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      content: '你好！我是侦探ee，很高兴为您服务。有什么我可以帮您解决的问题吗？',
      sender: 'bot',
      timestamp: new Date()
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  // 组件加载时，显示客户的紧急消息和转账信息
  useEffect(() => {
    // 创建紧急消息和转账信息
    const urgentMessage: Message = {
      id: 'urgent-msg',
      content: '你好！！我的女儿吱吱走失了！请你救救我的吱吱！！！',
      sender: 'client',
      timestamp: new Date(),
    };
    
    const transferMessage: Message = {
      id: 'transfer-msg',
      content: '为表诚意，我已准备好寻找女儿的酬劳',
      sender: 'client',
      timestamp: new Date(),
      isTransfer: true,
      transferAmount: 100000
    };

    // 使用setTimeout模拟延迟收到消息的效果
    setTimeout(() => {
      setMessages(prev => [...prev, urgentMessage, transferMessage]);
      
      // 模拟侦探正在输入回复
      setIsTyping(true);
      
       // 模拟侦探回复消息
      setTimeout(() => {
        const detectiveResponse: Message = {
          id: 'detective-response',
          content: '您别急，我会全力以赴帮您找回猫咪。请详细描述一下吱吱的特征、失踪时间和地点，这对找回它非常重要。',
          sender: 'bot',
          timestamp: new Date()
        };
        
        setMessages(prev => [...prev, detectiveResponse]);
        setIsTyping(false);
        
        // 添加系统提示消息
        setTimeout(() => {
          const systemMessage: Message = {
            id: 'system-notification',
            content: '已将资料发到ee侦探系统',
            sender: 'system',
            timestamp: new Date()
          };
          setMessages(prev => [...prev, systemMessage]);
        }, 1000);
      }, 2000);
    }, 1000);
  }, []);

  // 处理发送消息
  const handleSendMessage = () => {
    if (inputMessage.trim() === '') return;

    const newUserMessage: Message = {
      id: `msg-${Date.now()}`,
      content: inputMessage,
      sender: 'user',
      timestamp: new Date()
    };

    setMessages(prev => [...prev, newUserMessage]);
    setInputMessage('');
    setIsTyping(true);

    // 模拟机器人回复
    setTimeout(() => {
      const botResponse: Message = {
        id: `msg-${Date.now() + 1}`,
        content: `感谢您的消息："${inputMessage}"。我正在处理您的请求，稍后会给您更详细的回复。`,
        sender: 'bot',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  // 处理按键事件
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  // 返回桌面
  const handleBackToDesktop = () => {
    // 这里不清除登录状态，保持用户已登录
    navigate('/desktop');
  };
  
  // 登出功能
  const handleLogout = () => {
    localStorage.removeItem('eeChatIsLoggedIn');
    setIsAuthenticated(false);
    navigate('/email-login');
  };

  // 格式化时间
  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('zh-CN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    });
  };

  return (
    <div className="w-screen h-screen bg-gray-100 flex flex-col overflow-hidden">
       {/* 聊天窗口标题栏 */}
      <div className="bg-green-600 text-white p-4 flex items-center justify-between z-10 shadow-md">
        <div className="flex items-center gap-3">
          <i className="fas fa-comments text-2xl"></i>
          <h1 className="text-xl font-semibold">ee聊天</h1>
        </div>
        <div className="flex items-center gap-4">
          <button 
            className="text-white hover:bg-green-700 p-2 rounded-full transition-colors"
            onClick={handleBackToDesktop}
          >
            <i className="fas fa-arrow-left"></i>
          </button>
          <button 
            className="text-white hover:bg-green-700 p-2 rounded-full transition-colors"
            onClick={handleLogout}
            title="退出登录"
          >
            <i className="fas fa-sign-out-alt"></i>
          </button>
          <button className="text-white hover:bg-green-700 p-2 rounded-full transition-colors">
            <i className="fas fa-minus"></i>
          </button>
          <button 
            className="text-white hover:bg-green-700 p-2 rounded-full transition-colors"
            onClick={handleBackToDesktop}
          >
            <i className="fas fa-times"></i>
          </button>
        </div>
      </div>

      {/* 聊天记录区域 */}
      <div className="flex-1 overflow-y-auto bg-gradient-to-b from-gray-50 to-gray-100 p-6 space-y-6">
        {/* 聊天记录气泡 */}
         {messages.map((message) => (
          <motion.div
            key={message.id}
             className={`flex ${
              message.sender === 'system' ? 'justify-center' : 
              (message.sender === 'user' || message.sender === 'bot') ? 'justify-end' : 'justify-start'
            }`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {message.sender === 'system' ? (
              // 系统提示消息样式
              <div className="max-w-[60%] mt-2 mb-4">
                <div className="bg-gray-100 px-4 py-2 rounded-full text-center">
                  <p className="text-gray-500 text-sm">{message.content}</p>
                </div>
              </div>
            ) : (
              <>
                <div className={`max-w-[75%] ${message.sender === 'user' || message.sender === 'bot' ? 'mr-2' : 'ml-2'}`}>
                  {message.isTransfer ? (
                    // 转账消息样式
                    <motion.div 
                      className="bg-gradient-to-r from-amber-500 to-yellow-400 text-white px-5 py-4 rounded-2xl mb-1 shadow-lg"
                      whileHover={{ scale: 1.02 }}
                    >
                      <p className="mb-2 font-medium">{message.content}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-amber-100 text-sm">转账金额</span>
                        <span className="text-2xl font-bold">¥{message.transferAmount?.toLocaleString()}</span>
                      </div>
                    </motion.div>
                  ) : (
                    // 普通消息样式
                    <div 
                      className={`
                        px-5 py-3 rounded-2xl mb-1
                        ${(message.sender === 'user' || message.sender === 'bot') 
                          ? 'bg-green-600 text-white rounded-tr-none' 
                          : 'bg-white text-gray-800 rounded-tl-none shadow-md'}
                      `}
                    >
                      <p>{message.content}</p>
                    </div>
                  )}
                  <div 
                    className={`text-xs text-gray-500 flex 
                      ${message.sender === 'user' || message.sender === 'bot' ? 'justify-end' : 'justify-start'}`}
                  >
                    {formatTime(message.timestamp)}
                  </div>
                </div>
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0
                    ${message.sender === 'user' || message.sender === 'bot'
                      ? 'bg-green-600 text-white' 
                      : message.sender === 'client'
                      ? 'bg-purple-500 text-white'
                      : 'bg-green-600 text-white'}`}
                >
                  <i className={`fas ${message.sender === 'user' || message.sender === 'bot' ? 'fa-search' : 'fa-user-tie'}`}></i>
                </div>
              </>
            )}
          </motion.div>
        ))}

        {/* 正在输入提示 */}
        {isTyping && (
          <motion.div
             className="flex justify-end mr-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="bg-green-600 text-white p-3 rounded-2xl rounded-tr-none shadow-md max-w-[75%]">
              <div className="flex space-x-1">
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
              </div>
            </div>
            <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center flex-shrink-0">
              <i className="fas fa-search"></i>
            </div>
          </motion.div>
        )}
      </div>

      {/* 输入区域 */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center gap-3">
          <button className="text-gray-500 hover:text-green-600 p-2 transition-colors">
            <i className="fas fa-paperclip"></i>
          </button>
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="输入消息..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
          />
          <motion.button
            onClick={handleSendMessage}
            className="bg-green-600 text-white w-12 h-12 rounded-full flex items-center justify-center shadow-md"
            whileHover={{ scale: 1.05, backgroundColor: '#16a34a' }}
            whileTap={{ scale: 0.95 }}
            disabled={inputMessage.trim() === ''}
          >
            <i className="fas fa-paper-plane"></i>
          </motion.button>
        </div>
      </div>
    </div>
  );
};

export default ChatPage;