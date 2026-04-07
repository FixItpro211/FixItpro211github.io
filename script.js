// ================================
// FileVault - JavaScript
// ================================

// Sample Data
const sampleFiles = [
    {
        id: 1,
        title: "Cyberpunk 2077: Phantom Liberty",
        category: "games",
        size: "85.2 GB",
        downloads: 125400,
        date: "2026-02-15",
        description: "Action RPG game with stunning graphics"
    },
    {
        id: 2,
        title: "Windows 11 Pro 24H2",
        category: "software",
        size: "5.8 GB",
        downloads: 89200,
        date: "2026-02-10",
        description: "Latest Windows operating system"
    },
    {
        id: 3,
        title: "Avatar: The Way of Water",
        category: "movies",
        size: "3.2 GB",
        downloads: 234500,
        date: "2026-01-28",
        description: "Sci-fi adventure film"
    },
    {
        id: 4,
        title: "Adobe Creative Cloud 2026",
        category: "software",
        size: "15.7 GB",
        downloads: 67800,
        date: "2026-02-01",
        description: "Complete design suite"
    },
    {
        id: 5,
        title: "GTA VI (Beta)",
        category: "games",
        size: "120 GB",
        downloads: 456700,
        date: "2026-02-20",
        description: "Open world action game"
    },
    {
        id: 6,
        title: "Elden Ring DLC",
        category: "games",
        size: "45 GB",
        downloads: 156300,
        date: "2026-02-18",
        description: "Shadow of the Erdtree expansion"
    },
    {
        id: 7,
        title: "Microsoft Office 2026",
        category: "software",
        size: "4.5 GB",
        downloads: 78900,
        date: "2026-02-08",
        description: "Productivity suite"
    },
    {
        id: 8,
        title: "The Batman 2024",
        category: "movies",
        size: "2.8 GB",
        downloads: 198500,
        date: "2026-01-15",
        description: "Superhero action film"
    },
    {
        id: 9,
        title: "VS Code 2026",
        category: "software",
        size: "350 MB",
        downloads: 234000,
        date: "2026-02-12",
        description: "Code editor"
    },
    {
        id: 10,
        title: "Minecraft: Java Edition",
        category: "games",
        size: "500 MB",
        downloads: 567800,
        date: "2026-01-20",
        description: "Sandbox game"
    },
    {
        id: 11,
        title: "Avengers: Endgame 4K",
        category: "movies",
        size: "8.5 GB",
        downloads: 345600,
        date: "2026-01-10",
        description: "Marvel superhero film"
    },
    {
        id: 12,
        title: "Fortnite Chapter 5",
        category: "games",
        size: "28 GB",
        downloads: 789000,
        date: "2026-02-05",
        description: "Battle royale game"
    }
];

// DOM Elements
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initSearch();
    initTabs();
    loadFeaturedFiles();
    initStats();
    initUpload();
});

// Mobile Menu
function initMobileMenu() {
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileMenu = document.getElementById('mobileMenu');

    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => {
            mobileMenu.classList.toggle('active');
            const icon = mobileMenuBtn.querySelector('i');
            if (mobileMenu.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!mobileMenu.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                mobileMenu.classList.remove('active');
                const icon = mobileMenuBtn.querySelector('i');
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }
}

// Search Functionality
function initSearch() {
    const searchInput = document.getElementById('searchInput');
    
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.toLowerCase();
            if (query.length >= 2) {
                searchFiles(query);
            } else if (query.length === 0) {
                loadFeaturedFiles();
            }
        });
    }
}

function searchFiles(query) {
    const filesGrid = document.getElementById('filesGrid');
    if (!filesGrid) return;

    const filtered = sampleFiles.filter(file => 
        file.title.toLowerCase().includes(query) ||
        file.category.toLowerCase().includes(query)
    );

    renderFiles(filtered);
}

// Tabs Functionality
function initTabs() {
    const tabBtns = document.querySelectorAll('.tab-btn');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            tabBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            btn.classList.add('active');
            
            // Filter files
            const tab = btn.dataset.tab;
            filterFiles(tab);
        });
    });
}

function filterFiles(category) {
    const filesGrid = document.getElementById('filesGrid');
    if (!filesGrid) return;

    let filtered = category === 'all' 
        ? sampleFiles 
        : sampleFiles.filter(f => f.category === category);

    renderFiles(filtered);
}

// Load Featured Files
function loadFeaturedFiles() {
    const filesGrid = document.getElementById('filesGrid');
    if (!filesGrid) return;

    // Sort by downloads
    const sorted = [...sampleFiles].sort((a, b) => b.downloads - a.downloads);
    renderFiles(sorted.slice(0, 6));
}

// Render Files
function renderFiles(files) {
    const filesGrid = document.getElementById('filesGrid');
    if (!filesGrid) return;

    if (files.length === 0) {
        filesGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>No files found</p>
            </div>
        `;
        return;
    }

    filesGrid.innerHTML = files.map(file => `
        <div class="file-card animate-fade-in">
            <div class="file-preview ${file.category}">
                <i class="fas fa-${getCategoryIcon(file.category)}"></i>
                <span class="file-badge">${file.category}</span>
            </div>
            <div class="file-content">
                <h3 class="file-title">${file.title}</h3>
                <div class="file-meta">
                    <span><i class="fas fa-download"></i> ${formatNumber(file.downloads)}</span>
                    <span><i class="fas fa-file"></i> ${file.size}</span>
                </div>
                <div class="file-actions">
                    <button class="btn btn-primary btn-sm" onclick="downloadFile(${file.id})">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="shareFile(${file.id})">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Get Category Icon
function getCategoryIcon(category) {
    const icons = {
        games: 'gamepad',
        movies: 'film',
        software: 'laptop-code',
        music: 'music',
        ebooks: 'book-open',
        android: 'android'
    };
    return icons[category] || 'file';
}

// Format Number
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Stats Animation
function initStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.dataset.count);
                animateNumber(target, count);
                observer.unobserve(target);
            }
        });
    }, { threshold: 0.5 });

    statNumbers.forEach(stat => observer.observe(stat));
}

function animateNumber(element, target) {
    const duration = 2000;
    const steps = 60;
    const increment = target / steps;
    let current = 0;

    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = formatNumber(target);
            clearInterval(timer);
        } else {
            element.textContent = formatNumber(Math.floor(current));
        }
    }, duration / steps);
}

// Download Function
function downloadFile(id) {
    const file = sampleFiles.find(f => f.id === id);
    if (file) {
        // Show download modal
        showDownloadModal(file);
    }
}

// Show Download Modal
function showDownloadModal(file) {
    // Remove existing modal
    const existingModal = document.querySelector('.download-modal');
    if (existingModal) existingModal.remove();

    // Create modal
    const modal = document.createElement('div');
    modal.className = 'download-modal';
    modal.innerHTML = `
        <div class="modal-overlay"></div>
        <div class="modal-content">
            <button class="modal-close" onclick="this.closest('.download-modal').remove()">
                <i class="fas fa-times"></i>
            </button>
            <div class="modal-icon">
                <i class="fas fa-${getCategoryIcon(file.category)}"></i>
            </div>
            <h3>${file.title}</h3>
            <p class="file-info">${file.size} • ${file.category.toUpperCase()}</p>
            
            <div class="download-options">
                <button class="download-btn primary" onclick="startDownload(${file.id}, 'direct')">
                    <i class="fas fa-download"></i> Direct Download
                </button>
                <button class="download-btn" onclick="startDownload(${file.id}, 'torrent')">
                    <i class="fas fa-magnet"></i> Torrent
                </button>
            </div>
            
            <div class="download-progress" style="display: none;">
                <div class="progress-bar-container">
                    <div class="progress-fill" id="downloadProgress"></div>
                </div>
                <p class="progress-text" id="progressText">Preparing download...</p>
            </div>
            
            <div class="download-info">
                <p><i class="fas fa-download"></i> ${formatNumber(file.downloads)} downloads</p>
                <p><i class="fas fa-shield-alt"></i> Safe & Verified</p>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    // Add modal styles dynamically
    if (!document.getElementById('modal-styles')) {
        const styles = document.createElement('style');
        styles.id = 'modal-styles';
        styles.textContent = `
            .download-modal {
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                display: flex;
                align-items: center;
                justify-content: center;
            }
            .modal-overlay {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background: rgba(0, 0, 0, 0.8);
                backdrop-filter: blur(5px);
            }
            .modal-content {
                position: relative;
                background: var(--dark-card);
                border: 1px solid var(--dark-border);
                border-radius: var(--radius-xl);
                padding: 2.5rem;
                max-width: 400px;
                width: 90%;
                text-align: center;
                animation: modalPop 0.3s ease;
            }
            @keyframes modalPop {
                from { opacity: 0; transform: scale(0.9); }
                to { opacity: 1; transform: scale(1); }
            }
            .modal-close {
                position: absolute;
                top: 1rem;
                right: 1rem;
                background: none;
                border: none;
                color: var(--text-muted);
                font-size: 1.25rem;
                cursor: pointer;
                padding: 0.5rem;
            }
            .modal-close:hover {
                color: var(--text-primary);
            }
            .modal-icon {
                width: 80px;
                height: 80px;
                background: var(--gradient-1);
                border-radius: 50%;
                display: flex;
                align-items: center;
                justify-content: center;
                margin: 0 auto 1.5rem;
                font-size: 2rem;
            }
            .modal-content h3 {
                font-size: 1.25rem;
                font-weight: 600;
                margin-bottom: 0.5rem;
            }
            .file-info {
                color: var(--text-muted);
                font-size: 0.875rem;
                margin-bottom: 1.5rem;
            }
            .download-options {
                display: flex;
                gap: 0.75rem;
                margin-bottom: 1.5rem;
            }
            .download-btn {
                flex: 1;
                padding: 0.875rem 1rem;
                border: 1px solid var(--dark-border);
                border-radius: var(--radius-lg);
                background: var(--dark-bg);
                color: var(--text-primary);
                font-weight: 500;
                cursor: pointer;
                transition: var(--transition);
                display: flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
            }
            .download-btn:hover {
                border-color: var(--primary-color);
                background: rgba(99, 102, 241, 0.1);
            }
            .download-btn.primary {
                background: var(--gradient-1);
                border: none;
                color: white;
            }
            .download-btn.primary:hover {
                transform: translateY(-2px);
                box-shadow: 0 4px 15px rgba(99, 102, 241, 0.4);
            }
            .download-progress {
                margin-bottom: 1.5rem;
            }
            .progress-bar-container {
                height: 8px;
                background: var(--dark-bg);
                border-radius: 999px;
                overflow: hidden;
                margin-bottom: 0.75rem;
            }
            .progress-fill {
                height: 100%;
                background: var(--gradient-1);
                border-radius: 999px;
                width: 0%;
                transition: width 0.3s ease;
            }
            .progress-text {
                color: var(--text-muted);
                font-size: 0.875rem;
            }
            .download-info {
                display: flex;
                justify-content: center;
                gap: 1.5rem;
                color: var(--text-muted);
                font-size: 0.8125rem;
            }
            .download-info i {
                margin-right: 0.25rem;
            }
        `;
        document.head.appendChild(styles);
    }
}

// Start Download
function startDownload(id, type) {
    const file = sampleFiles.find(f => f.id === id);
    if (!file) return;

    const progressDiv = document.querySelector('.download-progress');
    const progressFill = document.getElementById('downloadProgress');
    const progressText = document.getElementById('progressText');
    const downloadBtns = document.querySelector('.download-options');

    progressDiv.style.display = 'block';
    downloadBtns.style.display = 'none';

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.random() * 15;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            progressFill.style.width = '100%';
            progressText.textContent = 'Download complete!';

            setTimeout(() => {
                // Create and trigger download of a dummy file
                const blob = new Blob(['This is a sample file from SoftColony'], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = file.title.replace(/[^a-z0-9]/gi, '_') + '.txt';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);

                alert(`Download started: ${file.title}\n\nNote: In a real website, this would be your actual file.`);
            }, 500);
        } else {
            progressFill.style.width = progress + '%';
            progressText.textContent = `Downloading... ${Math.floor(progress)}%`;
        }
    }, 150);
}

// Share Function
function shareFile(id) {
    const file = sampleFiles.find(f => f.id === id);
    if (file) {
        if (navigator.share) {
            navigator.share({
                title: file.title,
                text: `Check out ${file.title} on FileVault!`,
                url: window.location.href
            });
        } else {
            // Copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    }
}

// Upload Functionality
function initUpload() {
    const dropzone = document.querySelector('.dropzone');
    const fileInput = document.getElementById('fileInput');
    const fileSelected = document.querySelector('.file-selected');
    const uploadBtn = document.querySelector('.upload-submit');
    const progressBar = document.querySelector('.progress-fill');
    const progressText = document.querySelector('.progress-text');

    if (!dropzone) return;

    // Click to upload
    dropzone.addEventListener('click', () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = '*/*';
        input.onchange = (e) => handleFileSelect(e.target.files[0]);
        input.click();
    });

    // Drag and drop
    dropzone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropzone.classList.add('dragover');
    });

    dropzone.addEventListener('dragleave', () => {
        dropzone.classList.remove('dragover');
    });

    dropzone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropzone.classList.remove('dragover');
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFileSelect(files[0]);
        }
    });

    // Handle file selection
    function handleFileSelect(file) {
        if (!file) return;

        const fileSelectedInfo = document.querySelector('.file-selected');
        const fileName = document.querySelector('.file-selected-name');
        const fileSize = document.querySelector('.file-selected-size');
        const fileRemove = document.querySelector('.file-selected-remove');

        if (fileSelectedInfo) {
            fileSelectedInfo.classList.add('active');
            fileName.textContent = file.name;
            fileSize.textContent = formatFileSize(file.size);

            if (fileRemove) {
                fileRemove.addEventListener('click', () => {
                    fileSelectedInfo.classList.remove('active');
                });
            }
        }
    }

    // Upload form submission
    if (uploadBtn) {
        uploadBtn.addEventListener('click', (e) => {
            e.preventDefault();
            simulateUpload();
        });
    }

    function simulateUpload() {
        const progressContainer = document.querySelector('.upload-progress');
        const progressBar = document.querySelector('.progress-fill');
        const progressText = document.querySelector('.progress-text');

        if (progressContainer) {
            progressContainer.classList.add('active');
            
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 15;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);
                    
                    if (progressText) {
                        progressText.textContent = 'Upload complete! Redirecting...';
                    }
                    
                    setTimeout(() => {
                        alert('File uploaded successfully! In a real application, the file would be uploaded to a server.');
                        progressContainer.classList.remove('active');
                    }, 500);
                }
                
                if (progressBar) {
                    progressBar.style.width = progress + '%';
                }
                
                if (progressText) {
                    progressText.textContent = Math.floor(progress) + '% uploaded';
                }
            }, 200);
        }
    }
}

// Format File Size
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

// Category Page Functionality
function initCategoryPage() {
    const urlParams = new URLSearchParams(window.location.search);
    const category = urlParams.get('type');

    if (category) {
        const categoryTitle = document.querySelector('.category-header h1');
        if (categoryTitle) {
            categoryTitle.textContent = category.charAt(0).toUpperCase() + category.slice(1);
        }

        filterCategoryFiles(category);
    }
}

// Filter Category Files
function filterCategoryFiles(category) {
    const filesGrid = document.getElementById('categoryFiles');
    if (!filesGrid) return;

    const filtered = sampleFiles.filter(f => f.category === category);
    renderCategoryFiles(filtered);
}

// Render Category Files
function renderCategoryFiles(files) {
    const filesGrid = document.getElementById('categoryFiles');
    if (!filesGrid) return;

    if (files.length === 0) {
        filesGrid.innerHTML = `
            <div class="no-results" style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted);">
                <i class="fas fa-folder-open" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>No files in this category yet</p>
            </div>
        `;
        return;
    }

    filesGrid.innerHTML = files.map(file => `
        <div class="file-card animate-fade-in">
            <div class="file-preview ${file.category}">
                <i class="fas fa-${getCategoryIcon(file.category)}"></i>
                <span class="file-badge">${file.category}</span>
            </div>
            <div class="file-content">
                <h3 class="file-title">${file.title}</h3>
                <div class="file-meta">
                    <span><i class="fas fa-download"></i> ${formatNumber(file.downloads)}</span>
                    <span><i class="fas fa-file"></i> ${file.size}</span>
                </div>
                <div class="file-actions">
                    <button class="btn btn-primary btn-sm" onclick="downloadFile(${file.id})">
                        <i class="fas fa-download"></i> Download
                    </button>
                    <button class="btn btn-outline btn-sm" onclick="shareFile(${file.id})">
                        <i class="fas fa-share-alt"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize category page if on category page
if (window.location.pathname.includes('category.html')) {
    document.addEventListener('DOMContentLoaded', initCategoryPage);
}

// Smooth scroll for anchor links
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
