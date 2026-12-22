<div align="center">

  <h1>FEHCAPAS</h1>

  <p><strong>Sua capa conta a sua história.</strong></p>

  <p>
    Landing page de uma marca conceito de capinhas personalizáveis para celular,
    criada para apresentar coleções e destacar uma experiência visual de personalização.
  </p>

  <a href="https://github.com/euFehVieira/FehCapas">
    <img src="https://img.shields.io/badge/REPOSITÓRIO-181717?style=for-the-badge&logo=github&logoColor=white" alt="Repositório no GitHub" />
  </a>
  <img src="https://img.shields.io/badge/STATUS-PROJETO%20CONCLUÍDO-2EA44F?style=for-the-badge" alt="Projeto concluído" />

  <br><br>

  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5" />
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3" />
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript" />
  <img src="https://img.shields.io/badge/GSAP-88CE02?style=for-the-badge&logo=greensock&logoColor=black" alt="GSAP" />

</div>

---

## Sobre o projeto

O **FEHCAPAS** é uma landing page desenvolvida para uma marca conceito de capinhas de celular. O projeto apresenta a identidade da marca, destaca seus diferenciais, mostra coleções e introduz visualmente a possibilidade de personalizar uma capinha.

A interface foi planejada a partir de um protótipo no **Figma** e implementada com HTML, CSS e JavaScript. Durante o desenvolvimento, o foco foi transformar o layout em uma experiência mais completa, com responsividade, navegação adaptada para dispositivos móveis e animações que valorizam o conteúdo sem comprometer a leitura.

## Objetivos do projeto

- Transformar um protótipo do Figma em uma interface web.
- Construir uma landing page com identidade visual consistente.
- Organizar o conteúdo em seções claras e intuitivas.
- Trabalhar layouts responsivos para desktop, tablet e celular.
- Aplicar interações, transições e animações à interface.
- Praticar organização de código e versionamento com Git e GitHub.

## Seções da página

| Seção | O que apresenta |
|---|---|
| **Header** | Logo, navegação pelas seções e chamada para personalização. No celular, a navegação utiliza um menu expansível. |
| **Hero** | Apresentação da marca, mensagem principal e chamada para conhecer a personalização. |
| **Diferenciais** | Destaques sobre a proposta da marca e a experiência oferecida. |
| **Sobre** | Explica a experiência FEHCAPAS em etapas: escolher o modelo, personalizar e visualizar. |
| **Monte sua capa** | Demonstra visualmente opções de edição, como cor, foto, texto e arte, ao lado da imagem do produto. |
| **Coleções** | Apresenta estilos de capinhas e seus respectivos valores. |
| **Footer** | Reforça a identidade da marca e reúne links para GitHub e LinkedIn. |

## Funcionalidades e interações

- Navegação por âncoras entre as seções da página.
- Menu mobile que abre e fecha, atualiza atributos de acessibilidade e pode ser fechado com a tecla `Escape` ou ao selecionar um link.
- Efeitos de hover nos links da navegação, CTAs, botões, cards e links das coleções.
- Transições visuais com destaque em laranja, elevação, brilho e movimento sutil.
- Animações de entrada dos elementos conforme a rolagem da página.
- Animação de apresentação do Hero e dos títulos.
- Movimento flutuante na imagem principal do produto.
- Efeito de interação nas imagens dos cards de coleção.
- Contador animado na faixa de diferenciais.
- Respeito à preferência do sistema por movimento reduzido (`prefers-reduced-motion`).

> **Observação:** a área de personalização é uma demonstração visual da proposta da experiência. Os controles COR, FOTO, TEXTO e ARTE ainda não executam um editor real; o projeto também não possui backend, carrinho ou checkout.

## Tecnologias e ferramentas

### Desenvolvimento

- **HTML5:** estrutura da página e organização semântica do conteúdo.
- **CSS3:** identidade visual, Flexbox, Grid, media queries, responsividade, estados de interação e animações de hover.
- **JavaScript:** comportamento do menu mobile e integração das animações.
- **GSAP 3:** animações de entrada, transições ligadas à rolagem e movimento dos elementos.
- **ScrollTrigger:** acionamento de animações conforme os elementos entram na área visível.
- **SplitText:** animação dos títulos divididos em palavras.
- **Google Fonts:** famílias tipográficas Poppins e Inter.

As bibliotecas GSAP são carregadas por CDN no próprio HTML. Não há processo de instalação de dependências ou build configurado neste projeto.

### Design e fluxo de trabalho

- **Figma:** prototipação e referência visual da interface.
- **Visual Studio Code:** ambiente de desenvolvimento.
- **Git e GitHub:** controle de versão, branches, commits e integração das etapas por Pull Requests.

### Inteligência artificial como apoio

Durante o desenvolvimento, também foram utilizadas ferramentas de inteligência artificial como apoio ao processo:

- **ChatGPT:** orientação durante o desenvolvimento, esclarecimento de dúvidas, apoio na compreensão de conceitos e organização das etapas do projeto.
- **Claude:** apoio na implementação e nos ajustes de responsividade, além da criação e refinamento das animações utilizando GSAP.

As ferramentas foram utilizadas como suporte ao desenvolvimento e ao aprendizado, auxiliando na resolução de problemas e na evolução da interface.

## Responsividade e experiência

A interface possui regras específicas para diferentes larguras de tela, com ajustes em tipografia, espaçamentos, imagens, navegação, cards e organização das seções.

- **Desktop:** composição ampla, com seções e elementos distribuídos horizontalmente.
- **Tablet:** adaptação de colunas, cards, espaçamentos e proporções.
- **Celular:** menu compacto, conteúdo reorganizado e botões com áreas de toque maiores.
- **Telas estreitas:** ajustes adicionais para larguras próximas de 320px.

Também foram incluídas regras para respeitar usuários que preferem movimento reduzido.

## Identidade visual

A identidade da FEHCAPAS combina tons escuros, superfícies claras e laranja para criar contraste e destacar os principais elementos da interface.

| Elemento | Cor |
|---|---|
| Laranja principal | `#F5631F` |
| Preto | `#0E0E0E` |
| Off-white | `#F7F6F2` |
| Tipografia | Poppins e Inter |

## Como executar o projeto

O projeto é estático e não exige instalação de dependências.

**1. Clone o repositório**

```bash
git clone https://github.com/euFehVieira/FehCapas.git
```

**2. Entre na pasta**

```bash
cd FehCapas
```

**3. Abra no navegador**

Abra o arquivo `index.html` diretamente no navegador ou utilize a extensão **Live Server** no Visual Studio Code.

> É necessária conexão com a internet para carregar as fontes do Google Fonts e as bibliotecas GSAP utilizadas pelas animações.

## Estrutura do projeto

```
FehCapas/
├── images/
│   ├── capinha2.png
│   ├── capinhas.png
│   ├── celular 1.png
│   ├── celular 2.png
│   ├── celular 3.png
│   ├── github.png
│   ├── linkedin.png
│   └── seta.svg
├── animations.js
├── index.html
├── style.css
└── README.md
```

## Processo de desenvolvimento

O desenvolvimento foi dividido em etapas para facilitar a construção e a manutenção de cada seção da landing page.

O Git foi utilizado para organizar o trabalho com branches específicas, commits descritivos e Pull Requests. Após a revisão, as alterações foram integradas à branch principal (`main`).

Esse fluxo ajudou a praticar o versionamento de código e a manter um histórico organizado da evolução do projeto.

## Melhorias e próximos passos

O desenvolvimento da landing page foi concluído. As funcionalidades abaixo representam possíveis evoluções futuras, caso o projeto avance para uma experiência de compra e personalização completa.

- [x] Estrutura inicial da landing page
- [x] Header e navegação
- [x] Seção Hero
- [x] Faixa de diferenciais
- [x] Seção Sobre
- [x] Seção visual de personalização
- [x] Seção de coleções
- [x] Footer
- [x] Layout responsivo para desktop, tablet e celular
- [x] Menu mobile
- [x] Animações com GSAP, ScrollTrigger e SplitText
- [x] Efeitos de hover e transições nos elementos interativos
- [x] Suporte à preferência por movimento reduzido
- [ ] Implementar o editor funcional de personalização
- [ ] Conectar os links das coleções a páginas ou destinos reais
- [ ] Realizar uma revisão final de acessibilidade e testes em dispositivos

---

## Desenvolvedor

<div align="center">

  **Fernando Vieira**

  Desenvolvedor Front-end | UI/UX Designer

  <a href="https://github.com/euFehVieira">
    <img src="https://img.shields.io/badge/GitHub-euFehVieira-181717?style=for-the-badge&logo=github" alt="GitHub de Fernando Vieira" />
  </a>

  <a href="https://www.linkedin.com/in/perfilfernandovieira/">
    <img src="https://img.shields.io/badge/LinkedIn-Fernando%20Vieira-0A66C2?style=for-the-badge&logo=linkedin" alt="LinkedIn de Fernando Vieira" />
  </a>

</div>

---

<div align="center">

  <sub>FEHCAPAS — Personalize do seu jeito. 🧡</sub>

</div>
