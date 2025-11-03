// Internationalization (i18n) for LZW Demo
// Languages: English (en), Spanish (es), Galician (gl)

const translations = {
    en: {
        // Header
        title: "LZW Algorithm - Interactive Demo",
        subtitle: "Visualize step by step how the Lempel-Ziv-Welch compression algorithm works",
        
        // Input section
        inputTitle: "Input",
        inputLabel: "Text to compress:",
        inputPlaceholder: "Type your text here...",
        startBtn: "Start Compression",
        
        // Controls section
        controlsTitle: "Controls",
        resetBtn: "🔄 Reset",
        prevBtn: "⬅️ Previous",
        nextBtn: "➡️ Next",
        autoBtn: "▶️ Auto",
        pauseBtn: "⏸️ Pause",
        stepCounter: "Step: {current} / {total}",
        
        // Text display
        textTitle: "Input Text",
        textPlaceholder: "Enter text and press \"Start Compression\"",
        legendProcessed: "Processed",
        legendCurrent: "Current",
        legendPending: "Pending",
        
        // Current state
        stateTitle: "Current State",
        bufferLabel: "Buffer (w):",
        charLabel: "Current Character (K):",
        sequenceLabel: "Candidate Sequence (wK):",
        inDictLabel: "In dictionary?",
        actionLabel: "Action:",
        
        // Dictionary
        dictTitle: "Dictionary",
        bitsInfo: "Bits per code: <strong id=\"currentBits\">5</strong>",
        dictCodeHeader: "Code",
        dictBinaryHeader: "Binary",
        dictEntryHeader: "Entry",
        dictEmptyMsg: "Dictionary will be built step by step",
        
        // Output codes
        outputTitle: "Emitted Codes",
        outputEmptyMsg: "Codes will appear here during compression",
        codeLabel: "Code #{num}",
        
        // Statistics
        statTotalCodes: "Total codes:",
        statOriginalSize: "Original size:",
        statCompressedSize: "Compressed size:",
        statCompressionRatio: "Compression ratio:",
        
        // Info section
        infoTitle: "About LZW",
        infoText: "<strong>LZW</strong> is a lossless compression algorithm that dynamically builds a dictionary of sequences.",
        infoSubtitle: "How it works:",
        infoStep1: "<strong>Initialization:</strong> Dictionary starts with individual characters",
        infoStep2: "<strong>Processing:</strong> Searches for the longest sequence in dictionary",
        infoStep3: "<strong>Emission:</strong> Emits the code and adds new sequence to dictionary",
        infoStep4: "<strong>Expansion:</strong> Increases bits when dictionary grows",
        
        // Footer
        footerText: "LZW algorithm educational demo | Created by Valentín Barral",
        footerLicense: "Licensed under CC BY 4.0",
        
        // Algorithm messages
        msgInit: "Initializing dictionary with unique characters from text",
        msgFound: "The sequence \"{seq}\" is in the dictionary. Continue reading.",
        msgEmit: "The sequence \"{seq}\" is NOT in the dictionary. Emit code {code} for \"{char}\" and add \"{newEntry}\" to dictionary.",
        msgAdd: "Added entry {code}: \"{entry}\" to dictionary. Buffer = \"{buffer}\"",
        msgFinal: "Final: Emit code {code} for \"{char}\"",
        
        // Validation
        alertEmpty: "Please enter text to compress",
        
        // Dictionary status
        dictYes: "✅ Yes",
        dictNo: "❌ No"
    },
    
    es: {
        // Header
        title: "Algoritmo LZW - Demostración Interactiva",
        subtitle: "Visualiza paso a paso cómo funciona el algoritmo de compresión Lempel-Ziv-Welch",
        
        // Input section
        inputTitle: "Entrada",
        inputLabel: "Texto a comprimir:",
        inputPlaceholder: "Escribe el texto aquí...",
        startBtn: "Iniciar Compresión",
        
        // Controls section
        controlsTitle: "Controles",
        resetBtn: "🔄 Reiniciar",
        prevBtn: "⬅️ Anterior",
        nextBtn: "➡️ Siguiente",
        autoBtn: "▶️ Auto",
        pauseBtn: "⏸️ Pausar",
        stepCounter: "Paso: {current} / {total}",
        
        // Text display
        textTitle: "Texto de Entrada",
        textPlaceholder: "Introduce un texto y presiona \"Iniciar Compresión\"",
        legendProcessed: "Procesado",
        legendCurrent: "Actual",
        legendPending: "Pendiente",
        
        // Current state
        stateTitle: "Estado Actual",
        bufferLabel: "Buffer (w):",
        charLabel: "Carácter actual (K):",
        sequenceLabel: "Secuencia candidata (wK):",
        inDictLabel: "¿En diccionario?",
        actionLabel: "Acción:",
        
        // Dictionary
        dictTitle: "Diccionario",
        bitsInfo: "Bits por código: <strong id=\"currentBits\">5</strong>",
        dictCodeHeader: "Código",
        dictBinaryHeader: "Binario",
        dictEntryHeader: "Entrada",
        dictEmptyMsg: "El diccionario se construirá paso a paso",
        
        // Output codes
        outputTitle: "Códigos Emitidos",
        outputEmptyMsg: "Los códigos aparecerán aquí durante la compresión",
        codeLabel: "Código #{num}",
        
        // Statistics
        statTotalCodes: "Total de códigos:",
        statOriginalSize: "Tamaño original:",
        statCompressedSize: "Tamaño comprimido:",
        statCompressionRatio: "Ratio de compresión:",
        
        // Info section
        infoTitle: "Sobre LZW",
        infoText: "<strong>LZW</strong> es un algoritmo de compresión sin pérdida que construye dinámicamente un diccionario de secuencias.",
        infoSubtitle: "Funcionamiento:",
        infoStep1: "<strong>Inicialización:</strong> El diccionario comienza con caracteres individuales",
        infoStep2: "<strong>Procesamiento:</strong> Busca la secuencia más larga en el diccionario",
        infoStep3: "<strong>Emisión:</strong> Emite el código y añade nueva secuencia al diccionario",
        infoStep4: "<strong>Expansión:</strong> Aumenta bits cuando crece el diccionario",
        
        // Footer
        footerText: "Demo educativa del algoritmo LZW | Creado por Valentín Barral",
        footerLicense: "Licencia CC BY 4.0",
        
        // Algorithm messages
        msgInit: "Inicializando diccionario con caracteres únicos del texto",
        msgFound: "La secuencia \"{seq}\" está en el diccionario. Continuamos leyendo.",
        msgEmit: "La secuencia \"{seq}\" NO está en el diccionario. Emitimos código {code} para \"{char}\" y añadimos \"{newEntry}\" al diccionario.",
        msgAdd: "Añadida entrada {code}: \"{entry}\" al diccionario. Buffer = \"{buffer}\"",
        msgFinal: "Final: Emitimos el código {code} para \"{char}\"",
        
        // Validation
        alertEmpty: "Por favor, introduce un texto para comprimir",
        
        // Dictionary status
        dictYes: "✅ Sí",
        dictNo: "❌ No"
    },
    
    gl: {
        // Header
        title: "Algoritmo LZW - Demostración Interactiva",
        subtitle: "Visualiza paso a paso como funciona o algoritmo de compresión Lempel-Ziv-Welch",
        
        // Input section
        inputTitle: "Entrada",
        inputLabel: "Texto a comprimir:",
        inputPlaceholder: "Escribe o texto aquí...",
        startBtn: "Iniciar Compresión",
        
        // Controls section
        controlsTitle: "Controis",
        resetBtn: "🔄 Reiniciar",
        prevBtn: "⬅️ Anterior",
        nextBtn: "➡️ Seguinte",
        autoBtn: "▶️ Auto",
        pauseBtn: "⏸️ Pausar",
        stepCounter: "Paso: {current} / {total}",
        
        // Text display
        textTitle: "Texto de Entrada",
        textPlaceholder: "Introduce un texto e preme \"Iniciar Compresión\"",
        legendProcessed: "Procesado",
        legendCurrent: "Actual",
        legendPending: "Pendente",
        
        // Current state
        stateTitle: "Estado Actual",
        bufferLabel: "Buffer (w):",
        charLabel: "Carácter actual (K):",
        sequenceLabel: "Secuencia candidata (wK):",
        inDictLabel: "¿No dicionario?",
        actionLabel: "Acción:",
        
        // Dictionary
        dictTitle: "Dicionario",
        bitsInfo: "Bits por código: <strong id=\"currentBits\">5</strong>",
        dictCodeHeader: "Código",
        dictBinaryHeader: "Binario",
        dictEntryHeader: "Entrada",
        dictEmptyMsg: "O dicionario construirase paso a paso",
        
        // Output codes
        outputTitle: "Códigos Emitidos",
        outputEmptyMsg: "Os códigos aparecerán aquí durante a compresión",
        codeLabel: "Código #{num}",
        
        // Statistics
        statTotalCodes: "Total de códigos:",
        statOriginalSize: "Tamaño orixinal:",
        statCompressedSize: "Tamaño comprimido:",
        statCompressionRatio: "Ratio de compresión:",
        
        // Info section
        infoTitle: "Sobre LZW",
        infoText: "<strong>LZW</strong> é un algoritmo de compresión sen perda que constrúe dinamicamente un dicionario de secuencias.",
        infoSubtitle: "Funcionamento:",
        infoStep1: "<strong>Inicialización:</strong> O dicionario comeza con caracteres individuais",
        infoStep2: "<strong>Procesamento:</strong> Busca a secuencia máis longa no dicionario",
        infoStep3: "<strong>Emisión:</strong> Emite o código e engade nova secuencia ao dicionario",
        infoStep4: "<strong>Expansión:</strong> Aumenta bits cando crece o dicionario",
        
        // Footer
        footerText: "Demo educativa do algoritmo LZW | Creado por Valentín Barral",
        footerLicense: "Licenza CC BY 4.0",
        
        // Algorithm messages
        msgInit: "Inicializando dicionario con caracteres únicos do texto",
        msgFound: "A secuencia \"{seq}\" está no dicionario. Continuamos lendo.",
        msgEmit: "A secuencia \"{seq}\" NON está no dicionario. Emitimos código {code} para \"{char}\" e engadimos \"{newEntry}\" ao dicionario.",
        msgAdd: "Engadida entrada {code}: \"{entry}\" ao dicionario. Buffer = \"{buffer}\"",
        msgFinal: "Final: Emitimos o código {code} para \"{char}\"",
        
        // Validation
        alertEmpty: "Por favor, introduce un texto para comprimir",
        
        // Dictionary status
        dictYes: "✅ Si",
        dictNo: "❌ Non"
    }
};

// i18n utility class
class I18n {
    constructor() {
        this.currentLang = localStorage.getItem('lzw-lang') || 'es';
        this.translations = translations;
    }
    
    setLanguage(lang) {
        if (this.translations[lang]) {
            this.currentLang = lang;
            localStorage.setItem('lzw-lang', lang);
            return true;
        }
        return false;
    }
    
    t(key, params = {}) {
        let text = this.translations[this.currentLang][key] || this.translations['en'][key] || key;
        
        // Replace parameters
        Object.keys(params).forEach(param => {
            text = text.replace(new RegExp(`\\{${param}\\}`, 'g'), params[param]);
        });
        
        return text;
    }
    
    getCurrentLanguage() {
        return this.currentLang;
    }
    
    getAvailableLanguages() {
        return [
            { code: 'en', name: 'English' },
            { code: 'es', name: 'Español' },
            { code: 'gl', name: 'Galego' }
        ];
    }
}

// Export for use in main script
const i18n = new I18n();

