// 桌面图标数据
export interface DesktopIconData {
  id: string;
  name: string;
  type: 'folder' | 'app' | 'document';
  icon: string; // Font Awesome 图标类名
  color: string; // 图标背景颜色
}

export const desktopIcons: DesktopIconData[] = [
  {
    id: 'my-files',
    name: '我的文件',
    type: 'folder',
    icon: 'fa-folder',
    color: 'bg-yellow-500'
  },
  {
    id: 'ee-chat',
    name: 'ee聊天',
    type: 'app',
    icon: 'fa-comments',
    color: 'bg-green-500'
  },
  {
    id: 'ee-detective',
    name: 'ee侦探系统',
    type: 'app',
    icon: 'fa-search',
    color: 'bg-purple-500'
  },
  {
    id: 'browser',
    name: '导航',
    type: 'app',
    icon: 'fa-compass',
    color: 'bg-green-500'
  }
];

// 任务栏固定应用数据
export const pinnedApps = [
  { id: 'browser', icon: 'fa-compass' },
  { id: 'file-explorer', icon: 'fa-folder-open' },
  { id: 'email', icon: 'fa-envelope' }
];