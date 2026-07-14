/**
 * Cookie Consent Banner - Standalone File
 * 
 * INTEGRATION:
 * Add this one line before </body> in your HTML:
 * <script src="cookie-consent.js"></script>
 * 
 * This file is completely self-contained and will NOT modify any existing files.
 */

(function() {
    'use strict';

    const STORAGE_KEY = 'cookie_consent_decision';
    const BANNER_ID = 'cookie-consent-banner';
    
    // Create and inject styles
    function injectStyles() {
        const styleId = 'cookie-consent-styles';
        if (document.getElementById(styleId)) return;
        
        const styles = `
            #cookie-consent-overlay {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.5);
                backdrop-filter: blur(4px);
                z-index: 99998;
                opacity: 1;
                transition: opacity 0.3s ease;
            }
            #cookie-consent-overlay.hiding {
                opacity: 0;
            }
            
            #cookie-consent-banner {
                position: fixed;
                bottom: 0;
                left: 0;
                width: 100%;
                background: #ffffff;
                z-index: 99999;
                box-shadow: 0 -4px 20px rgba(0, 0, 0, 0.15);
                transform: translateY(0);
                transition: transform 0.4s ease, opacity 0.4s ease;
                border-top: 3px solid #164487;
            }
            #cookie-consent-banner.hiding {
                transform: translateY(100%);
                opacity: 0;
            }
            #cookie-consent-banner.hidden {
                display: none;
            }
            
            body.dark-mode #cookie-consent-banner {
                background: #1e293b;
                border-top-color: #87ADD0;
            }
            
            .cookie-consent-container {
                max-width: 1200px;
                margin: 0 auto;
                padding: 20px 24px;
                display: flex;
                flex-direction: column;
                gap: 16px;
            }
            
            .cookie-consent-content {
                display: flex;
                align-items: flex-start;
                gap: 16px;
                flex-wrap: wrap;
            }
            
            .cookie-consent-icon {
                font-size: 32px;
                flex-shrink: 0;
            }
            
            .cookie-consent-text {
                flex: 1;
                min-width: 250px;
            }
            
            .cookie-consent-text h3 {
                font-size: 18px;
                font-weight: 700;
                color: #1f2937;
                margin: 0 0 8px 0;
            }
            body.dark-mode .cookie-consent-text h3 {
                color: #f1f5f9;
            }
            
            .cookie-consent-text p {
                font-size: 14px;
                color: #4b5563;
                margin: 0;
                line-height: 1.6;
            }
            body.dark-mode .cookie-consent-text p {
                color: #cbd5e1;
            }
            
            .cookie-consent-text a {
                color: #164487;
                text-decoration: underline;
            }
            body.dark-mode .cookie-consent-text a {
                color: #87ADD0;
            }
            
            .cookie-consent-buttons {
                display: flex;
                gap: 12px;
                flex-wrap: wrap;
            }
            
            .cookie-consent-btn {
                padding: 14px 32px;
                font-size: 15px;
                font-weight: 600;
                border-radius: 8px;
                cursor: pointer;
                transition: all 0.2s ease;
                min-width: 200px;
                text-align: center;
                font-family: inherit;
            }
            
            .cookie-consent-btn-accept {
                background: #164487;
                color: #ffffff;
                border: 2px solid #164487;
            }
            .cookie-consent-btn-accept:hover {
                background: #1a4a94;
                border-color: #1a4a94;
            }
            
            .cookie-consent-btn-decline {
                background: transparent;
                color: #4b5563;
                border: 2px solid #6b7280;
            }
            .cookie-consent-btn-decline:hover {
                background: #f3f4f6;
                color: #1f2937;
            }
            body.dark-mode .cookie-consent-btn-decline {
                color: #cbd5e1;
                border-color: #94a3b8;
            }
            body.dark-mode .cookie-consent-btn-decline:hover {
                background: #334155;
                color: #f1f5f9;
            }
            
            @media (max-width: 640px) {
                .cookie-consent-buttons {
                    flex-direction: column;
                    width: 100%;
                }
                .cookie-consent-btn {
                    width: 100%;
                    min-width: unset;
                }
                .cookie-consent-content {
                    flex-direction: column;
                    align-items: center;
                    text-align: center;
                }
            }
        `;
        
        const styleEl = document.createElement('style');
        styleEl.id = styleId;
        styleEl.textContent = styles;
        document.head.appendChild(styleEl);
    }
    
    // Create banner HTML
    function createBanner() {
        const existing = document.getElementById(BANNER_ID);
        if (existing) return;
        
        const bannerHTML = `
            <div id="cookie-consent-overlay" role="presentation"></div>
            <div id="${BANNER_ID}" role="dialog" aria-labelledby="cookie-consent-title" aria-describedby="cookie-consent-desc">
                <div class="cookie-consent-container">
                    <div class="cookie-consent-content">
                        <div class="cookie-consent-text">
                            <h3 id="cookie-consent-title">We value your privacy</h3>
                            <p id="cookie-consent-desc">
                                We use cookies to enhance your browsing experience and analyze site traffic. 
                                By clicking "Accept All", you consent to our use of cookies. 
                                <a href="/privacy-policy">Learn more</a>
                            </p>
                        </div>
                    </div>
                    <div class="cookie-consent-buttons">
                        <button type="button" class="cookie-consent-btn cookie-consent-btn-accept" id="cookie-btn-accept">
                            Accept All Cookies
                        </button>
                        <button type="button" class="cookie-consent-btn cookie-consent-btn-decline" id="cookie-btn-decline">
                            Decline Non-Essential
                        </button>
                    </div>
                </div>
            </div>
        `;
        
        document.body.insertAdjacentHTML('beforeend', bannerHTML);
    }
    
    // Get stored decision
    function getStoredDecision() {
        try {
            const stored = localStorage.getItem(STORAGE_KEY);
            return stored ? JSON.parse(stored) : null;
        } catch (e) {
            return null;
        }
    }
    
    // Save decision
    function saveDecision(decision) {
        const data = {
            decision: decision,
            timestamp: new Date().toISOString()
        };
        localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }
    
    // Show banner with animation
    function showBanner() {
        const overlay = document.getElementById('cookie-consent-overlay');
        const banner = document.getElementById(BANNER_ID);
        if (overlay) overlay.classList.remove('hiding');
        if (banner) banner.classList.remove('hidden', 'hiding');
        document.body.style.overflow = 'hidden';
    }
    
    // Hide banner with animation
    function hideBanner(callback) {
        const overlay = document.getElementById('cookie-consent-overlay');
        const banner = document.getElementById(BANNER_ID);
        
        if (overlay) overlay.classList.add('hiding');
        if (banner) banner.classList.add('hiding');
        
        setTimeout(() => {
            if (overlay) overlay.classList.add('hidden');
            if (banner) banner.classList.add('hidden');
            document.body.style.overflow = '';
            if (callback) callback();
        }, 400);
    }
    
    // Handle accept
    function handleAccept() {
        saveDecision('accepted');
        hideBanner(() => {
            document.dispatchEvent(new CustomEvent('cookieConsent', {
                detail: { decision: 'accepted' }
            }));
        });
    }
    
    // Handle decline
    function handleDecline() {
        saveDecision('declined');
        hideBanner(() => {
            document.dispatchEvent(new CustomEvent('cookieConsent', {
                detail: { decision: 'declined' }
            }));
        });
    }
    
    // Handle escape key
    function handleKeydown(e) {
        if (e.key === 'Escape') {
            const banner = document.getElementById(BANNER_ID);
            if (banner && !banner.classList.contains('hidden')) {
                handleDecline();
            }
        }
    }
    
    // Initialize
    function init() {
        // Check if already decided
        const existing = getStoredDecision();
        if (existing) {
            // Dispatch event but don't show banner
            setTimeout(() => {
                document.dispatchEvent(new CustomEvent('cookieConsent', {
                    detail: { decision: existing.decision }
                }));
            }, 100);
            return;
        }
        
        // Inject styles and create banner
        injectStyles();
        createBanner();
        
        // Attach event listeners
        const acceptBtn = document.getElementById('cookie-btn-accept');
        const declineBtn = document.getElementById('cookie-btn-decline');
        
        if (acceptBtn) {
            acceptBtn.addEventListener('click', handleAccept);
        }
        
        if (declineBtn) {
            declineBtn.addEventListener('click', handleDecline);
        }
        
        // Escape key listener
        document.addEventListener('keydown', handleKeydown);
        
        // Show banner after small delay
        setTimeout(showBanner, 100);
    }
    
    // Run on DOM ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();