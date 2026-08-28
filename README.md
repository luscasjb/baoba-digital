# Baobá Digital — Acervo de Memória Africana e Afro-Brasileira

Site autoral desenvolvido com HTML5, CSS3, Bootstrap 5 e JavaScript, a partir da
leitura do artigo *The Dilemmas of Digital Patrimonialization: The Digital Museum
of African and Afro-Brazilian Memory*, de Livio Sansone (History in Africa, v. 40,
2013), e da análise do [Museu Afro Digital da UFBA](https://museuafrodigital.ufba.br/).

O projeto simula um acervo digital de memória afro-brasileira: um museu que não
guarda originais, mas garante o acesso a eles. A proposta responde diretamente ao
problema levantado no artigo - a Lei nº 10.639/2003 tornou obrigatório o ensino de
história e cultura afro-brasileira, mas esse ensino não se sustenta sem coleções de
documentos, imagens e registros sonoros disponíveis para consulta.

## Páginas

| Arquivo | Conteúdo |
| --- | --- |
| `index.html` | Capa em carrossel, apresentação do projeto, números do acervo, itens em destaque e as quatro políticas de formação da coleção |
| `acervo.html` | Doze itens catalogados, com filtro por tipo de suporte, busca por texto e ficha técnica detalhada |
| `linha-do-tempo.html` | Cronologia comentada em três períodos, com tabela de relação entre marcos históricos e fontes |
| `saberes.html` | Patrimônio cultural imaterial afro-brasileiro e o andamento das galerias em digitalização |
| `contribua.html` | Formulário de doação digital com validação, orientações de conservação e perguntas frequentes |
| `sobre.html` | Fundamentação do projeto, núcleos regionais, dilemas do acervo e referências bibliográficas |

## Estrutura de arquivos

```
baoba-digital/
├── index.html
├── acervo.html
├── linha-do-tempo.html
├── saberes.html
├── contribua.html
├── sobre.html
├── css/
│   └── estilo.css          folha de estilos autoral, organizada em 8 seções
├── js/
│   └── principal.js        scripts próprios do site
└── img/
    ├── favicon.svg
    ├── destaque-1..3.svg   imagens da capa
    ├── acervo-01..12.svg   ilustrações dos itens do acervo
    └── faixa-*.svg         faixas das páginas internas
```

## Recursos do Bootstrap utilizados

- Sistema de grid responsivo (`container`, `row`, `col-sm`, `col-md`, `col-lg`) e calhas
- Navbar com `collapse`, `dropdown` e comportamento `sticky-top`
- Carrossel com indicadores, controles e legendas
- Cards, badges, alerts, breadcrumb e list-group
- Modal, offcanvas, toast e tooltip
- Acordeão e abas no formato `nav-pills`
- Tabelas responsivas com `table-responsive` e `table-group-divider`
- Barras de progresso com atributos ARIA
- Formulários: `form-control`, `form-select`, `input-group`, `form-check`,
  `form-text` e validação nativa com `was-validated` / `invalid-feedback`
- Ícones da biblioteca Bootstrap Icons
- Classes utilitárias de espaçamento, exibição, flex e tipografia

## Recursos próprios

**CSS**

- Variáveis CSS com a paleta do projeto (anil, ocre, urucum, verde e papel)
- Sobrescrita das variáveis do próprio Bootstrap (`--bs-body-bg`, `--bs-body-color`,
  `--bs-link-color-rgb`) para adaptar o framework à identidade visual
- Componente de ficha catalográfica, linha do tempo alternada, cartões de conceito
  e etiquetas de seção
- Foco visível para navegação por teclado, atalho "pular para o conteúdo" e respeito
  a `prefers-reduced-motion`

**JavaScript**

- Filtro por categoria e busca por texto no acervo, com contagem de resultados e
  aviso quando nada é encontrado
- Preenchimento dinâmico da ficha do item no modal, via atributos `data-*`
- Contagem animada dos números do acervo com `IntersectionObserver`
- Revelação dos blocos conforme a rolagem, aplicada somente quando há JavaScript
  ativo, para que o conteúdo continue visível sem script
- Validação do formulário com mensagens por campo e confirmação via toast
  (o formulário confere os dados no navegador e não faz envio: o site é
  estático e não possui servidor)
- Botão de retorno ao topo e ano do rodapé preenchido automaticamente

## Como executar

O site é estático e não depende de servidor ou backend. Basta clonar o repositório
e abrir `index.html` no navegador:

```bash
git clone https://github.com/luscasjb/baoba-digital.git
cd baoba-digital
```

Bootstrap e Bootstrap Icons são carregados por CDN, portanto é necessário estar
conectado à internet na primeira visita.

## Observação sobre o conteúdo

As informações históricas, as leis citadas, os registros de patrimônio imaterial e
as políticas de acervo (repatriação digital, doação digital, etnografia digital e
generosidade digital) seguem a bibliografia consultada.

Os itens do acervo, os códigos de catálogo e as ilustrações são uma **simulação
didática**, criada para demonstrar o funcionamento da interface. As imagens são
composições geométricas originais em SVG, produzidas para o projeto — não há
imagem de terceiros no repositório.

A ausência de fotografias é deliberada e está explicada dentro do próprio site,
na página `sobre.html`: um acervo que condiciona a publicação à autorização de
quem aparece na imagem não ilustra as próprias páginas com fotografia de
terceiros. As composições servem para distinguir um item do outro, não para
representar o documento descrito na ficha.

Os números exibidos na página inicial correspondem ao que está de fato publicado
no site: 12 itens catalogados, 6 tipos de suporte, 5 estados de origem e 4
núcleos regionais. Todos podem ser conferidos na página do acervo.

## Referências

- SANSONE, Livio. The dilemmas of digital patrimonialization: the Digital Museum of
  African and Afro-Brazilian memory. *History in Africa*, v. 40, p. 257–273, 2013.
- SANTOS, Myrian Sepúlveda dos. Museums without a past: the Brazilian case.
  *International Journal of Cultural Studies*, v. 6, n. 2, p. 180–201, 2003.
- BRASIL. *Lei nº 10.639, de 9 de janeiro de 2003*. Brasília, 2003.
- MUSEU AFRO DIGITAL DA MEMÓRIA AFRICANA E AFRO-BRASILEIRA. Salvador: UFBA.
  Disponível em: https://museuafrodigital.ufba.br/.

---

Projeto acadêmico da disciplina de Desenvolvimento para Internet.
