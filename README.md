# Bootstrap Color Generator

Uma ferramenta web completa e moderna para gerar escalas de cores personalizadas para Bootstrap 5, com preview de componentes em tempo real e exportação de código pronta para uso.

## 🎯 Características

### Funcionalidades Principais

- **Geração Inteligente de Cores**: Algoritmo baseado em HSL que cria escalas harmoniosas de 10 tonalidades (50-900)
- **Input Flexível**: Aceita códigos HEX via texto ou color picker nativo
- **Cores Preset**: 10 cores rápidas baseadas nas cores padrão do Bootstrap
- **Preview em Tempo Real**: Visualize componentes Bootstrap reais com suas cores customizadas
- **Verificação de Acessibilidade**: Análise automática de contraste WCAG AA/AAA
- **Exportação de Código**: Copie código CSS ou SCSS pronto para usar
- **Dark Mode**: Suporte completo a tema escuro
- **Totalmente Responsivo**: Interface adaptável a qualquer dispositivo

### Componentes Bootstrap com Preview

- Botões (primary, outline, disabled, tamanhos)
- Alerts
- Badges (rounded e pill)
- Cards com headers
- Backgrounds e textos
- Progress bars
- Spinners
- Form controls (checkboxes e radios)

## 🏗️ Arquitetura

### Estrutura de Arquivos

```
ui-color/
├── index.html              # Estrutura HTML principal
├── css/
│   └── styles.css         # Estilos customizados
├── js/
│   ├── color-generator.js # Algoritmo de geração de cores
│   ├── contrast-checker.js # Verificação de acessibilidade WCAG
│   └── app.js             # Orquestração principal da aplicação
└── README.md              # Documentação
```

### Módulos JavaScript

#### 1. ColorGenerator (`color-generator.js`)

Responsável pela geração da escala de cores usando matemática HSL.

**Principais métodos:**

- `generateScale(hex)`: Gera escala completa de 10 tonalidades
- `hexToHSL(hex)`: Converte HEX para HSL
- `hslToHex(h, s, l)`: Converte HSL para HEX
- `isValidHex(hex)`: Valida códigos HEX

**Algoritmo:**

- Converte cor base para HSL
- Para tons claros (50-400): Aumenta luminosidade e reduz saturação
- Para tons escuros (600-900): Reduz luminosidade e aumenta saturação
- Tom 500: Cor base inalterada

#### 2. ContrastChecker (`contrast-checker.js`)

Implementa as diretrizes WCAG 2.1 para verificação de contraste.

**Principais métodos:**

- `getContrastRatio(rgb1, rgb2)`: Calcula razão de contraste (1-21)
- `checkWCAGCompliance(ratio)`: Verifica conformidade AA/AAA
- `getBestTextColor(bgRGB)`: Retorna melhor cor de texto (preto/branco)
- `getContrastInfo(color, bg)`: Informações completas de contraste

**Padrões WCAG:**

- AA Normal: 4.5:1
- AA Large: 3:1
- AAA Normal: 7:1
- AAA Large: 4.5:1

#### 3. BootstrapColorApp (`app.js`)

Orquestra toda a aplicação e gerencia a UI.

**Principais funcionalidades:**

- Event listeners para inputs de cor
- Renderização dinâmica da escala
- Atualização de estilos CSS em tempo real
- Geração e cópia de código CSS/SCSS
- Gerenciamento de tema (light/dark)

## 🚀 Como Usar

### Instalação

1. Clone ou baixe os arquivos para seu servidor web
2. Abra `index.html` em um navegador moderno
3. Pronto! Nenhuma dependência externa além do Bootstrap CDN

### Uso Básico

1. **Escolha uma Cor**

   - Digite um código HEX no campo de texto
   - Use o color picker nativo
   - Clique em uma das cores preset

2. **Visualize a Escala**

   - A escala de 10 tons é gerada automaticamente
   - Clique em qualquer tonalidade para copiar seu código HEX

3. **Analise Componentes**

   - Role para ver previews de componentes Bootstrap reais
   - Visualize contraste e acessibilidade

4. **Exporte o Código**
   - Clique em "Copiar CSS" para CSS puro
   - Clique em "Copiar SCSS" para variáveis Sass
   - O código é copiado automaticamente

### Exemplo de Código Exportado

**CSS:**

```css
:root {
  --bs-primary: #0d6efd;
  --bs-primary-50: #e7f1ff;
  --bs-primary-100: #d0e3ff;
  /* ... */
  --bs-primary-900: #031633;
}
```

**SCSS:**

```scss
$primary: #0d6efd;
$primary-50: #e7f1ff;
$primary-100: #d0e3ff;
// ...

$theme-colors: (
  "primary": $primary,
);
```

## 🎨 Personalizando Bootstrap

### Método 1: CSS Custom Properties

```html
<link rel="stylesheet" href="bootstrap.min.css" />
<style>
  /* Cole o CSS exportado aqui */
  :root {
    --bs-primary: #sua-cor;
  }
</style>
```

### Método 2: SCSS (Recomendado)

```scss
// Cole as variáveis exportadas
$primary: #sua-cor;

// Importe o Bootstrap
@import "bootstrap/scss/bootstrap";
```

## 🔧 Tecnologias Utilizadas

- **HTML5**: Estrutura semântica
- **Bootstrap 5.3**: Framework CSS e componentes
- **Bootstrap Icons**: Ícones vetoriais
- **Vanilla JavaScript**: Sem dependências adicionais
- **CSS3**: Animações e transições modernas

## 📱 Responsividade

A aplicação é totalmente responsiva com breakpoints otimizados:

- **Mobile** (< 576px): Layout de 2 colunas para a escala
- **Tablet** (576px - 991px): Layout adaptável
- **Desktop** (> 992px): Sidebar fixa com conteúdo principal

## ♿ Acessibilidade

- Navegação completa por teclado
- Focus visible para todos os elementos interativos
- Verificação automática de contraste WCAG
- Suporte a `prefers-reduced-motion`
- Texto alternativo e labels apropriados

## 🌙 Dark Mode

O dark mode é implementado usando o atributo `data-bs-theme` do Bootstrap 5.3:

- Alternância via botão no header
- Preferência salva em localStorage
- Ajustes automáticos de contraste e sombras

## 🧪 Compatibilidade

### Navegadores Suportados

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

### Recursos Necessários

- JavaScript habilitado
- Clipboard API (para copiar código)
- CSS Grid e Flexbox
- Custom Properties (CSS Variables)

## 📊 Performance

- **Carregamento inicial**: < 100KB (sem cache)
- **Bootstrap CDN**: Cache automático
- **Animações**: GPU-accelerated
- **Lazy loading**: Não aplicável (SPA simples)

## 🐛 Solução de Problemas

### Cores não atualizam

- Verifique se JavaScript está habilitado
- Confirme que o código HEX é válido (#RRGGBB)

### Código não copia

- Verifique permissões do navegador para clipboard
- Use navegador moderno com Clipboard API

### Dark mode não funciona

- Limpe localStorage
- Verifique compatibilidade com Bootstrap 5.3+

## 🤝 Contribuindo

Este projeto é código aberto. Sugestões de melhorias:

1. Adicionar mais formatos de exportação (JSON, Tailwind, etc.)
2. Implementar geração de paletas complementares
3. Adicionar histórico de cores recentes
4. Criar presets temáticos (corporate, vibrant, pastel, etc.)

## 📝 Licença

Este projeto é livre para uso pessoal e comercial.

## 🙏 Créditos

- Construído com [Bootstrap 5](https://getbootstrap.com)
- Ícones por [Bootstrap Icons](https://icons.getbootstrap.com)

---

**Desenvolvido com ❤️ para a comunidade Bootstrap**
