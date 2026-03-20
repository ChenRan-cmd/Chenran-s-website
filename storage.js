// 数据存储管理模块
class StorageManager {
    constructor() {
        this.storageKey = 'personalGrowthData';
        this.initData();
    }

    // 初始化数据
    initData() {
        if (!localStorage.getItem(this.storageKey)) {
            const defaultData = {
                userProfile: {
                    nickname: '成长旅行者',
                    avatar: 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTUwIiBoZWlnaHQ9IjE1MCIgdmlld0JveD0iMCAwIDE1MCAxNTAiIGZpbGw9Im5vbmUiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iNzUiIGN5PSI3NSIgcj0iNzUiIGZpbGw9IiMxZTQwYWYiLz48cGF0aCBkPSJNNzUgNDVjMTYuNTYgMCAzMCAxMy40NCAzMCAzMHMtMTMuNDQgMzAtMzAgMzAtMzAtMTMuNDQtMzAtMzAgMTMuNDQtMzAgMzAtMzB6IiBmaWxsPSJ3aGl0ZSIvPjxwYXRoIGQ9Ik04NSA4NWgtMjBjLTUuNTMgMC0xMC00LjQ3LTEwLTEwdi0xMGMwLTUuNTMgNC40Ny0xMCAxMC0xMGgyMGM1LjUzIDAgMTAgNC40NyAxMCAxMHYxMGMwIDUuNTMtNC40NyAxMC0xMCAxMHoiIGZpbGw9IndoaXRlIi8+PC9zdmc+',
                    birthDate: '1990-01-01',
                    city: '北京',
                    signature: '记录生活，分享成长，探索世界的美好',
                    stats: {
                        visitedCities: 0,
                        photosCount: 0,
                        booksRead: 0,
                        foodPlaces: 0
                    }
                },
                journeyPoints: [],
                photos: [],
                books: [],
                hobbies: [],
                foodRecords: []
            };
            this.saveAllData(defaultData);
        }
    }

    // 获取所有数据
    getAllData() {
        const data = localStorage.getItem(this.storageKey);
        return data ? JSON.parse(data) : null;
    }

    // 保存所有数据
    saveAllData(data) {
        localStorage.setItem(this.storageKey, JSON.stringify(data));
    }

    // 获取用户信息
    getUserProfile() {
        const data = this.getAllData();
        return data ? data.userProfile : null;
    }

    // 保存用户信息
    saveUserProfile(profile) {
        const data = this.getAllData();
        if (data) {
            data.userProfile = profile;
            this.saveAllData(data);
        }
    }

    // 获取旅程点
    getJourneyPoints() {
        const data = this.getAllData();
        return data ? data.journeyPoints : [];
    }

    // 添加旅程点
    addJourneyPoint(point) {
        const data = this.getAllData();
        if (data) {
            point.id = Date.now().toString();
            data.journeyPoints.push(point);
            
            // 更新统计
            data.userProfile.stats.visitedCities = data.journeyPoints.length;
            this.saveAllData(data);
            return point;
        }
        return null;
    }

    // 删除旅程点
    deleteJourneyPoint(id) {
        const data = this.getAllData();
        if (data) {
            data.journeyPoints = data.journeyPoints.filter(point => point.id !== id);
            
            // 更新统计
            data.userProfile.stats.visitedCities = data.journeyPoints.length;
            this.saveAllData(data);
            return true;
        }
        return false;
    }

    // 获取照片
    getPhotos() {
        const data = this.getAllData();
        return data ? data.photos : [];
    }

    // 添加照片
    addPhoto(photo) {
        const data = this.getAllData();
        if (data) {
            photo.id = Date.now().toString();
            photo.likes = 0;
            data.photos.push(photo);
            
            // 更新统计
            data.userProfile.stats.photosCount = data.photos.length;
            this.saveAllData(data);
            return photo;
        }
        return null;
    }

    // 点赞照片
    likePhoto(id) {
        const data = this.getAllData();
        if (data) {
            const photo = data.photos.find(p => p.id === id);
            if (photo) {
                photo.likes = (photo.likes || 0) + 1;
                this.saveAllData(data);
                return photo.likes;
            }
        }
        return 0;
    }

    // 获取书籍
    getBooks() {
        const data = this.getAllData();
        return data ? data.books : [];
    }

    // 添加书籍
    addBook(book) {
        const data = this.getAllData();
        if (data) {
            book.id = Date.now().toString();
            data.books.push(book);
            
            // 更新统计
            data.userProfile.stats.booksRead = data.books.filter(b => b.readStatus === 'finished').length;
            this.saveAllData(data);
            return book;
        }
        return null;
    }

    // 获取美食记录
    getFoodRecords() {
        const data = this.getAllData();
        return data ? data.foodRecords : [];
    }

    // 添加美食记录
    addFoodRecord(record) {
        const data = this.getAllData();
        if (data) {
            record.id = Date.now().toString();
            data.foodRecords.push(record);
            
            // 更新统计
            data.userProfile.stats.foodPlaces = data.foodRecords.length;
            this.saveAllData(data);
            return record;
        }
        return null;
    }

    // 导出数据为JSON
    exportData() {
        const data = this.getAllData();
        const jsonStr = JSON.stringify(data, null, 2);
        const blob = new Blob([jsonStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'personal-growth-data.json';
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    }

    // 从JSON导入数据
    importData(jsonStr) {
        try {
            const data = JSON.parse(jsonStr);
            this.saveAllData(data);
            return true;
        } catch (error) {
            console.error('导入数据失败:', error);
            return false;
        }
    }

    // 重置数据
    resetData() {
        localStorage.removeItem(this.storageKey);
        this.initData();
    }
}

// 创建全局存储管理器实例
const storageManager = new StorageManager();