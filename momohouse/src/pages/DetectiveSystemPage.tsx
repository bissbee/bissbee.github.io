import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

interface CatProfileDetailedInfo {
    personality?: string;
    appearance?: string;
    habits?: string;
    skills?: string;
    ownerInfo?: string;
    disappearance?: string;
}

interface CatProfile {
    id: string;
    name: string;
    breed: string;
    age: number;
    gender: "male" | "female";
    color: string;
    lastSeen: string;
    location: string;
    status: "missing" | "found" | "investigating";
    imageUrl: string;
    description: string;
    detailedInfo?: CatProfileDetailedInfo;
}

interface MiaoBoPost {
    id: string;
    content: string;
    imageUrl: string;
    timestamp: string;
    likes: number;
    comments: number;
    shares: number;
}

const DetectiveSystemPage: React.FC = () => {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState<"browse" | "search">("browse");
    const [searchQuery, setSearchQuery] = useState("");
    const [searchResults, setSearchResults] = useState<CatProfile[]>([]);
    const [selectedProfile, setSelectedProfile] = useState<CatProfile | null>(null);
    const [isSearching, setIsSearching] = useState(false);
    const [noResults, setNoResults] = useState(false);
    const [showZhizhiWiki, setShowZhizhiWiki] = useState(false);
    const [showLocatorWebsite, setShowLocatorWebsite] = useState(false);
    const [locatorCode, setLocatorCode] = useState("");
    const [locatorSearching, setLocatorSearching] = useState(false);

    const [locatorResult, setLocatorResult] = useState<string | {
        __html: string;
    } | null>(null);

    const [showZhangMiaoBoLink, setShowZhangMiaoBoLink] = useState(false);
    const [showMiaoBoPage, setShowMiaoBoPage] = useState(false);
    const [showJiaowaiNews, setShowJiaowaiNews] = useState(false);
    const [showMomoHouseInfo, setShowMomoHouseInfo] = useState(false);
  // 控制默默之家信息的显示
  const [showMomoHousePrompt, setShowMomoHousePrompt] = useState(false);

    const catProfiles: CatProfile[] = [{
        id: "1",
        name: "吱吱",
        breed: "美国短毛猫",
        age: 3,
        gender: "female",
        color: "虎斑色",
        lastSeen: "2025-11-05",
        location: "城市中心商业区",
        status: "missing",
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=American%20Shorthair%20cat%20with%20tabby%20pattern%20wearing%20expensive%20jewel%20necklace%2C%20simple%20sketch%2C%20white%20background&sign=73fd08e5dd4b557bd8fc175a38bd411a",
        description: "吱吱是一只集万千宠爱于一身的美国短毛猫，是社交媒体上的\"明星猫\"，收获无数粉丝的喜爱。",

        detailedInfo: {
            ownerInfo: "主人是著名影星张小姐，对吱吱宠爱有加，视为家庭重要成员。",
            disappearance: "于2025年11月5日在城市中心商业区走失，当时主人在购物时短暂离开，回来后发现吱吱不见踪影。走失时佩戴着标志性的珠宝项链。"
        }
    }, {
        id: "2",
        name: "阿福",
        breed: "美国短毛猫",
        age: 2,
        gender: "male",
        color: "虎斑色",
        lastSeen: "2025-11-04",
        location: "城市东部居民区",
        status: "found",
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=simple%20gray%20cat%20head%20sketch%2C%20minimalist%2C%20white%20background&sign=46f0ddf2fd42ff83322f03402326a667",
        description: "活泼好动的美短猫，左前腿有一块白色斑点，喜欢追逐鸟类。"
    }, {
        id: "3",
        name: "花花",
        breed: "布偶猫",
        age: 4,
        gender: "female",
        color: "海豹双色",
        lastSeen: "2025-10-30",
        location: "城市南部公园附近",
        status: "found",
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=simple%20gray%20cat%20head%20sketch%2C%20minimalist%2C%20white%20background&sign=46f0ddf2fd42ff83322f03402326a667",
        description: "温顺优雅的布偶猫，蓝色眼睛，性格安静，喜欢卧在温暖的地方。"
    }, {
        id: "4",
        name: "灰灰",
        breed: "奶牛猫",
        age: 5,
        gender: "male",
        color: "黑白双色",
        lastSeen: "2025-11-01",
        location: "城市西部科技园区",
        status: "found",
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=square&prompt=simple%20gray%20cat%20head%20sketch%2C%20minimalist%2C%20white%20background&sign=46f0ddf2fd42ff83322f03402326a667",
        description: "安静的奶牛猫，耳朵向下折叠，尾巴蓬松，喜欢独处。"
    }];

     const latestMiaoBoPost: MiaoBoPost = {
        id: "miaobo-001",
        content: "我们家吱吱变成大明星咯，代言的定位器编号特地选了吱吱的出生年份🐱",
        imageUrl: "https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_4_3&prompt=American%20Shorthair%20cat%20wearing%20pet%20GPS%20tracker%2C%20happy%20expression%2C%20bright%20lighting&sign=9b826f2ce5a828e9666f49c3d706b253",
        timestamp: "2025-11-04 14:30",
        likes: 5680,
        comments: 892,
        shares: 345
    };

    const handleViewProfile = (profile: CatProfile) => {
        setSelectedProfile(profile);
    };

    const handleCloseProfile = () => {
        setSelectedProfile(null);
    };

    const handleBackToDesktop = () => {
        navigate("/desktop");
    };

    const getStatusStyles = (status: string) => {
        switch (status) {
        case "missing":
            return "bg-red-100 text-red-800";
        case "found":
            return "bg-green-100 text-green-800";
        case "investigating":
            return "bg-blue-100 text-blue-800";
        default:
            return "bg-gray-100 text-gray-800";
        }
    };

    const getStatusText = (status: string) => {
        switch (status) {
        case "missing":
            return "失踪中";
        case "found":
            return "已找到";
        case "investigating":
            return "调查中";
        default:
            return "未知";
        }
    };

    const handleSearch = () => {
        if (!searchQuery.trim()) {
            setSearchResults([]);
            setNoResults(false);
            setShowZhizhiWiki(false);
            setShowLocatorWebsite(false);
            setShowZhangMiaoBoLink(false);
            setShowJiaowaiNews(false);
            setShowMomoHouseInfo(false);
            return;
        }

        setIsSearching(true);
        setNoResults(false);
        setShowLocatorWebsite(false);
        setShowMomoHouseInfo(false);
        setShowZhangMiaoBoLink(false);

        setTimeout(() => {
            if (searchQuery.toLowerCase() === "宠物定位器") {
                setShowLocatorWebsite(true);
                setSearchResults([]);
                setNoResults(false);
                setIsSearching(false);
                return;
            }

            if (searchQuery.toLowerCase() === "张影后") {
                setShowZhangMiaoBoLink(true);
                setSearchResults([]);
                setNoResults(false);
                setIsSearching(false);
                return;
            }

            if (searchQuery.toLowerCase() === "郊外森林") {
                setShowJiaowaiNews(true);
                setSearchResults([]);
                setNoResults(false);
                setIsSearching(false);
                return;
            }

            if (searchQuery.toLowerCase() === "默默之家") {
                setShowMomoHouseInfo(true);
                 setSearchResults([]);
                 setNoResults(false);
                 setIsSearching(false);
                 
                  // 搜索到默默之家后，3秒后显示提示框，3秒后自动消失
                  setTimeout(() => {
                    setShowMomoHousePrompt(true);
                    setTimeout(() => {
                      setShowMomoHousePrompt(false);
                    }, 3000);
                  }, 3000);
                 return;
            }

            const results = catProfiles.filter(
                profile => profile.name.toLowerCase().includes(searchQuery.toLowerCase()) || profile.breed.toLowerCase().includes(searchQuery.toLowerCase()) || profile.location.toLowerCase().includes(searchQuery.toLowerCase()) || profile.color.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (searchQuery.toLowerCase() === "吱吱" && results.length > 0) {
                setShowZhizhiWiki(true);
                setSearchResults(results);
            } else {
                setShowZhizhiWiki(false);
                setSearchResults(results);
                setNoResults(results.length === 0);
            }

            setIsSearching(false);

            if (results.length > 0 && !showZhizhiWiki) {
                toast(`找到 ${results.length} 条匹配结果`, {
                    position: "bottom-right",
                    className: "bg-purple-600 text-white"
                });
            }
        }, 800);
    };

    return (
        <div className="relative w-screen h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex flex-col overflow-hidden">
            <div
                className="bg-purple-600 text-white p-4 flex items-center justify-between z-10 shadow-md">
                <div className="flex items-center gap-3">
                    <div className="relative">
                        <i className="fas fa-search text-2xl"></i>
                    </div>
                    <h1 className="text-xl font-semibold">ee侦探系统</h1>
                </div>
                <div className="flex items-center gap-4">
                    <button
                        className="text-white hover:bg-purple-700 p-2 rounded-full transition-colors"
                        onClick={handleBackToDesktop}>
                        <i className="fas fa-arrow-left"></i>
                    </button>
                    <button
                        className="text-white hover:bg-purple-700 p-2 rounded-full transition-colors"
                        onClick={handleBackToDesktop}>
                        <i className="fas fa-times"></i>
                    </button>
                </div>
            </div>
            <div
                className="bg-white border-b border-gray-200 flex overflow-x-auto no-scrollbar">
                <button
                    className={`flex-1 py-3 px-4 text-center font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === "browse" ? "bg-purple-100 text-purple-700 border-b-2 border-purple-600" : "text-gray-600 hover:bg-gray-50"}`}
                    onClick={() => setActiveTab("browse")}>
                    <i className="fas fa-folder-open"></i>
                    <span>档案浏览</span>
                </button>
                <button
                    className={`flex-1 py-3 px-4 text-center font-medium transition-colors flex items-center justify-center gap-2 ${activeTab === "search" ? "bg-purple-100 text-purple-700 border-b-2 border-purple-600" : "text-gray-600 hover:bg-gray-50"}`}
                    onClick={() => setActiveTab("search")}>
                    <i className="fas fa-search"></i>
                    <span>搜索</span>
                </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
                {activeTab === "browse" && <motion.div
                    initial={{
                        opacity: 0,
                        y: 20
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.5
                    }}>
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                        <i className="fas fa-folder-open text-purple-600 mr-2"></i>猫咪档案库
                        <span className="ml-2 text-sm font-normal text-gray-500">({catProfiles.length}个档案)</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {catProfiles.map(profile => <motion.div
                            key={profile.id}
                            className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow ${profile.name !== "吱吱" ? "opacity-80" : ""}`}
                            whileHover={profile.name === "吱吱" ? {
                                y: -4
                            } : {
                                scale: 1
                            }}
                            onClick={() => profile.name === "吱吱" && handleViewProfile(profile)}
                            style={{
                                cursor: profile.name === "吱吱" ? "pointer" : "default"
                            }}>
                            <div className="relative h-48 bg-gray-100 overflow-hidden">
                                <img
                                    src={profile.imageUrl}
                                    alt={profile.name}
                                    className="w-full h-full object-contain" />
                                <div
                                    className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusStyles(profile.status)}`}>
                                    {getStatusText(profile.status)}
                                </div>
                            </div>
                            <div className="p-4">
                                <h3
                                    className="text-lg font-semibold text-gray-800 mb-1"
                                    style={{
                                        fontWeight: profile.name === "吱吱" ? "bold" : "normal"
                                    }}>{profile.name}</h3>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{profile.breed}</span>
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{profile.age}岁</span>
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">{profile.gender === "male" ? "公猫" : "母猫"}</span>
                                </div>
                                <p className="text-sm text-gray-600 line-clamp-2">{profile.description}</p>
                                <div className="mt-3 text-xs text-gray-500">
                                    <p>最后出现: {profile.lastSeen}</p>
                                    <p>地点: {profile.location}</p>
                                </div>
                            </div>
                        </motion.div>)}
                    </div>
                </motion.div>}
                {activeTab === "search" && <motion.div
                    initial={{
                        opacity: 0,
                        y: 20
                    }}
                    animate={{
                        opacity: 1,
                        y: 0
                    }}
                    transition={{
                        duration: 0.5
                    }}>
                    <h2 className="text-xl font-semibold mb-6 text-gray-800 flex items-center">
                        <i className="fas fa-search text-purple-600 mr-2"></i>信息搜索
                    </h2>
                    <div className="mb-6 flex flex-col sm:flex-row gap-4">
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            placeholder="搜索任何你想要搜索的…"
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent" />
                        <motion.button
                            onClick={handleSearch}
                            className="bg-purple-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                            whileHover={{
                                scale: 1.02
                            }}
                            whileTap={{
                                scale: 0.98
                            }}
                            disabled={isSearching}>
                            {isSearching ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-search"></i>}
                            <span>搜索</span>
                        </motion.button>
                    </div>
                    {isSearching ? <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div
                            className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin mb-4"></div>
                        <p className="text-gray-600">正在搜索信息...</p>
                    </div> : searchQuery && noResults ? <div className="flex flex-col items-center justify-center py-16 text-center">
                        <div
                            className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                            <i className="fas fa-search text-purple-600 text-4xl"></i>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">未找到匹配的信息</h3>
                        <p className="text-gray-600 max-w-md">请尝试使用不同的搜索关键词，或者检查拼写是否正确。</p>
                        <motion.button
                            className="mt-6 bg-purple-600 text-white font-medium px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                            whileHover={{
                                scale: 1.02
                            }}
                            whileTap={{
                                scale: 0.98
                            }}
                            onClick={() => {
                                setSearchQuery("");
                                setSearchResults([]);
                                setNoResults(false);
                            }}>清除搜索
                        </motion.button>
                    </div> : searchResults.length > 0 ? showZhizhiWiki ? <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2 flex items-center">
                                <i className="fas fa-cat mr-2"></i>
                                {searchResults[0].name}百科
                            </h1>
                            <p className="text-purple-100">美国短毛猫 | 3岁 | 母猫 | 虎斑色</p>
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 p-6">
                            <div className="md:col-span-1">
                                <div
                                    className="bg-gray-100 rounded-lg p-4 mb-6 flex items-center justify-center">
                                    <img
                                        src={searchResults[0].imageUrl}
                                        alt={searchResults[0].name}
                                        className="w-full h-auto max-h-64 object-contain" />
                                </div>
                                <div className="bg-gray-50 rounded-lg p-4">
                                    <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center">
                                        <i className="fas fa-info-circle text-purple-600 mr-2"></i>基本信息
                                    </h3>
                                    <ul className="space-y-3">
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">品种：</span>
                                            <span
                                                className="font-medium text-gray-800"
                                                style={{
                                                    backgroundColor: "transparent",
                                                    fontWeight: "normal"
                                                }}>{searchResults[0].breed}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">年龄：</span>
                                            <span
                                                className="font-medium text-gray-800"
                                                style={{
                                                    fontWeight: "normal"
                                                }}>{searchResults[0].age}岁</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">性别：</span>
                                            <span
                                                className="font-medium text-gray-800"
                                                style={{
                                                    fontWeight: "normal"
                                                }}>{searchResults[0].gender === "male" ? "公猫" : "母猫"}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">毛色：</span>
                                            <span
                                                className="font-medium text-gray-800"
                                                style={{
                                                    fontWeight: "normal"
                                                }}>{searchResults[0].color}</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <span className="text-gray-600">主人：</span>
                                            <span
                                                className="font-medium text-gray-800"
                                                style={{
                                                    color: "#0A0A0A"
                                                }}>张影后</span>
                                        </li>
                                        <li className="flex justify-between">
                                            <></>
                                            <></>
                                        </li>
                                        <li className="flex justify-between">
                                            <></>
                                            <></>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                            <div className="md:col-span-3">
                                <div className="mb-8">
                                    <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b pb-2">概述</h2>
                                    <p className="text-gray-700 leading-relaxed">{searchResults[0].description}</p>
                                    <p className="text-gray-700 leading-relaxed mt-4">张影后因常年独居且对猫咪有着极致的喜爱，便将吱吱完全当作 "亲生女儿" 来抚养。</p>
                                    <p className="text-gray-700 leading-relaxed mt-4">最值得注意的是，主人早已通过专业律师立下遗嘱，将自己名下的部分财产指定由吱吱继承，这份 "猫咪遗产" 堪称豪华。这份特殊的遗产，不仅体现了主人对吱吱深沉的爱意，更打破了人们对宠物地位的常规认知，让吱吱成为了名副其实的 "千万富婆猫"。</p>
                                </div>
                                {searchResults[0].detailedInfo?.ownerInfo && <div className="mb-8">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">
                                        <i className="fas fa-user text-green-500 mr-2"></i>主人信息
                                    </h2>
                                    <p
                                        className="text-gray-700 leading-relaxed"
                                        style={{
                                            fontWeight: "normal"
                                        }}>主人是著名影星<span className="font-bold">张影后</span>，对吱吱宠爱有加，视为家庭重要成员。</p>
                                </div>}
                                <div
                                    className="mb-8 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 rounded-xl border border-blue-100">
                                    <h2 className="text-xl font-semibold text-gray-800 mb-3 flex items-center">
                                        <i className="fas fa-newspaper text-blue-500 mr-2"></i>新闻
                                    </h2>
                                    <p className="text-gray-700 leading-relaxed">2025年10月20日，吱吱正式成为某知名<strong>宠物定位器</strong>品牌的形象大使。作为社交媒体上的"明星猫"，吱吱此次代言引发了广泛关注。品牌方表示，选择吱吱作为代言人是看中了它的高人气和亲和力，相信能更好地传递产品守护宠物安全的理念。</p>
                                </div>
                                {searchResults[0].detailedInfo?.disappearance && <div className="mb-8">
                                    <></>
                                    <></>
                                </div>}
                                <div className="flex flex-wrap gap-4 mt-8">
                                    <></>
                                    <></>
                                    <></>
                                </div>
                            </div>
                        </div>
                    </motion.div> : <motion.div
                        initial={{
                            opacity: 0
                        }}
                        animate={{
                            opacity: 1
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {searchResults.map(profile => <motion.div
                            key={profile.id}
                            className={`bg-white rounded-xl shadow-md overflow-hidden border border-gray-100 hover:shadow-lg transition-shadow ${profile.name !== "吱吱" ? "opacity-80" : ""}`}
                            whileHover={profile.name === "吱吱" ? {
                                y: -4
                            } : {
                                scale: 1
                            }}
                            onClick={() => profile.name === "吱吱" && handleViewProfile(profile)}
                            style={{
                                cursor: profile.name === "吱吱" ? "pointer" : "default"
                            }}>
                            <div className="relative h-48 bg-gray-100 overflow-hidden">
                                <img
                                    src={profile.imageUrl}
                                    alt={profile.name}
                                    className="w-full h-full object-contain" />
                                <div
                                    className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-medium ${getStatusStyles(profile.status)}`}>
                                    {getStatusText(profile.status)}
                                </div>
                            </div>
                            <div className="p-4">
                                <h3 className="text-lg font-semibold text-gray-800 mb-1">{profile.name}</h3>
                                <div className="flex flex-wrap gap-2 mb-3">
                                    <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded-full">{profile.breed}</span>
                                    <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">{profile.age}岁</span>
                                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded-full">{profile.gender === "male" ? "公猫" : "母猫"}</span>
                                </div>
                                <p className="text-sm text-gray-600 line-clamp-2">{profile.description}</p>
                                <div className="mt-3 text-xs text-gray-500">
                                    <p>最后出现: {profile.lastSeen}</p>
                                    <p>地点: {profile.location}</p>
                                </div>
                            </div>
                        </motion.div>)}
                    </motion.div> : showLocatorWebsite ? <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2 flex items-center">
                                <i className="fas fa-map-marker-alt mr-2"></i>宠物定位器官网
                            </h1>
                            <p className="text-blue-100">专业宠物安全守护解决方案</p>
                        </div>
                        <div className="p-6">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">寻找您的宠物</h2>
                                <p className="text-gray-700 mb-6">输入宠物定位器编码，立即查看您宠物的最新位置信息。</p>
                           <div className="mb-6 flex flex-col sm:flex-row gap-4">
                                <div className="flex-1">
                                    <input
                                        type="text"
                                        value={locatorCode}
                                        onChange={e => setLocatorCode(e.target.value)}
                                        placeholder="请输入定位器编码，如：PETF-1234"
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                                    <div className="text-xs text-gray-500 mt-1">密码格式：PETF-1234</div>
                                </div>
                                    <motion.button
                                        onClick={() => {
                                            if (!locatorCode.trim()) {
                                                toast("请输入定位器编码", {
                                                    position: "bottom-right",
                                                    className: "bg-red-500 text-white"
                                                });

                                                return;
                                            }

                                            setLocatorSearching(true);
                                            setLocatorResult(null);

                                            setTimeout(() => {
                                                if (locatorCode.toUpperCase() === "PETF-2022") {
                                                    setLocatorResult({
                                                        __html: "行动轨迹：吱吱从城市中心商务区出发，向郊外行进，走至<strong>郊外森林</strong>时定位器信号丢失。最后信号位置：<strong>郊外森林</strong>边缘，时间：2025-11-05 18:30"
                                                    });
                                                } else {
                                                    setLocatorResult("未找到该编码的定位器信息，请确认编码输入正确。");
                                                }

                                                setLocatorSearching(false);
                                            }, 1500);
                                        }}
                                        className="bg-blue-600 text-white font-medium px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
                                        whileHover={{
                                            scale: 1.02
                                        }}
                                        whileTap={{
                                            scale: 0.98
                                        }}
                                        disabled={locatorSearching}>
                                        {locatorSearching ? <i className="fas fa-spinner fa-spin"></i> : <i className="fas fa-search"></i>}
                                        <span>查找位置</span>
                                    </motion.button>
                                </div>
                                {locatorResult && <motion.div
                                    initial={{
                                        opacity: 0,
                                        y: 10
                                    }}
                                    animate={{
                                        opacity: 1,
                                        y: 0
                                    }}
                                    className={`rounded-lg p-4 ${locatorCode.toUpperCase() === "PETF-1978" ? "bg-blue-50 border border-blue-200" : "bg-red-50 border border-red-200"}`}>
                                    <div className="flex items-start gap-3">
                                        <div
                                            className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 mt-1 ${locatorCode.toUpperCase() === "PETF-1978" ? "bg-blue-100" : "bg-red-100"}`}>
                                            <i
                                                className={`fas ${locatorCode.toUpperCase() === "PETF-1978" ? "fa-location-arrow text-blue-600" : "fa-exclamation-circle text-red-600"}`}></i>
                                        </div>
                                        <div>
                                            <h3 className="font-semibold text-gray-800 mb-1">{locatorCode.toUpperCase() === "PETF-1978" ? "行动轨迹" : "搜索结果"}</h3>
                                            {typeof locatorResult === "object" ? <p className="text-gray-700" dangerouslySetInnerHTML={locatorResult}></p> : <p className="text-gray-700">{locatorResult}</p>}
                                        </div>
                                    </div>
                                </motion.div>}
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                                <motion.div
                                    whileHover={{
                                        y: -5
                                    }}
                                    className="bg-blue-50 rounded-lg p-5 border border-blue-100">
                                    <div
                                        className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-3">
                                        <i className="fas fa-signal text-blue-600 text-xl"></i>
                                    </div>
                                    <h3 className="font-semibold text-gray-800 mb-2">精准定位</h3>
                                    <p className="text-gray-600 text-sm">采用最新GPS+基站+WiFi三重定位技术，精准追踪宠物位置</p>
                                </motion.div>
                                <motion.div
                                    whileHover={{
                                        y: -5
                                    }}
                                    className="bg-green-50 rounded-lg p-5 border border-green-100">
                                    <div
                                        className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-3">
                                        <i className="fas fa-heartbeat text-green-600 text-xl"></i>
                                    </div>
                                    <h3 className="font-semibold text-gray-800 mb-2">健康监测</h3>
                                    <p className="text-gray-600 text-sm">实时监测宠物活动量和睡眠质量，关注宠物健康状况</p>
                                </motion.div>
                                <motion.div
                                    whileHover={{
                                        y: -5
                                    }}
                                    className="bg-purple-50 rounded-lg p-5 border border-purple-100">
                                    <div
                                        className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-3">
                                        <i className="fas fa-bell text-purple-600 text-xl"></i>
                                    </div>
                                    <h3 className="font-semibold text-gray-800 mb-2">智能报警</h3>
                                    <p className="text-gray-600 text-sm">设置安全区域，宠物离开安全区域立即发送报警通知</p>
                                </motion.div>
                            </div>
                            <div className="bg-gradient-to-r from-gray-50 to-gray-100 p-5 rounded-xl">
                                <h2 className="text-xl font-semibold text-gray-800 mb-3">关于宠护</h2>
                                <p className="text-gray-700 text-sm">宠护是专业的宠物智能硬件品牌，致力于为宠物家庭提供安全、可靠的宠物守护解决方案。我们的产品已帮助数万名宠物主人找回走失的宠物，是宠物安全的忠实守护者。</p>
                            </div>
                        </div>
                    </motion.div> : showZhangMiaoBoLink ? <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2 flex items-center">
                                <i className="fas fa-user-tie mr-2"></i>张影后
                            </h1>
                            <p className="text-purple-100">著名女演员 | 宠物爱好者</p>
                        </div>
                        <div className="p-6">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">社交媒体信息</h2>
                                <p className="text-gray-700 mb-6">以下是张影后在社交媒体上的最新动态，点击链接查看更多详情。</p>
                                <motion.div
                                    className="bg-purple-50 border border-purple-100 rounded-lg p-5 cursor-pointer"
                                    whileHover={{
                                        scale: 1.01,
                                        boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                                    }}
                                    onClick={() => setShowMiaoBoPage(true)}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <div
                                            className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                                            <i className="fas fa-cat text-purple-600"></i>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-800">喵博主页</h3>
                                    </div>
                                    <p className="text-gray-700 mb-4">点击查看张影后的最新喵博动态。</p>
                                    <div className="flex items-center gap-2 text-purple-600 font-medium">
                                        <span>访问喵博主页</span>
                                        <i className="fas fa-arrow-right"></i>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </motion.div> : showJiaowaiNews ? <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-green-600 to-teal-600 p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2 flex items-center">
                                <i className="fas fa-newspaper mr-2"></i>新闻报道
                            </h1>
                            <p className="text-green-100">关于张影后资助宠物收留所"默默之家"的报道</p>
                        </div>
                        <div className="p-6">
                            <div className="mb-8">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">张影后慷慨资助郊外森林宠物收留所"<strong>默默之家</strong>"</h2>
                                <p className="text-gray-500 text-sm mb-6">发布时间：2022-10-15</p>
                                <div className="mb-6 rounded-lg overflow-hidden">
                                    <img
                                        src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=cat%20shelter%20in%20forest%2C%20warm%20and%20cozy%2C%20many%20cats%20playing%2C%20bright%20sunlight%2C%20heartwarming%20scene&sign=da5a8d17859d4745349f74d93978a2cc"
                                        alt="默默之家宠物收留所"
                                        className="w-full h-auto object-cover" />
                                    <p className="text-sm text-gray-500 mt-2 italic text-center">郊外森林"<strong>默默之家</strong>"宠物收留所</p>
                                </div>
                                <div className="space-y-4 text-gray-700 leading-relaxed">
                                    <p
                                        style={{
                                            fontWeight: "normal"
                                        }}>据本报记者独家报道，著名影星张影后近日宣布将向位于郊外森林的宠物收留所"<strong>默默之家</strong>"提供大额资金支持，用于改善流浪猫狗的生活环境和医疗条件。
                                    </p>
                                    <p>"<strong>默默之家</strong>"位于城市郊外的森林中，是一家非营利性质的宠物收留所，多年来致力于救助和保护流浪动物。收留所负责人表示，张影后的资助将极大改善收留所的设施条件，帮助更多需要帮助的小动物。
                                    </p>
                                    <p>在捐赠仪式上，张影后表示："作为一名爱猫人士，我深知流浪动物的艰辛。希望通过这次捐赠，能够为这些可爱的生命提供一个更温暖的家。"
                                    </p>
                                    <p>值得一提的是，张影后还特别提到了自己的爱猫"吱吱"，表示正是因为有了吱吱的陪伴，让她更加理解生命的珍贵。据悉，张影后计划在未来继续关注和支持动物保护事业。
                                    </p>
                                </div>
                            </div>
                        </div>
                    </motion.div> : <div className="bg-white rounded-xl p-8 text-center shadow-md">
                        <div
                            className="w-24 h-24 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                            <i className="fas fa-search text-purple-600 text-4xl"></i>
                        </div>
                        <h3 className="text-xl font-semibold text-gray-800 mb-2">搜索中心</h3>
                        <p className="text-gray-600 max-w-md mx-auto mb-6">输入关键词搜索信息，支持按名字或地点搜索。我们的系统会快速为您找到匹配的档案。</p>
                        <div className="flex flex-wrap gap-2 justify-center">
                            {["英短", "美短", "布偶", "灰色", "上海"].map(tag => <></>)}
                        </div>
                    </div>}
                    {showMomoHouseInfo && <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.5
                        }}
                        className="bg-white rounded-xl shadow-lg overflow-hidden">
                        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6 text-white">
                            <h1 className="text-3xl font-bold mb-2 flex items-center">
                                <i className="fas fa-ghost mr-2"></i>默默之家调查档案
                            </h1>
                        </div>
                        <div className="p-6">
                            <div
                                className="mb-8 bg-gradient-to-r from-purple-50 to-indigo-50 p-5 rounded-xl border border-purple-100">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                    <i className="fas fa-comments text-purple-600 mr-2"></i>灵异论坛讨论
                                </h2>
                                <div className="space-y-4">
                                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                        <div className="flex items-start gap-3">
                                            <div
                                                className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-user text-purple-600 text-sm"></i>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="font-medium text-gray-800">午夜探险者</p>
                                                    <p className="text-xs text-gray-500">2023-07-15</p>
                                                </div>
                                                <p className="text-gray-700 text-sm">我上周和朋友去了郊外森林的"默默之家"宠物收留所，那里真的很诡异！我们看到了奇怪的光影，还听到了类似猫叫的哭声，但那里早就没动物了...</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                        <div className="flex items-start gap-3">
                                            <div
                                                className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-user text-purple-600 text-sm"></i>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="font-medium text-gray-800">灵媒小猫</p>
                                                    <p className="text-xs text-gray-500">2023-07-18</p>
                                                </div>
                                                <p className="text-gray-700 text-sm">我听说那里以前有很多流浪猫，但后来发生了十分怪异的事情，很多动物都诡异的饿死了。可能是那些动物的灵魂还在那里徘徊...</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
                                        <div className="flex items-start gap-3">
                                            <div
                                                className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0">
                                                <i className="fas fa-user text-purple-600 text-sm"></i>
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-center mb-1">
                                                    <p className="font-medium text-gray-800">森林守护者</p>
                                                    <p className="text-xs text-gray-500">2023-07-20</p>
                                                </div>
                                                <p className="text-gray-700 text-sm">作为经常在郊外森林巡逻的护林员，我可以负责任地说，"默默之家"确实有问题。那里会传来奇怪的声音，建议大家不要靠近。</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="mb-8">
                                <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                                    <i className="fas fa-newspaper text-blue-600 mr-2"></i>默默之家荒废新闻
                                </h2>
                                <div className="bg-white p-5 rounded-xl shadow-md border border-gray-100">
                                    <h3 className="font-bold text-lg text-gray-800 mb-2">"默默之家"宠物收留所宣布关闭，曾获张影后资助</h3>
                                    <p className="text-gray-500 text-sm mb-4">发布时间：2023-12-20</p>
                                    <div className="mb-4 rounded-lg overflow-hidden">
                                        <img
                                            src="https://space.coze.cn/api/coze_space/gen_image?image_size=landscape_16_9&prompt=abandoned%20cat%20shelter%20in%20forest%2C%20overgrown%20plants%2C%20broken%20windows%2C%20mysterious%20atmosphere%2C%20dusk&sign=d5bfebae6349a46e3fd2bb058bd1f87e"
                                            alt="荒废的默默之家"
                                            className="w-full h-auto object-cover" />
                                    </div>
                                    <div className="space-y-3 text-gray-700">
                                        <p>据报道，曾获著名影星张影后资助的"默默之家"宠物收留所于近日宣布正式关闭。该收留所位于郊外森林，多年来致力于救助流浪动物。</p>
                                        <p>收留所负责人表示，关闭原因主要是资金短缺以及周边环境问题。有消息称，附近居民曾多次反映收留所周围出现"异常现象"，导致很少有人愿意靠近或提供帮助。</p>
                                        <p>张影后的经纪人对此表示遗憾，但强调张影后将继续通过其他渠道支持动物保护事业。目前，收留所内的动物已被转移至其他动物保护机构。</p>
                                        <p className="text-sm text-gray-500 italic">记者：林小雨</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>}
                </motion.div>}
            </div>
            {selectedProfile && <motion.div
                className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4"
                initial={{
                    opacity: 0
                }}
                animate={{
                    opacity: 1
                }}
                exit={{
                    opacity: 0
                }}
                onClick={handleCloseProfile}>
                <motion.div
                    className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-auto"
                    initial={{
                        scale: 0.9,
                        opacity: 0
                    }}
                    animate={{
                        scale: 1,
                        opacity: 1
                    }}
                    exit={{
                        scale: 0.9,
                        opacity: 0
                    }}
                    onClick={e => e.stopPropagation()}>
                    <div className="relative h-64">
                        <img
                            src={selectedProfile.imageUrl}
                            alt={selectedProfile.name}
                            className="w-full h-full object-contain" />
                        <div
                            className={`absolute top-4 left-4 px-3 py-1 rounded-full text-sm font-medium ${getStatusStyles(selectedProfile.status)}`}>
                            {getStatusText(selectedProfile.status)}
                        </div>
                        <button
                            className="absolute top-4 right-4 w-10 h-10 bg-black/50 text-white rounded-full flex items-center justify-center hover:bg-black/70 transition-colors"
                            onClick={handleCloseProfile}>
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                    <div className="p-6">
                        <div className="flex justify-between items-start mb-4">
                            <h2 className="text-2xl font-bold text-gray-800">{selectedProfile.name}</h2>
                            <div className="flex gap-2">
                                <span className="px-2 py-1 bg-purple-100 text-purple-800 text-xs rounded-full">{selectedProfile.breed}</span>
                                <span className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full">{selectedProfile.age}岁</span>
                            </div>
                        </div>
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">基本信息</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-venus-mars text-gray-600"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">性别</p>
                                        <p className="font-medium text-gray-800">{selectedProfile.gender === "male" ? "公猫" : "母猫"}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-palette text-gray-600"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">毛色</p>
                                        <p className="font-medium text-gray-800">{selectedProfile.color}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-calendar-alt text-gray-600"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">最后出现</p>
                                        <p className="font-medium text-gray-800">{selectedProfile.lastSeen}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <div
                                        className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center flex-shrink-0">
                                        <i className="fas fa-map-marker-alt text-gray-600"></i>
                                    </div>
                                    <div>
                                        <p className="text-sm text-gray-500">地点</p>
                                        <p className="font-medium text-gray-800">{selectedProfile.location}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="mb-6">
                            <h3 className="text-lg font-semibold text-gray-800 mb-2">特征描述</h3>
                            <p className="text-gray-700">{selectedProfile.description}</p>
                        </div>
                        <div className="flex gap-4">
                            <motion.button
                                className="flex-1 bg-purple-600 text-white font-medium py-3 px-4 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center gap-2"
                                whileHover={{
                                    scale: 1.02
                                }}
                                whileTap={{
                                    scale: 0.98
                                }}>
                                <i className="fas fa-search"></i>
                                <span>搜索猫咪</span>
                            </motion.button>
                            <motion.button
                                className="flex-1 bg-gray-100 text-gray-800 font-medium py-3 px-4 rounded-lg hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                                whileHover={{
                                    scale: 1.02
                                }}
                                whileTap={{
                                    scale: 0.98
                                }}>
                                <i className="fas fa-share-alt"></i>
                                <span>分享信息</span>
                            </motion.button>
                        </div>
                    </div></motion.div>
            </motion.div>}
            {showMiaoBoPage && <motion.div
                className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4"
                initial={{
                    opacity: 0
                }}
                animate={{
                    opacity: 1
                }}
                exit={{
                    opacity: 0
                }}
                onClick={() => setShowMiaoBoPage(false)}>
                <motion.div
                    className="bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
                    initial={{
                        scale: 0.9,
                        opacity: 0
                    }}
                    animate={{
                        scale: 1,
                        opacity: 1
                    }}
                    exit={{
                        scale: 0.9,
                        opacity: 0
                    }}
                    onClick={e => e.stopPropagation()}>
                    <div
                        className="bg-purple-500 text-white p-4 flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <i className="fas fa-cat text-2xl"></i>
                            <h2 className="text-xl font-bold">张影后的喵博</h2>
                        </div>
                        <button
                            className="text-white hover:bg-purple-600 p-2 rounded-full transition-colors"
                            onClick={() => setShowMiaoBoPage(false)}>
                            <i className="fas fa-times"></i>
                        </button>
                    </div>
                    <div
                        className="p-4 border-b border-gray-200 flex items-center gap-4 bg-gray-50">
                        <div
                            className="w-14 h-14 rounded-full bg-purple-100 flex items-center justify-center flex-shrink-0 overflow-hidden">
                            <i className="fas fa-user text-purple-500 text-2xl"></i>
                        </div>
                        <div className="flex-1 min-w-0">
                            <h3 className="font-bold text-lg text-gray-800">张影后</h3>
                            <p className="text-sm text-gray-600 truncate">著名女演员 | 爱猫人士 | 吱吱的妈妈</p>
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto p-4">
                        <div className="bg-white rounded-xl shadow-md p-6 mb-6">
                            <div className="mb-4">
                                <p className="text-gray-800 text-lg">{latestMiaoBoPost.content}😺</p>
                            </div>
                            <div className="mb-4 rounded-lg overflow-hidden bg-gray-50">
                                <img
                                    src={latestMiaoBoPost.imageUrl}
                                    alt="吱吱佩戴定位器"
                                    className="w-full h-auto object-cover" />
                            </div>
                            <div className="text-gray-500 text-sm mb-4">
                                {latestMiaoBoPost.timestamp}
                            </div>
                            <div className="flex justify-between pt-4 border-t border-gray-100">
                                <div
                                    className="flex items-center gap-1 text-gray-500 hover:text-purple-500 cursor-pointer transition-colors">
                                    <i className="far fa-comment"></i>
                                    <span>{latestMiaoBoPost.comments}</span>
                                </div>
                                <div
                                    className="flex items-center gap-1 text-gray-500 hover:text-purple-500 cursor-pointer transition-colors">
                                    <i className="far fa-heart"></i>
                                    <span>{latestMiaoBoPost.likes}</span>
                                </div>
                                <div
                                    className="flex items-center gap-1 text-gray-500 hover:text-purple-500 cursor-pointer transition-colors">
                                    <i className="far fa-share-square"></i>
                                    <span>{latestMiaoBoPost.shares}</span>
                                </div>
                            </div>
                        </div>
                        <div className="text-center py-8">
                            <p className="text-gray-500">仅显示最新一条喵博</p>
                        </div>
                    </div>
                </motion.div>
            </motion.div>}
            
            {/* 默默之家提示框 */}
            {showMomoHousePrompt && (
              <motion.div
                className="fixed inset-0 bg-black/30 flex items-center justify-center z-50 p-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                <motion.div
                  className="bg-white rounded-xl p-8 shadow-2xl max-w-md w-full text-center"
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.8, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <i className="fas fa-compass text-purple-600 text-2xl"></i>
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">决定行动</h3>
                  <p className="text-gray-700">你决定去默默之家寻找吱吱的线索…</p>
                </motion.div>
              </motion.div>
            )}
        </div>
    );
};

export default DetectiveSystemPage;