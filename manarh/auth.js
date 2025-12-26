
// نظام تشفير بسيط
const SimpleCrypto = {
    encrypt: (text) => {
        return btoa(unescape(encodeURIComponent(text)));
    },
    decrypt: (encryptedText) => {
        try {
            return decodeURIComponent(escape(atob(encryptedText)));
        } catch (e) {
            console.error('خطأ في فك التشفير:', e);
            return '';
        }
    }
};

// بيانات المستخدمين الافتراضية
const defaultUsers = [
    {
        id: 1,
        username: "admin",
        grade: "الصف العاشر",
        password: SimpleCrypto.encrypt("admin123"),
        role: "admin",
        joinDate: new Date().toISOString()
    },
    {
        id: 2,
        username: "teacher", 
        grade: "الصف العاشر",
        password: SimpleCrypto.encrypt("teacher123"),
        role: "teacher",
        joinDate: new Date().toISOString()
    },
    {
        id: 3,
        username: "student",
        grade: "الصف السابع", 
        password: SimpleCrypto.encrypt("student123"),
        role: "student",
        joinDate: new Date().toISOString()
    }
];

// إدارة التخزين
const StorageManager = {
    getUsers: () => {
        try {
            const users = localStorage.getItem('users');
            return users ? JSON.parse(users) : [];
        } catch (error) {
            console.error('خطأ في قراءة بيانات المستخدمين:', error);
            return [];
        }
    },
    
    saveUsers: (users) => {
        try {
            localStorage.setItem('users', JSON.stringify(users));
            return true;
        } catch (error) {
            console.error('خطأ في حفظ بيانات المستخدمين:', error);
            return false;
        }
    },
    
    getCurrentUser: () => {
        try {
            const user = localStorage.getItem('currentUser');
            return user ? JSON.parse(user) : null;
        } catch (error) {
            console.error('خطأ في قراءة بيانات المستخدم الحالي:', error);
            return null;
        }
    },
    
    saveCurrentUser: (user) => {
        try {
            // إزالة كلمة المرور قبل التخزين
            const userWithoutPassword = { ...user };
            delete userWithoutPassword.password;
            localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
            return true;
        } catch (error) {
            console.error('خطأ في حفظ بيانات المستخدم الحالي:', error);
            return false;
        }
    },
    
    clearCurrentUser: () => {
        try {
            localStorage.removeItem('currentUser');
            return true;
        } catch (error) {
            console.error('خطأ في مسح بيانات المستخدم الحالي:', error);
            return false;
        }
    }
};

// إدارة المصادقة
const AuthManager = {
    // تهيئة المستخدمين الافتراضيين
    initializeDefaultUsers: () => {
        const existingUsers = StorageManager.getUsers();
        if (existingUsers.length === 0) {
            const initialized = StorageManager.saveUsers(defaultUsers);
            if (initialized) {
                console.log('تم تهيئة المستخدمين الافتراضيين بنجاح');
            }
        } else {
            console.log('يوجد مستخدمون مسجلون مسبقاً');
        }
    },

    // تسجيل الدخول
    login: (username, password) => {
        const users = StorageManager.getUsers();
        const user = users.find(u => u.username === username);
        
        if (!user) {
            return { success: false, message: "اسم المستخدم غير موجود" };
        }
        
        // فك تشفير كلمة المرور المخزنة والمقارنة
        const storedPassword = SimpleCrypto.decrypt(user.password);
        
        if (password === storedPassword) {
            const saved = StorageManager.saveCurrentUser(user);
            if (saved) {
                return { 
                    success: true, 
                    message: "تم تسجيل الدخول بنجاح",
                    user: user 
                };
            } else {
                return { success: false, message: "خطأ في حفظ بيانات الجلسة" };
            }
        } else {
            return { success: false, message: "كلمة المرور غير صحيحة" };
        }
    },

    // تسجيل الخروج
    logout: () => {
        const cleared = StorageManager.clearCurrentUser();
        if (cleared) {
            window.location.href = 'login.html';
        }
    },

    // التسجيل
    register: (userData) => {
        const users = StorageManager.getUsers();
        
        // التحقق من عدم وجود اسم مستخدم مكرر
        const existingUser = users.find(u => u.username === userData.username);
        if (existingUser) {
            return { success: false, message: "اسم المستخدم موجود مسبقاً" };
        }
        
        // التحقق من تطابق كلمات المرور
        if (userData.password !== userData.confirmPassword) {
            return { success: false, message: "كلمات المرور غير متطابقة" };
        }
        
        // إنشاء مستخدم جديد
        const newUser = {
            id: Date.now(),
            username: userData.username,
            grade: userData.grade,
            password: SimpleCrypto.encrypt(userData.password),
            role: "student",
            joinDate: new Date().toISOString()
        };
        
        users.push(newUser);
        const saved = StorageManager.saveUsers(users);
        
        if (saved) {
            return { 
                success: true, 
                message: "تم إنشاء الحساب بنجاح! يمكنك تسجيل الدخول الآن." 
            };
        } else {
            return { success: false, message: "خطأ في حفظ بيانات المستخدم" };
        }
    },

    // التحقق من حالة تسجيل الدخول
    checkAuth: () => {
        return StorageManager.getCurrentUser();
    },

    // التحقق من الصلاحيات
    hasPermission: (requiredRole) => {
        const user = StorageManager.getCurrentUser();
        if (!user) return false;
        
        const roles = { 'student': 1, 'teacher': 2, 'admin': 3 };
        return roles[user.role] >= roles[requiredRole];
    }
};

// تهيئة الصفحة
document.addEventListener('DOMContentLoaded', function() {
    // تهيئة المستخدمين الافتراضيين
    AuthManager.initializeDefaultUsers();
    
    // إعداد مستمعي الأحداث
    setupEventListeners();
    
    // التحقق من المصادقة وإعادة التوجيه إذا لزم الأمر
    checkAuthAndRedirect();
});

// إعداد مستمعي الأحداث
function setupEventListeners() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const passwordToggle = document.getElementById('passwordToggle');
    const confirmPasswordToggle = document.getElementById('confirmPasswordToggle');
    
    // تبديل عرض كلمة المرور
    if (passwordToggle) {
        passwordToggle.addEventListener('click', function() {
            togglePasswordVisibility('password', this);
        });
    }
    
    if (confirmPasswordToggle) {
        confirmPasswordToggle.addEventListener('click', function() {
            togglePasswordVisibility('confirmPassword', this);
        });
    }
    
    // نموذج تسجيل الدخول
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleLogin();
        });
    }
    
    // نموذج التسجيل
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            handleRegister();
        });
    }
}

// تبديل عرض كلمة المرور
function togglePasswordVisibility(inputId, button) {
    const passwordInput = document.getElementById(inputId);
    const type = passwordInput.getAttribute('type') === 'password' ? 'text' : 'password';
    passwordInput.setAttribute('type', type);
    button.innerHTML = type === 'password' ? '<i class="fas fa-eye"></i>' : '<i class="fas fa-eye-slash"></i>';
}

// معالجة تسجيل الدخول
function handleLogin() {
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    if (!username || !password) {
        showMessage(errorMessage, 'يرجى ملء جميع الحقول');
        return;
    }
    
    const result = AuthManager.login(username, password);
    
    if (result.success) {
        showMessage(successMessage, result.message);
        errorMessage.style.display = 'none';
        
        // إعادة التوجيه بعد ثانية واحدة
        setTimeout(() => {
            window.location.href = 'indks.html';
        }, 1000);
    } else {
        showMessage(errorMessage, result.message);
        successMessage.style.display = 'none';
    }
}

// معالجة التسجيل
function handleRegister() {
    const username = document.getElementById('username').value.trim();
    const grade = document.getElementById('grade').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    
    if (!username || !grade || !password || !confirmPassword) {
        showMessage(errorMessage, 'يرجى ملء جميع الحقول');
        return;
    }
    
    const userData = {
        username: username,
        grade: grade,
        password: password,
        confirmPassword: confirmPassword
    };
    
    const result = AuthManager.register(userData);
    
    if (result.success) {
        showMessage(successMessage, result.message);
        errorMessage.style.display = 'none';
        
        // إعادة التوجيه بعد ثانيتين
        setTimeout(() => {
            window.location.href = 'login.html';
        }, 2000);
    } else {
        showMessage(errorMessage, result.message);
        successMessage.style.display = 'none';
    }
}

// عرض الرسائل
function showMessage(element, message) {
    if (element) {
        element.textContent = message;
        element.style.display = 'block';
    }
}

// التحقق من المصادقة وإعادة التوجيه
function checkAuthAndRedirect() {
    const currentUser = AuthManager.checkAuth();
    const currentPage = window.location.pathname.split('/').pop();
    
    // إذا كان المستخدم مسجل الدخول وهو في صفحات التسجيل، إعادة التوجيه
    if (currentUser && (currentPage === 'login.html' || currentPage === 'register.html')) {
        window.location.href = 'indks.html';
        return;
    }
    
    // إذا لم يكن المستخدم مسجل الدخول وهو في الصفحة الرئيسية، إعادة التوجيه
    if (!currentUser && currentPage === 'indks.html') {
        window.location.href = 'login.html';
        return;
    }
}
