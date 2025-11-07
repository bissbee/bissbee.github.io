import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MomoHousePage: React.FC = () => {
    const navigate = useNavigate();
    const storyTitle = "前往默默之家";
    const storyText = "你决定前往郊外森林的默默之家寻找吱吱的踪迹。";
    const storyParagraph = "据报道，默默之家曾是一家由张影后资助的宠物收留所，但后来因为一些神秘事件而被废弃...";
    const storyContinuation = "你的心中有些忐忑，但为了找到吱吱，你毅然决定前往这个神秘的地方。";

    const handleNextPage = () => {
        navigate("/momo-house2");
    };

    return (
        <div
            className="relative w-screen h-screen overflow-hidden flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
            {}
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
                {}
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
                        {}
                        <img
                            src="https://s.coze.cn/t/G8QGOtY4K6Y/"
                            alt="带着猫耳的小幽灵"
                            className="w-14 h-auto" />
                    </motion.div>
                </div>
                {}
                <div
                    className="relative bg-white/90 backdrop-blur-sm p-8 pt-12 rounded-2xl shadow-xl border-2 border-purple-100">
                    <h1 className="text-3xl font-bold text-center mb-6 text-indigo-700">{storyTitle}</h1>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyText}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed mb-6">
                        {storyParagraph}
                    </p>
                    <p className="text-lg text-gray-700 leading-relaxed">
                        {storyContinuation}
                    </p>
                    {}
                    <div
                        className="absolute bottom-[-30px] right-0 transform translate-x-2 translate-y-2">
                        <motion.button
                            onClick={handleNextPage}
                            className="bg-[#F4B7D9] text-white font-medium px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
                            whileHover={{
                                scale: 1.05
                            }}
                            whileTap={{
                                scale: 0.95
                            }}>
                            <span>下一页</span>
                            <i className="fas fa-arrow-right"></i>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default MomoHousePage;