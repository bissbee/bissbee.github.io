import React from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const MomoHousePage2: React.FC = () => {
    const navigate = useNavigate();
    const storyTitle = "默默之家";
     const storyText = "你终于来到了郊外森林的深处，默默之家就出现在你眼前。";
     const storyParagraph = "这座废弃的宠物收留所显得格外阴森，周围杂草丛生，窗户破碎，漆黑一片的收容所深处发出诡异的声音...";
     const storyContinuation = "你深吸一口气，这时吱吱出现在你的眼前，你悄悄向她那边移动。";
     const storyNewParagraph = "就在你快要碰到吱吱时，一群身体透明，散发着光芒的小幽灵跑了出来，抱着你喊：妈妈我饿…妈妈我饿……😿";

    const handleNextPage = () => {
        navigate("/story-end");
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
                         {storyNewParagraph}
                     </p>
                     
                     {/* 下一页按钮 - 位于文字右下角 */}
                    <div className="absolute bottom-0 right-0 transform translate-x-2 translate-y-2">
                        <motion.button
                            onClick={handleNextPage}
                            className="bg-[#F4B7D9] text-white font-medium px-6 py-3 rounded-full shadow-lg flex items-center gap-2"
                            whileHover={{
                                scale: 1.05
                            }}
                            whileTap={{
                                scale: 0.95
                            }}>
                            <span>继续</span>
                            <i className="fas fa-arrow-right"></i>
                        </motion.button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default MomoHousePage2;