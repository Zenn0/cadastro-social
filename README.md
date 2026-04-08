# Cadastro Social — Prefeitura de Santa Maria de Jetibá

Formulário web do **Anexo V — Modelo de Cadastro Social** para Estudo de Viabilidade de Regularização Fundiária.

---

## 📁 Estrutura do projeto

```
cadastro-social/
├── index.html        ← Página principal (abra no navegador)
├── css/
│   └── style.css     ← Todos os estilos
├── js/
│   └── script.js     ← Navegação, validação e máscaras
└── README.md
```

---

## 🚀 Como usar

1. Abra a pasta no **VSCode**
2. Instale a extensão **Live Server** (recomendado)
3. Clique com botão direito em `index.html` → **Open with Live Server**

Ou simplesmente **dê duplo clique** em `index.html` para abrir no navegador.

---

## 📋 Seções do formulário

| # | Seção |
|---|-------|
| 1 | Identificação do Beneficiário |
| 2 | Dados do Cônjuge |
| 3 | Endereço Residencial |
| 3 | Identificação do Imóvel a ser Regularizado |
| 4 | Condições de Moradia |
| 5 | Informações Complementares |

---

## 🛠️ Personalização

- **Cores**: edite as variáveis no topo de `css/style.css` (`:root { ... }`)
- **Fontes**: troque o `@import` do Google Fonts no início do CSS
- **Campos**: adicione ou remova campos no `index.html`
- **Envio**: no `js/script.js`, função `submitForm()`, substitua o `alert` por uma chamada `fetch()` para seu backend

---

## 📦 Sem dependências externas

O projeto usa apenas **HTML, CSS e JS puros** — sem frameworks ou bibliotecas.  
A única conexão externa é o Google Fonts (pode ser removida para uso offline).
