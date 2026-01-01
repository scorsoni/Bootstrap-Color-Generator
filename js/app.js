/**
 * Bootstrap Color Generator - Aplicação Principal
 * Gerencia a interface e integra os módulos de geração de cores e verificação de contraste
 */

class BootstrapColorApp {
    constructor() {
        this.colorGenerator = new ColorGenerator();
        this.contrastChecker = new ContrastChecker();
        this.currentColor = '#0d6efd'; // Bootstrap blue padrão
        this.currentScale = null;
        this.toast = null;

        this.init();
    }

    /**
     * Inicializa a aplicação
     */
    init() {
        this.setupEventListeners();
        this.initToast();
        this.loadTheme();
        this.updateColor(this.currentColor);
    }

    /**
     * Configura os event listeners
     */
    setupEventListeners() {
        // Input de cor HEX
        const colorInput = document.getElementById('colorInput');
        colorInput.addEventListener('input', (e) => {
            const hex = e.target.value;
            if (this.colorGenerator.isValidHex(hex)) {
                this.updateColor(hex);
                document.getElementById('colorPicker').value = hex;
            }
        });

        // Color picker nativo
        const colorPicker = document.getElementById('colorPicker');
        colorPicker.addEventListener('input', (e) => {
            this.updateColor(e.target.value);
            document.getElementById('colorInput').value = e.target.value;
        });

        // Cores preset
        const presetButtons = document.querySelectorAll('.preset-color');
        presetButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const color = btn.dataset.color;
                this.updateColor(color);
                document.getElementById('colorInput').value = color;
                document.getElementById('colorPicker').value = color;
            });
        });

        // Botões de exportação
        document.getElementById('exportCSS').addEventListener('click', () => {
            this.exportCSS();
        });

        document.getElementById('exportSCSS').addEventListener('click', () => {
            this.exportSCSS();
        });

        // Toggle de tema
        document.getElementById('toggleTheme').addEventListener('click', () => {
            this.toggleTheme();
        });
    }

    /**
     * Inicializa o toast do Bootstrap
     */
    initToast() {
        const toastElement = document.getElementById('copyToast');
        this.toast = new bootstrap.Toast(toastElement);
    }

    /**
     * Atualiza a cor e regenera toda a interface
     * @param {string} hex - Cor em HEX
     */
    updateColor(hex) {
        this.currentColor = this.colorGenerator.normalizeHex(hex);
        this.currentScale = this.colorGenerator.generateScale(this.currentColor);

        this.renderColorScale();
        this.updateComponentStyles();
        this.updateContrastInfo();
    }

    /**
     * Renderiza a escala de cores
     */
    renderColorScale() {
        const container = document.getElementById('colorScale');
        container.innerHTML = '';

        Object.entries(this.currentScale).forEach(([shade, colorData]) => {
            const swatch = document.createElement('div');
            swatch.className = 'color-swatch';
            swatch.style.backgroundColor = colorData.hex;

            // Determina se o texto deve ser claro ou escuro
            const textColor = this.contrastChecker.getBestTextColor(colorData.rgb);
            const textHex = this.contrastChecker.rgbToHex(textColor);
            swatch.style.color = textHex;

            swatch.innerHTML = `
                <div class="color-swatch-info">
                    <span class="color-swatch-shade">${shade}</span>
                    <span class="color-swatch-hex">${colorData.hex}</span>
                </div>
            `;

            // Clique para copiar
            swatch.addEventListener('click', () => {
                this.copyToClipboard(colorData.hex);
            });

            // Tooltip
            swatch.title = `Clique para copiar ${colorData.hex}`;

            container.appendChild(swatch);
        });
    }

    /**
     * Atualiza os estilos dos componentes Bootstrap
     */
    updateComponentStyles() {
        // Remove estilos anteriores se existirem
        let styleEl = document.getElementById('dynamicStyles');
        if (!styleEl) {
            styleEl = document.createElement('style');
            styleEl.id = 'dynamicStyles';
            document.head.appendChild(styleEl);
        }

        const scale = this.currentScale;
        const mainColor = scale[500].hex;

        // Gera CSS customizado para os componentes
        const css = `
            :root {
                --bs-primary-custom: ${mainColor};
                --bs-primary-custom-50: ${scale[50].hex};
                --bs-primary-custom-100: ${scale[100].hex};
                --bs-primary-custom-200: ${scale[200].hex};
                --bs-primary-custom-300: ${scale[300].hex};
                --bs-primary-custom-400: ${scale[400].hex};
                --bs-primary-custom-500: ${scale[500].hex};
                --bs-primary-custom-600: ${scale[600].hex};
                --bs-primary-custom-700: ${scale[700].hex};
                --bs-primary-custom-800: ${scale[800].hex};
                --bs-primary-custom-900: ${scale[900].hex};
            }

            /* Botões */
            .btn-primary-custom {
                background-color: var(--bs-primary-custom);
                border-color: var(--bs-primary-custom);
                color: ${this.contrastChecker.rgbToHex(this.contrastChecker.getBestTextColor(scale[500].rgb))};
            }

            .btn-primary-custom:hover {
                background-color: var(--bs-primary-custom-700);
                border-color: var(--bs-primary-custom-700);
            }

            .btn-primary-custom:active,
            .btn-primary-custom.active {
                background-color: var(--bs-primary-custom-800);
                border-color: var(--bs-primary-custom-800);
            }

            .btn-primary-custom:disabled {
                background-color: var(--bs-primary-custom);
                border-color: var(--bs-primary-custom);
                opacity: 0.65;
            }

            .btn-primary-custom-outline {
                color: var(--bs-primary-custom);
                border-color: var(--bs-primary-custom);
                background-color: transparent;
            }

            .btn-primary-custom-outline:hover {
                background-color: var(--bs-primary-custom);
                border-color: var(--bs-primary-custom);
                color: ${this.contrastChecker.rgbToHex(this.contrastChecker.getBestTextColor(scale[500].rgb))};
            }

            /* Alerts */
            .alert-primary-custom {
                background-color: var(--bs-primary-custom-100);
                border-color: var(--bs-primary-custom-200);
                color: var(--bs-primary-custom-900);
            }

            /* Badges */
            .bg-primary-custom {
                background-color: var(--bs-primary-custom) !important;
                color: ${this.contrastChecker.rgbToHex(this.contrastChecker.getBestTextColor(scale[500].rgb))} !important;
            }

            .bg-primary-custom-100 {
                background-color: var(--bs-primary-custom-100) !important;
                color: var(--bs-primary-custom-900) !important;
            }

            .bg-primary-custom-900 {
                background-color: var(--bs-primary-custom-900) !important;
                color: ${this.contrastChecker.rgbToHex(this.contrastChecker.getBestTextColor(scale[900].rgb))} !important;
            }

            /* Cards */
            .border-primary-custom {
                border-color: var(--bs-primary-custom) !important;
            }

            .card-header.bg-primary-custom {
                background-color: var(--bs-primary-custom) !important;
            }

            /* Text */
            .text-primary-custom {
                color: var(--bs-primary-custom) !important;
            }

            /* Progress */
            .progress-bar.bg-primary-custom {
                background-color: var(--bs-primary-custom) !important;
            }

            /* Spinner */
            .spinner-border.text-primary-custom {
                color: var(--bs-primary-custom) !important;
            }

            /* Form Controls */
            .form-check-input-primary:checked {
                background-color: var(--bs-primary-custom);
                border-color: var(--bs-primary-custom);
            }

            .form-check-input-primary:focus {
                border-color: var(--bs-primary-custom-300);
                box-shadow: 0 0 0 0.25rem ${scale[500].hex}40;
            }
        `;

        styleEl.textContent = css;
    }

    /**
     * Atualiza informações de contraste
     */
    updateContrastInfo() {
        const container = document.getElementById('contrastInfo');
        container.innerHTML = '';

        const scale = this.currentScale;
        const white = { r: 255, g: 255, b: 255 };
        const black = { r: 0, g: 0, b: 0 };

        // Testa contraste da cor principal com branco e preto
        const mainColor = scale[500];
        const contrastWhite = this.contrastChecker.getContrastInfo(mainColor.rgb, white);
        const contrastBlack = this.contrastChecker.getContrastInfo(mainColor.rgb, black);

        // Card para contraste com fundo branco
        const whiteCard = this.createContrastCard('Fundo Branco', mainColor.hex, '#FFFFFF', contrastWhite);
        container.appendChild(whiteCard);

        // Card para contraste com fundo preto
        const blackCard = this.createContrastCard('Fundo Preto', mainColor.hex, '#000000', contrastBlack);
        container.appendChild(blackCard);

        // Card para texto branco em fundo da cor
        const textOnColor = this.contrastChecker.getContrastInfo(white, mainColor.rgb);
        const colorCard = this.createContrastCard('Texto Branco', '#FFFFFF', mainColor.hex, textOnColor);
        container.appendChild(colorCard);
    }

    /**
     * Cria um card de informação de contraste
     * @param {string} title - Título do card
     * @param {string} textColor - Cor do texto
     * @param {string} bgColor - Cor de fundo
     * @param {object} info - Informações de contraste
     * @returns {HTMLElement}
     */
    createContrastCard(title, textColor, bgColor, info) {
        const col = document.createElement('div');
        col.className = 'col-md-4';

        const ratingClass = info.passes.AA ? 'success' : info.passes.AALarge ? 'warning' : 'danger';
        const ratingIcon = info.passes.AA ? 'check-circle-fill' : info.passes.AALarge ? 'exclamation-circle-fill' : 'x-circle-fill';

        col.innerHTML = `
            <div class="card h-100">
                <div class="card-body">
                    <h5 class="card-title h6">${title}</h5>
                    <div class="contrast-preview mb-3 p-3 rounded" style="background-color: ${bgColor}; color: ${textColor};">
                        <strong>Texto de Exemplo</strong>
                        <p class="mb-0 small">The quick brown fox jumps</p>
                    </div>
                    <div class="d-flex align-items-center mb-2">
                        <i class="bi bi-${ratingIcon} text-${ratingClass} me-2"></i>
                        <strong>Razão: ${info.ratio}:1</strong>
                    </div>
                    <div class="small">
                        <div class="d-flex justify-content-between mb-1">
                            <span>AA Normal:</span>
                            <span class="${info.passes.AA ? 'text-success' : 'text-danger'}">
                                ${info.passes.AA ? '✓ Passa' : '✗ Falha'}
                            </span>
                        </div>
                        <div class="d-flex justify-content-between mb-1">
                            <span>AA Grande:</span>
                            <span class="${info.passes.AALarge ? 'text-success' : 'text-danger'}">
                                ${info.passes.AALarge ? '✓ Passa' : '✗ Falha'}
                            </span>
                        </div>
                        <div class="d-flex justify-content-between">
                            <span>AAA Normal:</span>
                            <span class="${info.passes.AAA ? 'text-success' : 'text-danger'}">
                                ${info.passes.AAA ? '✓ Passa' : '✗ Falha'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        `;

        return col;
    }

    /**
     * Exporta a escala como CSS
     */
    exportCSS() {
        const scale = this.currentScale;
        let css = '/* Bootstrap Custom Primary Colors */\n';
        css += ':root {\n';
        css += `  --bs-primary: ${scale[500].hex};\n`;

        Object.entries(scale).forEach(([shade, data]) => {
            css += `  --bs-primary-${shade}: ${data.hex};\n`;
        });

        css += '}\n\n';
        css += '/* Bootstrap Component Overrides */\n';
        css += `.btn-primary {\n`;
        css += `  background-color: var(--bs-primary);\n`;
        css += `  border-color: var(--bs-primary);\n`;
        css += `}\n\n`;
        css += `.btn-primary:hover {\n`;
        css += `  background-color: var(--bs-primary-700);\n`;
        css += `  border-color: var(--bs-primary-700);\n`;
        css += `}\n`;

        this.copyToClipboard(css);
    }

    /**
     * Exporta a escala como SCSS
     */
    exportSCSS() {
        const scale = this.currentScale;
        let scss = '// Bootstrap Custom Primary Colors\n';
        scss += `$primary: ${scale[500].hex};\n\n`;

        scss += '// Color Scale\n';
        Object.entries(scale).forEach(([shade, data]) => {
            scss += `$primary-${shade}: ${data.hex};\n`;
        });

        scss += '\n// Theme Colors Map\n';
        scss += '$theme-colors: (\n';
        scss += `  "primary": $primary,\n`;
        scss += ');\n\n';

        scss += '// Bootstrap Import\n';
        scss += '// @import "bootstrap/scss/bootstrap";\n';

        this.copyToClipboard(scss);
    }

    /**
     * Copia texto para área de transferência
     * @param {string} text - Texto para copiar
     */
    async copyToClipboard(text) {
        try {
            await navigator.clipboard.writeText(text);
            this.showToast();
        } catch (err) {
            console.error('Erro ao copiar:', err);
            // Fallback para navegadores antigos
            const textarea = document.createElement('textarea');
            textarea.value = text;
            document.body.appendChild(textarea);
            textarea.select();
            document.execCommand('copy');
            document.body.removeChild(textarea);
            this.showToast();
        }
    }

    /**
     * Exibe o toast de sucesso
     */
    showToast() {
        this.toast.show();
    }

    /**
     * Alterna entre tema claro e escuro
     */
    toggleTheme() {
        const html = document.documentElement;
        const currentTheme = html.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';

        html.setAttribute('data-bs-theme', newTheme);
        localStorage.setItem('theme', newTheme);

        // Atualiza ícone
        const icon = document.querySelector('#toggleTheme i');
        icon.className = newTheme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
    }

    /**
     * Carrega o tema salvo
     */
    loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-bs-theme', savedTheme);

        const icon = document.querySelector('#toggleTheme i');
        icon.className = savedTheme === 'light' ? 'bi bi-moon-stars-fill' : 'bi bi-sun-fill';
    }
}

// Inicializa a aplicação quando o DOM estiver pronto
document.addEventListener('DOMContentLoaded', () => {
    window.app = new BootstrapColorApp();
});
