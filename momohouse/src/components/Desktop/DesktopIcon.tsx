import { motion } from "framer-motion";
import { DesktopIconData } from "./mockData";

interface DesktopIconProps {
    icon: DesktopIconData;
    onClick?: () => void;
}

const DesktopIcon: React.FC<DesktopIconProps> = (
    {
        icon,
        onClick
    }
) => {
    // 检查是否有新消息（只针对ee聊天图标）
    const hasNewMessage = icon.id === 'ee-chat' && localStorage.getItem('hasNewMessage') === 'true';
    
    // 处理点击事件，包含清除新消息标记的逻辑
    const handleClick = () => {
        // 如果是ee聊天图标并且有新消息标记，则清除标记
        if (icon.id === 'ee-chat' && hasNewMessage) {
            localStorage.setItem('hasNewMessage', 'false');
            localStorage.setItem('hasViewedMessage', 'true');
        }
        
        // 调用原始的onClick处理函数
        if (onClick) {
            onClick();
        }
    };
    
    return (
        <motion.div
            className="flex flex-col items-center p-2 cursor-pointer relative"
            whileHover={{
                scale: 1.05
            }}
            whileTap={{
                scale: 0.95
            }}
            onClick={handleClick}>
            {/* 新消息红点指示器 - 响应式大小 */}
            {hasNewMessage && (
                <motion.div 
                    className="absolute top-0 right-0 w-5 h-5 md:w-6 md:h-6 bg-red-500 rounded-full border-2 border-white z-10"
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                />
            )}
            
            {/* 放大的图标容器 - 响应式大小 */}
            <div
                className={`${icon.color} w-20 h-20 md:w-24 md:h-24 rounded-xl flex items-center justify-center mb-2`}>
                <i className={`fas ${icon.icon} text-white text-3xl md:text-4xl`}></i>
            </div>
            
            {/* 放大的文字标签 - 响应式大小 */}
            <span
                className="text-center drop-shadow-lg font-medium text-base md:text-xl"
                style={{
                    backgroundColor: "transparent",
                    color: "#0A0A0A"
                }}>
                {icon.name}
            </span>
        </motion.div>
    );
};

export default DesktopIcon;