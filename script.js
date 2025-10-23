// Saudi League Prediction App - Main JavaScript
class SaudiLeagueApp {
    constructor() {
        this.currentUser = null;
        this.matches = [];
        this.predictions = [];
        this.leaderboard = [];
        this.weeklyWinner = null;
        this.currentSection = 'home';
        this.isAuthenticated = false;
        
        this.init();
    }

    init() {
        this.hideLoadingScreen();
        this.setupEventListeners();
        this.loadInitialData();
        this.checkAuthentication();
        this.updateStats();
    }

    hideLoadingScreen() {
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            loadingScreen.classList.add('hidden');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 2000);
    }

    setupEventListeners() {
        // Navigation
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const section = e.target.getAttribute('href').substring(1);
                this.showSection(section);
                this.updateActiveNavLink(e.target);
            });
        });

        // Mobile menu
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Authentication
        document.getElementById('login-btn').addEventListener('click', () => this.showAuthModal('login'));
        document.getElementById('register-btn').addEventListener('click', () => this.showAuthModal('register'));
        document.getElementById('close-modal').addEventListener('click', () => this.hideAuthModal());
        document.getElementById('switch-mode').addEventListener('click', () => this.toggleAuthMode());
        document.getElementById('auth-form').addEventListener('submit', (e) => this.handleAuth(e));

        // Hero actions
        document.getElementById('start-predicting').addEventListener('click', () => this.showSection('predictions'));
        document.getElementById('view-leaderboard').addEventListener('click', () => this.showSection('leaderboard'));

        // Prediction filters
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.updateActiveFilter(e.target);
                this.filterMatches(e.target.dataset.filter);
            });
        });

        // Leaderboard tabs
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.updateActiveTab(e.target);
                this.loadLeaderboard(e.target.dataset.tab);
            });
        });

        // Prediction modal
        document.getElementById('close-prediction-modal').addEventListener('click', () => this.hidePredictionModal());
        document.getElementById('submit-prediction').addEventListener('click', () => this.submitPrediction());

        // Logout
        document.getElementById('logout-btn').addEventListener('click', () => this.logout());

        // Close modals on outside click
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('modal')) {
                this.hideAuthModal();
                this.hidePredictionModal();
            }
        });
    }

    loadInitialData() {
        // Load sample data
        this.loadMatches();
        this.loadLeaderboardData();
        this.loadWeeklyWinner();
    }

    loadMatches() {
        // Sample Saudi League matches
        this.matches = [
            {
                id: 1,
                homeTeam: 'الهلال',
                awayTeam: 'النصر',
                homeTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الهلال',
                awayTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=النصر',
                date: '2024-01-15',
                time: '20:00',
                status: 'upcoming',
                homeScore: null,
                awayScore: null,
                prediction: null
            },
            {
                id: 2,
                homeTeam: 'الاتحاد',
                awayTeam: 'الشباب',
                homeTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الاتحاد',
                awayTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الشباب',
                date: '2024-01-16',
                time: '18:30',
                status: 'upcoming',
                homeScore: null,
                awayScore: null,
                prediction: null
            },
            {
                id: 3,
                homeTeam: 'الأهلي',
                awayTeam: 'الفتح',
                homeTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الأهلي',
                awayTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الفتح',
                date: '2024-01-17',
                time: '19:00',
                status: 'upcoming',
                homeScore: null,
                awayScore: null,
                prediction: null
            },
            {
                id: 4,
                homeTeam: 'التعاون',
                awayTeam: 'الرائد',
                homeTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=التعاون',
                awayTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الرائد',
                date: '2024-01-18',
                time: '17:00',
                status: 'upcoming',
                homeScore: null,
                awayScore: null,
                prediction: null
            },
            {
                id: 5,
                homeTeam: 'الطائي',
                awayTeam: 'الخليج',
                homeTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الطائي',
                awayTeamLogo: 'https://via.placeholder.com/60x60/1a1a1a/fff?text=الخليج',
                date: '2024-01-19',
                time: '20:30',
                status: 'upcoming',
                homeScore: null,
                awayScore: null,
                prediction: null
            }
        ];

        this.renderMatches();
    }

    loadLeaderboardData() {
        // Sample leaderboard data
        this.leaderboard = [
            { rank: 1, name: 'محمد الأحمد', points: 1250, accuracy: 95, predictions: 12, avatar: 'https://via.placeholder.com/50x50/ffd700/000?text=MA' },
            { rank: 2, name: 'أحمد السعد', points: 1180, accuracy: 92, predictions: 11, avatar: 'https://via.placeholder.com/50x50/00a651/fff?text=AS' },
            { rank: 3, name: 'فهد المطيري', points: 1100, accuracy: 88, predictions: 10, avatar: 'https://via.placeholder.com/50x50/ff6b35/fff?text=FM' },
            { rank: 4, name: 'سعد القحطاني', points: 1050, accuracy: 85, predictions: 9, avatar: 'https://via.placeholder.com/50x50/1a1a1a/fff?text=SQ' },
            { rank: 5, name: 'خالد العتيبي', points: 980, accuracy: 82, predictions: 8, avatar: 'https://via.placeholder.com/50x50/333333/fff?text=KA' },
            { rank: 6, name: 'عبدالله الغامدي', points: 920, accuracy: 80, predictions: 7, avatar: 'https://via.placeholder.com/50x50/666666/fff?text=AG' },
            { rank: 7, name: 'يوسف الشهري', points: 880, accuracy: 78, predictions: 6, avatar: 'https://via.placeholder.com/50x50/999999/fff?text=YS' },
            { rank: 8, name: 'نواف الزهراني', points: 840, accuracy: 75, predictions: 5, avatar: 'https://via.placeholder.com/50x50/cccccc/000?text=NZ' }
        ];
    }

    loadWeeklyWinner() {
        this.weeklyWinner = {
            name: 'محمد الأحمد',
            points: 1250,
            accuracy: 95,
            predictions: 12,
            avatar: 'https://via.placeholder.com/80x80/ffd700/000?text=MA'
        };
    }

    showSection(sectionId) {
        // Hide all sections
        document.querySelectorAll('.section').forEach(section => {
            section.classList.remove('active');
        });

        // Show target section
        const targetSection = document.getElementById(sectionId);
        if (targetSection) {
            targetSection.classList.add('active');
            this.currentSection = sectionId;

            // Load section-specific data
            if (sectionId === 'predictions') {
                this.renderMatches();
            } else if (sectionId === 'leaderboard') {
                this.loadLeaderboard('overall');
            }
        }

        // Close mobile menu
        const navMenu = document.getElementById('nav-menu');
        const hamburger = document.getElementById('hamburger');
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    }

    updateActiveNavLink(activeLink) {
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
        });
        activeLink.classList.add('active');
    }

    renderMatches() {
        const container = document.getElementById('matches-container');
        if (!container) return;

        container.innerHTML = '';

        this.matches.forEach(match => {
            const matchElement = this.createMatchElement(match);
            container.appendChild(matchElement);
        });
    }

    createMatchElement(match) {
        const matchDiv = document.createElement('div');
        matchDiv.className = 'match-item';
        matchDiv.addEventListener('click', () => this.showPredictionModal(match));

        const statusClass = match.status === 'upcoming' ? 'upcoming' : 
                           match.status === 'live' ? 'live' : 'finished';

        const predictionStatus = match.prediction ? 'predicted' : 'not-predicted';
        const predictionText = match.prediction ? 'تم التوقع' : 'لم يتم التوقع';

        matchDiv.innerHTML = `
            <div class="match-header">
                <div class="match-date">${this.formatDate(match.date)} - ${match.time}</div>
                <div class="match-status ${statusClass}">${this.getStatusText(match.status)}</div>
            </div>
            <div class="match-teams">
                <div class="match-team home">
                    <img src="${match.homeTeamLogo}" alt="${match.homeTeam}" class="team-logo">
                    <span class="team-name">${match.homeTeam}</span>
                </div>
                <div class="match-score">
                    ${match.homeScore !== null ? `${match.homeScore} - ${match.awayScore}` : 'VS'}
                </div>
                <div class="match-team away">
                    <img src="${match.awayTeamLogo}" alt="${match.awayTeam}" class="team-logo">
                    <span class="team-name">${match.awayTeam}</span>
                </div>
            </div>
            <div class="prediction-status ${predictionStatus}">${predictionText}</div>
        `;

        return matchDiv;
    }

    showPredictionModal(match) {
        if (!this.isAuthenticated) {
            this.showToast('يجب تسجيل الدخول أولاً', 'warning');
            this.showAuthModal('login');
            return;
        }

        const modal = document.getElementById('prediction-modal');
        const homeTeamImg = document.getElementById('home-team-img');
        const homeTeamName = document.getElementById('home-team-name');
        const awayTeamImg = document.getElementById('away-team-img');
        const awayTeamName = document.getElementById('away-team-name');
        const homeTeamShort = document.getElementById('home-team-short');
        const awayTeamShort = document.getElementById('away-team-short');
        const matchDate = document.getElementById('match-date');
        const matchTime = document.getElementById('match-time');

        homeTeamImg.src = match.homeTeamLogo;
        homeTeamImg.alt = match.homeTeam;
        homeTeamName.textContent = match.homeTeam;
        awayTeamImg.src = match.awayTeamLogo;
        awayTeamImg.alt = match.awayTeam;
        awayTeamName.textContent = match.awayTeam;
        homeTeamShort.textContent = match.homeTeam.substring(0, 3);
        awayTeamShort.textContent = match.awayTeam.substring(0, 3);
        matchDate.textContent = this.formatDate(match.date);
        matchTime.textContent = match.time;

        // Store current match for prediction
        this.currentMatch = match;

        // Clear previous selections
        document.querySelectorAll('.prediction-option').forEach(option => {
            option.classList.remove('selected');
        });

        modal.classList.add('active');
    }

    hidePredictionModal() {
        document.getElementById('prediction-modal').classList.remove('active');
    }

    submitPrediction() {
        const selectedOption = document.querySelector('.prediction-option.selected');
        if (!selectedOption) {
            this.showToast('يرجى اختيار توقع', 'warning');
            return;
        }

        const prediction = selectedOption.dataset.prediction;
        
        // Update match prediction
        if (this.currentMatch) {
            this.currentMatch.prediction = prediction;
            
            // Update user's predictions
            if (!this.predictions) {
                this.predictions = [];
            }
            
            const existingPredictionIndex = this.predictions.findIndex(p => p.matchId === this.currentMatch.id);
            if (existingPredictionIndex >= 0) {
                this.predictions[existingPredictionIndex].prediction = prediction;
            } else {
                this.predictions.push({
                    matchId: this.currentMatch.id,
                    prediction: prediction,
                    points: 0
                });
            }

            this.showToast('تم حفظ التوقع بنجاح!', 'success');
            this.hidePredictionModal();
            this.renderMatches();
        }
    }

    loadLeaderboard(type = 'overall') {
        const container = document.getElementById('leaderboard-list');
        if (!container) return;

        container.innerHTML = '';

        this.leaderboard.forEach((user, index) => {
            const userElement = this.createLeaderboardItem(user, index);
            container.appendChild(userElement);
        });
    }

    createLeaderboardItem(user, index) {
        const itemDiv = document.createElement('div');
        itemDiv.className = `leaderboard-item ${index < 3 ? 'top-3' : ''}`;

        itemDiv.innerHTML = `
            <div class="rank ${index < 3 ? 'top-3' : ''}">${user.rank}</div>
            <img src="${user.avatar}" alt="${user.name}" class="user-avatar">
            <div class="user-info">
                <div class="user-name">${user.name}</div>
                <div class="user-stats">
                    <span>دقة: ${user.accuracy}%</span>
                    <span>توقعات: ${user.predictions}</span>
                </div>
            </div>
            <div class="user-points">${user.points.toLocaleString()}</div>
        `;

        return itemDiv;
    }

    updateActiveFilter(activeBtn) {
        document.querySelectorAll('.filter-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeBtn.classList.add('active');
    }

    updateActiveTab(activeBtn) {
        document.querySelectorAll('.tab-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        activeBtn.classList.add('active');
    }

    filterMatches(filter) {
        // Implementation for filtering matches by date
        console.log(`Filtering matches by: ${filter}`);
        this.renderMatches();
    }

    showAuthModal(mode) {
        const modal = document.getElementById('auth-modal');
        const title = document.getElementById('modal-title');
        const submitBtn = document.getElementById('submit-btn');
        const switchText = document.getElementById('switch-text');
        const switchBtn = document.getElementById('switch-mode');
        const confirmPasswordGroup = document.getElementById('confirm-password-group');
        const usernameGroup = document.getElementById('username-group');

        if (mode === 'login') {
            title.textContent = 'تسجيل الدخول';
            submitBtn.textContent = 'تسجيل الدخول';
            switchText.textContent = 'ليس لديك حساب؟';
            switchBtn.textContent = 'إنشاء حساب جديد';
            confirmPasswordGroup.style.display = 'none';
            usernameGroup.style.display = 'none';
        } else {
            title.textContent = 'إنشاء حساب جديد';
            submitBtn.textContent = 'إنشاء الحساب';
            switchText.textContent = 'لديك حساب بالفعل؟';
            switchBtn.textContent = 'تسجيل الدخول';
            confirmPasswordGroup.style.display = 'block';
            usernameGroup.style.display = 'block';
        }

        modal.classList.add('active');
        this.authMode = mode;
    }

    hideAuthModal() {
        document.getElementById('auth-modal').classList.remove('active');
        document.getElementById('auth-form').reset();
    }

    toggleAuthMode() {
        const newMode = this.authMode === 'login' ? 'register' : 'login';
        this.showAuthModal(newMode);
    }

    handleAuth(e) {
        e.preventDefault();
        
        const formData = new FormData(e.target);
        const email = formData.get('email');
        const password = formData.get('password');
        const username = formData.get('username');
        const confirmPassword = formData.get('confirm-password');

        if (this.authMode === 'register') {
            if (password !== confirmPassword) {
                this.showToast('كلمات المرور غير متطابقة', 'error');
                return;
            }
            if (!username) {
                this.showToast('يرجى إدخال اسم المستخدم', 'error');
                return;
            }
        }

        // Simulate authentication
        setTimeout(() => {
            if (this.authMode === 'login') {
                this.login(email, password);
            } else {
                this.register(email, password, username);
            }
        }, 1000);
    }

    login(email, password) {
        // Simulate successful login
        this.currentUser = {
            id: 1,
            name: 'محمد الأحمد',
            email: email,
            points: 1250,
            avatar: 'https://via.placeholder.com/50x50/ffd700/000?text=MA'
        };
        
        this.isAuthenticated = true;
        this.updateAuthUI();
        this.hideAuthModal();
        this.showToast('تم تسجيل الدخول بنجاح!', 'success');
    }

    register(email, password, username) {
        // Simulate successful registration
        this.currentUser = {
            id: Date.now(),
            name: username,
            email: email,
            points: 0,
            avatar: 'https://via.placeholder.com/50x50/00a651/fff?text=' + username.charAt(0)
        };
        
        this.isAuthenticated = true;
        this.updateAuthUI();
        this.hideAuthModal();
        this.showToast('تم إنشاء الحساب بنجاح!', 'success');
    }

    logout() {
        this.currentUser = null;
        this.isAuthenticated = false;
        this.updateAuthUI();
        this.showToast('تم تسجيل الخروج', 'success');
    }

    updateAuthUI() {
        const loginBtn = document.getElementById('login-btn');
        const registerBtn = document.getElementById('register-btn');
        const userMenu = document.getElementById('user-menu');
        const userName = document.getElementById('user-name');

        if (this.isAuthenticated) {
            loginBtn.style.display = 'none';
            registerBtn.style.display = 'none';
            userMenu.style.display = 'flex';
            userName.textContent = this.currentUser.name;
        } else {
            loginBtn.style.display = 'inline-flex';
            registerBtn.style.display = 'inline-flex';
            userMenu.style.display = 'none';
        }
    }

    checkAuthentication() {
        // Check if user is already logged in (from localStorage)
        const savedUser = localStorage.getItem('saudiLeagueUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.isAuthenticated = true;
            this.updateAuthUI();
        }
    }

    updateStats() {
        // Update hero stats with animation
        this.animateNumber('total-users', 2847);
        this.animateNumber('total-predictions', 15632);
        
        // Update weekly winner
        const weeklyWinnerElement = document.getElementById('weekly-winner');
        if (weeklyWinnerElement) {
            weeklyWinnerElement.textContent = this.weeklyWinner.name;
        }
    }

    animateNumber(elementId, targetNumber) {
        const element = document.getElementById(elementId);
        if (!element) return;

        let currentNumber = 0;
        const increment = targetNumber / 50;
        const timer = setInterval(() => {
            currentNumber += increment;
            if (currentNumber >= targetNumber) {
                currentNumber = targetNumber;
                clearInterval(timer);
            }
            element.textContent = Math.floor(currentNumber).toLocaleString();
        }, 30);
    }

    showToast(message, type = 'success') {
        const container = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        container.appendChild(toast);
        
        // Show toast
        setTimeout(() => {
            toast.classList.add('show');
        }, 100);
        
        // Hide toast after 3 seconds
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                container.removeChild(toast);
            }, 300);
        }, 3000);
    }

    formatDate(dateString) {
        const date = new Date(dateString);
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        return date.toLocaleDateString('ar-SA', options);
    }

    getStatusText(status) {
        const statusTexts = {
            'upcoming': 'قريباً',
            'live': 'مباشر',
            'finished': 'انتهت'
        };
        return statusTexts[status] || status;
    }
}

// Initialize the app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SaudiLeagueApp();
});

// Add prediction option selection
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('prediction-option')) {
        document.querySelectorAll('.prediction-option').forEach(option => {
            option.classList.remove('selected');
        });
        e.target.classList.add('selected');
    }
});

// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Add intersection observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', () => {
    const animatedElements = document.querySelectorAll('.match-item, .leaderboard-item, .stat');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Service Worker registration for PWA functionality
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}

// Add keyboard navigation support
document.addEventListener('keydown', (e) => {
    // ESC key closes modals
    if (e.key === 'Escape') {
        const authModal = document.getElementById('auth-modal');
        const predictionModal = document.getElementById('prediction-modal');
        
        if (authModal.classList.contains('active')) {
            authModal.classList.remove('active');
        }
        if (predictionModal.classList.contains('active')) {
            predictionModal.classList.remove('active');
        }
    }
    
    // Enter key submits forms
    if (e.key === 'Enter') {
        const activeElement = document.activeElement;
        if (activeElement.classList.contains('prediction-option')) {
            activeElement.click();
        }
    }
});

// Add touch gestures for mobile
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
});

document.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
});

function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchStartX - touchEndX;
    
    if (Math.abs(diff) > swipeThreshold) {
        if (diff > 0) {
            // Swipe left - next section
            console.log('Swipe left detected');
        } else {
            // Swipe right - previous section
            console.log('Swipe right detected');
        }
    }
}

// Performance optimization: Debounce scroll events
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

// Add scroll-based navbar background
const debouncedScrollHandler = debounce(() => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.background = 'rgba(26, 26, 26, 0.98)';
    } else {
        navbar.style.background = 'rgba(26, 26, 26, 0.95)';
    }
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);

// Add loading states for better UX
function showLoading(element) {
    element.style.opacity = '0.6';
    element.style.pointerEvents = 'none';
}

function hideLoading(element) {
    element.style.opacity = '1';
    element.style.pointerEvents = 'auto';
}

// Add error handling
window.addEventListener('error', (e) => {
    console.error('App error:', e.error);
    // You could send this to an error tracking service
});

// Add offline detection
window.addEventListener('online', () => {
    console.log('App is online');
    // Show online indicator
});

window.addEventListener('offline', () => {
    console.log('App is offline');
    // Show offline indicator
});

// Export for testing purposes
if (typeof module !== 'undefined' && module.exports) {
    module.exports = SaudiLeagueApp;
}