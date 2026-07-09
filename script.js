// Professional Resume Interactivity & Share Features

document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initMobileNav();
    initScrollSpy();
    initSearchFilters();
    initQrCodes();
    initShareModal();
    initVCardGenerator();
});

// 1. Theme Settings (Light/Dark Toggle)
function initTheme() {
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check local storage or system preference
    const savedTheme = localStorage.getItem('theme');
    const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'light') {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    } else if (savedTheme === 'dark') {
        body.classList.remove('light-theme');
        body.classList.add('dark-theme');
    } else if (!systemDark) {
        body.classList.remove('dark-theme');
        body.classList.add('light-theme');
    }

    themeToggle.addEventListener('click', () => {
        if (body.classList.contains('dark-theme')) {
            body.classList.replace('dark-theme', 'light-theme');
            localStorage.setItem('theme', 'light');
        } else {
            body.classList.replace('light-theme', 'dark-theme');
            localStorage.setItem('theme', 'dark');
        }
    });
}

// 2. Mobile Responsive Navigation Menu
function initMobileNav() {
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });
}

// 3. Scroll spy - active states for Navlinks & Navbar transparency
function initScrollSpy() {
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        // Sticky Navbar styling
        if (window.scrollY > 50) {
            navbar.style.boxShadow = 'var(--shadow-md)';
            navbar.style.height = '70px';
        } else {
            navbar.style.boxShadow = 'none';
            navbar.style.height = 'var(--nav-height)';
        }

        // Active State scroll spy
        let currentSectionId = '';
        sections.forEach(sec => {
            const secTop = sec.offsetTop - 120;
            const secHeight = sec.offsetHeight;
            if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
                currentSectionId = sec.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
}

// 4. Tab Switcher for Speaking, Reviewer, and Judging tabs
window.switchTab = function(event, tabId) {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    // Remove active states
    tabButtons.forEach(btn => btn.classList.remove('active'));
    tabContents.forEach(content => content.classList.remove('active-content'));

    // Set active states
    event.currentTarget.classList.add('active');
    document.getElementById(tabId).classList.add('active-content');
};

// 5. Search Filters for Projects & Certifications
function initSearchFilters() {
    // Projects Timeline Search
    const projectSearch = document.getElementById('project-search');
    const timelineItems = document.querySelectorAll('#experience-timeline .timeline-item');

    projectSearch.addEventListener('keyup', (e) => {
        const query = e.target.value.toLowerCase().trim();
        
        timelineItems.forEach(item => {
            const tags = item.getAttribute('data-tags').toLowerCase();
            const textContent = item.textContent.toLowerCase();
            
            if (tags.includes(query) || textContent.includes(query)) {
                item.classList.remove('hidden');
            } else {
                item.classList.add('hidden');
            }
        });
    });

    // Certifications Search
    const certSearch = document.getElementById('cert-search');
    const certCards = document.querySelectorAll('.certs-list .cert-card');

    certSearch.addEventListener('keyup', (e) => {
        const query = e.target.value.toLowerCase().trim();

        certCards.forEach(card => {
            const text = card.getAttribute('data-search').toLowerCase();
            if (text.includes(query)) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
}

// 6. QR Code Generation for Conferences & Meets
let mainQr, modalQr;
function initQrCodes() {
    // We get the current URL (once deployed, it will be username.github.io/repo)
    // Fallback to google scholar profile if running locally or not deployed
    let currentUrl = window.location.href;
    if (currentUrl.includes('file://') || currentUrl.includes('localhost') || currentUrl.includes('127.0.0.1')) {
        currentUrl = 'https://scholar.google.com/citations?user=3fx230YAAAAJ';
    }

    try {
        // Initialize QR Code inside Contact Section
        mainQr = new QRious({
            element: document.getElementById('qr-canvas'),
            value: currentUrl,
            size: 200,
            background: '#ffffff',
            foreground: '#0b0f19',
            level: 'H'
        });

        // Initialize QR Code inside Share Modal
        modalQr = new QRious({
            element: document.getElementById('modal-qr-canvas'),
            value: currentUrl,
            size: 250,
            background: '#ffffff',
            foreground: '#0b0f19',
            level: 'H'
        });
    } catch (err) {
        console.error('QR Generator Error:', err);
    }
}

// Update QR Code value dynamically if the live URL changes
function updateQrCodeUrls(newUrl) {
    if (mainQr) mainQr.value = newUrl;
    if (modalQr) modalQr.value = newUrl;
}

// 7. Modal sharing actions
function initShareModal() {
    const shareBtn = document.getElementById('share-btn');
    const shareModal = document.getElementById('share-modal');
    const modalCloseBtn = document.getElementById('modal-close-btn');
    const copyLinkBtn = document.getElementById('copy-link-btn');
    const showModalQrBtn = document.getElementById('show-modal-qr-btn');
    const fullscreenQrContainer = document.getElementById('fullscreen-qr-container');
    const closeQrBtn = document.getElementById('close-qr-btn');

    // Open Modal
    shareBtn.addEventListener('click', () => {
        shareModal.classList.add('open');
        // Update URL to match current page url just in case
        let currentUrl = window.location.href;
        if (!currentUrl.includes('file://') && !currentUrl.includes('127.0.0.1')) {
            updateQrCodeUrls(currentUrl);
        }
    });

    // Close Modal
    const closeModal = () => {
        shareModal.classList.remove('open');
        fullscreenQrContainer.classList.add('hidden');
    };
    modalCloseBtn.addEventListener('click', closeModal);
    closeQrBtn.addEventListener('click', () => {
        fullscreenQrContainer.classList.add('hidden');
    });

    // Close on click outside modal content
    shareModal.addEventListener('click', (e) => {
        if (e.target === shareModal) {
            closeModal();
        }
    });

    // Action 1: Copy Link
    copyLinkBtn.addEventListener('click', () => {
        let currentUrl = window.location.href;
        if (currentUrl.includes('file://')) {
            currentUrl = 'https://rprathap-3003.github.io/prathap-raghavan'; // Live GitHub Pages URL
        }
        navigator.clipboard.writeText(currentUrl).then(() => {
            copyLinkBtn.textContent = '✅ Link Copied!';
            setTimeout(() => {
                copyLinkBtn.textContent = '🔗 Copy Website Link';
            }, 2000);
        }).catch(err => {
            console.error('Copy Failed:', err);
        });
    });

    // Action 2: Show Fullscreen QR
    showModalQrBtn.addEventListener('click', () => {
        fullscreenQrContainer.classList.toggle('hidden');
    });
}

// 8. Generate vCard (Contact details card) for sharing
function initVCardGenerator() {
    const copyVCardBtn = document.getElementById('copy-vcard-btn');

    copyVCardBtn.addEventListener('click', () => {
        const vcardData = `BEGIN:VCARD
VERSION:3.0
N:Raghavan;Prathap;;;
FN:Prathap Raghavan
ORG:Santander Consumer USA
TITLE:Director of Product Management
EMAIL;TYPE=PREF,INTERNET:iamprathap@gmail.com
URL:https://www.linkedin.com/in/prathap-raghavan-762b146a/
NOTE:Senior Member IEEE | Fellow Member SCRS | 21+ Years IT Leadership
END:VCARD`;

        navigator.clipboard.writeText(vcardData).then(() => {
            copyVCardBtn.textContent = '✅ Contact Info Copied!';
            setTimeout(() => {
                copyVCardBtn.textContent = '📱 Copy Contact Details';
            }, 2000);
        }).catch(err => {
            console.error('Contact Card Copy Failed:', err);
        });
    });
}

// Setup Current Year in Footer
const yearSpan = document.getElementById('current-year');
if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
}
