let scriptId = '';
let isScriptWorking = true;
let currentLang = 'en';

async function loadScriptPath() {
    // 直接设置为工作状态
    scriptId = '903ad77305044abd8df04979a8c7f6d6';
    isScriptWorking = true;
    updateScriptStatus(true);
    updateScriptCode(scriptId);
}

function updateScriptStatus(working) {
    const statusEl = document.getElementById('script-status');
    const statusText = statusEl.querySelector('.status-text');
    
    if (working) {
        statusEl.classList.remove('not-working');
        statusEl.classList.add('working');
        statusText.textContent = currentLang === 'en' ? 'Working' : '运行中';
    } else {
        statusEl.classList.remove('working');
        statusEl.classList.add('not-working');
        statusText.textContent = currentLang === 'en' ? 'Not Working' : '未运行';
    }
}

function updateScriptCode(id) {
    const codeEl = document.getElementById('script-code');
    codeEl.innerHTML = `<code><span class="comment">-- Scripts-Mode | Roblox Doors</span>\n<span class="function">loadstring</span>(game:<span class="function">HttpGet</span>(<span class="string">"https://illunox.qzz.io/api/scripts/903ad77305044abd8df04979a8c7f6d6"</span>))()</code>`;
}

function showReleaseNotice() {
    const noticeEl = document.getElementById('script-notice');
    noticeEl.style.display = 'flex';
}

function getScriptContent() {
    if (isScriptWorking && scriptId) {
        return `loadstring(game:HttpGet("https://illunox.qzz.io/api/scripts/903ad77305044abd8df04979a8c7f6d6"))()`;
    } else {
        return currentLang === 'en' 
            ? `-- Scripts-Mode | Roblox Doors\n-- Release Soon\n-- Stay tuned for updates!`
            : `-- Scripts-Mode | Roblox Doors\n-- 即将发布\n-- 敬请期待！`;
    }
}

function copyScript() {
    const scriptContent = getScriptContent();
    
    navigator.clipboard.writeText(scriptContent).then(() => {
        const message = currentLang === 'en' 
            ? '✓ Script copied to clipboard!' 
            : '✓ 脚本已复制到剪贴板！';
        showToast(message, 'success');
        
        const btn = document.getElementById('copy-btn');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = `
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
            ${currentLang === 'en' ? 'Copied!' : '已复制!'}
        `;
        btn.classList.add('copied');
        
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.classList.remove('copied');
        }, 2000);
    }).catch(err => {
        console.error('Copy failed:', err);
        const message = currentLang === 'en' 
            ? '✗ Failed to copy script' 
            : '✗ 复制失败';
        showToast(message, 'error');
    });
}

function toggleLanguage() {
    currentLang = currentLang === 'en' ? 'zh' : 'en';
    
    const langDisplay = document.getElementById('current-lang');
    langDisplay.textContent = currentLang.toUpperCase();
    
    document.documentElement.lang = currentLang;
    
    document.querySelectorAll('[data-en][data-zh]').forEach(el => {
        el.textContent = currentLang === 'en' ? el.dataset.en : el.dataset.zh;
    });
    
    updateScriptStatus(isScriptWorking);
    
    const langMessage = currentLang === 'en' ? 'Switched to English' : '已切换到中文';
    showToast(langMessage, 'success');
    
    localStorage.setItem('scripts-mode-lang', currentLang);
}

function loadSavedLanguage() {
    const savedLang = localStorage.getItem('scripts-mode-lang');
    if (savedLang && (savedLang === 'en' || savedLang === 'zh')) {
        currentLang = savedLang;
        document.getElementById('current-lang').textContent = currentLang.toUpperCase();
        document.documentElement.lang = currentLang;
        
        document.querySelectorAll('[data-en][data-zh]').forEach(el => {
            el.textContent = currentLang === 'en' ? el.dataset.en : el.dataset.zh;
        });
    }
}

function showToast(message, type = 'success') {
    const toast = document.getElementById('toast');
    toast.textContent = message;
    toast.className = `toast ${type} show`;
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

document.addEventListener('DOMContentLoaded', function() {
    loadSavedLanguage();
    loadScriptPath();

    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    const sections = document.querySelectorAll('section[id]');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });

    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    document.querySelectorAll('.introduce-card, .requirements-container, .script-container').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    console.log('%c Scripts-Mode ', 'background: #00d9ff; color: #0a0a0b; font-size: 20px; font-weight: bold; padding: 10px 20px; border-radius: 5px;');
    console.log('%c Roblox Doors Mode Extension ', 'color: #71717a; font-size: 14px;');
});