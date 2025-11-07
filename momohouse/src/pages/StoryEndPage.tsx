import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const StoryEndPage: React.FC = () => {
    const navigate = useNavigate();
    const storyTitle = "故事结局";
    const storyText = "原来，这些小幽灵是一种叫momo的生物。";
    const storyParagraph = "张影后资助动物收留所后，不仅吸引了流浪猫狗，还吸引了momo，可momo太粘人了…";
    const storyContinuation = "momo总喜欢黏着张影后叫妈妈，张影后不堪其扰，决定暂停资助收容所。但是momo是一种很有毅力的小生物，即使变成幽灵状态，仍旧会缠着张影后。";
    const storyHappyEnding = "为了让自己不再被骚扰，张影后决定帮它们找一个新妈妈，而ee你，因为和张影后极为相似，被张影后选中。为了将你骗至默默之家被momo看到，她与她的女儿吱吱共同演了这出戏。";
    const storyFinal = "\“ee，momo们会永远缠着你的😈\”";
    
    const handleBackToStart = () => {
        // 重置所有状态，返回故事开始页面
        localStorage.setItem('hasNewMessage', 'true');
        localStorage.removeItem('hasViewedMessage');
        localStorage.removeItem('hasClickedEmailNotification');
        navigate('/');
    };

    return (
        <div
            className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
            <motion.div
                className="relative z-10 max-w-2xl mx-auto"
                initial={{
                    opacity: 0,
                    y: 30
                }}
                animate={{
                    opacity: 1,
                    y: 0
                }}
                transition={{
                    duration: 0.8
                }}>
                <div className="flex justify-center -mb-4 z-20">
                    <motion.div
                        className="relative"
                        initial={{
                            scale: 0,
                            y: -20
                        }}
                        animate={{
                            scale: 1,
                            y: 0
                        }}
                        transition={{
                            delay: 0.3,
                            type: "spring"
                        }}>
                        <img
                            src="https://s.coze.cn/t/G8QGOtY4K6Y/"
                            alt="带着猫耳的小幽灵"
                            className="w-14 h-auto" />
                    </motion.div>
                </div>
                <div
                    className="relative bg-white/90 backdrop-blur-sm p-8 pt-12 rounded-2xl shadow-xl border-2 border-purple-100">
                    <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">{storyTitle}</h1>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyText}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyParagraph}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyContinuation}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyHappyEnding}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-8">
                        {storyFinal}
                    </p>
                    
                    <div className="text-center mt-6">
                        <motion.button
                            onClick={handleBackToStart}
                            className="bg-[#F4B7D9] text-white font-medium px-8 py-3 rounded-full shadow-lg inline-flex items-center gap-2"
                            whileHover={{
                                scale: 1.05
                            }}
                            whileTap={{
                                scale: 0.95
                            }}>
                            <i className="fas fa-redo"></i>
                            <span>重新开始</span>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default StoryEndPage;