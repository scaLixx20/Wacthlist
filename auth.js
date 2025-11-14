// Authentication System for CineList - COMPLETE FIXED VERSION

document.addEventListener('DOMContentLoaded', function() {
    console.log('Auth system initialized');
    
    // Initialize authentication system
    initAuth();
    
    // Setup password toggles
    setupPasswordToggles();
    
    // Setup form submissions
    setupAuthForms();
});

function initAuth() {
    // Check if user is logged in and update UI accordingly
    const currentUser = getCurrentUser();
    
    if (currentUser) {
        console.log('User logged in:', currentUser.name);
        updateUIForLoggedIn(currentUser);
    } else {
        console.log('No user logged in');
        updateUIForLoggedOut();
    }
}

function getCurrentUser() {
    const user = localStorage.getItem('currentUser');
    return user ? JSON.parse(user) : null;
}

function setCurrentUser(user) {
    localStorage.setItem('currentUser', JSON.stringify(user));
    console.log('User set in localStorage:', user.name);
}

function removeCurrentUser() {
    localStorage.removeItem('currentUser');
    console.log('User removed from localStorage');
}

function updateUIForLoggedIn(user) {
    const userMenu = document.getElementById('user-menu');
    if (!userMenu) {
        console.log('User menu element not found');
        return;
    }
    
    userMenu.innerHTML = `
        <div class="user-logged-in" id="user-logged-in">
            <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
            <span class="user-name">${user.name}</span>
            <i class="fas fa-chevron-down"></i>
        </div>
        <div class="user-dropdown" id="user-dropdown">
            <a href="#"><i class="fas fa-user"></i> Profil Saya</a>
            <a href="#" class="nav-link" data-page="watchlist"><i class="fas fa-film"></i> Watchlist</a>
            <a href="#"><i class="fas fa-cog"></i> Pengaturan</a>
            <a href="#" id="logout-btn"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
    `;
    
    // Setup dropdown toggle
    const userLoggedIn = document.getElementById('user-logged-in');
    const userDropdown = document.getElementById('user-dropdown');
    
    if (userLoggedIn && userDropdown) {
        userLoggedIn.addEventListener('click', function(e) {
            e.stopPropagation();
            userDropdown.classList.toggle('active');
            console.log('Dropdown toggled');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', function() {
            userDropdown.classList.remove('active');
        });
        
        // Setup logout
        const logoutBtn = document.getElementById('logout-btn');
        if (logoutBtn) {
            logoutBtn.addEventListener('click', function(e) {
                e.preventDefault();
                console.log('Logout clicked');
                handleLogout();
            });
        }
    }
}

function updateUIForLoggedOut() {
    const userMenu = document.getElementById('user-menu');
    if (!userMenu) return;
    
    userMenu.innerHTML = `
        <a href="login.html" class="login-btn" id="login-btn">
            <i class="fas fa-sign-in-alt"></i> Login
        </a>
    `;
    console.log('UI updated for logged out state');
}

function handleLogout() {
    removeCurrentUser();
    updateUIForLoggedOut();
    showNotification('Logout berhasil!', 'success');
    
    // If on watchlist page, reload to show empty state
    if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
        const watchlistPage = document.getElementById('watchlist-page');
        if (watchlistPage && watchlistPage.classList.contains('active')) {
            if (typeof loadWatchlistPage === 'function') {
                loadWatchlistPage();
            }
        }
    }
}

function setupPasswordToggles() {
    // Toggle password visibility
    const toggleButtons = document.querySelectorAll('.toggle-password');
    
    toggleButtons.forEach(button => {
        button.addEventListener('click', function() {
            const input = this.parentElement.querySelector('input');
            const icon = this.querySelector('i');
            
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.remove('fa-eye');
                icon.classList.add('fa-eye-slash');
                console.log('Password shown');
            } else {
                input.type = 'password';
                icon.classList.remove('fa-eye-slash');
                icon.classList.add('fa-eye');
                console.log('Password hidden');
            }
        });
    });
    
    console.log('Password toggles setup complete');
}

function setupAuthForms() {
    // Login form
    const loginForm = document.getElementById('login-form');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
        console.log('Login form setup complete');
    }
    
    // Register form
    const registerForm = document.getElementById('register-form');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
        console.log('Register form setup complete');
    }
}

// FIXED: API call function dengan debug info
async function callAPI(action, data) {
    try {
        console.log('🔵 Sending API request:', action, data);
        
        // PAKAI FormData untuk compatibility yang lebih baik
        const formData = new FormData();
        formData.append('action', action);
        
        // Add all data to FormData
        Object.keys(data).forEach(key => {
            formData.append(key, data[key]);
            console.log(`📝 Added to formData: ${key} = ${data[key]}`);
        });
        
        console.log('🔄 Making fetch request to api.php...');
        const response = await fetch('api.php', {
            method: 'POST',
            body: formData
        });
        
        console.log('📡 Response status:', response.status);
        console.log('📡 Response ok:', response.ok);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const result = await response.json();
        console.log('✅ API Response:', result);
        
        return result;
        
    } catch (error) {
        console.error('❌ API Call Error:', error);
        return { 
            success: false, 
            message: 'Koneksi ke server gagal. Periksa koneksi internet Anda.' 
        };
    }
}

async function handleLogin(e) {
    e.preventDefault();
    console.log('🟡 Login form submitted');
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('.btn-auth');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    // Validation
    const email = formData.get('email');
    const password = formData.get('password');
    
    console.log('📧 Email:', email);
    console.log('🔑 Password:', password ? '***' : 'empty');
    
    if (!email || !password) {
        showNotification('Email dan password harus diisi', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Format email tidak valid', 'error');
        return;
    }
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'block';
    submitBtn.disabled = true;
    console.log('🔄 Showing loading state...');
    
    try {
        // REAL API CALL - FIXED
        const response = await callAPI('login', {
            email: email,
            password: password
        });
        
        if (response.success) {
            console.log('✅ Login successful, setting user...');
            setCurrentUser(response.user);
            showNotification('Login berhasil!', 'success');
            
            // Redirect to home page after successful login
            setTimeout(() => {
                console.log('🔄 Redirecting to index.html...');
                // Cek dulu apakah kita di halaman login atau register
                if (window.location.pathname.includes('login.html') || 
                    window.location.pathname.includes('register.html')) {
                    window.location.href = 'index.html';
                }
            }, 1000);
        } else {
            console.log('❌ Login failed:', response.message);
            showNotification(response.message, 'error');
        }
    } catch (error) {
        console.error('💥 Login error:', error);
        showNotification('Terjadi kesalahan. Silakan coba lagi.', 'error');
    } finally {
        // Reset loading state
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        console.log('🔄 Loading state reset');
    }
}

async function handleRegister(e) {
    e.preventDefault();
    console.log('🟡 Register form submitted');
    
    const form = e.target;
    const formData = new FormData(form);
    const submitBtn = form.querySelector('.btn-auth');
    const btnText = submitBtn.querySelector('.btn-text');
    const btnLoading = submitBtn.querySelector('.btn-loading');
    
    // Validation
    const name = formData.get('name');
    const email = formData.get('email');
    const password = formData.get('password');
    const confirmPassword = formData.get('confirm_password');
    
    console.log('👤 Name:', name);
    console.log('📧 Email:', email);
    console.log('🔑 Password:', password ? '***' : 'empty');
    console.log('🔑 Confirm Password:', confirmPassword ? '***' : 'empty');
    
    if (!name || !email || !password || !confirmPassword) {
        showNotification('Semua field harus diisi', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Format email tidak valid', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password minimal 6 karakter', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Konfirmasi password tidak cocok', 'error');
        return;
    }
    
    if (!form.querySelector('#agree-terms').checked) {
        showNotification('Anda harus menyetujui Syarat & Ketentuan', 'error');
        return;
    }
    
    // Show loading state
    btnText.style.display = 'none';
    btnLoading.style.display = 'block';
    submitBtn.disabled = true;
    console.log('🔄 Showing loading state...');
    
    try {
        // REAL API CALL - FIXED
        const response = await callAPI('register', {
            name: name,
            email: email,
            password: password
        });
        
        if (response.success) {
            console.log('✅ Register successful');
            showNotification('Registrasi berhasil! Silakan login.', 'success');
            
            // Redirect to login page after successful registration
            setTimeout(() => {
                console.log('🔄 Redirecting to login.html...');
                window.location.href = 'login.html';
            }, 1500);
        } else {
            console.log('❌ Register failed:', response.message);
            showNotification(response.message, 'error');
        }
    } catch (error) {
        console.error('💥 Register error:', error);
        showNotification('Terjadi kesalahan. Silakan coba lagi.', 'error');
    } finally {
        // Reset loading state
        btnText.style.display = 'block';
        btnLoading.style.display = 'none';
        submitBtn.disabled = false;
        console.log('🔄 Loading state reset');
    }
}

// Simple API functions
async function registerUser(name, email, password) {
    return await callAPI('register', { name, email, password });
}

async function loginUser(email, password) {
    return await callAPI('login', { email, password });
}

// Utility functions
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type = 'info') {
    console.log(`📢 Notification [${type}]:`, message);
    
    // Remove existing notifications
    document.querySelectorAll('.notification').forEach(notification => {
        notification.remove();
    });
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        padding: 15px 25px;
        border-radius: 8px;
        box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
        z-index: 10000;
        transform: translateX(150%);
        transition: transform 0.3s ease;
        max-width: 400px;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    `;
    
    document.body.appendChild(notification);
    
    // Show notification
    setTimeout(() => {
        notification.style.transform = 'translateX(0)';
    }, 100);
    
    // Hide notification after 4 seconds
    setTimeout(() => {
        notification.style.transform = 'translateX(150%)';
        setTimeout(() => {
            if (document.body.contains(notification)) {
                document.body.removeChild(notification);
            }
        }, 300);
    }, 4000);
}

// Add styles to head
function injectAuthStyles() {
    if (!document.querySelector('#auth-styles')) {
        const style = document.createElement('style');
        style.id = 'auth-styles';
        style.textContent = `
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            
            .notification-content i {
                font-size: 18px;
            }
            
            .notification-success {
                background: #4CAF50 !important;
            }
            
            .notification-error {
                background: #f44336 !important;
            }
            
            .notification-info {
                background: #2196F3 !important;
            }
            
            @media (max-width: 480px) {
                .notification {
                    right: 10px !important;
                    left: 10px !important;
                    max-width: none !important;
                }
            }
            
            .btn-auth:disabled {
                opacity: 0.7;
                cursor: not-allowed;
            }
            
            .btn-loading {
                display: none;
            }
            
            /* User menu styles */
            .user-logged-in {
                display: flex;
                align-items: center;
                gap: 10px;
                cursor: pointer;
                padding: 8px 15px;
                border-radius: 20px;
                background: rgba(255, 255, 255, 0.1);
                transition: background 0.3s;
            }
            
            .user-logged-in:hover {
                background: rgba(255, 255, 255, 0.15);
            }
            
            .user-avatar {
                width: 35px;
                height: 35px;
                border-radius: 50%;
                background: linear-gradient(45deg, #e94560, #0f3460);
                display: flex;
                align-items: center;
                justify-content: center;
                color: white;
                font-weight: bold;
                font-size: 14px;
            }
            
            .user-name {
                color: var(--text);
                font-weight: 500;
            }
            
            .user-dropdown {
                position: absolute;
                top: 100%;
                right: 0;
                background: var(--secondary);
                border-radius: 10px;
                box-shadow: var(--shadow);
                padding: 10px 0;
                min-width: 200px;
                display: none;
                z-index: 1000;
                margin-top: 10px;
            }
            
            .user-dropdown.active {
                display: block;
            }
            
            .user-dropdown a {
                display: flex;
                align-items: center;
                gap: 10px;
                padding: 10px 20px;
                color: var(--text);
                text-decoration: none;
                transition: background-color 0.3s;
                font-size: 14px;
            }
            
            .user-dropdown a:hover {
                background-color: var(--accent);
            }
            
            .user-dropdown a i {
                width: 16px;
                text-align: center;
            }
        `;
        document.head.appendChild(style);
        console.log('🎨 Auth styles injected');
    }
}

// Initialize styles when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectAuthStyles);
} else {
    injectAuthStyles();
}

// Export functions for global access (if needed)
window.auth = {
    getCurrentUser,
    setCurrentUser,
    removeCurrentUser,
    handleLogin,
    handleRegister,
    showNotification
};

console.log('✅ Auth system loaded successfully');