# Clone do Site - Yasmin Piovezan

Este é um clone do site da Yasmin Piovezan criado com React, Tailwind CSS e componentes modernos. O site está pronto para ser personalizado com suas próprias informações comerciais.

## 🚀 Como Executar o Projeto

### Pré-requisitos
- Node.js (versão 18 ou superior)
- npm ou pnpm

### Instalação e Execução
```bash
# Instalar dependências
npm install

# Executar em modo de desenvolvimento
npm run dev

# Construir para produção
npm run build
```

O site estará disponível em `http://localhost:5173/`

## ✏️ Como Personalizar com Suas Informações

### 1. Informações Pessoais/Empresariais
Edite o arquivo `src/App.jsx` e substitua as seguintes informações:

**Nome e Título:**
- Linha 35: `<span className="font-bold text-xl text-gray-800">Yasmin Piovezan</span>`
- Linha 67: `<h1 className="text-5xl md:text-7xl font-bold mb-6">`
- Linha 72: `<span className="text-gray-800">Piovezan</span>`

**Descrição Principal:**
- Linha 75: Substitua a descrição "Facilito o cumprimento de burocracias..."
- Linha 79: Substitua a descrição "Advogada e Gestora Cultural..."

**Informações de Contato:**
- Linha 95: `falecomtalhe@gmail.com` → Seu e-mail
- Linha 105: `(27) 99835-6603` → Seu telefone

### 2. Seção "Sobre"
**Localização:** Linhas 115-200

Personalize:
- Título da seção (linha 119)
- Subtítulo (linha 120)
- Descrição principal (linha 121)
- Texto "Transformando Visões em Realidade" (linha 127)
- Parágrafos descritivos (linhas 128-140)
- Lista "Minhas Paixões" (linhas 145-165)

### 3. Seção "Missão"
**Localização:** Linhas 175-195

Substitua:
- O texto da missão (linhas 182-190)
- Adapte para sua área de atuação e objetivos

### 4. Seção "Valores"
**Localização:** Linhas 197-250

Personalize os 4 valores principais:
- Excelência
- Colaboração  
- Inovação
- Impacto Social

Cada valor tem:
- Ícone (pode ser alterado)
- Título
- Descrição

### 5. Seção "Competências"
**Localização:** Linhas 252-320

Substitua as 6 competências:
- Visão (Inovação)
- Aprendizado Contínuo
- Flexibilidade
- Foco no Cliente
- Comunicação
- Respeito à Diversidade

### 6. Seção de Contato
**Localização:** Linhas 322-370

Atualize:
- Título da seção (linha 326)
- Descrição (linha 327)
- E-mail (linha 340)
- Telefone (linha 350)

### 7. Footer
**Localização:** Linhas 372-385

Personalize:
- Nome (linha 379)
- Slogan (linha 382)
- Copyright (linha 383)

## 🎨 Personalização de Cores

O site usa um esquema de cores baseado em gradientes rosa/roxo. Para alterar:

### Cores Principais
- `from-pink-500 to-purple-600` → Gradiente principal
- `from-pink-50 to-purple-50` → Fundo suave
- `text-purple-600` → Texto de destaque

### Como Alterar Cores
1. Substitua `pink` por sua cor preferida (ex: `blue`, `green`, `red`)
2. Substitua `purple` por uma cor complementar
3. Use o sistema de cores do Tailwind CSS

Exemplo de mudança para azul/verde:
```jsx
// De:
className="bg-gradient-to-r from-pink-500 to-purple-600"

// Para:
className="bg-gradient-to-r from-blue-500 to-green-600"
```

## 📱 Responsividade

O site é totalmente responsivo e funciona em:
- Desktop
- Tablet
- Mobile

## 🔧 Tecnologias Utilizadas

- **React** - Framework JavaScript
- **Tailwind CSS** - Framework de CSS
- **Lucide React** - Ícones
- **Vite** - Build tool
- **shadcn/ui** - Componentes UI

## 📦 Estrutura do Projeto

```
yasmin-clone/
├── public/
├── src/
│   ├── components/
│   │   └── ui/          # Componentes UI
│   ├── assets/          # Imagens e arquivos estáticos
│   ├── App.jsx          # Componente principal (EDITE AQUI)
│   ├── App.css          # Estilos
│   └── main.jsx         # Ponto de entrada
├── package.json
└── README.md
```

## 🚀 Deploy

Para fazer deploy do site:

1. **Build de produção:**
```bash
npm run build
```

2. **Deploy em serviços como:**
- Vercel
- Netlify
- GitHub Pages
- Heroku

O arquivo de build estará na pasta `dist/`

## 💡 Dicas Importantes

1. **Teste sempre** após fazer alterações
2. **Mantenha backup** do arquivo original
3. **Use git** para controle de versão
4. **Teste em diferentes dispositivos** (mobile, tablet, desktop)
5. **Otimize imagens** antes de adicionar ao projeto

## 🆘 Suporte

Se precisar de ajuda:
1. Verifique se todas as dependências estão instaladas
2. Certifique-se de que o Node.js está atualizado
3. Consulte a documentação do React e Tailwind CSS

---

**Boa sorte com seu novo site! 🎉**

