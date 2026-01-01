/**
 * Color Generator - Gera escalas de cores para Bootstrap
 * Baseado em HSL para manter consistência visual
 */

class ColorGenerator {
    constructor() {
        // Escala padrão similar ao Tailwind mas adaptada para Bootstrap
        this.shades = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    }

    /**
     * Converte HEX para HSL
     * @param {string} hex - Código HEX (ex: #0d6efd)
     * @returns {object} - {h, s, l}
     */
    hexToHSL(hex) {
        // Remove o # se existir
        hex = hex.replace('#', '');

        // Converte HEX para RGB
        let r = parseInt(hex.substring(0, 2), 16) / 255;
        let g = parseInt(hex.substring(2, 4), 16) / 255;
        let b = parseInt(hex.substring(4, 6), 16) / 255;

        // Encontra o maior e menor valor
        let max = Math.max(r, g, b);
        let min = Math.min(r, g, b);
        let h, s, l = (max + min) / 2;

        if (max === min) {
            h = s = 0; // Cor acromática
        } else {
            let d = max - min;
            s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

            switch (max) {
                case r: h = ((g - b) / d + (g < b ? 6 : 0)) / 6; break;
                case g: h = ((b - r) / d + 2) / 6; break;
                case b: h = ((r - g) / d + 4) / 6; break;
            }
        }

        return {
            h: Math.round(h * 360),
            s: Math.round(s * 100),
            l: Math.round(l * 100)
        };
    }

    /**
     * Converte HSL para HEX
     * @param {number} h - Hue (0-360)
     * @param {number} s - Saturation (0-100)
     * @param {number} l - Lightness (0-100)
     * @returns {string} - Código HEX
     */
    hslToHex(h, s, l) {
        s /= 100;
        l /= 100;

        let c = (1 - Math.abs(2 * l - 1)) * s;
        let x = c * (1 - Math.abs((h / 60) % 2 - 1));
        let m = l - c / 2;
        let r = 0, g = 0, b = 0;

        if (0 <= h && h < 60) {
            r = c; g = x; b = 0;
        } else if (60 <= h && h < 120) {
            r = x; g = c; b = 0;
        } else if (120 <= h && h < 180) {
            r = 0; g = c; b = x;
        } else if (180 <= h && h < 240) {
            r = 0; g = x; b = c;
        } else if (240 <= h && h < 300) {
            r = x; g = 0; b = c;
        } else if (300 <= h && h < 360) {
            r = c; g = 0; b = x;
        }

        let rHex = Math.round((r + m) * 255).toString(16).padStart(2, '0');
        let gHex = Math.round((g + m) * 255).toString(16).padStart(2, '0');
        let bHex = Math.round((b + m) * 255).toString(16).padStart(2, '0');

        return `#${rHex}${gHex}${bHex}`;
    }

    /**
     * Gera escala completa de cores baseada em uma cor base
     * @param {string} baseHex - Cor base em HEX
     * @returns {object} - Objeto com todas as tonalidades
     */
    generateScale(baseHex) {
        const baseHSL = this.hexToHSL(baseHex);
        const scale = {};

        // Define o shade base (normalmente 500 é a cor média)
        const baseShade = 500;

        this.shades.forEach(shade => {
            let lightness;
            let saturation = baseHSL.s;

            if (shade < baseShade) {
                // Tons mais claros
                // Quanto menor o shade, maior a luminosidade
                const ratio = (baseShade - shade) / baseShade;
                lightness = baseHSL.l + (100 - baseHSL.l) * ratio;

                // Reduz saturação em tons muito claros
                if (shade <= 100) {
                    saturation = baseHSL.s * (0.3 + (shade / 100) * 0.7);
                }
            } else if (shade > baseShade) {
                // Tons mais escuros
                // Quanto maior o shade, menor a luminosidade
                const ratio = (shade - baseShade) / (900 - baseShade);
                lightness = baseHSL.l - (baseHSL.l * ratio * 0.9);

                // Aumenta saturação em tons médios-escuros
                if (shade <= 700) {
                    saturation = Math.min(100, baseHSL.s * (1 + ratio * 0.2));
                }
            } else {
                // Shade 500 - cor base
                lightness = baseHSL.l;
            }

            // Garante que os valores estão dentro dos limites
            lightness = Math.max(0, Math.min(100, lightness));
            saturation = Math.max(0, Math.min(100, saturation));

            const hex = this.hslToHex(baseHSL.h, saturation, lightness);

            scale[shade] = {
                hex: hex,
                hsl: { h: baseHSL.h, s: Math.round(saturation), l: Math.round(lightness) },
                rgb: this.hexToRGB(hex)
            };
        });

        return scale;
    }

    /**
     * Converte HEX para RGB
     * @param {string} hex - Código HEX
     * @returns {object} - {r, g, b}
     */
    hexToRGB(hex) {
        hex = hex.replace('#', '');
        return {
            r: parseInt(hex.substring(0, 2), 16),
            g: parseInt(hex.substring(2, 4), 16),
            b: parseInt(hex.substring(4, 6), 16)
        };
    }

    /**
     * Valida se uma string é um HEX válido
     * @param {string} hex - String para validar
     * @returns {boolean}
     */
    isValidHex(hex) {
        return /^#?[0-9A-F]{6}$/i.test(hex);
    }

    /**
     * Normaliza HEX (garante que tenha #)
     * @param {string} hex - Código HEX
     * @returns {string}
     */
    normalizeHex(hex) {
        hex = hex.trim();
        if (!hex.startsWith('#')) {
            hex = '#' + hex;
        }
        return hex.toUpperCase();
    }

    /**
     * Gera uma cor complementar
     * @param {string} hex - Cor base
     * @returns {string} - Cor complementar em HEX
     */
    getComplementaryColor(hex) {
        const hsl = this.hexToHSL(hex);
        const complementaryH = (hsl.h + 180) % 360;
        return this.hslToHex(complementaryH, hsl.s, hsl.l);
    }

    /**
     * Gera cores análogas
     * @param {string} hex - Cor base
     * @returns {array} - Array de cores análogas
     */
    getAnalogousColors(hex) {
        const hsl = this.hexToHSL(hex);
        return [
            this.hslToHex((hsl.h - 30 + 360) % 360, hsl.s, hsl.l),
            hex,
            this.hslToHex((hsl.h + 30) % 360, hsl.s, hsl.l)
        ];
    }
}

// Exporta a classe para uso global
window.ColorGenerator = ColorGenerator;
