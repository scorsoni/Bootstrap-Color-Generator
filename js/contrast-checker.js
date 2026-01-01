/**
 * Contrast Checker - Verifica contraste WCAG para acessibilidade
 * Implementa as diretrizes WCAG 2.1 para contraste de cores
 */

class ContrastChecker {
    constructor() {
        // Padrões WCAG 2.1
        this.wcagLevels = {
            AALarge: 3,      // AA para texto grande (18pt+ ou 14pt+ bold)
            AA: 4.5,         // AA para texto normal
            AAALarge: 4.5,   // AAA para texto grande
            AAA: 7           // AAA para texto normal
        };
    }

    /**
     * Calcula a luminância relativa de uma cor RGB
     * Baseado na fórmula WCAG: https://www.w3.org/TR/WCAG20/#relativeluminancedef
     * @param {object} rgb - {r, g, b} com valores 0-255
     * @returns {number} - Luminância relativa (0-1)
     */
    getRelativeLuminance(rgb) {
        // Normaliza os valores RGB para 0-1
        let r = rgb.r / 255;
        let g = rgb.g / 255;
        let b = rgb.b / 255;

        // Aplica a função de correção gama
        r = r <= 0.03928 ? r / 12.92 : Math.pow((r + 0.055) / 1.055, 2.4);
        g = g <= 0.03928 ? g / 12.92 : Math.pow((g + 0.055) / 1.055, 2.4);
        b = b <= 0.03928 ? b / 12.92 : Math.pow((b + 0.055) / 1.055, 2.4);

        // Calcula a luminância relativa
        return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    }

    /**
     * Calcula a razão de contraste entre duas cores
     * @param {object} rgb1 - Primeira cor {r, g, b}
     * @param {object} rgb2 - Segunda cor {r, g, b}
     * @returns {number} - Razão de contraste (1-21)
     */
    getContrastRatio(rgb1, rgb2) {
        const lum1 = this.getRelativeLuminance(rgb1);
        const lum2 = this.getRelativeLuminance(rgb2);

        const lighter = Math.max(lum1, lum2);
        const darker = Math.min(lum1, lum2);

        return (lighter + 0.05) / (darker + 0.05);
    }

    /**
     * Verifica se o contraste atende aos padrões WCAG
     * @param {number} ratio - Razão de contraste
     * @returns {object} - Status de conformidade para cada nível
     */
    checkWCAGCompliance(ratio) {
        return {
            AALarge: ratio >= this.wcagLevels.AALarge,
            AA: ratio >= this.wcagLevels.AA,
            AAALarge: ratio >= this.wcagLevels.AAALarge,
            AAA: ratio >= this.wcagLevels.AAA,
            ratio: ratio
        };
    }

    /**
     * Obtém informações completas de contraste
     * @param {object} colorRGB - Cor a verificar {r, g, b}
     * @param {object} bgRGB - Cor de fundo {r, g, b}
     * @returns {object} - Informações completas de contraste
     */
    getContrastInfo(colorRGB, bgRGB) {
        const ratio = this.getContrastRatio(colorRGB, bgRGB);
        const compliance = this.checkWCAGCompliance(ratio);

        return {
            ratio: ratio.toFixed(2),
            passes: {
                AALarge: compliance.AALarge,
                AA: compliance.AA,
                AAALarge: compliance.AAALarge,
                AAA: compliance.AAA
            },
            rating: this.getContrastRating(ratio),
            level: this.getHighestLevel(compliance)
        };
    }

    /**
     * Obtém a classificação de contraste
     * @param {number} ratio - Razão de contraste
     * @returns {string} - Classificação (Excelente, Bom, Suficiente, Ruim)
     */
    getContrastRating(ratio) {
        if (ratio >= 7) return 'Excelente';
        if (ratio >= 4.5) return 'Bom';
        if (ratio >= 3) return 'Suficiente';
        return 'Ruim';
    }

    /**
     * Obtém o nível WCAG mais alto que a cor atende
     * @param {object} compliance - Objeto de conformidade
     * @returns {string} - Nível mais alto
     */
    getHighestLevel(compliance) {
        if (compliance.AAA) return 'AAA';
        if (compliance.AAALarge) return 'AAA Large';
        if (compliance.AA) return 'AA';
        if (compliance.AALarge) return 'AA Large';
        return 'Não conforme';
    }

    /**
     * Sugere uma cor com melhor contraste
     * @param {object} baseRGB - Cor base {r, g, b}
     * @param {object} bgRGB - Cor de fundo {r, g, b}
     * @param {number} targetRatio - Razão alvo (padrão: 4.5)
     * @returns {object} - RGB da cor sugerida
     */
    suggestBetterContrast(baseRGB, bgRGB, targetRatio = 4.5) {
        const bgLum = this.getRelativeLuminance(bgRGB);
        const baseLum = this.getRelativeLuminance(baseRGB);

        // Determina se devemos escurecer ou clarear
        const shouldDarken = bgLum > 0.5;

        let adjustedRGB = { ...baseRGB };
        let currentRatio = this.getContrastRatio(adjustedRGB, bgRGB);
        let step = shouldDarken ? -5 : 5;

        // Ajusta até atingir a razão alvo ou limites
        let iterations = 0;
        const maxIterations = 50;

        while (currentRatio < targetRatio && iterations < maxIterations) {
            adjustedRGB.r = Math.max(0, Math.min(255, adjustedRGB.r + step));
            adjustedRGB.g = Math.max(0, Math.min(255, adjustedRGB.g + step));
            adjustedRGB.b = Math.max(0, Math.min(255, adjustedRGB.b + step));

            currentRatio = this.getContrastRatio(adjustedRGB, bgRGB);
            iterations++;

            // Evita loops infinitos
            if ((shouldDarken && adjustedRGB.r === 0) || (!shouldDarken && adjustedRGB.r === 255)) {
                break;
            }
        }

        return adjustedRGB;
    }

    /**
     * Verifica se uma cor é clara ou escura
     * @param {object} rgb - Cor {r, g, b}
     * @returns {string} - 'light' ou 'dark'
     */
    isLightOrDark(rgb) {
        const luminance = this.getRelativeLuminance(rgb);
        return luminance > 0.5 ? 'light' : 'dark';
    }

    /**
     * Obtém a melhor cor de texto (preto ou branco) para um fundo
     * @param {object} bgRGB - Cor de fundo {r, g, b}
     * @returns {object} - RGB da melhor cor de texto
     */
    getBestTextColor(bgRGB) {
        const whiteRGB = { r: 255, g: 255, b: 255 };
        const blackRGB = { r: 0, g: 0, b: 0 };

        const whiteContrast = this.getContrastRatio(whiteRGB, bgRGB);
        const blackContrast = this.getContrastRatio(blackRGB, bgRGB);

        return whiteContrast > blackContrast ? whiteRGB : blackRGB;
    }

    /**
     * Converte RGB para HEX
     * @param {object} rgb - {r, g, b}
     * @returns {string} - HEX
     */
    rgbToHex(rgb) {
        const r = Math.round(rgb.r).toString(16).padStart(2, '0');
        const g = Math.round(rgb.g).toString(16).padStart(2, '0');
        const b = Math.round(rgb.b).toString(16).padStart(2, '0');
        return `#${r}${g}${b}`;
    }
}

// Exporta a classe para uso global
window.ContrastChecker = ContrastChecker;
