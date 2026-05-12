document.addEventListener('DOMContentLoaded', () => {
    // === DOM Elements ===
    const screens = document.querySelectorAll('.screen');
    const bottomNav = document.querySelector('.bottom-nav');
    const navItems = document.querySelectorAll('.nav-item');

    // Onboarding Elements
    const onboardingSlider = document.getElementById('onboarding-slider');
    const dots = document.querySelectorAll('.dot');
    const btnNext = document.getElementById('btn-next');
    const btnSkip = document.getElementById('btn-skip');

    // Auth Elements
    const linkRegister = document.getElementById('link-register');
    const linkLogin = document.getElementById('link-login');
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');
    const btnLogout = document.getElementById('btn-logout');

    // SOS Elements
    const mainSosBtn = document.getElementById('main-sos-btn');
    const btnCancelSos = document.getElementById('btn-cancel-sos');

    // Quick Actions
    const actionCards = document.querySelectorAll('.action-card');

    // === State ===
    let currentOnboardingPage = 0;

    // === Navigation System ===
    function navigateTo(screenId) {
        // Hide all screens
        screens.forEach(screen => {
            screen.classList.remove('active');
        });

        // Show target screen
        const targetScreen = document.getElementById(screenId);
        if (targetScreen) {
            targetScreen.classList.add('active');

            // Handle Bottom Nav Visibility
            if (targetScreen.classList.contains('has-nav')) {
                bottomNav.classList.add('visible');
            } else {
                bottomNav.classList.remove('visible');
            }
        }

        // Update Bottom Nav Active State
        updateNavActiveState(screenId);
    }

    function updateNavActiveState(screenId) {
        navItems.forEach(item => {
            if (item.dataset.target === screenId) {
                item.classList.add('active');
            } else {
                item.classList.remove('active');
            }
        });
    }

    // === Splash Screen Logic ===
    // Simulate loading time then go to onboarding
    setTimeout(() => {
        navigateTo('onboarding-screen');
    }, 2500);

    // === Onboarding Logic ===
    function updateOnboarding() {
        // Update slider position
        onboardingSlider.style.transform = `translateX(-${currentOnboardingPage * 33.333}%)`;

        // Update dots
        dots.forEach((dot, index) => {
            if (index === currentOnboardingPage) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });

        // Update Next button text on last page
        if (currentOnboardingPage === 2) {
            btnNext.textContent = 'Get Started';
        } else {
            btnNext.textContent = 'Next';
        }
    }

    if(btnNext) {
        btnNext.addEventListener('click', () => {
            if (currentOnboardingPage < 2) {
                currentOnboardingPage++;
                updateOnboarding();
            } else {
                navigateTo('login-screen');
            }
        });
    }

    if(btnSkip) {
        btnSkip.addEventListener('click', () => {
            navigateTo('login-screen');
        });
    }

    // Swipe support for onboarding (basic implementation)
    let touchStartX = 0;
    let touchEndX = 0;

    if(onboardingSlider) {
        onboardingSlider.addEventListener('touchstart', e => {
            touchStartX = e.changedTouches[0].screenX;
        });

        onboardingSlider.addEventListener('touchend', e => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        });
    }

    function handleSwipe() {
        const swipeThreshold = 50;
        if (touchEndX < touchStartX - swipeThreshold) {
            // Swipe Left (Next)
            if (currentOnboardingPage < 2) {
                currentOnboardingPage++;
                updateOnboarding();
            }
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            // Swipe Right (Prev)
            if (currentOnboardingPage > 0) {
                currentOnboardingPage--;
                updateOnboarding();
            }
        }
    }

    // === Auth Logic ===
    if(linkRegister) {
        linkRegister.addEventListener('click', () => {
            navigateTo('register-screen');
        });
    }

    if(linkLogin) {
        linkLogin.addEventListener('click', () => {
            navigateTo('login-screen');
        });
    }

    if(loginForm) {
        loginForm.addEventListener('submit', (e) => {
            e.preventDefault();
            navigateTo('home-screen');
        });
    }

    if(registerForm) {
        registerForm.addEventListener('submit', (e) => {
            e.preventDefault();
            navigateTo('home-screen');
        });
    }

    if(btnLogout) {
        btnLogout.addEventListener('click', () => {
            navigateTo('login-screen');
        });
    }

    // === SOS Logic ===
    if(mainSosBtn) {
        mainSosBtn.addEventListener('click', () => {
            navigateTo('sos-activated-screen');

            // Add slight vibration if supported
            if (navigator.vibrate) {
                navigator.vibrate([200, 100, 200, 100, 500]);
            }
        });
    }

    if(btnCancelSos) {
        btnCancelSos.addEventListener('click', () => {
            navigateTo('home-screen');
        });
    }

    // === Bottom Nav Clicks ===
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            // Special case for the middle SOS button in nav
            if (this.classList.contains('nav-sos')) {
                navigateTo('sos-activated-screen');
                return;
            }

            const target = this.dataset.target;
            if (target) {
                navigateTo(target);
            }
        });
    });

    // === Quick Actions (Home Screen) ===
    actionCards.forEach(card => {
        card.addEventListener('click', function() {
            const target = this.dataset.target;
            if (target) {
                navigateTo(target);
            } else if (this.querySelector('p').textContent === 'Fake Call') {
                // Simulate fake call interaction
                alert('Fake Call Initiated. Phone will ring in 5 seconds.');
            } else {
                // Generic placeholder
                alert('Opening ' + this.querySelector('p').textContent);
            }
        });
    });

    // Prevent default touch behaviors that might cause zoom or bounce
    document.body.addEventListener('touchmove', function(e) {
        // Only prevent default if we are not trying to scroll a scrollable element
        // Since we handle scrolling inside .screen
        if(!e.target.closest('.screen')) {
            e.preventDefault();
        }
    }, { passive: false });

});