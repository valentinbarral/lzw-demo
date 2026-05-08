// LZW Algorithm Demo - Interactive Educational Tool

// ── Global theme & menu functions (DESIGN.md spec) ─────────

function toggleTheme() {
    const body = document.body;
    body.classList.toggle('dark');
    const theme = body.classList.contains('dark') ? 'dark' : 'light';
    localStorage.setItem('theme', theme);
}

function toggleMenu() {
    const controls = document.getElementById('headerControls');
    controls.classList.toggle('open');
}

function changeLang(value) {
    i18n.setLanguage(value);
    if (window._demo) {
        window._demo.onLanguageChanged();
    }
}

// ── Initialize on page load ────────────────────────────────

function init() {
    // Restore theme (default: dark)
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.remove('dark');
    } else {
        document.body.classList.add('dark');
    }

    // Restore language
    const savedLang = localStorage.getItem('lang') || 'es';
    i18n.setLanguage(savedLang);
    const langSelect = document.getElementById('langSelect');
    if (langSelect) {
        langSelect.value = savedLang;
    }

    // Close hamburger dropdown when clicking outside
    document.addEventListener('click', function (e) {
        const controls = document.getElementById('headerControls');
        const hamburger = document.querySelector('.hamburger');
        if (!controls || !hamburger) return;
        if (!controls.contains(e.target) && e.target !== hamburger && !hamburger.contains(e.target)) {
            controls.classList.remove('open');
        }
    });
}

// ── LZW Demo Class ─────────────────────────────────────────

class LZWDemo {
    constructor() {
        this.inputText = '';
        this.steps = [];
        this.currentStepIndex = -1;
        this.isPlaying = false;
        this.playInterval = null;

        this.initElements();
        this.attachEventListeners();
        this.initI18n();
    }

    initElements() {
        // Input
        this.inputTextEl = document.getElementById('inputText');
        this.startBtn = document.getElementById('startBtn');

        // Controls
        this.resetBtn = document.getElementById('resetBtn');
        this.prevBtn = document.getElementById('prevBtn');
        this.nextBtn = document.getElementById('nextBtn');
        this.autoPlayBtn = document.getElementById('autoPlayBtn');
        this.stepCounter = document.getElementById('stepCounter');

        // Display
        this.textDisplay = document.getElementById('textDisplay');
        this.currentBuffer = document.getElementById('currentBuffer');
        this.currentChar = document.getElementById('currentChar');
        this.currentSequence = document.getElementById('currentSequence');
        this.inDictionary = document.getElementById('inDictionary');
        this.currentAction = document.getElementById('currentAction');
        this.currentBits = document.getElementById('currentBits');

        // Dictionary and Output
        this.dictionaryBody = document.getElementById('dictionaryBody');
        this.outputDisplay = document.getElementById('outputDisplay');

        // Stats
        this.totalCodes = document.getElementById('totalCodes');
        this.originalSize = document.getElementById('originalSize');
        this.compressedSize = document.getElementById('compressedSize');
        this.compressionRatio = document.getElementById('compressionRatio');

        // Language selector
        this.langSelector = document.getElementById('langSelect');
        this.autoPlayBtnText = document.getElementById('autoPlayBtnText');
    }

    attachEventListeners() {
        this.startBtn.addEventListener('click', () => this.start());
        this.resetBtn.addEventListener('click', () => this.reset());
        this.prevBtn.addEventListener('click', () => this.previousStep());
        this.nextBtn.addEventListener('click', () => this.nextStep());
        this.autoPlayBtn.addEventListener('click', () => this.toggleAutoPlay());

        // Allow Enter key to start
        this.inputTextEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.start();
            }
        });
    }

    initI18n() {
        // Sync language selector to current i18n state
        this.langSelector.value = i18n.getCurrentLanguage();
        this.translateUI();
    }

    onLanguageChanged() {
        this.langSelector.value = i18n.getCurrentLanguage();
        this.translateUI();

        // If we have steps, re-render current step with new language
        if (this.currentStepIndex >= 0) {
            this.renderStep();
        }
    }

    translateUI() {
        // Translate all elements with data-i18n attribute
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = i18n.t(key);
        });

        // Translate elements with data-i18n-html attribute (allows HTML)
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            el.innerHTML = i18n.t(key);
        });

        // Translate placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            el.placeholder = i18n.t(key);
        });

        document.title = i18n.t('title');


        if (this.steps.length > 0) {
            this.updateStepCounter();
        }
    }

    start() {
        this.inputText = this.inputTextEl.value.trim();

        if (!this.inputText) {
            alert(i18n.t('alertEmpty'));
            return;
        }

        this.steps = [];
        this.currentStepIndex = -1;

        // Generate all steps
        this.generateSteps();

        // Enable controls
        this.startBtn.disabled = true;
        this.inputTextEl.disabled = true;
        this.resetBtn.disabled = false;
        this.nextBtn.disabled = false;
        this.autoPlayBtn.disabled = false;

        // Show first step
        this.nextStep();
    }

    reset() {
        this.stopAutoPlay();
        this.steps = [];
        this.currentStepIndex = -1;

        // Reset UI
        this.startBtn.disabled = false;
        this.inputTextEl.disabled = false;
        this.resetBtn.disabled = true;
        this.prevBtn.disabled = true;
        this.nextBtn.disabled = true;
        this.autoPlayBtn.disabled = true;

        this.updateStepCounter();

        // Clear displays
        this.textDisplay.innerHTML = '<span class="text-placeholder" data-i18n="textPlaceholder">' + i18n.t('textPlaceholder') + '</span>';
        this.currentBuffer.textContent = '-';
        this.currentChar.textContent = '-';
        this.currentSequence.textContent = '-';
        this.inDictionary.textContent = '-';
        this.currentAction.textContent = '-';
        this.currentBits.textContent = '5';

        this.dictionaryBody.innerHTML = '<tr><td colspan="3" class="empty-message" data-i18n="dictEmptyMsg">' + i18n.t('dictEmptyMsg') + '</td></tr>';
        this.outputDisplay.innerHTML = '<div class="empty-message" data-i18n="outputEmptyMsg">' + i18n.t('outputEmptyMsg') + '</div>';

        this.totalCodes.textContent = '0';
        this.originalSize.textContent = '0 bits';
        this.compressedSize.textContent = '0 bits';
        this.compressionRatio.textContent = '0%';
    }

    generateSteps() {
        const text = this.inputText;
        const dictionary = new Map();
        let dictSize = 0;

        // Initialize dictionary with unique characters
        const uniqueChars = [...new Set(text)];
        uniqueChars.forEach((char, index) => {
            dictionary.set(char, index);
        });
        dictSize = uniqueChars.length;

        // Initial step: show dictionary initialization
        this.steps.push({
            type: 'init',
            position: 0,
            buffer: '',
            currentChar: '',
            sequence: '',
            inDict: false,
            action: i18n.t('msgInit'),
            dictionary: new Map(dictionary),
            dictSize: dictSize,
            output: [],
            bits: this.calculateBits(dictSize)
        });

        let w = '';
        const output = [];
        let position = 0;

        for (let i = 0; i < text.length; i++) {
            const k = text[i];
            const wk = w + k;
            position = i;

            if (dictionary.has(wk)) {
                // wk is in dictionary, continue reading
                this.steps.push({
                    type: 'found',
                    position: position,
                    buffer: w,
                    currentChar: k,
                    sequence: wk,
                    inDict: true,
                    action: i18n.t('msgFound', { seq: wk }),
                    dictionary: new Map(dictionary),
                    dictSize: dictSize,
                    output: [...output],
                    bits: this.calculateBits(dictSize)
                });
                w = wk;
            } else {
                // wk is not in dictionary
                // Emit code for w
                const code = dictionary.get(w);
                output.push({ code, char: w, bits: this.calculateBits(dictSize) });

                this.steps.push({
                    type: 'emit',
                    position: position,
                    buffer: w,
                    currentChar: k,
                    sequence: wk,
                    inDict: false,
                    action: i18n.t('msgEmit', { seq: wk, code: code, char: w, newEntry: wk }),
                    emittedCode: code,
                    emittedChar: w,
                    newEntry: wk,
                    dictionary: new Map(dictionary),
                    dictSize: dictSize,
                    output: [...output],
                    bits: this.calculateBits(dictSize)
                });

                // Add wk to dictionary
                dictionary.set(wk, dictSize);
                dictSize++;

                this.steps.push({
                    type: 'add',
                    position: position,
                    buffer: k,
                    currentChar: '',
                    sequence: k,
                    inDict: true,
                    action: i18n.t('msgAdd', { code: dictSize - 1, entry: wk, buffer: k }),
                    dictionary: new Map(dictionary),
                    dictSize: dictSize,
                    output: [...output],
                    bits: this.calculateBits(dictSize),
                    addedEntry: wk,
                    addedCode: dictSize - 1
                });

                w = k;
            }
        }

        // Emit the last code
        if (w !== '') {
            const code = dictionary.get(w);
            output.push({ code, char: w, bits: this.calculateBits(dictSize) });

            this.steps.push({
                type: 'final',
                position: text.length - 1,
                buffer: w,
                currentChar: '',
                sequence: w,
                inDict: true,
                action: i18n.t('msgFinal', { code: code, char: w }),
                emittedCode: code,
                emittedChar: w,
                dictionary: new Map(dictionary),
                dictSize: dictSize,
                output: [...output],
                bits: this.calculateBits(dictSize)
            });
        }
    }

    calculateBits(dictSize) {
        return Math.max(1, Math.ceil(Math.log2(dictSize)));
    }

    nextStep() {
        if (this.currentStepIndex < this.steps.length - 1) {
            this.currentStepIndex++;
            this.renderStep();
            this.updateButtons();
        } else {
            this.stopAutoPlay();
        }
    }

    previousStep() {
        if (this.currentStepIndex > 0) {
            this.currentStepIndex--;
            this.renderStep();
            this.updateButtons();
        }
    }

    updateButtons() {
        this.prevBtn.disabled = this.currentStepIndex <= 0;
        this.nextBtn.disabled = this.currentStepIndex >= this.steps.length - 1;
        this.updateStepCounter();
    }

    updateStepCounter() {
        if (this.steps.length === 0) {
            this.stepCounter.textContent = i18n.t('stepCounter', { current: 0, total: 0 });
        } else {
            this.stepCounter.textContent = i18n.t('stepCounter', {
                current: this.currentStepIndex + 1,
                total: this.steps.length
            });
        }
    }

    renderStep() {
        const step = this.steps[this.currentStepIndex];

        // Render text with highlighting
        this.renderText(step);

        this.currentBuffer.textContent = step.buffer || '-';
        this.currentChar.textContent = step.currentChar || '-';
        this.currentSequence.textContent = step.sequence || '-';
        this.inDictionary.textContent = step.inDict ? i18n.t('dictYes') : i18n.t('dictNo');
        this.currentAction.textContent = step.action;
        this.currentBits.textContent = step.bits;

        // Render dictionary
        this.renderDictionary(step);

        // Render output
        this.renderOutput(step);

        this.updateStats(step);
    }

    renderText(step) {
        const text = this.inputText;
        let html = '';

        for (let i = 0; i < text.length; i++) {
            const char = text[i];
            let className = 'char-box ';

            if (i < step.position) {
                className += 'processed';
            } else if (i === step.position) {
                className += 'current';
            } else if (step.buffer && i >= step.position - step.buffer.length && i < step.position) {
                className += 'in-sequence';
            } else {
                className += 'pending';
            }

            // Highlight the current sequence
            if (step.sequence && step.position >= step.sequence.length - 1) {
                const seqStart = step.position - step.sequence.length + 1;
                if (i >= seqStart && i <= step.position) {
                    className = 'char-box in-sequence';
                }
            }

            html += '<span class="' + className + '">' + this.escapeHtml(char) + '</span>';
        }

        this.textDisplay.innerHTML = html;
    }

    renderDictionary(step) {
        let html = '';
        const dict = step.dictionary;

        // Sort entries by code
        const entries = Array.from(dict.entries()).sort((a, b) => a[1] - b[1]);

        entries.forEach(([entry, code]) => {
            const binary = code.toString(2).padStart(step.bits, '0');
            let rowClass = '';

            // Highlight newly added entry
            if (step.addedEntry === entry && step.type === 'add') {
                rowClass = 'new-entry';
            }
            // Highlight used entry
            else if (step.emittedChar === entry && (step.type === 'emit' || step.type === 'final')) {
                rowClass = 'used-entry';
            }

            html += '<tr class="' + rowClass + '"><td>' + code + '</td><td>' + binary + '</td><td>' + this.escapeHtml(entry) + '</td></tr>';
        });

        this.dictionaryBody.innerHTML = html;
    }

    renderOutput(step) {
        const output = step.output;

        if (output.length === 0) {
            this.outputDisplay.innerHTML = '<div class="empty-message" data-i18n="outputEmptyMsg">' + i18n.t('outputEmptyMsg') + '</div>';
            return;
        }

        let html = '';

        output.forEach((item, index) => {
            const isLatest = index === output.length - 1 && (step.type === 'emit' || step.type === 'final');
            const className = isLatest ? 'output-code latest' : 'output-code';
            const binary = item.code.toString(2).padStart(item.bits, '0');

            html += '<div class="' + className + '">' +
                '<div class="code-label">' + i18n.t('codeLabel', { num: index + 1 }) + '</div>' +
                '<div class="code-value">' + item.code + '</div>' +
                '<div class="code-binary">' + binary + '</div>' +
                '<div class="code-char">"' + this.escapeHtml(item.char) + '"</div>' +
                '</div>';
        });

        this.outputDisplay.innerHTML = html;

        // Scroll to the latest code
        if (step.type === 'emit' || step.type === 'final') {
            this.outputDisplay.scrollTop = this.outputDisplay.scrollHeight;
        }
    }

    updateStats(step) {
        const output = step.output;
        this.totalCodes.textContent = output.length;

        // Calculate sizes
        const originalBits = this.inputText.length * 8;
        let compressedBits = 0;

        output.forEach(item => {
            compressedBits += item.bits;
        });

        this.originalSize.textContent = originalBits + ' bits';
        this.compressedSize.textContent = compressedBits + ' bits';

        const ratio = originalBits > 0 ? ((compressedBits / originalBits) * 100).toFixed(1) : 0;
        this.compressionRatio.textContent = ratio + '%';
    }

    toggleAutoPlay() {
        if (this.isPlaying) {
            this.stopAutoPlay();
        } else {
            this.startAutoPlay();
        }
    }

    startAutoPlay() {
        this.isPlaying = true;
        this.autoPlayBtnText.textContent = i18n.t('pauseBtn');

        this.playInterval = setInterval(() => {
            if (this.currentStepIndex < this.steps.length - 1) {
                this.nextStep();
            } else {
                this.stopAutoPlay();
            }
        }, 2000);
    }

    stopAutoPlay() {
        this.isPlaying = false;
        this.autoPlayBtnText.textContent = i18n.t('autoBtn');

        if (this.playInterval) {
            clearInterval(this.playInterval);
            this.playInterval = null;
        }
    }

    escapeHtml(text) {
        const map = {
            '&': '&amp;',
            '<': '&lt;',
            '>': '&gt;',
            '"': '&quot;',
            "'": '&#039;',
            ' ': '&nbsp;'
        };
        return text.replace(/[&<>"' ]/g, function (m) { return map[m]; });
    }
}

// ── Boot ───────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', function () {
    init();
    window._demo = new LZWDemo();
});
