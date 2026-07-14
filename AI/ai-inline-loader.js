/**
 * MTC AI Assistant - Inline Version
 * ==================================
 * Copy this entire script and paste before </body> on any page
 * This is a self-contained version with all CSS/HTML/JS inline
 */
(function() {
    if (document.getElementById('_mtc_chat_')) return;

    var css = document.createElement('style');
    css.id = '_mtc_chat_';
    css.textContent = `
        .mtc-chat-button {
            position: fixed;
            bottom: 20px;
            right: 20px;
            width: 56px;
            height: 56px;
            background: linear-gradient(145deg, #164487, #87ADD0);
            border-radius: 50%;
            box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s cubic-bezier(0.2, 0.9, 0.4, 1.1);
            z-index: 999999;
            border: 2px solid rgba(255, 255, 255, 0.2);
        }
        .mtc-chat-button::before {
            content: '';
            position: absolute;
            top: -4px;
            left: -4px;
            right: -4px;
            bottom: -4px;
            border-radius: 50%;
            background: rgba(15, 59, 79, 0.3);
            animation: softPulse 2s infinite;
            z-index: -1;
        }
        @keyframes softPulse {
            0% { transform: scale(1); opacity: 0.5; }
            70% { transform: scale(1.1); opacity: 0; }
            100% { transform: scale(1); opacity: 0; }
        }
        .mtc-chat-button:hover { transform: scale(1.05); background: linear-gradient(145deg, #164487, #164487); }
        .mtc-chat-button svg { width: 34px; height: 34px; fill: white; stroke-width: 1.5; }
        .mtc-chat-popup {
            position: fixed;
            bottom: 85px;
            right: 20px;
            background: linear-gradient(135deg, #0f3b4f, #1a5f7a);
            color: white;
            padding: 10px 14px;
            border-radius: 12px;
            box-shadow: 0 6px 24px rgba(0, 0, 0, 0.2);
            cursor: pointer;
            z-index: 100000;
            display: none;
            align-items: center;
            gap: 10px;
            max-width: 220px;
            animation: mtcSlideIn 0.4s ease-out, mtcFade 2s ease-in-out infinite 0.5s;
            border: 1px solid rgba(255, 255, 255, 0.1);
        }
        .mtc-chat-popup.show { display: flex; }
        .mtc-chat-popup:hover { animation: none !important; opacity: 0.85; }
        .mtc-chat-popup::before {
            content: '';
            position: absolute;
            bottom: -6px;
            right: 26px;
            width: 0;
            height: 0;
            border-left: 6px solid transparent;
            border-right: 6px solid transparent;
            border-top: 7px solid #1a5f7a;
        }
        @keyframes mtcSlideIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        @keyframes mtcFade { 0%, 100% { opacity: 1; } 50% { opacity: 0.6; } }
        .mtc-popup-badge {
            position: absolute;
            top: -3px;
            right: -3px;
            width: 10px;
            height: 10px;
            background: #ef4444;
            border-radius: 50%;
            animation: mtcBadgeBounce 1.5s ease infinite;
        }
        @keyframes mtcBadgeBounce { 0%, 100% { transform: scale(1); } 50% { transform: scale(1.3); } }
        .mtc-popup-icon { width: 32px; height: 32px; background: rgba(255,255,255,0.15); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .mtc-popup-icon svg { width: 16px; height: 16px; fill: white; }
        .mtc-popup-content { flex: 1; }
        .mtc-popup-title { font-weight: 600; font-size: 0.8rem; margin-bottom: 1px; }
        .mtc-popup-text { font-size: 0.65rem; opacity: 0.85; line-height: 1.3; }
        .mtc-popup-close {
            position: absolute;
            top: -5px;
            right: -5px;
            width: 18px;
            height: 18px;
            background: #ef4444;
            border: none;
            border-radius: 50%;
            color: white;
            font-size: 9px;
            cursor: pointer;
            display: flex;
            align-items: center;
            justify-content: center;
            opacity: 0;
            transition: opacity 0.2s;
        }
        .mtc-chat-popup:hover .mtc-popup-close { opacity: 1; }
        .mtc-inactivity-popup {
            position: fixed;
            bottom: 90px;
            right: 20px;
            background: white;
            border-radius: 16px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.2);
            padding: 12px 14px;
            z-index: 100002;
            max-width: 260px;
            display: none;
            animation: mtcInactivityPop 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
            border: 1px solid #e2e8f0;
        }
        .mtc-inactivity-popup.show { display: block; }
        .mtc-inactivity-popup::before {
            content: '';
            position: absolute;
            bottom: -8px;
            right: 28px;
            width: 0;
            height: 0;
            border-left: 8px solid transparent;
            border-right: 8px solid transparent;
            border-top: 10px solid white;
            filter: drop-shadow(0 2px 2px rgba(0, 0, 0, 0.1));
        }
        @keyframes mtcInactivityPop { 0% { opacity: 0; transform: scale(0.8) translateY(10px); } 100% { opacity: 1; transform: scale(1) translateY(0); } }
        .mtc-inactivity-content { display: flex; align-items: center; gap: 10px; }
        .mtc-inactivity-avatar { width: 36px; height: 36px; background: linear-gradient(135deg, #0f3b4f, #1a5f7a); border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .mtc-inactivity-avatar svg { width: 18px; height: 18px; fill: white; }
        .mtc-inactivity-text { flex: 1; }
        .mtc-inactivity-title { font-weight: 600; font-size: 0.8rem; color: #0f3b4f; margin-bottom: 2px; }
        .mtc-inactivity-message { font-size: 0.7rem; color: #64748b; line-height: 1.3; }
        .mtc-inactivity-time { font-size: 0.6rem; color: #94a3b8; margin-top: 4px; }
        .mtc-chat-widget {
            position: fixed;
            bottom: 85px;
            right: 20px;
            width: 340px;
            max-width: calc(100vw - 40px);
            height: 500px;
            max-height: calc(100vh - 130px);
            background: #ffffff;
            border-radius: 18px;
            box-shadow: 0 20px 40px -12px rgba(0, 0, 0, 0.3);
            display: flex;
            flex-direction: column;
            overflow: hidden;
            z-index: 100001;
            animation: slideUp 0.2s ease-out;
            border: 1px solid rgba(0, 0, 0, 0.08);
        }
        @keyframes slideUp { from { opacity: 0; transform: translateY(30px); } to { opacity: 1; transform: translateY(0); } }
        .mtc-chat-widget.closed { display: none; }
        .chat-header { background: linear-gradient(135deg, #0f3b4f, #1a5f7a); padding: 0.75rem 1rem; color: white; display: flex; align-items: center; justify-content: space-between; }
        .chat-header h3 { font-weight: 600; font-size: 0.95rem; display: flex; align-items: center; gap: 6px; }
        .status-dot { width: 8px; height: 8px; background: #2ecc71; border-radius: 50%; display: inline-block; animation: statusPulse 1.5s infinite; }
        @keyframes statusPulse { 0% { opacity: 0.4; transform: scale(0.8); } 100% { opacity: 1; transform: scale(1); } }
        .close-chat { background: rgba(255,255,255,0.2); border: none; width: 24px; height: 24px; border-radius: 50%; color: white; font-size: 14px; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; }
        .close-chat:hover { background: rgba(255,255,255,0.35); }
        .chat-messages { flex: 1; overflow-y: auto; padding: 0.75rem; background: #f9fafc; display: flex; flex-direction: column; gap: 10px; }
        .message { max-width: 85%; font-size: 0.85rem; line-height: 1.4; animation: fadeSlide 0.2s ease; }
        @keyframes fadeSlide { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
        .user-msg { align-self: flex-end; background: #0f3b4f; color: white; border-radius: 1.2rem 1.2rem 0.2rem 1.2rem; padding: 0.6rem 1rem; }
        .ai-msg { align-self: flex-start; background: #ffffff; color: #1e2a32; border-radius: 1rem 1rem 1rem 0.2rem; padding: 0.6rem 0.85rem; border: 1px solid #e2e8f0; line-height: 1.5; }
        .ai-msg p { margin: 0 0 8px 0; }
        .ai-msg p:last-child { margin-bottom: 0; }
        .ai-msg strong { font-weight: 600; color: #0f3b4f; }
        .ai-msg em { font-style: italic; color: #4a5568; }
        .ai-msg ul, .ai-msg ol { margin: 6px 0; padding-left: 16px; }
        .ai-msg ul li { list-style-type: disc; }
        .ai-msg ol li { list-style-type: decimal; }
        .typing-indicator { display: flex; gap: 5px; align-items: center; padding: 0.5rem 0.9rem; background: #ffffff; width: fit-content; border-radius: 1.5rem; border: 1px solid #e2e8f0; }
        .typing-indicator span { width: 8px; height: 8px; background: #94a3b8; border-radius: 50%; display: inline-block; animation: bounce 1.2s infinite ease-in-out; }
        .typing-indicator span:nth-child(2) { animation-delay: 0.2s; }
        .typing-indicator span:nth-child(3) { animation-delay: 0.4s; }
        @keyframes bounce { 0%, 60%, 100% { transform: translateY(0); } 30% { transform: translateY(-5px); } }
        .suggestions-container { background: #ffffff; border-top: 1px solid #ecf3f9; border-bottom: 1px solid #ecf3f9; }
        .suggestions-header { padding: 0.5rem 0.75rem; background: #f8fafd; cursor: pointer; display: flex; align-items: center; justify-content: space-between; user-select: none; }
        .suggestions-header:hover { background: #f1f5f9; }
        .suggestions-header span { font-size: 0.7rem; font-weight: 600; color: #1f5068; display: flex; align-items: center; gap: 6px; }
        .toggle-icon { font-size: 1rem; transition: transform 0.3s ease; color: #1f5068; }
        .toggle-icon.collapsed { transform: rotate(-90deg); }
        .suggestions-content { max-height: 120px; overflow-y: auto; transition: max-height 0.3s ease-out; background: #ffffff; }
        .suggestions-content.collapsed { max-height: 0; overflow: hidden; padding: 0; }
        .suggestion-strip { padding: 0.5rem 0.75rem; display: flex; flex-wrap: wrap; gap: 6px; }
        .suggestion-chip { background: #eff3f8; padding: 4px 10px; border-radius: 20px; font-size: 0.7rem; font-weight: 500; color: #1f5068; cursor: pointer; transition: all 0.2s; }
        .suggestion-chip:hover { background: #e2eaf1; transform: translateY(-1px); }
        .suggestion-category { margin-bottom: 8px; }
        .suggestion-category-title { font-size: 0.65rem; font-weight: 600; color: #64748b; margin-bottom: 6px; text-transform: uppercase; }
        .suggestion-category-chips { display: flex; flex-wrap: wrap; gap: 6px; }
        .input-area { border-top: 1px solid #edf2f7; padding: 0.6rem 0.75rem; background: white; display: flex; gap: 8px; align-items: center; }
        .input-area input { flex: 1; padding: 0.5rem 0.85rem; border: 1px solid #cbd5e1; border-radius: 1.5rem; font-size: 0.8rem; outline: none; }
        .input-area input:focus { border-color: #2c7da0; box-shadow: 0 0 0 2px rgba(44,125,160,0.2); }
        .input-area button { background: #0f3b4f; border: none; color: white; width: 34px; height: 34px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; transition: 0.2s; font-size: 14px; }
        .input-area button:disabled { background: #b9cad5; cursor: not-allowed; }
        .footer-note { font-size: 0.55rem; text-align: center; padding: 5px; background: #fafcff; color: #7f8c9a; border-top: 1px solid #f0f2f5; }
        @media (max-width: 500px) { .mtc-chat-widget { width: calc(100vw - 20px); right: 10px; bottom: 75px; height: 450px; border-radius: 16px; } .mtc-chat-button { width: 50px; height: 50px; right: 15px; bottom: 15px; } .suggestion-chip { font-size: 0.7rem; padding: 5px 10px; } }
        body.dark-mode .mtc-chat-widget { background: #1e293b; border-color: #334155; }
        body.dark-mode .chat-header { background: linear-gradient(135deg, #0f172a, #1e293b); }
        body.dark-mode .chat-messages { background: #0f172a; }
        body.dark-mode .ai-msg { background: #334155; color: #f1f5f9; border-color: #475569; }
        body.dark-mode .ai-msg strong { color: #60a5fa; }
        body.dark-mode .user-msg { background: #164487; }
        body.dark-mode .suggestions-container { background: #1e293b; border-color: #334155; }
        body.dark-mode .suggestion-chip { background: #334155; color: #e2e8f0; }
        body.dark-mode .suggestion-chip:hover { background: #475569; }
        body.dark-mode .input-area { background: #1e293b; border-color: #334155; }
        body.dark-mode .input-area input { background: #0f172a; border-color: #475569; color: #f1f5f9; }
        body.dark-mode .footer-note { background: #0f172a; color: #64748b; }
    `;
    document.head.appendChild(css);

    var html = `
    <div class="mtc-chat-popup" id="chatPopup">
        <div class="mtc-popup-badge"></div>
        <div class="mtc-popup-icon">
            <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/><path d="M0 0h24v24H0z" fill="none"/></svg>
        </div>
        <div class="mtc-popup-content">
            <div class="mtc-popup-title">Chat with Maria!</div>
            <div class="mtc-popup-text">I can help you with product inquiries, branch locations, and more.</div>
        </div>
        <button class="mtc-popup-close" id="popupCloseBtn">✕</button>
    </div>
    <div class="mtc-inactivity-popup" id="inactivityPopup">
        <div class="mtc-inactivity-content">
            <div class="mtc-inactivity-avatar">
                <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/><path d="M0 0h24v24H0z" fill="none"/></svg>
            </div>
            <div class="mtc-inactivity-text">
                <div class="mtc-inactivity-title">Maria from MTC</div>
                <div class="mtc-inactivity-message">Are you still there? Need any help with MTC products or services?</div>
                <div class="mtc-inactivity-time">Just now</div>
            </div>
        </div>
    </div>
    <div class="mtc-chat-button" id="chatLauncher">
        <svg viewBox="0 0 24 24"><path d="M20 2H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h4l4 4 4-4h4c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z" fill="white"/><path d="M0 0h24v24H0z" fill="none"/></svg>
    </div>
    <div class="mtc-chat-widget closed" id="chatWidget">
        <div class="chat-header">
            <h3><span class="status-dot"></span> Maria from MTC</h3>
            <button class="close-chat" id="closeChatBtn">✕</button>
        </div>
        <div class="chat-messages" id="chatMessages"></div>
        <div class="suggestions-container">
            <div class="suggestions-header" id="suggestionsHeader">
                <span>Suggested Queries</span>
                <span class="toggle-icon" id="toggleIcon">▼</span>
            </div>
            <div class="suggestions-content" id="suggestionsContent">
                <div class="suggestion-strip" id="suggestionStrip"></div>
            </div>
        </div>
        <div class="input-area">
            <input type="text" id="userInput" placeholder="Ask about MTC products, branches, or equipment..." autocomplete="off">
            <button id="sendBtn">➤</button>
        </div>
        <div class="footer-note">Maria | MTC Senior Consultant | Partner for Better Vision</div>
    </div>
    `;

    var container = document.createElement('div');
    container.innerHTML = html;
    while (container.firstChild) document.body.appendChild(container.firstChild);

    var KB = {
        company: { name: "MTC (Maria Theresa Commercial, Inc.)", full_name: "MTC Opto-Medicine, Inc.", founded: 1969, experience: "Over 55 years in healthcare business.", vision: "To be the Reliable Partner in the Eyecare and Healthcare Industry.", mission: "Mission: To Our Customers\nWe shall provide them with excellent products and services at all time.\n\nTo Our Employees\nWe shall provide opportunities for our employees to develop themselves.\n\nTo Our Business Partners\nWe shall develop strong and long-lasting relationships.", contact: { hotline: "(02) 8123 4567", email: "info@mtcph.com", website: "https://mtcph.com" }, branches: "17 laboratory branches strategically located nationwide." },
        main_office: { name: "MTC Opto-Medicine, Inc. Main Office", address: "OHI Bldg., 179 Yakal St., San Antonio Village, Makati City, Philippines 1203", telephone: "+632.8813 1351, 53 and 55", email: "info@mtcph.com", website: "www.mtcfph.com" },
        about: "MTC has been in the healthcare business since 1969.",
        branches_list: [
            { region: "Metro Manila (Main Office)", address: "OHI Bldg., 179 Yakal St., San Antonio Village, Makati City", phone: "+632.8813 1351, 53 and 55" },
            { region: "Cebu", address: "Cebu City", phone: "(032) 345 6789" },
            { region: "Davao", address: "Davao City", phone: "(082) 234 5678" },
            { region: "Iloilo", address: "Iloilo City", phone: "(033) 456 7890" },
            { region: "Baguio", address: "Baguio City", phone: "(074) 442 1234" },
            { region: "Cagayan de Oro", address: "CDO", phone: "(088) 856 4321" },
            { region: "Batangas", address: "Batangas City", phone: "(043) 702 1122" },
            { region: "Pampanga", address: "San Fernando, Pampanga", phone: "(045) 963 2580" },
            { region: "Laguna", address: "Calamba, Laguna", phone: "(049) 502 3311" },
            { region: "Naga", address: "Naga City", phone: "(054) 881 2244" },
            { region: "Tacloban", address: "Tacloban City", phone: "(053) 523 9988" },
            { region: "Zamboanga", address: "Zamboanga City", phone: "(062) 955 1432" }
        ],
        partners: ["HEIDELBERG ENGINEERING", "PENTAX", "CHAMMED", "KAPS", "OUMAN", "ELLEX", "HUVITZ", "KEELER"],
        product_categories: {
            ophthalmology_equipment: { title: "Ophthalmology Equipment", items: ["Diagnostic Equipment", "Posterior/Anterior Imaging", "Diagnostic Ultrasound", "Slit Lamps", "YAG/SLT Lasers", "Retina Lasers", "Surgical Microscopes", "Surgical Equipment", "Autorefractors", "Perimeters", "Tonometers", "Loupes/Ophthalmoscope", "Lenses"] },
            optical_instruments: { title: "Optical Instruments", items: ["Autorefractors", "Slit Lamps", "Perimeters", "Tonometers", "Loupes/Ophthalmoscope", "Refraction", "Edging Center"] },
            ophthalmic_lenses: { title: "Ophthalmic Lenses & Eyewear", items: ["Progressive Lenses", "Anti-radiation Blue Cut", "Photochromic Lenses", "Polarized Sunglasses", "Kids Eyewear"] },
            ent_instruments: { title: "ENT Instruments", items: ["PENTAX Flexible Endoscopes", "CHAMMED Treatment Units", "KAPS Surgical Microscopes", "OUMAN Rigid Endoscopes"] },
            hospital_equipment: { title: "Hospital Equipment", items: ["Flexible Microscope", "OR Lamps", "Vein Detector", "Anesthesia Machine", "Hospital Beds", "Blood Gas Analyzer", "Operating Tables"] }
        },
        services: { tech_support: "24/7 technical support", demo_request: "On-site demonstrations available", training: "Clinical training available", branches: "17 branches across the Philippines" }
    };

    var chatWidget = document.getElementById('chatWidget');
    var launcher = document.getElementById('chatLauncher');
    var chatMessages = document.getElementById('chatMessages');
    var userInput = document.getElementById('userInput');
    var sendBtn = document.getElementById('sendBtn');
    var chatPopup = document.getElementById('chatPopup');
    var popupCloseBtn = document.getElementById('popupCloseBtn');
    var inactivityPopup = document.getElementById('inactivityPopup');
    var isProcessing = false;
    var hasWelcomeMessage = false;

    var CONVERSATION_KEY = 'mtc_chat_conversation';
    var conversationHistory = JSON.parse(sessionStorage.getItem(CONVERSATION_KEY) || '[]');

    function saveConversation() {
        var messages = [];
        var msgs = chatMessages.querySelectorAll('.message');
        msgs.forEach(function(msg) { messages.push({ type: msg.classList.contains('user-msg') ? 'user' : 'ai', text: msg.textContent, html: msg.innerHTML }); });
        sessionStorage.setItem(CONVERSATION_KEY, JSON.stringify(messages));
    }

    function loadConversation() {
        if (conversationHistory.length > 0) {
            chatMessages.innerHTML = '';
            conversationHistory.forEach(function(msg) {
                var div = document.createElement('div');
                div.className = 'message ' + (msg.type === 'user' ? 'user-msg' : 'ai-msg');
                div.innerHTML = msg.html || msg.text;
                chatMessages.appendChild(div);
            });
            hasWelcomeMessage = true;
        }
    }

    loadConversation();

    var inactivityTimer = null;
    var inactivityShown = false;
    var INACTIVITY_TIME = 5 * 60 * 1000;

    function resetInactivityTimer() {
        inactivityShown = false;
        inactivityPopup.classList.remove('show');
        clearTimeout(inactivityTimer);
        if (conversationHistory.length > 0) { inactivityTimer = setTimeout(showInactivityNotification, INACTIVITY_TIME); }
    }

    function showInactivityNotification() {
        if (inactivityShown || !chatWidget.classList.contains('closed')) return;
        inactivityShown = true;
        inactivityPopup.classList.add('show');
    }

    function hideInactivityNotification() { inactivityPopup.classList.remove('show'); }

    if (conversationHistory.length > 0) { resetInactivityTimer(); }

    ['click', 'mousemove', 'keypress', 'scroll', 'touchstart'].forEach(function(event) {
        document.addEventListener(event, resetInactivityTimer, { passive: true });
    });

    inactivityPopup.addEventListener('click', function() {
        hideInactivityNotification();
        chatWidget.classList.remove('closed');
        if (conversationHistory.length === 0) {
            chatMessages.innerHTML = '<div class="message ai-msg">Good day! I\'m Maria, your Senior Consultant at MTC. I\'d be happy to help you with any questions about our Optical, Ophthalmology, ENT, or Hospital Care products and services. What can I assist you with today?</div>';
            hasWelcomeMessage = true;
            saveConversation();
        }
        userInput.focus();
    });

    var isSuggestionsOpen = localStorage.getItem('mtc_suggestions_open') !== 'false';
    var suggestionsHeader = document.getElementById('suggestionsHeader');
    var suggestionsContent = document.getElementById('suggestionsContent');
    var toggleIcon = document.getElementById('toggleIcon');

    function toggleSuggestions() {
        isSuggestionsOpen = !isSuggestionsOpen;
        suggestionsContent.classList.toggle('collapsed', !isSuggestionsOpen);
        toggleIcon.classList.toggle('collapsed', !isSuggestionsOpen);
        localStorage.setItem('mtc_suggestions_open', isSuggestionsOpen);
    }
    suggestionsHeader.addEventListener('click', toggleSuggestions);
    if (!isSuggestionsOpen) {
        suggestionsContent.classList.add('collapsed');
        toggleIcon.classList.add('collapsed');
    }

    function checkPopupShown() { return sessionStorage.getItem('mtc_popup_shown') === 'true' || localStorage.getItem('mtc_chat_open') === 'true'; }
    function markPopupShown() { sessionStorage.setItem('mtc_popup_shown', 'true'); }

    setTimeout(function() {
        if (!checkPopupShown() && chatWidget.classList.contains('closed') && !localStorage.getItem('mtc_chat_open')) {
            chatPopup.style.display = 'flex';
        }
    }, 3000);

    chatPopup.addEventListener('click', function(e) {
        if (e.target !== popupCloseBtn) {
            markPopupShown();
            chatPopup.style.display = 'none';
            chatWidget.classList.remove('closed');
            localStorage.setItem('mtc_chat_open', 'true');
            if (!hasWelcomeMessage) {
                chatMessages.innerHTML = '<div class="message ai-msg">Good day! I\'m Maria, your Senior Consultant at MTC. I\'d be happy to help you with any questions about our Optical, Ophthalmology, ENT, Hospital Care products and services. What can I assist you with today?</div>';
                hasWelcomeMessage = true;
                saveConversation();
            }
        }
    });

    popupCloseBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        markPopupShown();
        chatPopup.style.display = 'none';
    });

    launcher.addEventListener('click', function() {
        var isClosed = chatWidget.classList.contains('closed');
        chatWidget.classList.toggle('closed');
        localStorage.setItem('mtc_chat_open', !isClosed);
        if (isClosed) {
            markPopupShown();
            chatPopup.style.display = 'none';
        }
        if (isClosed && !hasWelcomeMessage) {
            chatMessages.innerHTML = '<div class="message ai-msg">Good day! I\'m Maria, your Senior Consultant at MTC. I\'d be happy to help you with any questions about our Optical, Ophthalmology, ENT, Hospital Care products and services. What can I assist you with today?</div>';
            hasWelcomeMessage = true;
            saveConversation();
        }
    });

    document.getElementById('closeChatBtn').addEventListener('click', function() {
        chatWidget.classList.add('closed');
        localStorage.setItem('mtc_chat_open', 'false');
    });

    document.addEventListener('click', function(e) {
        var isChatOpen = !chatWidget.classList.contains('closed');
        var isClickInsideWidget = chatWidget.contains(e.target);
        var isClickOnLauncher = launcher.contains(e.target);
        if (isChatOpen && !isClickInsideWidget && !isClickOnLauncher) {
            chatWidget.classList.add('closed');
        }
    });

    function buildSuggestions() {
        var cats = [
            { title: "Products", queries: ["Ophthalmology Equipment", "ENT Instruments", "Optical Instruments"] },
            { title: "Company", queries: ["MTC Branches", "Main Office", "Brand Partners"] },
            { title: "Support", queries: ["Request a Demo", "Technical Support", "Contact MTC"] }
        ];
        document.getElementById('suggestionStrip').innerHTML = cats.map(function(cat) {
            return '<div class="suggestion-category"><div class="suggestion-category-title">' + cat.title + '</div><div class="suggestion-category-chips">' + cat.queries.map(function(q) { return '<span class="suggestion-chip" onclick="document.getElementById(\'userInput\').value=\'' + q + '\';handleSend()">💡 ' + q + '</span>'; }).join('') + '</div></div>';
        }).join('');
    }

    function formatAIResponse(text) {
        if (!text) return '';
        var formatted = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
        formatted = formatted.replace(/\*(.*?)\*/g, '<em>$1</em>');
        formatted = formatted.replace(/^(\d+)\.\s(.+)$/gm, '<p><strong>$1.</strong> $2</p>');
        formatted = formatted.replace(/^[-•]\s(.+)$/gm, '<p>• $1</p>');
        if (!formatted.includes('<p>')) {
            formatted = formatted.split('\n').map(function(line) { return line.trim(); }).filter(function(line) { return line; }).map(function(line) { return '<p>' + line + '</p>'; }).join('');
        }
        return formatted;
    }

    function handleSend() {
        var query = userInput.value.trim();
        if (!query || isProcessing) return;

        var userMsg = document.createElement('div');
        userMsg.className = 'message user-msg';
        userMsg.textContent = query;
        chatMessages.appendChild(userMsg);
        saveConversation();
        userInput.value = '';
        isProcessing = true;
        chatMessages.scrollTop = chatMessages.scrollHeight;
        resetInactivityTimer();

        var typingDiv = document.createElement('div');
        typingDiv.className = 'typing-indicator';
        typingDiv.innerHTML = '<span></span><span></span><span></span>';
        chatMessages.appendChild(typingDiv);

        var aiMsgDiv = document.createElement('div');
        aiMsgDiv.className = 'message ai-msg';
        chatMessages.appendChild(aiMsgDiv);

        var streamBuffer = '';

        fetch('/.netlify/functions/ai-proxy', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                model: 'deepseek/deepseek-v4-flash',
                messages: [
                    { role: 'system', name: 'MTC_AI', content: 'You are Maria, a warm and professional Senior Consultant at MTC. Be helpful and concise.' },
                    { role: 'user', name: 'User', content: query }
                ],
                temperature: 0.7
            })
        })
        .then(function(r) { return r.json(); })
        .then(function(data) {
            var reply = data?.choices?.[0]?.message?.content || '';
            aiMsgDiv.innerHTML = formatAIResponse(reply);
            saveConversation();
        })
        .catch(function(err) {
            aiMsgDiv.textContent = 'Error: ' + err.message;
            saveConversation();
        })
        .finally(function() {
            isProcessing = false;
            if (typingDiv.parentNode) typingDiv.remove();
            chatMessages.scrollTop = chatMessages.scrollHeight;
        });
    }

    sendBtn.addEventListener('click', handleSend);
    userInput.addEventListener('keypress', function(e) { if (e.key === 'Enter') handleSend(); });

    window.addEventListener('load', function() {
        buildSuggestions();
        chatWidget.classList.add('closed');
    });

    window.addEventListener('message', function(event) {
        if (event.data && event.data.type === 'darkMode') {
            document.body.classList.toggle('dark-mode', event.data.isDark);
        }
    });

    console.log('✅ MTC AI Assistant loaded successfully');
})();