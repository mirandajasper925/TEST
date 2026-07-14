/**
 * MTC AI Assistant - Universal Loader
 * ===================================
 * Use: <script src="AI/ai-assistant-loader.js"></script>
 */
(function() {
    if (window.__mtcAIloaded) return;
    window.__mtcAIloaded = true;

    var AI_FILE = 'AI/AI_assistant_include.html';

    function loadAI() {
        fetch(AI_FILE)
            .then(function(response) {
                if (!response.ok) throw new Error('File not found: ' + AI_FILE);
                return response.text();
            })
            .then(function(html) {
                var parser = new DOMParser();
                var doc = parser.parseFromString(html, 'text/html');

                var styles = doc.querySelectorAll('style');
                styles.forEach(function(style) {
                    document.head.appendChild(style.cloneNode(true));
                });

                var scripts = doc.querySelectorAll('script');
                var mainScript = scripts[scripts.length - 1];

                var bodyContent = doc.body.innerHTML;
                document.body.insertAdjacentHTML('beforeend', bodyContent);

                if (mainScript) {
                    var newScript = document.createElement('script');
                    newScript.textContent = mainScript.textContent;
                    document.body.appendChild(newScript);
                }

                console.log('✅ MTC AI Assistant loaded successfully');
            })
            .catch(function(error) {
                console.error('❌ MTC AI Assistant failed to load:', error.message);
            });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', loadAI);
    } else {
        loadAI();
    }
})();