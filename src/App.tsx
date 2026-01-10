import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  Plus,
  Search,
  Bell,
  Settings,
  LogOut,
  Smartphone,
  CheckCircle,
  XCircle,
  MoreVertical,
  RefreshCw,
  Trash2,
  ExternalLink,
  Mail,
  Menu,
  X,
} from 'lucide-react';

// Mock Data for Initial State
const initialApps = [
  {
    id: 1,
    name: 'Super Casual Game',
    packageId: 'com.super.casual.game',
    store: 'Google Play',
    region: 'US',
    status: 'online', // online, offline
    lastCheck: '2023-10-27 10:30:00',
    icon: 'https://api.dicebear.com/7.x/identicon/svg?seed=Game1',
  },
  {
    id: 2,
    name: 'Finance Helper Pro',
    packageId: 'com.finance.helper.pro',
    store: 'App Store',
    region: 'Global',
    status: 'offline',
    lastCheck: '2023-10-27 09:15:00',
    icon: 'https://api.dicebear.com/7.x/identicon/svg?seed=Finance',
  },
  {
    id: 3,
    name: 'Daily Yoga',
    packageId: 'com.daily.yoga.app',
    store: 'Google Play',
    region: 'BR',
    status: 'online',
    lastCheck: '2023-10-26 18:45:00',
    icon: 'https://api.dicebear.com/7.x/identicon/svg?seed=Yoga',
  },
];

const ShangjiabaoApp = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [apps, setApps] = useState(initialApps);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true); // Default open on desktop
  const [notification, setNotification] = useState(null);

  // Form State
  const [newApp, setNewApp] = useState({
    name: '',
    packageId: '',
    store: 'Google Play',
    region: 'US',
  });

  // Toggle Sidebar for mobile
  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  // Helper to show notifications
  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  // Add App Handler
  const handleAddApp = (e) => {
    e.preventDefault();
    if (!newApp.name || !newApp.packageId) {
      showNotification('请填写完整信息', 'error');
      return;
    }

    const appData = {
      id: Date.now(),
      ...newApp,
      status: 'online',
      lastCheck: new Date().toLocaleString(),
      icon: `https://api.dicebear.com/7.x/identicon/svg?seed=${newApp.name}`,
    };

    setApps([appData, ...apps]);
    setIsAddModalOpen(false);
    setNewApp({ name: '', packageId: '', store: 'Google Play', region: 'US' });
    showNotification('应用添加成功');
  };

  // Delete App Handler
  const handleDeleteApp = (id) => {
    setApps(apps.filter((app) => app.id !== id));
    showNotification('应用已删除');
  };

  // Toggle Status Handler (Simulation)
  const toggleStatus = (id) => {
    setApps(
      apps.map((app) => {
        if (app.id === id) {
          const newStatus = app.status === 'online' ? 'offline' : 'online';
          if (newStatus === 'offline') {
            showNotification(
              `警报: ${app.name} 已检测为下架! 邮件已发送。`,
              'error'
            );
          } else {
            showNotification(`${app.name} 状态恢复正常。`);
          }
          return {
            ...app,
            status: newStatus,
            lastCheck: new Date().toLocaleString(),
          };
        }
        return app;
      })
    );
  };

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-800 overflow-hidden">
      {/* Sidebar Overlay for Mobile */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-slate-900 text-white transition-transform duration-300 transform ${
          isSidebarOpen
            ? 'translate-x-0'
            : '-translate-x-full lg:translate-x-0 lg:w-64'
        } flex flex-col shadow-xl`}
      >
        <div className="p-6 border-b border-slate-800 flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
            <Smartphone className="w-5 h-5 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">上架宝</h1>
        </div>

        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          <SidebarItem
            icon={<LayoutDashboard size={20} />}
            label="监控看板"
            active={activeTab === 'dashboard'}
            onClick={() => setActiveTab('dashboard')}
          />
          <SidebarItem
            icon={<Bell size={20} />}
            label="告警记录"
            active={activeTab === 'alerts'}
            onClick={() => setActiveTab('alerts')}
          />
          <SidebarItem
            icon={<Settings size={20} />}
            label="系统设置"
            active={activeTab === 'settings'}
            onClick={() => setActiveTab('settings')}
          />
        </nav>

        <div className="p-4 border-t border-slate-800">
          <button className="flex items-center gap-3 w-full p-3 rounded-lg hover:bg-slate-800 transition-colors text-slate-400 hover:text-white">
            <LogOut size={20} />
            <span>退出登录</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-full w-full bg-slate-50 relative">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 lg:px-8 shadow-sm">
          <div className="flex items-center gap-4">
            <button
              onClick={toggleSidebar}
              className="p-2 hover:bg-slate-100 rounded-lg lg:hidden"
            >
              <Menu size={20} />
            </button>
            <h2 className="text-lg font-semibold text-slate-700">
              {activeTab === 'dashboard'
                ? '应用监控看板'
                : activeTab === 'alerts'
                ? '告警中心'
                : '设置'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
              <input
                type="text"
                placeholder="搜索应用 / 包名..."
                className="pl-9 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm focus:ring-2 focus:ring-blue-500 w-64 outline-none transition-all"
              />
            </div>
            <button className="p-2 hover:bg-slate-100 rounded-full relative text-slate-500">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
            </button>
            <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center font-bold text-sm border border-blue-200">
              AD
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 overflow-auto p-4 lg:p-8">
          {activeTab === 'dashboard' && (
            <div className="max-w-7xl mx-auto space-y-6">
              {/* Stats Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard
                  title="监控中应用"
                  value={apps.length}
                  icon={<Smartphone className="text-blue-500" />}
                  trend="+2 本周"
                />
                <StatCard
                  title="在线应用"
                  value={apps.filter((a) => a.status === 'online').length}
                  icon={<CheckCircle className="text-emerald-500" />}
                  subColor="text-emerald-600"
                />
                <StatCard
                  title="异常下架"
                  value={apps.filter((a) => a.status === 'offline').length}
                  icon={<XCircle className="text-red-500" />}
                  subColor="text-red-600"
                  alert={apps.filter((a) => a.status === 'offline').length > 0}
                />
              </div>

              {/* Action Bar */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">应用列表</h3>
                  <p className="text-sm text-slate-500">
                    实时监控 Google Play & App Store 状态
                  </p>
                </div>
                <button
                  onClick={() => setIsAddModalOpen(true)}
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-medium shadow-md shadow-blue-200 transition-all active:scale-95"
                >
                  <Plus size={18} />
                  <span>添加应用</span>
                </button>
              </div>

              {/* App Table */}
              <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50 border-b border-slate-200 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                        <th className="p-4 pl-6">应用信息</th>
                        <th className="p-4">平台/地区</th>
                        <th className="p-4">当前状态</th>
                        <th className="p-4">最后检测</th>
                        <th className="p-4 text-right pr-6">操作</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {apps.map((app) => (
                        <tr
                          key={app.id}
                          className="hover:bg-slate-50 transition-colors group"
                        >
                          <td className="p-4 pl-6">
                            <div className="flex items-center gap-3">
                              <img
                                src={app.icon}
                                alt="icon"
                                className="w-10 h-10 rounded-lg bg-slate-100 object-cover border border-slate-200 shadow-sm"
                              />
                              <div>
                                <div className="font-semibold text-slate-800">
                                  {app.name}
                                </div>
                                <div className="text-xs text-slate-400 font-mono">
                                  {app.packageId}
                                </div>
                              </div>
                            </div>
                          </td>
                          <td className="p-4">
                            <div className="flex flex-col text-sm">
                              <span className="flex items-center gap-1 font-medium text-slate-700">
                                {app.store === 'Google Play' ? (
                                  <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
                                ) : (
                                  <span className="w-2 h-2 rounded-full bg-blue-500 inline-block"></span>
                                )}
                                {app.store}
                              </span>
                              <span className="text-xs text-slate-500 bg-slate-100 px-1.5 py-0.5 rounded w-fit mt-1">
                                {app.region}
                              </span>
                            </div>
                          </td>
                          <td className="p-4">
                            <span
                              className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${
                                app.status === 'online'
                                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                                  : 'bg-red-50 text-red-700 border-red-200'
                              }`}
                            >
                              {app.status === 'online' ? (
                                <CheckCircle size={12} />
                              ) : (
                                <XCircle size={12} />
                              )}
                              {app.status === 'online' ? '上架中' : '已下架'}
                            </span>
                          </td>
                          <td className="p-4 text-sm text-slate-500">
                            {app.lastCheck}
                          </td>
                          <td className="p-4 text-right pr-6">
                            <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => toggleStatus(app.id)}
                                title="模拟状态切换"
                                className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-blue-600 rounded-md transition-colors"
                              >
                                <RefreshCw size={16} />
                              </button>
                              <button
                                title="打开商店链接"
                                className="p-1.5 hover:bg-slate-100 text-slate-400 hover:text-slate-600 rounded-md transition-colors"
                              >
                                <ExternalLink size={16} />
                              </button>
                              <button
                                onClick={() => handleDeleteApp(app.id)}
                                title="删除监控"
                                className="p-1.5 hover:bg-red-50 text-slate-400 hover:text-red-600 rounded-md transition-colors"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                      {apps.length === 0 && (
                        <tr>
                          <td
                            colSpan="5"
                            className="p-12 text-center text-slate-400"
                          >
                            <div className="flex flex-col items-center gap-3">
                              <LayoutDashboard
                                size={48}
                                className="text-slate-200"
                              />
                              <p>暂无监控应用，请点击右上角添加</p>
                            </div>
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
              <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
                <Settings className="w-6 h-6 text-slate-400" />
                通知设置
              </h2>
              <div className="space-y-6">
                <div className="p-4 bg-blue-50 border border-blue-100 rounded-lg flex gap-3 text-blue-800 text-sm">
                  <Mail className="w-5 h-5 flex-shrink-0" />
                  <p>
                    当监控的应用状态发生变动（如下架、被封号）时，系统将通过以下方式通知您。
                  </p>
                </div>

                <div className="space-y-4">
                  <label className="block">
                    <span className="text-sm font-medium text-slate-700">
                      接收邮箱
                    </span>
                    <input
                      type="email"
                      defaultValue="admin@example.com"
                      className="mt-1 block w-full px-3 py-2 bg-white border border-slate-300 rounded-md text-sm shadow-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                    />
                  </label>

                  <div className="flex items-center justify-between py-3 border-t border-slate-100">
                    <div>
                      <div className="font-medium text-slate-800">
                        下架立即通知
                      </div>
                      <div className="text-xs text-slate-500">
                        检测到下架状态时实时发送邮件
                      </div>
                    </div>
                    <ToggleSwitch defaultChecked />
                  </div>
                  <div className="flex items-center justify-between py-3 border-t border-slate-100">
                    <div>
                      <div className="font-medium text-slate-800">每日日报</div>
                      <div className="text-xs text-slate-500">
                        每天早上 9:00 发送所有应用状态汇总
                      </div>
                    </div>
                    <ToggleSwitch />
                  </div>
                </div>

                <div className="pt-4">
                  <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
                    保存设置
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Notification Toast */}
        {notification && (
          <div
            className={`fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white font-medium animate-bounce-in z-50 flex items-center gap-2 ${
              notification.type === 'error' ? 'bg-red-500' : 'bg-emerald-500'
            }`}
          >
            {notification.type === 'error' ? (
              <XCircle size={18} />
            ) : (
              <CheckCircle size={18} />
            )}
            {notification.message}
          </div>
        )}
      </main>

      {/* Add App Modal */}
      {isAddModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden animate-scale-in">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50">
              <h3 className="font-bold text-lg text-slate-800">添加监控应用</h3>
              <button
                onClick={() => setIsAddModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                <X size={20} />
              </button>
            </div>
            <form onSubmit={handleAddApp} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  应用名称
                </label>
                <input
                  type="text"
                  value={newApp.name}
                  onChange={(e) =>
                    setNewApp({ ...newApp, name: e.target.value })
                  }
                  placeholder="例如: Candy Crush"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  包名 / Bundle ID
                </label>
                <input
                  type="text"
                  value={newApp.packageId}
                  onChange={(e) =>
                    setNewApp({ ...newApp, packageId: e.target.value })
                  }
                  placeholder="com.example.app"
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all font-mono text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    商店平台
                  </label>
                  <select
                    value={newApp.store}
                    onChange={(e) =>
                      setNewApp({ ...newApp, store: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option>Google Play</option>
                    <option>App Store</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    地区
                  </label>
                  <select
                    value={newApp.region}
                    onChange={(e) =>
                      setNewApp({ ...newApp, region: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  >
                    <option value="US">United States</option>
                    <option value="CN">China</option>
                    <option value="JP">Japan</option>
                    <option value="Global">Global</option>
                  </select>
                </div>
              </div>
              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsAddModalOpen(false)}
                  className="flex-1 px-4 py-2 border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 font-medium"
                >
                  取消
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium shadow-lg shadow-blue-200"
                >
                  开始监控
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

// Sub-components
const SidebarItem = ({ icon, label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
      active
        ? 'bg-blue-600 text-white shadow-md shadow-blue-900/20 font-medium'
        : 'text-slate-400 hover:bg-slate-800 hover:text-white'
    }`}
  >
    {icon}
    <span>{label}</span>
  </button>
);

const StatCard = ({
  title,
  value,
  icon,
  trend,
  subColor = 'text-blue-600',
  alert = false,
}) => (
  <div
    className={`bg-white p-6 rounded-xl border transition-all hover:shadow-md ${
      alert ? 'border-red-200 bg-red-50/30' : 'border-slate-200'
    }`}
  >
    <div className="flex justify-between items-start">
      <div>
        <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
        <h3 className={`text-2xl font-bold ${subColor}`}>{value}</h3>
      </div>
      <div
        className={`p-2 rounded-lg ${alert ? 'bg-red-100' : 'bg-slate-100'}`}
      >
        {icon}
      </div>
    </div>
    {trend && (
      <div className="mt-4 flex items-center text-xs font-medium text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded">
        {trend}
      </div>
    )}
  </div>
);

const ToggleSwitch = ({ defaultChecked }) => {
  const [checked, setChecked] = useState(defaultChecked);
  return (
    <button
      onClick={() => setChecked(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none ${
        checked ? 'bg-blue-600' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition duration-200 ease-in-out ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  );
};

export default ShangjiabaoApp;
