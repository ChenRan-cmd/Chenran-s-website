// 主应用文件
document.addEventListener('DOMContentLoaded', () => {
    console.log('个人成长网站已加载');
    
    // 隐藏加载动画
    setTimeout(() => {
        const loading = document.getElementById('loading');
        if (loading) {
            loading.style.display = 'none';
        }
        
        // 初始化路由
        if (typeof router !== 'undefined') {
            // 路由已经在router.js中初始化
            console.log('路由系统已初始化');
        }
    }, 500);
    
    // 添加全局样式
    addGlobalStyles();
    
    // 添加键盘快捷键
    addKeyboardShortcuts();
});

// 添加全局样式
function addGlobalStyles() {
    const style = document.createElement('style');
    style.textContent = `
        /* 平滑滚动 */
        html {
            scroll-behavior: smooth;
        }
        
        /* 按钮点击效果 */
        button:active {
            transform: scale(0.98);
        }
        
        /* 图片加载动画 */
        img {
            transition: opacity 0.3s ease;
        }
        
        img.loading {
            opacity: 0;
        }
        
        img.loaded {
            opacity: 1;
        }
        
        /* 表单焦点样式 */
        input:focus, textarea:focus, select:focus {
            outline: none;
            ring: 2px;
            ring-color: #1e40af;
        }
        
        /* 工具提示 */
        .tooltip {
            position: relative;
            display: inline-block;
        }
        
        .tooltip .tooltip-text {
            visibility: hidden;
            width: 120px;
            background-color: #333;
            color: #fff;
            text-align: center;
            border-radius: 6px;
            padding: 5px;
            position: absolute;
            z-index: 1;
            bottom: 125%;
            left: 50%;
            margin-left: -60px;
            opacity: 0;
            transition: opacity 0.3s;
        }
        
        .tooltip:hover .tooltip-text {
            visibility: visible;
            opacity: 1;
        }
    `;
    document.head.appendChild(style);
}

// 添加键盘快捷键
function addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // 按ESC键返回导航页
        if (e.key === 'Escape' && router.getCurrentPath() !== '/nav' && router.getCurrentPath() !== '/') {
            router.navigateTo('/nav');
        }
        
        // 按H键返回首页
        if (e.key === 'h' || e.key === 'H') {
            if (e.ctrlKey) {
                e.preventDefault();
                router.navigateTo('/');
            }
        }
        
        // 按N键返回导航页
        if (e.key === 'n' || e.key === 'N') {
            if (e.ctrlKey) {
                e.preventDefault();
                router.navigateTo('/nav');
            }
        }
    });
}

// 工具函数：显示消息
function showMessage(message, type = 'info') {
    const messageDiv = document.createElement('div');
    messageDiv.className = `fixed top-4 right-4 p-4 rounded-lg shadow-lg z-50 max-w-sm ${
        type === 'success' ? 'bg-green-100 text-green-800 border border-green-200' :
        type === 'error' ? 'bg-red-100 text-red-800 border border-red-200' :
        'bg-blue-100 text-blue-800 border border-blue-200'
    }`;
    
    messageDiv.innerHTML = `
        <div class="flex items-center">
            <i class="fas ${
                type === 'success' ? 'fa-check-circle' :
                type === 'error' ? 'fa-exclamation-circle' :
                'fa-info-circle'
            } mr-2"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(messageDiv);
    
    // 3秒后自动消失
    setTimeout(() => {
        messageDiv.style.opacity = '0';
        messageDiv.style.transition = 'opacity 0.5s ease';
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.parentNode.removeChild(messageDiv);
            }
        }, 500);
    }, 3000);
}

// 工具函数：确认对话框
function showConfirm(message, callback) {
    const overlay = document.createElement('div');
    overlay.className = 'fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50';
    
    const dialog = document.createElement('div');
    dialog.className = 'bg-white rounded-lg shadow-xl p-6 max-w-sm mx-4';
    
    dialog.innerHTML = `
        <h3 class="text-lg font-bold mb-4">确认</h3>
        <p class="text-gray-600 mb-6">${message}</p>
        <div class="flex justify-end space-x-3">
            <button id="confirm-cancel" class="px-4 py-2 text-gray-600 hover:text-gray-800">
                取消
            </button>
            <button id="confirm-ok" class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">
                确定
            </button>
        </div>
    `;
    
    overlay.appendChild(dialog);
    document.body.appendChild(overlay);
    
    // 添加事件监听
    const cancelBtn = dialog.querySelector('#confirm-cancel');
    const okBtn = dialog.querySelector('#confirm-ok');
    
    const closeDialog = () => {
        document.body.removeChild(overlay);
    };
    
    cancelBtn.addEventListener('click', () => {
        closeDialog();
        if (callback) callback(false);
    });
    
    okBtn.addEventListener('click', () => {
        closeDialog();
        if (callback) callback(true);
    });
    
    // 点击遮罩层关闭
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            closeDialog();
            if (callback) callback(false);
        }
    });
}

// 工具函数：加载图片
function loadImage(src) {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
    });
}

// 工具函数：格式化日期
function formatDate(date, format = 'YYYY-MM-DD') {
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    
    return format
        .replace('YYYY', year)
        .replace('MM', month)
        .replace('DD', day);
}

// 工具函数：防抖
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// 工具函数：节流
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// 导出工具函数到全局
window.showMessage = showMessage;
window.showConfirm = showConfirm;
window.formatDate = formatDate;
window.debounce = debounce;
window.throttle = throttle;