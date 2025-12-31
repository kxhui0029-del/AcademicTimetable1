/**
 * Page Transition Effects
 * Handles smooth transitions between pages
 */

// Apply page exit animation before navigating
function smoothNavigate(url) {
    document.body.classList.add('page-exit');
    setTimeout(() => {
        window.location.href = url;
    }, 400);
}

// Add smooth navigation to all internal links
document.addEventListener('DOMContentLoaded', () => {
    // Get all links
    const links = document.querySelectorAll('a[href^="/"], a[href^="./"], a[href^="../"], a[href^="pages/"]');

    links.forEach(link => {
        link.addEventListener('click', (e) => {
            // Skip if opening in new tab
            if (e.ctrlKey || e.metaKey || link.target === '_blank') {
                return;
            }

            const href = link.getAttribute('href');

            // Skip external links and anchors
            if (!href || href.startsWith('#') || href.startsWith('http')) {
                return;
            }

            e.preventDefault();
            smoothNavigate(href);
        });
    });
});

// Add intersection observer for scroll animations
const observeElements = () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, {
        threshold: 0.1
    });

    // Observe cards and tables
    document.querySelectorAll('.card, .stat-card, table').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
};

// Call on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observeElements);
} else {
    observeElements();
}

// Counter animation for stat numbers
function animateValue(element, start, end, duration) {
    let current = start;
    const range = end - start;
    const increment = range / (duration / 16);

    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current);
    }, 16);
}

// Animate stat numbers on page load
document.addEventListener('DOMContentLoaded', () => {
    const statNumbers = document.querySelectorAll('.stat-number');

    statNumbers.forEach(stat => {
        const finalValue = parseInt(stat.textContent);
        stat.textContent = '0';

        // Start animation after a short delay
        setTimeout(() => {
            animateValue(stat, 0, finalValue, 1500);
        }, 300);
    });
});

// Add ripple effect to buttons
document.addEventListener('click', function (e) {
    const button = e.target.closest('.btn, .btn-primary, .btn-secondary');
    if (!button) return;

    const ripple = document.createElement('span');
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    ripple.style.width = ripple.style.height = size + 'px';
    ripple.style.left = x + 'px';
    ripple.style.top = y + 'px';
    ripple.classList.add('ripple');

    button.appendChild(ripple);

    setTimeout(() => ripple.remove(), 600);
});

// Add loading state for async operations
function showLoading(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-spinner';
    spinner.id = 'loadingSpinner';
    container.appendChild(spinner);
}

function hideLoading() {
    const spinner = document.getElementById('loadingSpinner');
    if (spinner) {
        spinner.remove();
    }
}

// Export functions for use in other scripts
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        smoothNavigate,
        showLoading,
        hideLoading,
        animateValue
    };
}
