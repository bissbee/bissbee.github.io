import { Routes, Route } from "react-router-dom";
import Home from "@/pages/Home";
import EmailLogin from "@/pages/EmailLogin";
import StoryPage from "@/pages/StoryPage";
import ChatPage from "@/pages/ChatPage";
import FileExplorerPage from "@/pages/FileExplorerPage";
import DetectiveSystemPage from "@/pages/DetectiveSystemPage";
import NavigationPage from "@/pages/NavigationPage";
import MomoHousePage from "@/pages/MomoHousePage";
import MomoHousePage2 from "@/pages/MomoHousePage2";
import StoryEndPage from "@/pages/StoryEndPage";
import { useState } from "react";
import { AuthContext } from '@/contexts/authContext';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const logout = () => {
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider
      value={{ isAuthenticated, setIsAuthenticated, logout }}
    >
      <Routes>
        {/* 设置故事页面为首页 */}
        <Route path="/" element={<StoryPage />} />
        {/* 桌面页面使用新路径 */}
        <Route path="/desktop" element={<Home />} />
        <Route path="/email-login" element={<EmailLogin />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/file-explorer" element={<FileExplorerPage />} />
            <Route path="/detective-system" element={<DetectiveSystemPage />} />
            <Route path="/navigation" element={<NavigationPage />} />
            <Route path="/momo-house" element={<MomoHousePage />} />
            <Route path="/momo-house2" element={<MomoHousePage2 />} />
            <Route path="/story-end" element={<StoryEndPage />} />
            <Route path="/other" element={<div className="text-center text-xl">Other Page - Coming Soon</div>} />
      </Routes>
    </AuthContext.Provider>
  );
}