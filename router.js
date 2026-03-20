// 简单路由系统
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.init();
    }

    // 初始化路由
    init() {
        // 监听hash变化
        window.addEventListener('hashchange', () => this.handleRouteChange());
        
        // 初始加载
        this.handleRouteChange();
    }

    // 注册路由
    register(path, component) {
        this.routes[path] = component;
    }

    // 处理路由变化
    handleRouteChange() {
        const hash = window.location.hash.substring(1) || '/';
        this.navigateTo(hash);
    }

    // 导航到指定路径
    navigateTo(path) {
        if (this.currentRoute === path) return;
        
        this.currentRoute = path;
        const component = this.routes[path] || this.routes['/404'];
        
        if (component) {
            this.render(component);
        }
        
        // 更新浏览器历史记录
        window.history.pushState(null, '', `#${path}`);
    }

    // 渲染组件
    render(component) {
        const app = document.getElementById('app');
        if (app) {
            app.innerHTML = '';
            app.appendChild(component());
        }
    }

    // 获取当前路径
    getCurrentPath() {
        return this.currentRoute;
    }
}

// 创建全局路由实例
const router = new Router();

// 页面组件工厂函数
const PageFactory = {
    // 首页（封面页）
    homePage: () => {
        const container = document.createElement('div');
        container.className = 'min-h-screen bg-gradient-to-r from-blue-800 to-blue-600 text-white flex flex-col items-center justify-center';
        
        container.innerHTML = `
            <div class="text-center fade-in">
                <h1 class="text-5xl md:text-6xl font-bold mb-6">个人成长记录</h1>
                <p class="text-xl md:text-2xl mb-10 opacity-90 max-w-2xl mx-auto">
                    记录生活，分享成长，探索世界的美好
                </p>
                <button id="enter-btn" class="bg-white text-blue-800 font-bold px-8 py-4 rounded-lg text-lg hover:bg-gray-100 transition-all transform hover:scale-105">
                    进入网站
                </button>
            </div>
        `;

        // 添加事件监听
        setTimeout(() => {
            const enterBtn = container.querySelector('#enter-btn');
            if (enterBtn) {
                enterBtn.addEventListener('click', () => {
                    router.navigateTo('/nav');
                });
            }
        }, 100);

        return container;
    },

    // 导航页
    navPage: () => {
        const container = document.createElement('div');
        container.className = 'min-h-screen bg-gray-50';
        
        // 获取用户数据
        const userProfile = storageManager.getUserProfile();
        
        container.innerHTML = `
            <!-- 顶部导航栏 -->
            <header class="bg-white shadow-sm sticky top-0 z-50">
                <div class="container mx-auto px-4 py-4">
                    <div class="flex items-center justify-between">
                        <div class="flex items-center space-x-4">
                            <div class="w-10 h-10 rounded-full overflow-hidden">
                                <img src="${userProfile.avatar}" alt="头像" class="w-full h-full object-cover">
                            </div>
                            <div>
                                <h1 class="font-bold text-lg">${userProfile.nickname}</h1>
                                <p class="text-sm text-gray-600">${userProfile.signature}</p>
                            </div>
                        </div>
                        <div class="flex items-center space-x-4">
                            <button id="export-btn" class="text-sm text-blue-600 hover:text-blue-800">
                                <i class="fas fa-download mr-1"></i>导出数据
                            </button>
                            <button id="import-btn" class="text-sm text-blue-600 hover:text-blue-800">
                                <i class="fas fa-upload mr-1"></i>导入数据
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <!-- 统计概览 -->
            <section class="py-8 bg-white">
                <div class="container mx-auto px-4">
                    <h2 class="text-2xl font-bold mb-6 text-center">成长数据概览</h2>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
                        <div class="bg-blue-50 rounded-lg p-4 text-center">
                            <div class="text-2xl font-bold text-blue-800">${userProfile.stats.visitedCities}</div>
                            <div class="text-gray-600">打卡城市</div>
                        </div>
                        <div class="bg-green-50 rounded-lg p-4 text-center">
                            <div class="text-2xl font-bold text-green-800">${userProfile.stats.photosCount}</div>
                            <div class="text-gray-600">照片数量</div>
                        </div>
                        <div class="bg-purple-50 rounded-lg p-4 text-center">
                            <div class="text-2xl font-bold text-purple-800">${userProfile.stats.booksRead}</div>
                            <div class="text-gray-600">读完书籍</div>
                        </div>
                        <div class="bg-orange-50 rounded-lg p-4 text-center">
                            <div class="text-2xl font-bold text-orange-800">${userProfile.stats.foodPlaces}</div>
                            <div class="text-gray-600">美食打卡</div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 功能导航 -->
            <section class="py-12">
                <div class="container mx-auto px-4">
                    <h2 class="text-2xl font-bold mb-8 text-center">功能模块</h2>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        <!-- 我的信息 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-user text-blue-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">我的信息</h3>
                            </div>
                            <p class="text-gray-600 mb-4">查看和编辑个人信息</p>
                            <button class="btn-primary w-full" data-page="/profile">
                                进入
                            </button>
                        </div>

                        <!-- 旅程 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-map-marked-alt text-green-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">旅程</h3>
                            </div>
                            <p class="text-gray-600 mb-4">记录旅行足迹，中国地图打卡</p>
                            <button class="btn-primary w-full" data-page="/journey">
                                进入
                            </button>
                        </div>

                        <!-- 相册 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-images text-purple-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">相册</h3>
                            </div>
                            <p class="text-gray-600 mb-4">照片瀑布流，记录美好瞬间</p>
                            <button class="btn-primary w-full" data-page="/gallery">
                                进入
                            </button>
                        </div>

                        <!-- 读书 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-book text-yellow-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">读书</h3>
                            </div>
                            <p class="text-gray-600 mb-4">读书笔记，记录阅读感悟</p>
                            <button class="btn-primary w-full" data-page="/reading">
                                进入
                            </button>
                        </div>

                        <!-- 兴趣爱好 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-star text-red-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">兴趣爱好</h3>
                            </div>
                            <p class="text-gray-600 mb-4">展示个人作品和兴趣爱好</p>
                            <button class="btn-primary w-full" data-page="/hobbies">
                                进入
                            </button>
                        </div>

                        <!-- 美食打卡 -->
                        <div class="card p-6">
                            <div class="flex items-center mb-4">
                                <div class="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mr-4">
                                    <i class="fas fa-utensils text-orange-600 text-xl"></i>
                                </div>
                                <h3 class="text-xl font-bold">美食打卡</h3>
                            </div>
                            <p class="text-gray-600 mb-4">记录美食体验，分享味蕾记忆</p>
                            <button class="btn-primary w-full" data-page="/food">
                                进入
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <!-- 底部 -->
            <footer class="bg-gray-800 text-white py-8 mt-12">
                <div class="container mx-auto px-4 text-center">
                    <p class="text-gray-400">© 2024 个人成长记录. 保留所有权利.</p>
                    <p class="text-gray-500 text-sm mt-2">纯前端实现，数据存储在本地</p>
                </div>
            </footer>
        `;

        // 添加事件监听
        setTimeout(() => {
            // 导航按钮
            const navButtons = container.querySelectorAll('[data-page]');
            navButtons.forEach(button => {
                button.addEventListener('click', (e) => {
                    const page = e.target.getAttribute('data-page');
                    router.navigateTo(page);
                });
            });

            // 导出按钮
            const exportBtn = container.querySelector('#export-btn');
            if (exportBtn) {
                exportBtn.addEventListener('click', () => {
                    storageManager.exportData();
                });
            }

            // 导入按钮
            const importBtn = container.querySelector('#import-btn');
            if (importBtn) {
                importBtn.addEventListener('click', () => {
                    const input = document.createElement('input');
                    input.type = 'file';
                    input.accept = '.json';
                    input.onchange = (e) => {
                        const file = e.target.files[0];
                        if (file) {
                            const reader = new FileReader();
                            reader.onload = (e) => {
                                const success = storageManager.importData(e.target.result);
                                if (success) {
                                    alert('数据导入成功！');
                                    // 重新加载页面
                                    router.navigateTo('/nav');
                                } else {
                                    alert('数据导入失败，请检查文件格式！');
                                }
                            };
                            reader.readAsText(file);
                        }
                    };
                    input.click();
                });
            }
        }, 100);

        return container;
    },

    // 404页面
    notFoundPage: () => {
        const container = document.createElement('div');
        container.className = 'min-h-screen flex items-center justify-center bg-gray-50';
        
        container.innerHTML = `
            <div class="text-center">
                <h1 class="text-6xl font-bold text-gray-800 mb-4">404</h1>
                <p class="text-xl text-gray-600 mb-8">页面未找到</p>
                <button id="back-home" class="btn-primary">
                    返回首页
                </button>
            </div>
        `;

        setTimeout(() => {
            const backBtn = container.querySelector('#back-home');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    router.navigateTo('/');
                });
            }
        }, 100);

        return container;
    },

    // 我的信息页面（占位）
    profilePage: () => {
        const container = document.createElement('div');
        container.className = 'min-h-screen bg-gray-50 p-4';
        
        container.innerHTML = `
            <div class="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between mb-6">
                    <h1 class="text-2xl font-bold">我的信息</h1>
                    <button id="back-btn" class="text-blue-600 hover:text-blue-800">
                        <i class="fas fa-arrow-left mr-2"></i>返回
                    </button>
                </div>
                <p class="text-gray-600 mb-8">个人信息页面正在开发中...</p>
                <div class="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p class="text-blue-800">功能即将上线，敬请期待！</p>
                </div>
            </div>
        `;

        setTimeout(() => {
            const backBtn = container.querySelector('#back-btn');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    router.navigateTo('/nav');
                });
            }
        }, 100);

        return container;
    },

    // 旅程页面（占位）
    journeyPage: () => {
        const container = document.createElement('div');
        container.className = 'min-h-screen bg-gray-50 p-4';
        
        container.innerHTML = `
            <div class="max-w-6xl mx-auto bg-white rounded-lg shadow p-6">
                <div class="flex items-center justify-between mb-6">
                    <h1 class="text-2xl font-bold">旅程</h1>
                    <button id="back-btn" class="text-blue-600 hover:text-blue-800">
                        <i class="fas fa-arrow-left mr-2"></i>返回
                    </button>
                </div>
                <p class="text-gray-600 mb-8">旅程页面正在开发中...</p>
                <div class="bg-green-50 border border-green-200 rounded-lg p-4">
                    <p class="text-green-800">中国地图打卡功能即将上线！</p>
                </div>
            </div>
        `;

        setTimeout(() => {
            const backBtn = container.querySelector('#back-btn');
            if (backBtn) {
                backBtn.addEventListener('click', () => {
                    router.navigateTo('/nav');
                });
            }
        }, 100);

        return container;
    },

    // 其他页面占位函数
    createPlaceholderPage: (title, color = 'blue') => {
        return () => {
            const container = document.createElement('div');
            container.className = 'min-h-screen bg-gray-50 p-4';
            
            container.innerHTML = `
                <div class="max-w-4xl mx-auto bg-white rounded-lg shadow p-6">
                    <div class="flex items-center justify-between mb-6">
                        <h1 class="text-2xl font-bold">${title}</h1>
                        <button id="back-btn" class="text-blue-600 hover:text-blue-800">
                            <i class="fas fa-arrow-left mr-2"></i>返回
                        </button>
                    </div>
                    <p class="text-gray-600 mb-8">${title}页面正在开发中...</p>
                    <div class="bg-${color}-50 border border-${color}-200 rounded-lg p-4">
                        <p class="text-${color}-800">功能即将上线，敬请期待！</p>
                    </div>
                </div>
            `;

            setTimeout(() => {
                const backBtn = container.querySelector('#back-btn');
                if (backBtn) {
                    backBtn.addEventListener('click', () => {
                        router.navigateTo('/nav');
                    });
                }
            }, 100);

            return container;
        };
    }
};

// 注册路由
router.register('/', PageFactory.homePage);
router.register('/nav', PageFactory.navPage);
router.register('/profile', PageFactory.profilePage);
router.register('/journey', PageFactory.journeyPage);
router.register('/gallery', PageFactory.createPlaceholderPage('相册', 'purple'));
router.register('/reading', PageFactory.createPlaceholderPage('读书', 'yellow'));
router.register('/hobbies', PageFactory.createPlaceholderPage('兴趣爱好', 'red'));
router.register('/food', PageFactory.createPlaceholderPage('美食打卡', 'orange'));
router.register('/404', PageFactory.notFoundPage);