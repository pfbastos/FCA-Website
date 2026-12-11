<!-- README.md -->
<p align="center">
  <strong>FCA</strong><br>
  <sub>GESTÃO DE CONDOMÍNIO</sub>
</p>

<h1 align="center">FCA - Gestão de Condomínios</h1>

<p align="center">
  Site institucional em página única para administradora de condomínios,<br>
  com foco em transparência, confiança e conversão pelo WhatsApp.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Responsivo-5A4B8C?style=for-the-badge" alt="Responsivo">
  <img src="https://img.shields.io/badge/GitHub%20Pages-Pronto-161E3E?style=for-the-badge&logo=github&logoColor=white" alt="GitHub Pages">
</p>

<p align="center">
  <a href="#sobre">Sobre</a> •
  <a href="#funcionalidades">Funcionalidades</a> •
  <a href="#como-executar-localmente">Como executar</a> •
  <a href="#personalizacao">Personalização</a> •
  <a href="#deploy-no-github-pages">Deploy</a>
</p>

---

## Sobre

O site da **FCA - Gestão de Condomínios** foi criado para apresentar os serviços da empresa, transmitir credibilidade para síndicos e moradores e facilitar o primeiro contato por WhatsApp.

A identidade visual segue as cores do logo oficial da FCA: azul-marinho e roxo.

> **Atenção:** antes de publicar, substitua os telefones, e-mails, números e depoimentos de exemplo pelos dados reais da empresa. Veja a seção [Personalização](#personalizacao).

## Funcionalidades

- [x] Página institucional única em português (`pt-BR`)
- [x] Cabeçalho fixo com logo em SVG nas cores da FCA
- [x] Menu responsivo para celular
- [x] Seção hero com chamada para solicitação de proposta
- [x] Indicadores da empresa (condomínios atendidos, experiência, satisfação)
- [x] Seção "Sobre a FCA"
- [x] Serviços:
  - Gestão financeira
  - Portaria e segurança
  - Manutenção predial
  - Assembleias
  - Assessoria jurídica
  - Limpeza e conservação
- [x] Seção "Como funciona" em 4 passos
- [x] Depoimentos de clientes
- [x] FAQ com perguntas e respostas expansíveis
- [x] Formulário de contato que abre o WhatsApp com a mensagem pronta
- [x] Botão flutuante de WhatsApp
- [x] Animações suaves ao rolar a página
- [x] Layout responsivo para desktop, tablet e celular
- [x] Meta description para SEO básico

## Identidade visual

Paleta extraída do logo da FCA:

| Cor | Uso | Código |
|---|---|---|
| Azul-marinho | Símbolo, títulos e rodapé | `#161E3E` |
| Roxo principal | Logo "FCA", botões e destaques | `#5A4B8C` |
| Roxo intermediário | Detalhes do símbolo | `#3D4670` |
| Lavanda claro | Destaques sobre fundo escuro | `#CFC6EE` |
| Lavanda suave | Fundo de ícones e selos | `#EFEBF7` |
| Branco | Fundo principal | `#FFFFFF` |

Fontes utilizadas: **Sora** para títulos e **Inter** para textos.

## Tecnologias utilizadas

- HTML5
- CSS3
- JavaScript vanilla
- Google Fonts
- Imagens do Unsplash como placeholder

> O projeto não utiliza banco de dados, framework ou etapa de build. O envio do formulário é feito diretamente para o WhatsApp.

## Estrutura do projeto

```text
.
├── index.html   # Estrutura, estilos e scripts do site
├── README.md    # Documentação do projeto
└── logo.png     # Opcional: logo oficial, caso prefira usá-lo
```

## Como executar localmente

Na raiz do projeto, execute:

```bash
python -m http.server 8000
```

Depois abra no navegador:

```text
http://localhost:8000
```

Também é possível abrir o arquivo `index.html` diretamente no navegador ou usar a extensão **Live Server** no VS Code.

## Personalização

Antes de publicar o site, revise os itens abaixo:

### 1. WhatsApp

Substitua o número de exemplo `5511999999999` pelo WhatsApp real da FCA, nos dois locais:

1. No link do botão flutuante (`https://wa.me/...`)
2. Na variável `WHATSAPP_NUMBER` no JavaScript do formulário

Use apenas DDI + DDD + número, somente dígitos. Exemplo: `5511999999999`.

### 2. Contatos

Atualize no rodapé e na seção de contato:

- Telefone/WhatsApp
- E-mail `contato@fcagestao.com.br`
- Cidade e região de atendimento
- Horário de atendimento

### 3. Conteúdo institucional

- Números em destaque: `+150 condomínios`, `+10 anos`, `98%`, `24h`
- Textos dos serviços
- Depoimentos e nomes das pessoas/condomínios
- Perguntas do FAQ

### 4. Imagens

As imagens atuais são placeholders do Unsplash. Troque-as por fotos reais de condomínios atendidos, equipe ou áreas comuns, sempre que possível.

### 5. Logo oficial

O símbolo atual foi recriado em SVG no código. Se preferir usar o arquivo oficial:

1. Salve a imagem como `logo.png` na raiz do projeto
2. No cabeçalho, substitua o SVG e o texto por:

```html
<img class="logo-img" src="logo.png" alt="FCA Gestão de Condomínio">
```

## Deploy no GitHub Pages

1. Envie o `index.html` para a branch `main` do repositório
2. Acesse **Settings → Pages**
3. Em **Build and deployment**, selecione:
   - Source: `Deploy from a branch`
   - Branch: `main`
   - Folder: `/ (root)`
4. Clique em **Save**
5. Acesse a URL gerada, no formato:

```text
https://seu-usuario.github.io/nome-do-repositorio/
```

## Roadmap

Funcionalidades ainda **não** implementadas, como sugestões para próximas versões:

- [ ] Área do morador / portal do síndico
- [ ] Formulário salvando os dados em e-mail, planilha ou CRM
- [ ] Blog ou central de avisos do condomínio
- [ ] Domínio próprio personalizado
- [ ] Páginas separadas para cada serviço

## Licença

© FCA - Gestão de Condomínios. Todos os direitos reservados.

> Defina uma licença neste repositório se ele for público, ou mantenha-o privado caso contenha informações comerciais sensíveis.

## Contato

Substitua pelos canais oficiais da empresa:

- **Site:** em breve
- **E-mail:** contato@fcagestao.com.br
- **WhatsApp:** (11) 99999-9999