# Império Digital

Landing page em português brasileiro, inglês e espanhol para consulta comercial de Business Managers pelo WhatsApp. O catálogo, as mensagens de contato e as informações institucionais são renderizados em HTML pelo Next.js App Router. O navegador acrescenta as interações, a comparação e os efeitos de movimento. As fontes e imagens são servidas pelo próprio projeto.

## Executar localmente

Use Node.js 22 LTS ou superior compatível com Next.js 16 e npm. Comandos para a raiz do projeto, onde está o `package.json`.

```sh
npm ci
npm run dev
```

Abra o endereço indicado pelo Next.js no terminal. `/pt`, `/en` e `/es` abrem um idioma específico. A rota `/` consulta primeiro o cookie de preferência `imperio-language`, depois o idioma enviado pelo navegador e utiliza português como padrão. O conteúdo comercial está disponível sem uma conta.

## Verificação e execução de produção

```sh
npm run typecheck
npm run build
npm start
```

A suíte de navegação usa Playwright. Rode `npx playwright install chromium` se o navegador de testes ainda não estiver instalado e execute `npm test`.

## Direção visual e movimento

A coroa original aparece em três vistas de uma peça azul composta por metal e vidro. O visitante pode girar entre as vistas pelos controles ou por gesto lateral no celular. Os cartões representam as cinco categorias com placas sobrepostas em perspectiva. A demonstração da API avança sob controle do visitante, e a linha de aquisição acompanha a rolagem. A preferência de movimento reduzido é respeitada. A composição combina imagens WebP, CSS e ícones Lucide, sem exigir WebGL para consultar o catálogo.

## Verificação da entrega

O build de produção e a verificação de tipos passaram. Os 16 testes Playwright cobriram larguras entre 360 e 1920 px, links de WhatsApp por produto, conteúdo localizado, navegação, comparação, FAQ, modal e privacidade. A auditoria axe avaliou seis estados, incluindo o comparativo aberto, o modal de produto e o menu móvel. O resultado foi zero violações detectadas nesses estados.

No Lighthouse 13.6, a execução local final mediu desempenho de 96/100 no celular e 100/100 no desktop. O LCP foi de 2,79 s e 0,62 s, respectivamente. O CLS foi zero nos dois perfis e a acessibilidade recebeu 100/100 em ambos. O LCP móvel ficou acima da meta de 2,5 s. O INP depende de tráfego real. A indexação permanece desativada na prévia sem domínio, com nota de SEO de 66/100.

## Editar conteúdo

- `lib/business.ts` concentra o WhatsApp, Instagram, indicadores, idiomas e capacidades comerciais. 
- `content/home.ts` contém as traduções da apresentação e do catálogo. `content/sections.ts` reúne as traduções institucionais, a demonstração de mensageria, o FAQ e os depoimentos. Atualize os três idiomas quando revisar condições ou categorias.
- `assets/originals` conserva a marca fornecida. `public/media` contém os arquivos usados pela página. Ao substituir uma imagem, preserve a proporção dos símbolos e forneça as variantes pequenas consumidas no celular.
- Para exibir um depoimento autorizado, adicione uma entrada a `testimonials` em `content/sections.ts`, seguindo o tipo `Testimonial`. Informe `name` e `quote`. Os campos opcionais são `company`, `photo`, `date`, `feedbackImage` e `language`. Use caminhos locais para fotografias e reproduções autorizadas. Com a lista vazia, a seção fica oculta.

## Domínio e Vercel

1. Na conta autorizada da empresa, importe o repositório pela opção **Add New → Project** da Vercel. Selecione a pasta que contém `package.json` e o preset **Next.js**. Mantenha os padrões de instalação, build e diretório de saída do framework.
2. Copie as variáveis de `.env.example` para **Settings → Environment Variables**. Para desenvolvimento local, copie para `.env.local`. Defina `NEXT_PUBLIC_SITE_URL` com a origem HTTPS oficial somente no ambiente que deve ser indexado. Sem esse valor, o site envia `noindex`, bloqueia indexação em `robots.txt` e omite os links canônicos.
3. Em **Settings → Domains**, adicione o domínio aprovado e aplique no provedor DNS os registros apresentados pela Vercel. Confirme o certificado HTTPS, gere o deployment e confira o domínio, os compartilhamentos e o WhatsApp em produção. Para configurar por projeto ou modificar variáveis públicas, gere um novo build. [Next.js na Vercel](https://vercel.com/docs/frameworks/full-stack/nextjs)

O sitemap lista as seis páginas localizadas quando existe domínio oficial. As páginas incluem alternativas `hreflang`, metadados sociais e política de privacidade em cada idioma. A página inicial inclui os dados estruturados da organização. A política de segurança aceita os scripts da aplicação por origem e nonce. Os scripts de medição ficam restritos a um documento separado.

## Medição opcional

Deixe `NEXT_PUBLIC_GA4_ID` e `NEXT_PUBLIC_META_PIXEL_ID` vazios para disponibilizar a página sem rastreamento. Para ativar uma ferramenta, informe seu identificador público real, gere um novo build e revise a política de privacidade. Os dois fornecedores podem ser autorizados individualmente. O visitante também pode recusar ambos ou rever a decisão nas preferências de privacidade. A política mostra quais fornecedores estão configurados.

Após a autorização, `lib/analytics.ts` aceita apenas eventos conhecidos e atributos específicos. `public/measurement/bridge.js` carrega os fornecedores em um documento de mesma origem, sem os parâmetros da URL de navegação ou o texto de mensagens. O site mede visualizações, seleção de categoria, abertura da consulta, mudança de idioma e intenção de contato. Os eventos de visualização e seleção usam `view_item` e `select_item` no GA4. O Pixel registra `PageView` e `ViewContent` para visualizações. Um clique no WhatsApp representa intenção de contato. A conclusão da negociação ocorre no atendimento comercial.

Para atribuição, configure `NEXT_PUBLIC_CAMPAIGN_TAGS` com a lista de valores públicos aprovados, separados por vírgula. Use letras, números, hífen ou sublinhado e limite cada valor a 64 caracteres. A lista é aplicada a `utm_source`, `utm_medium`, `utm_campaign`, `utm_term` e `utm_content`. Somente valores dessa lista podem permanecer no `sessionStorage` da aba após consentimento. Mantenha qualquer identificação pessoal fora dos nomes de campanhas. Verifique o fluxo de consentimento e a recepção dos eventos nas contas reais antes de usar os dados em relatórios. [Consentimento do Google](https://developers.google.com/tag-platform/security/guides/consent) · [Consentimento do Meta Pixel](https://developers.facebook.com/documentation/meta-pixel/implementation/gdpr)

## Conferências comerciais antes da publicação

Confirme com a empresa, no momento da publicação, a disponibilidade das categorias, a métrica e a janela de capacidade, os procedimentos de fornecimento e as condições contratuais da garantia de 48 horas. Confira os números institucionais, o canal de privacidade, os dados de identificação do responsável e as práticas de retenção da hospedagem e dos fornecedores escolhidos. O projeto utiliza o contato comercial fornecido. Campos cadastrais ou prazos desconhecidos devem ser preenchidos com os dados oficiais da empresa quando disponíveis.
