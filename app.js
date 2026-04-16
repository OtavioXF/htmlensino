/* =============================================
   HTML MASTER — app.js
   Sem dependências externas. Funciona offline.
   ============================================= */

// ─── HELPERS ────────────────────────────────
function esc(s){ return s.replace(/</g,'&lt;').replace(/>/g,'&gt;'); }
function escJS(s){ return s.replace(/\\/g,'\\\\').replace(/'/g,"\\'").replace(/\n/g,' '); }

// ─── TOPIC DATA ─────────────────────────────
const TOPICS = [

// ══════════════════════════════════════════
// TÓPICO 1 — Navegação na Web & Estrutura
// ══════════════════════════════════════════
{
  num:"01", icon:"🌐",
  title:"Navegação na Web & Estrutura HTML",
  desc:"Como o navegador conversa com o servidor, o que acontece quando você digita uma URL, e como montar seu primeiro arquivo HTML.",
  tags:["Conceito","Estrutura","Iniciante"],
  sections:[
    {
      title:"Como funciona a Web?",
      content:`
        <div class="info-card">
          <p>Quando você digita <strong>google.com</strong> no navegador, acontece isso em milissegundos:</p>
          <ol style="margin-top:0.75rem;padding-left:1.3rem;line-height:2.1">
            <li><strong>DNS Lookup</strong> — o navegador descobre o endereço IP do servidor (como um catálogo telefônico)</li>
            <li><strong>Conexão TCP</strong> — o navegador se conecta ao servidor na porta 80 (HTTP) ou 443 (HTTPS)</li>
            <li><strong>Requisição HTTP</strong> — o navegador envia um pedido: <code>GET / HTTP/1.1</code></li>
            <li><strong>Resposta HTTP</strong> — o servidor responde com o código HTML e status (ex: 200 OK)</li>
            <li><strong>Renderização</strong> — o navegador lê o HTML e desenha a página na tela</li>
          </ol>
        </div>
        <div class="callout callout-tip">
          <span class="callout-icon">💡</span>
          <span><strong>Analogia perfeita:</strong> O navegador é um cliente de restaurante. Ele faz o pedido (requisição GET), o servidor (cozinha) prepara e entrega (resposta 200), e o HTML é o prato que chega na sua mesa.</span>
        </div>
        <div class="quick-ref">
          <div class="quick-ref-title">⚡ Códigos HTTP mais comuns</div>
          <ul>
            <li><code>200 OK</code> — tudo certo, página encontrada</li>
            <li><code>301 Moved Permanently</code> — página mudou de endereço</li>
            <li><code>404 Not Found</code> — página não existe</li>
            <li><code>500 Internal Server Error</code> — erro no servidor</li>
          </ul>
        </div>
      `
    },
    {
      title:"Estrutura básica do HTML",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Sem estrutura mínima</div>
              <pre>Olá mundo!
<span class="tag">&lt;p&gt;</span>Isso é um parágrafo<span class="tag">&lt;/p&gt;</span></pre>
            </div>
            <div class="callout callout-danger mt-1" style="font-size:0.78rem">
              <span class="callout-icon">⚠️</span>
              <span>Sem DOCTYPE, o navegador entra em "modo quirks" — comportamento imprevisível entre browsers.</span>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Estrutura HTML5 completa</div>
              <pre><span class="kw">&lt;!DOCTYPE html&gt;</span>
<span class="tag">&lt;html</span> <span class="attr">lang</span>=<span class="val">"pt-BR"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;head&gt;</span>
    <span class="tag">&lt;meta</span> <span class="attr">charset</span>=<span class="val">"UTF-8"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="val">"viewport"</span>
          <span class="attr">content</span>=<span class="val">"width=device-width,
          initial-scale=1.0"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;title&gt;</span>Minha Página<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;/head&gt;</span>
  <span class="tag">&lt;body&gt;</span>
    <span class="tag">&lt;p&gt;</span>Olá mundo!<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="section-title">O que cada parte faz?</div>
        <div class="tag-demo-grid">
          <div class="tag-card">
            <div class="tag-card-label">&lt;!DOCTYPE html&gt;</div>
            <div class="tag-card-desc">Diz ao navegador que é HTML5. Deve ser SEMPRE a primeira linha. Sem ele = modo quirks.</div>
          </div>
          <div class="tag-card">
            <div class="tag-card-label">&lt;html lang="pt-BR"&gt;</div>
            <div class="tag-card-desc">Raiz de tudo. O <code>lang</code> ajuda leitores de tela a pronunciar corretamente e melhora SEO.</div>
          </div>
          <div class="tag-card">
            <div class="tag-card-label">&lt;head&gt;</div>
            <div class="tag-card-desc">Metadados invisíveis: título da aba, charset, links de CSS, meta tags para SEO e redes sociais.</div>
          </div>
          <div class="tag-card">
            <div class="tag-card-label">&lt;meta charset="UTF-8"&gt;</div>
            <div class="tag-card-desc">Define a codificação de caracteres. Sem isso, acentos ficam como "Ol? mundo!" ou "OlÃ¡ mundo!".</div>
          </div>
          <div class="tag-card">
            <div class="tag-card-label">&lt;meta name="viewport"&gt;</div>
            <div class="tag-card-desc">Essencial para mobile! Sem isso, celulares mostram o site como desktop minúsculo.</div>
          </div>
          <div class="tag-card">
            <div class="tag-card-label">&lt;body&gt;</div>
            <div class="tag-card-desc">Tudo que o usuário vê: textos, imagens, botões, formulários. O conteúdo real da página.</div>
          </div>
        </div>
        <div class="preview-label">👁️ Como o navegador renderiza a estrutura:</div>
        <div class="preview-box">
          <div style="background:var(--bg3);border:1px dashed var(--border);border-radius:6px;padding:10px 14px;margin-bottom:8px;font-size:0.78rem;color:var(--text2)">
            🔖 <strong style="color:var(--text1)">Aba do browser:</strong> Minha Página &nbsp;|&nbsp; 🔒 localhost/index.html
          </div>
          <div style="border:1px solid var(--border);border-radius:8px;overflow:hidden">
            <div style="background:var(--bg3);padding:6px 14px;font-size:0.75rem;color:var(--text3);border-bottom:1px solid var(--border)">Área visível da página (conteúdo do &lt;body&gt;)</div>
            <div style="padding:14px 18px">
              <p style="margin:0">Olá mundo!</p>
            </div>
          </div>
          <div style="margin-top:10px;font-size:0.75rem;color:var(--text3);background:var(--bg3);padding:8px 12px;border-radius:6px">
            💡 O &lt;head&gt; é <strong>100% invisível</strong> — charset, title, viewport e CSS não aparecem na página, só configuram como ela funciona.
          </div>
        </div>
        <div class="callout callout-tip">
          <span class="callout-icon">🛠️</span>
          <span><strong>VS Code + Live Server:</strong> Instale a extensão "Live Server". Clique direito no arquivo .html → "Open with Live Server". O navegador atualiza automaticamente a cada Ctrl+S!</span>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O desenvolvedor salvou o arquivo e o navegador mostrou 'Ol? mundo!' com caracteres estranhos. O que está faltando?",
      code:`<!DOCTYPE html>\n<html>\n  <head>\n    <title>Minha página</title>\n  </head>\n  <body>\n    <p>Olá mundo!</p>\n  </body>\n</html>`,
      options:[
        {t:"Falta fechar a tag &lt;html&gt;",c:false,fb:"A tag &lt;html&gt; está fechada corretamente com &lt;/html&gt;."},
        {t:"Falta o &lt;meta charset=\"UTF-8\"&gt; no &lt;head&gt;",c:true,fb:"✅ Correto! Sem charset UTF-8, o navegador não sabe como interpretar acentos e caracteres especiais do português."},
        {t:"O DOCTYPE está errado",c:false,fb:"'DOCTYPE html' é o correto para HTML5."},
        {t:"Falta o atributo lang no &lt;html&gt;",c:false,fb:"lang é importante para acessibilidade, mas não causa problema de caracteres."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"Esse HTML abre no navegador mas a aba do browser mostra 'Untitled'. O que está faltando?",
      code:`<!DOCTYPE html>\n<html lang="pt-BR">\n  <head>\n    <meta charset="UTF-8">\n  </head>\n  <body>\n    <h1>Meu Site</h1>\n  </body>\n</html>`,
      options:[
        {t:"Falta a tag &lt;main&gt;",c:false,fb:"&lt;main&gt; é semântica mas não afeta o título da aba."},
        {t:"Falta adicionar texto no &lt;body&gt;",c:false,fb:"Já existe um &lt;h1&gt; no body. O problema não é o conteúdo visível."},
        {t:"Falta a tag &lt;title&gt; dentro do &lt;head&gt;",c:true,fb:"✅ Correto! A tag &lt;title&gt; define o texto que aparece na aba do navegador e nos resultados do Google."},
        {t:"O arquivo deveria ter extensão .htm",c:false,fb:"Ambas extensões funcionam. O problema está na estrutura."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Analise esse código e diga se está estruturado corretamente:",
      code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <title>Blog da Ana</title>\n  <p>Bem-vindo!</p>\n</head>\n<body>\n  <h1>Olá!</h1>\n</body>\n</html>`,
      options:[
        {t:"Sim, está perfeito!",c:false,fb:"Há um erro sutil. Olhe com atenção onde está a tag &lt;p&gt;."},
        {t:"Não — o &lt;p&gt; está dentro do &lt;head&gt;, mas deveria estar no &lt;body&gt;",c:true,fb:"✅ Correto! O &lt;head&gt; é apenas para metadados invisíveis. Conteúdo visível vai no &lt;body&gt;."},
        {t:"Não — falta o &lt;meta charset&gt;",c:false,fb:"O charset está presente. O problema é outro."},
        {t:"Não — &lt;h1&gt; não pode ficar direto no &lt;body&gt;",c:false,fb:"Headings podem ficar direto no &lt;body&gt;. Esse não é o problema."}
      ]
    },
    {
      type:"🧩 Complete o código",
      question:"Qual linha está faltando para que esse arquivo HTML5 funcione corretamente?",
      code:`<html lang="pt-BR">\n  <head>\n    <meta charset="UTF-8">\n    <title>Meu site</title>\n  </head>\n  <body>\n    <h1>Olá!</h1>\n  </body>\n</html>`,
      options:[
        {t:"Falta &lt;meta name='viewport'&gt;",c:false,fb:"Viewport é importante para mobile, mas não é a linha que faz um arquivo ser HTML5 válido."},
        {t:"Falta &lt;!DOCTYPE html&gt; como primeira linha",c:true,fb:"✅ Correto! O DOCTYPE sempre deve ser a primeira linha. Ele instrui o browser a usar modo de renderização padrão (não quirks)."},
        {t:"Falta &lt;script src='main.js'&gt;",c:false,fb:"Scripts são opcionais. Não é o que falta para a estrutura básica."},
        {t:"Nada falta, está correto",c:false,fb:"Falta o DOCTYPE html. Sem ele, o browser pode interpretar o HTML de forma diferente entre versões."}
      ]
    },
    {
      type:"🎯 Desafio — Qual a ordem correta?",
      question:"Qual é a ordem correta dos elementos num HTML bem estruturado?",
      code:`<!-- Opções de ordem dos elementos -->`,
      options:[
        {t:"&lt;body&gt; → &lt;head&gt; → &lt;html&gt; → &lt;!DOCTYPE&gt;",c:false,fb:"A ordem está completamente invertida."},
        {t:"&lt;!DOCTYPE html&gt; → &lt;html&gt; → &lt;head&gt; → &lt;body&gt;",c:true,fb:"✅ Perfeito! DOCTYPE primeiro, html envolve tudo, head antes do body, body por último."},
        {t:"&lt;html&gt; → &lt;!DOCTYPE html&gt; → &lt;head&gt; → &lt;body&gt;",c:false,fb:"DOCTYPE deve vir ANTES da tag &lt;html&gt;."},
        {t:"&lt;!DOCTYPE html&gt; → &lt;body&gt; → &lt;head&gt; → &lt;html&gt;",c:false,fb:"&lt;head&gt; deve vir antes de &lt;body&gt;, e ambos dentro de &lt;html&gt;."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 2 — DOCTYPE, html, head, body
// ══════════════════════════════════════════
{
  num:"02", icon:"🏗️",
  title:"DOCTYPE, html, head e body",
  desc:"A função de cada parte na construção da página — entendendo a diferença entre metadados e conteúdo visível.",
  tags:["Estrutura","Metadados","Iniciante"],
  sections:[
    {
      title:"head vs body — O que vai em cada um?",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Conteúdo no lugar errado</div>
              <pre><span class="tag">&lt;head&gt;</span>
  <span class="tag">&lt;h1&gt;</span>Título da Página<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;p&gt;</span>Bem-vindo!<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;title&gt;</span>Meu site<span class="tag">&lt;/title&gt;</span>
<span class="tag">&lt;/head&gt;</span>
<span class="tag">&lt;body&gt;</span>
  <span class="tag">&lt;link</span> <span class="attr">rel</span>=<span class="val">"stylesheet"</span>
        <span class="attr">href</span>=<span class="val">"style.css"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/body&gt;</span></pre>
            </div>
            <div class="callout callout-danger mt-1" style="font-size:0.78rem">
              <span class="callout-icon">⚠️</span>
              <span>&lt;h1&gt; e &lt;p&gt; no head não aparecem na página. CSS no body causa "flash" sem estilo.</span>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Cada coisa no lugar certo</div>
              <pre><span class="tag">&lt;head&gt;</span>
  <span class="cmt">&lt;!-- Apenas metadados aqui --&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">charset</span>=<span class="val">"UTF-8"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="val">"viewport"</span> <span class="attr">content</span>=<span class="val">"..."</span><span class="tag">&gt;</span>
  <span class="tag">&lt;title&gt;</span>Meu site<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;link</span> <span class="attr">rel</span>=<span class="val">"stylesheet"</span> <span class="attr">href</span>=<span class="val">"style.css"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/head&gt;</span>
<span class="tag">&lt;body&gt;</span>
  <span class="cmt">&lt;!-- Conteúdo visível aqui --&gt;</span>
  <span class="tag">&lt;h1&gt;</span>Título da Página<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;p&gt;</span>Bem-vindo!<span class="tag">&lt;/p&gt;</span>
<span class="tag">&lt;/body&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="section-title">O que vai no &lt;head&gt;?</div>
        <table class="compare-table">
          <tr><th>Tag / Atributo</th><th>Para que serve</th><th>Exemplo</th></tr>
          <tr><td>&lt;title&gt;</td><td>Título na aba do browser e no Google</td><td><code>&lt;title&gt;Meu Blog&lt;/title&gt;</code></td></tr>
          <tr><td>&lt;meta charset&gt;</td><td>Codificação de caracteres (acentos)</td><td><code>&lt;meta charset="UTF-8"&gt;</code></td></tr>
          <tr><td>&lt;meta viewport&gt;</td><td>Comportamento em celulares</td><td><code>content="width=device-width"</code></td></tr>
          <tr><td>&lt;meta description&gt;</td><td>Descrição nos resultados do Google</td><td><code>content="Meu portfólio..."</code></td></tr>
          <tr><td>&lt;link rel=stylesheet&gt;</td><td>Carrega arquivo CSS externo</td><td><code>&lt;link href="style.css"&gt;</code></td></tr>
          <tr><td>&lt;script&gt; (defer)</td><td>Carrega JavaScript sem bloquear</td><td><code>&lt;script defer src="app.js"&gt;</code></td></tr>
        </table>
        <div class="preview-label">👁️ Diferença visual — head vs body:</div>
        <div class="preview-box">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
            <div>
              <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">❌ Conteúdo no &lt;head&gt;</div>
              <div style="border:1px dashed #f87171;border-radius:6px;padding:10px;background:#fef2f2;min-height:60px;font-size:0.8rem">
                <span style="color:#dc2626;font-style:italic">Nada aparece aqui — o browser ignora h1/p dentro do head!</span>
              </div>
            </div>
            <div>
              <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">✅ Conteúdo no &lt;body&gt;</div>
              <div style="border:1px solid #4ade80;border-radius:6px;padding:10px;background:#f0fdf4;min-height:60px">
                <h1 style="font-size:1.1rem;margin:0 0 4px">Título da Página</h1>
                <p style="margin:0;font-size:0.85rem">Bem-vindo!</p>
              </div>
            </div>
          </div>
          <div style="margin-top:10px;font-size:0.75rem;color:var(--text3);background:var(--bg3);padding:8px 12px;border-radius:6px">
            🔑 Regra simples: visível = &lt;body&gt; | configuração = &lt;head&gt;
          </div>
        </div>
      `
    },
    {
      title:"Meta tags importantes para SEO e redes sociais",
      content:`
        <div class="info-card">
          <p>Além do charset e viewport, existem meta tags que controlam como seu site aparece no <strong>Google</strong> e quando compartilhado no <strong>WhatsApp, Instagram e LinkedIn</strong>.</p>
        </div>
        <div class="preview-label">👁️ Como as meta tags aparecem no Google e no WhatsApp:</div>
        <div class="preview-box">
          <div style="margin-bottom:12px">
            <div style="font-size:0.72rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">🔍 Resultado no Google (com &lt;title&gt; e &lt;meta description&gt;):</div>
            <div style="background:white;border:1px solid #dadce0;border-radius:8px;padding:12px 16px;font-family:Arial,sans-serif">
              <div style="color:#1a0dab;font-size:1rem;font-weight:normal;margin-bottom:2px">Portfólio de Ana Lima | Dev Front-end</div>
              <div style="color:#006621;font-size:0.75rem;margin-bottom:3px">https://analima.dev</div>
              <div style="color:#545454;font-size:0.82rem">Portfólio com projetos de front-end e UI Design — conheça meu trabalho!</div>
            </div>
          </div>
          <div>
            <div style="font-size:0.72rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">💬 Preview no WhatsApp/LinkedIn (com Open Graph):</div>
            <div style="background:white;border:1px solid #dadce0;border-radius:8px;overflow:hidden;max-width:320px;font-family:Arial,sans-serif">
              <div style="background:#e8e3ff;height:60px;display:flex;align-items:center;justify-content:center;font-size:1.5rem">🖼️ og:image</div>
              <div style="padding:8px 12px;border-top:1px solid #eee">
                <div style="font-size:0.82rem;font-weight:600;color:#1a1a1a;margin-bottom:2px">Portfólio de Ana Lima</div>
                <div style="font-size:0.75rem;color:#65676b">Dev Front-end apaixonada por UI</div>
                <div style="font-size:0.7rem;color:#90949c;margin-top:3px">ANALIMA.DEV</div>
              </div>
            </div>
          </div>
        </div>
        <div class="code-block neutral">
          <div class="code-block-header">📋 Head profissional completo</div>
          <pre><span class="tag">&lt;head&gt;</span>
  <span class="cmt">&lt;!-- Básico obrigatório --&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">charset</span>=<span class="val">"UTF-8"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="val">"viewport"</span> <span class="attr">content</span>=<span class="val">"width=device-width, initial-scale=1.0"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;title&gt;</span>Portfólio de Ana Lima | Dev Front-end<span class="tag">&lt;/title&gt;</span>

  <span class="cmt">&lt;!-- SEO --&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="val">"description"</span> <span class="attr">content</span>=<span class="val">"Portfólio com projetos de front-end e UI Design"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Open Graph (WhatsApp, Facebook, LinkedIn) --&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">property</span>=<span class="val">"og:title"</span> <span class="attr">content</span>=<span class="val">"Portfólio de Ana Lima"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">property</span>=<span class="val">"og:description"</span> <span class="attr">content</span>=<span class="val">"Dev Front-end apaixonada por UI"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">property</span>=<span class="val">"og:image"</span> <span class="attr">content</span>=<span class="val">"https://meusite.com/preview.jpg"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Estilos e scripts --&gt;</span>
  <span class="tag">&lt;link</span> <span class="attr">rel</span>=<span class="val">"stylesheet"</span> <span class="attr">href</span>=<span class="val">"style.css"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;script</span> <span class="attr">defer</span> <span class="attr">src</span>=<span class="val">"app.js"</span><span class="tag">&gt;&lt;/script&gt;</span>
<span class="tag">&lt;/head&gt;</span></pre>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"A aba do navegador mostra o código HTML em vez do título. Qual é o erro?",
      code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <title>\n    <h1>Meu Blog</h1>\n  </title>\n</head>\n<body>\n  <p>Olá!</p>\n</body>\n</html>`,
      options:[
        {t:"Falta o atributo lang no html",c:false,fb:"O lang já está presente. O problema é dentro do &lt;title&gt;."},
        {t:"A tag &lt;h1&gt; está dentro do &lt;title&gt; — title só aceita texto puro",c:true,fb:"✅ Correto! O &lt;title&gt; só pode conter texto simples. Tags HTML dentro dele aparecem como texto literal na aba."},
        {t:"O &lt;h1&gt; deveria estar no &lt;head&gt;",c:false,fb:"O &lt;h1&gt; não deve ficar no &lt;head&gt; de jeito nenhum — deve ficar no &lt;body&gt;."},
        {t:"Falta fechar o &lt;title&gt;",c:false,fb:"O &lt;/title&gt; está presente. O problema é o que está dentro dele."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O site fica com zoom incorreto no celular, aparecendo muito pequeno. O que está faltando?",
      code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <title>Meu site mobile</title>\n</head>\n<body>\n  <h1>Oi!</h1>\n</body>\n</html>`,
      options:[
        {t:"Falta um &lt;style&gt; com font-size maior",c:false,fb:"CSS pode ajudar, mas não é a solução para zoom mobile."},
        {t:"Falta a meta tag viewport",c:true,fb:"✅ Correto! Sem a meta viewport, celulares renderizam como desktop e reduzem o zoom. Use: &lt;meta name='viewport' content='width=device-width, initial-scale=1.0'&gt;"},
        {t:"Falta &lt;meta name='mobile'&gt;",c:false,fb:"Essa meta tag não existe. A correta é viewport."},
        {t:"Falta um &lt;link&gt; para CSS responsivo",c:false,fb:"CSS responsivo ajuda, mas o zoom padrão é controlado pela meta viewport."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um desenvolvedor adicionou o link do CSS dentro do body. Está correto?",
      code:`<!DOCTYPE html>\n<html lang="pt-BR">\n<head>\n  <meta charset="UTF-8">\n  <title>Meu site</title>\n</head>\n<body>\n  <link rel="stylesheet" href="style.css">\n  <h1>Olá!</h1>\n</body>\n</html>`,
      options:[
        {t:"Sim, tanto faz onde colocar o link do CSS",c:false,fb:"Não é correto. CSS no body causa 'flash of unstyled content' — a página aparece sem estilo por um instante."},
        {t:"Não — o link de CSS deve ficar no &lt;head&gt;",c:true,fb:"✅ Correto! Links de CSS devem ficar no &lt;head&gt; para que o navegador carregue os estilos antes de renderizar o conteúdo."},
        {t:"Não — &lt;link&gt; não serve para CSS, precisa usar &lt;style&gt;",c:false,fb:"O &lt;link&gt; funciona para CSS externo. O problema é a localização."},
        {t:"Sim, é até melhor no body para performance",c:false,fb:"Isso é verdade para &lt;script&gt;, mas não para CSS. CSS no head é a prática correta."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"Quando compartilhado no WhatsApp, o site não mostra preview com imagem nem descrição. O que falta?",
      code:`<head>\n  <meta charset="UTF-8">\n  <meta name="viewport" content="width=device-width, initial-scale=1">\n  <title>Portfolio de Ana Lima</title>\n  <meta name="description" content="Portfólio de web design">\n</head>`,
      options:[
        {t:"Falta um &lt;img&gt; no body com a imagem do preview",c:false,fb:"WhatsApp lê as meta tags Open Graph do head, não imagens do body."},
        {t:"Faltam as meta tags Open Graph (og:title, og:description, og:image)",c:true,fb:"✅ Correto! Para preview rico em WhatsApp/Facebook/LinkedIn, são necessárias: &lt;meta property='og:title'&gt;, &lt;meta property='og:description'&gt; e &lt;meta property='og:image'&gt;."},
        {t:"O charset deveria ser utf-8 em letras minúsculas",c:false,fb:"UTF-8 e utf-8 são equivalentes. O case não faz diferença aqui."},
        {t:"Falta uma tag &lt;social-preview&gt;",c:false,fb:"Essa tag não existe em HTML."}
      ]
    },
    {
      type:"🎯 Desafio — Head completo",
      question:"Qual das opções mostra o &lt;head&gt; mais completo e correto para um site profissional?",
      code:`<!-- Escolha o head mais profissional -->`,
      options:[
        {t:"&lt;head&gt;&lt;h1&gt;Título&lt;/h1&gt;&lt;title&gt;Site&lt;/title&gt;&lt;/head&gt;",c:false,fb:"Nunca coloque &lt;h1&gt; ou conteúdo visível dentro do &lt;head&gt;."},
        {t:"&lt;head&gt;&lt;meta charset='UTF-8'&gt;&lt;meta name='viewport' content='width=device-width, initial-scale=1.0'&gt;&lt;title&gt;Meu Site&lt;/title&gt;&lt;/head&gt;",c:true,fb:"✅ Perfeito! charset para codificação, viewport para mobile, title para aba e SEO."},
        {t:"&lt;head&gt;&lt;title&gt;Site&lt;/title&gt;&lt;p&gt;descrição&lt;/p&gt;&lt;/head&gt;",c:false,fb:"Não coloque &lt;p&gt; no head. Para descrição, use &lt;meta name='description'&gt;."},
        {t:"&lt;head&gt;&lt;/head&gt;",c:false,fb:"Um head vazio é válido mas não é profissional. Falta ao menos charset e title."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 3 — Títulos, Parágrafos, Negrito e Itálico
// ══════════════════════════════════════════
{
  num:"03", icon:"✍️",
  title:"Títulos, Parágrafos, Negrito e Itálico",
  desc:"Como criar hierarquia visual e semântica com headings, parágrafos e ênfases de texto.",
  tags:["Texto","Semântica","SEO"],
  sections:[
    {
      title:"Hierarquia de Títulos: h1 ao h6",
      content:`
        <div class="info-card">
          <p>Os headings criam uma <strong>hierarquia de importância</strong> no conteúdo. Pense como um livro: <code>h1</code> = título do livro, <code>h2</code> = capítulos, <code>h3</code> = seções dentro dos capítulos, e assim por diante.</p>
        </div>
        <div class="preview-label">👁️ Visualização dos 6 níveis:</div>
        <div class="preview-box">
          <h1 style="margin:0 0 2px">h1 — Título Principal (use 1 por página!)</h1>
          <h2 style="margin:0 0 2px">h2 — Seção principal (Sobre, Serviços, Contato...)</h2>
          <h3 style="margin:0 0 2px">h3 — Subseção dentro de h2</h3>
          <h4 style="margin:0 0 2px">h4 — Sub-subseção</h4>
          <h5 style="margin:0 0 2px">h5 — Raramente usado</h5>
          <h6 style="margin:0">h6 — Quase nunca usado na prática</h6>
        </div>
        <div class="code-compare" style="margin-top:1.2rem">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Hierarquia errada (pula níveis)</div>
              <pre><span class="tag">&lt;h1&gt;</span>Blog de Receitas<span class="tag">&lt;/h1&gt;</span>
<span class="tag">&lt;h4&gt;</span>Bolos<span class="tag">&lt;/h4&gt;</span>
<span class="tag">&lt;h6&gt;</span>Bolo de Chocolate<span class="tag">&lt;/h6&gt;</span>
<span class="cmt">&lt;!-- h2 e h3 foram pulados! --&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Hierarquia correta</div>
              <pre><span class="tag">&lt;h1&gt;</span>Blog de Receitas<span class="tag">&lt;/h1&gt;</span>
<span class="tag">&lt;h2&gt;</span>Bolos<span class="tag">&lt;/h2&gt;</span>
  <span class="tag">&lt;h3&gt;</span>Bolo de Chocolate<span class="tag">&lt;/h3&gt;</span>
  <span class="tag">&lt;h3&gt;</span>Bolo de Cenoura<span class="tag">&lt;/h3&gt;</span>
<span class="tag">&lt;h2&gt;</span>Sobre Mim<span class="tag">&lt;/h2&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="callout callout-danger">
          <span class="callout-icon">🚫</span>
          <span><strong>Nunca use múltiplos &lt;h1&gt;!</strong> Cada página deve ter exatamente 1 h1 — o tema principal. Mais de um confunde buscadores e leitores de tela.</span>
        </div>
        <div class="quick-ref">
          <div class="quick-ref-title">📌 Guia de uso dos headings</div>
          <ul>
            <li><code>&lt;h1&gt;</code> — Título da página (1 por página). Ex: "Blog de Receitas"</li>
            <li><code>&lt;h2&gt;</code> — Seções principais. Ex: "Bolos", "Tortas", "Sobre Mim"</li>
            <li><code>&lt;h3&gt;</code> — Subseções. Ex: "Bolo de Chocolate", "Bolo de Cenoura"</li>
            <li><code>&lt;h4-h6&gt;</code> — Use com moderação para hierarquias muito profundas</li>
          </ul>
        </div>
      `
    },
    {
      title:"Parágrafos, Negrito e Itálico",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block neutral">
              <div class="code-block-header">📝 Código</div>
              <pre><span class="tag">&lt;p&gt;</span>
  Preço: <span class="tag">&lt;strong&gt;</span>R$ 450,00<span class="tag">&lt;/strong&gt;</span>
  — <span class="tag">&lt;em&gt;</span>oferta limitada<span class="tag">&lt;/em&gt;</span>
<span class="tag">&lt;/p&gt;</span>

<span class="cmt">&lt;!-- Diferença semântica: --&gt;</span>
<span class="tag">&lt;b&gt;</span>Só visual — negrito<span class="tag">&lt;/b&gt;</span>
<span class="tag">&lt;strong&gt;</span>Importante de verdade<span class="tag">&lt;/strong&gt;</span>

<span class="tag">&lt;i&gt;</span>Só visual — itálico<span class="tag">&lt;/i&gt;</span>
<span class="tag">&lt;em&gt;</span>Ênfase real<span class="tag">&lt;/em&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="preview-label">👁️ Resultado visual:</div>
            <div class="preview-box">
              <p>Preço: <strong>R$ 450,00</strong> — <em>oferta limitada</em></p>
              <br>
              <p><b>Só visual — negrito</b></p>
              <p><strong>Importante de verdade</strong></p>
              <p><i>Só visual — itálico</i></p>
              <p><em>Ênfase real</em></p>
              <p style="font-size:0.75em;color:#555;margin-top:0.5rem">⬆️ Visualmente iguais, mas semanticamente diferentes!</p>
            </div>
            <div class="callout callout-info mt-1" style="font-size:0.78rem">
              <span class="callout-icon">🎓</span>
              <span><strong>&lt;strong&gt;</strong> e <strong>&lt;em&gt;</strong> têm significado semântico real. Leitores de tela leem com entonação diferente. Prefira-os a &lt;b&gt; e &lt;i&gt;.</span>
            </div>
          </div>
        </div>
        <div class="quick-ref">
          <div class="quick-ref-title">🆚 b vs strong / i vs em</div>
          <ul>
            <li><code>&lt;b&gt;</code> — negrito visual apenas, sem importância semântica</li>
            <li><code>&lt;strong&gt;</code> — negrito + importância real (leitores de tela enfatizam)</li>
            <li><code>&lt;i&gt;</code> — itálico visual (termos técnicos, nomes de obras)</li>
            <li><code>&lt;em&gt;</code> — ênfase real (leitores de tela mudam tom de voz)</li>
          </ul>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O site de notícias tem múltiplos h1. O Google está indexando mal as manchetes. Qual é o problema?",
      code:`<body>\n  <h1>Portal de Notícias</h1>\n  <h1>Eleições 2026</h1>\n  <h1>Copa do Mundo</h1>\n  <h1>Economia em alta</h1>\n</body>`,
      options:[
        {t:"Títulos de notícias deveriam usar &lt;h6&gt;",c:false,fb:"Não faz sentido usar h6 para manchetes importantes."},
        {t:"Múltiplos &lt;h1&gt; confundem o Google — deve haver apenas 1 h1, as manchetes deveriam ser &lt;h2&gt;",c:true,fb:"✅ Correto! O h1 define o TEMA da página. Manchetes de artigos devem ser h2 (ou h3 se forem subseções)."},
        {t:"Falta fechar as tags com &lt;/headline&gt;",c:false,fb:"A tag headline não existe em HTML."},
        {t:"Títulos com mais de uma palavra precisam de aspas",c:false,fb:"Tags HTML não precisam de aspas no conteúdo de texto."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O texto aparece colado, sem espaçamento entre as ideias. O que está faltando?",
      code:`<body>\n  <h2>Dicas de viagem</h2>\n  Leve roupas leves.\n  Pesquise a cultura local.\n  Troque dinheiro antes de ir.\n</body>`,
      options:[
        {t:"Falta usar &lt;br&gt; entre cada frase",c:false,fb:"&lt;br&gt; é para quebra de linha dentro de um parágrafo, não para separar ideias distintas."},
        {t:"Cada frase deveria estar dentro de uma tag &lt;p&gt;",c:true,fb:"✅ Correto! Texto solto no body é má prática. Parágrafos devem estar em &lt;p&gt;, que adiciona espaçamento automático."},
        {t:"Falta uma tag &lt;text&gt;",c:false,fb:"A tag &lt;text&gt; não existe em HTML padrão."},
        {t:"Falta usar &lt;paragraph&gt;",c:false,fb:"A tag correta é &lt;p&gt;, não &lt;paragraph&gt;."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um e-commerce usa &lt;b&gt; para destacar preços. Está correto?",
      code:`<p>Tênis Nike Air Max</p>\n<p>Preço: <b>R$ 450,00</b></p>\n<p>Parcelamento: <b>10x sem juros</b></p>`,
      options:[
        {t:"Sim, &lt;b&gt; é a tag correta para negrito em qualquer caso",c:false,fb:"Funciona visualmente, mas semanticamente &lt;strong&gt; é mais correto para informações importantes."},
        {t:"Não totalmente — para informações importantes como preço, &lt;strong&gt; é semanticamente mais correto",c:true,fb:"✅ Correto! &lt;strong&gt; indica importância real. Leitores de tela e buscadores reconhecem isso. &lt;b&gt; é só estilo visual."},
        {t:"Não — preços devem usar &lt;price&gt;",c:false,fb:"A tag &lt;price&gt; não existe em HTML."},
        {t:"Não — negrito deve ser feito apenas com CSS",c:false,fb:"CSS pode fazer negrito, mas para indicar importância semântica, &lt;strong&gt; é a abordagem correta."}
      ]
    },
    {
      type:"💥 Por que esse código deu errado?",
      question:"O site tem hierarquia de headings confusa para leitores de tela. Identifique o problema:",
      code:`<h2>Sobre Nós</h2>\n<p>Somos uma empresa...</p>\n<h1>Nossa Equipe</h1>\n<h3>João Silva - CEO</h3>`,
      options:[
        {t:"O &lt;h1&gt; não pode aparecer depois de um &lt;h2&gt; — a hierarquia deve ser sequencial",c:true,fb:"✅ Correto! A hierarquia deve ser de cima para baixo: h1 → h2 → h3. Colocar h1 após h2 quebra a estrutura e confunde leitores de tela."},
        {t:"Falta um &lt;p&gt; dentro do &lt;h1&gt;",c:false,fb:"Nunca coloque &lt;p&gt; dentro de heading tags."},
        {t:"O &lt;h3&gt; deveria ser &lt;h4&gt; depois de um &lt;h1&gt;",c:false,fb:"O problema principal é o h1 aparecer depois do h2. Além disso, h3 após h1 também pula um nível."},
        {t:"Não há erro, qualquer ordem é válida",c:false,fb:"A hierarquia dos headings é muito importante para acessibilidade e SEO."}
      ]
    },
    {
      type:"🎯 Desafio — Estrutura correta",
      question:"Para um artigo de blog com título, introdução e seções, qual estrutura de headings é a mais correta?",
      code:`<!-- Artigo: "10 dicas de programação" -->`,
      options:[
        {t:"&lt;h1&gt;10 dicas&lt;/h1&gt; &lt;h2&gt;Dica 1&lt;/h2&gt; &lt;h2&gt;Dica 2&lt;/h2&gt; &lt;h3&gt;Detalhe da dica 2&lt;/h3&gt;",c:true,fb:"✅ Perfeito! h1 para o título principal, h2 para cada dica (seções), h3 para detalhes dentro de uma dica."},
        {t:"&lt;h2&gt;10 dicas&lt;/h2&gt; &lt;h2&gt;Dica 1&lt;/h2&gt; &lt;h2&gt;Dica 2&lt;/h2&gt;",c:false,fb:"O título do artigo deve ser h1 — é o mais importante desta página."},
        {t:"&lt;h1&gt;10 dicas&lt;/h1&gt; &lt;h1&gt;Dica 1&lt;/h1&gt; &lt;h1&gt;Dica 2&lt;/h1&gt;",c:false,fb:"Nunca use múltiplos h1. Dicas são seções do artigo — use h2."},
        {t:"&lt;h3&gt;10 dicas&lt;/h3&gt; &lt;h4&gt;Dica 1&lt;/h4&gt;",c:false,fb:"Reserve h3-h6 para subseções profundas. O título principal deve ser h1."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 4 — Links, Imagens e Listas
// ══════════════════════════════════════════
{
  num:"04", icon:"🔗",
  title:"Links, Imagens e Listas",
  desc:"Navegação com &lt;a&gt;, inserção de imagens acessíveis com &lt;img&gt; e organização de conteúdo com listas &lt;ul&gt; e &lt;ol&gt;.",
  tags:["Navegação","Mídia","Acessibilidade"],
  sections:[
    {
      title:"Links com <a>",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Links problemáticos</div>
              <pre><span class="cmt">&lt;!-- Texto sem contexto --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"#"</span><span class="tag">&gt;</span>Clique aqui<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Sem https:// --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"site.com"</span><span class="tag">&gt;</span>Ver site<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Sem href --&gt;</span>
<span class="tag">&lt;a&gt;</span>Link quebrado<span class="tag">&lt;/a&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Links corretos</div>
              <pre><span class="cmt">&lt;!-- Interno com texto descritivo --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"/sobre"</span><span class="tag">&gt;</span>
  Ver página Sobre Nós
<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Externo seguro --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"https://site.com"</span>
   <span class="attr">target</span>=<span class="val">"_blank"</span>
   <span class="attr">rel</span>=<span class="val">"noopener noreferrer"</span><span class="tag">&gt;</span>
  Site externo (abre nova aba)
<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Link para email --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"mailto:eu@site.com"</span><span class="tag">&gt;</span>
  Enviar email
<span class="tag">&lt;/a&gt;</span>

<span class="cmt">&lt;!-- Link para telefone --&gt;</span>
<span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="val">"tel:+5511999999999"</span><span class="tag">&gt;</span>
  Ligar agora
<span class="tag">&lt;/a&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="callout callout-danger">
          <span class="callout-icon">🔐</span>
          <span><strong>Por que rel="noopener noreferrer" em links externos?</strong> Sem esse atributo, a nova aba tem acesso ao <code>window.opener</code> da sua página — isso pode ser explorado para ataques de phishing. Sempre use em <code>target="_blank"</code>!</span>
        </div>
        <div class="quick-ref">
          <div class="quick-ref-title">📌 Tipos de href</div>
          <ul>
            <li><code>href="/sobre"</code> — link interno (relativo ao site)</li>
            <li><code>href="https://..."</code> — link externo (URL completa)</li>
            <li><code>href="#secao"</code> — âncora (vai para id na mesma página)</li>
            <li><code>href="mailto:x@y.com"</code> — abre app de email</li>
            <li><code>href="tel:+5511..."</code> — abre discador em mobile</li>
          </ul>
        </div>
        <div class="preview-label">👁️ Como os links aparecem no navegador:</div>
        <div class="preview-box">
          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="font-size:0.8rem"><strong>Link interno:</strong>&nbsp;
              <a href="#" onclick="return false" style="color:#3b82f6">Ver página Sobre Nós</a>
            </div>
            <div style="font-size:0.8rem"><strong>Link externo (nova aba):</strong>&nbsp;
              <a href="#" onclick="return false" style="color:#3b82f6">Site externo ↗</a>
            </div>
            <div style="font-size:0.8rem"><strong>Link de email:</strong>&nbsp;
              <a href="#" onclick="return false" style="color:#3b82f6">✉ Enviar email</a>
            </div>
            <div style="font-size:0.8rem"><strong>Link de telefone:</strong>&nbsp;
              <a href="#" onclick="return false" style="color:#3b82f6">📞 Ligar agora</a>
            </div>
            <div style="font-size:0.8rem"><strong>Link âncora (mesma página):</strong>&nbsp;
              <a href="#" onclick="return false" style="color:#3b82f6"># Ir para Contato</a>
            </div>
          </div>
          <div style="margin-top:10px;font-size:0.75rem;color:var(--text3);background:var(--bg3);padding:8px 12px;border-radius:6px">
            💡 Cursor vira 👆 ao passar o mouse — o navegador reconhece que é um link clicável!
          </div>
        </div>
      `
    },
    {
      title:"Imagens com <img>",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Imagem inacessível</div>
              <pre><span class="cmt">&lt;!-- Sem alt — inacessível --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="val">"foto.jpg"</span><span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Alt genérico — inútil --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="val">"produto.jpg"</span>
     <span class="attr">alt</span>=<span class="val">"imagem"</span><span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Sem dimensões — layout shift --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="val">"banner.jpg"</span>
     <span class="attr">alt</span>=<span class="val">"Banner"</span><span class="tag">&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Imagem acessível e performática</div>
              <pre><span class="cmt">&lt;!-- Alt descritivo --&gt;</span>
<span class="tag">&lt;img</span>
  <span class="attr">src</span>=<span class="val">"cachorro.jpg"</span>
  <span class="attr">alt</span>=<span class="val">"Golden retriever brincando no parque"</span>
  <span class="attr">width</span>=<span class="val">"400"</span>
  <span class="attr">height</span>=<span class="val">"300"</span>
  <span class="attr">loading</span>=<span class="val">"lazy"</span>
<span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Decorativa: alt="" vazio --&gt;</span>
<span class="tag">&lt;img</span>
  <span class="attr">src</span>=<span class="val">"separador.png"</span>
  <span class="attr">alt</span>=<span class="val">""</span>
<span class="tag">&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="callout callout-tip">
          <span class="callout-icon">♿</span>
          <span><strong>alt="" vazio é VÁLIDO e correto!</strong> Para imagens decorativas, use alt="" vazio — leitores de tela irão ignorá-la. Nunca omita o atributo alt completamente — isso é diferente de alt vazio.</span>
        </div>
        <div class="preview-label">👁️ Como o atributo alt aparece (hover e leitor de tela):</div>
        <div class="preview-box">
          <div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:10px;text-align:center">
            <div>
              <div style="background:var(--bg3);border:2px dashed #f87171;border-radius:8px;width:80px;height:60px;display:flex;align-items:center;justify-content:center;margin:0 auto 6px;font-size:1.5rem">🖼️</div>
              <div style="font-size:0.7rem;color:#dc2626;font-weight:600">❌ Sem alt</div>
              <div style="font-size:0.67rem;color:var(--text3);margin-top:2px">Leitor de tela lê o nome do arquivo: "produto-12x.jpg"</div>
            </div>
            <div>
              <div style="background:var(--bg3);border:2px solid #4ade80;border-radius:8px;width:80px;height:60px;display:flex;align-items:center;justify-content:center;margin:0 auto 6px;font-size:1.5rem" title="Golden retriever brincando no parque">🐕</div>
              <div style="font-size:0.7rem;color:#16a34a;font-weight:600">✅ Alt descritivo</div>
              <div style="font-size:0.67rem;color:var(--text3);margin-top:2px">"Golden retriever brincando no parque"</div>
            </div>
            <div>
              <div style="background:var(--bg3);border:2px solid var(--border);border-radius:8px;width:80px;height:60px;display:flex;align-items:center;justify-content:center;margin:0 auto 6px;font-size:1.5rem">〰️</div>
              <div style="font-size:0.7rem;color:var(--text2);font-weight:600">✅ alt="" vazio</div>
              <div style="font-size:0.67rem;color:var(--text3);margin-top:2px">Decorativa — leitor de tela ignora completamente</div>
            </div>
          </div>
        </div>
      `
    },
    {
      title:"Listas: ul e ol",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block neutral">
              <div class="code-block-header">📝 Código</div>
              <pre><span class="cmt">&lt;!-- Lista NÃO-ORDENADA (marcadores) --&gt;</span>
<span class="tag">&lt;ul&gt;</span>
  <span class="tag">&lt;li&gt;</span>HTML<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>CSS<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>JavaScript<span class="tag">&lt;/li&gt;</span>
<span class="tag">&lt;/ul&gt;</span>

<span class="cmt">&lt;!-- Lista ORDENADA (números) --&gt;</span>
<span class="tag">&lt;ol&gt;</span>
  <span class="tag">&lt;li&gt;</span>Abra o VS Code<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>Crie um arquivo .html<span class="tag">&lt;/li&gt;</span>
  <span class="tag">&lt;li&gt;</span>Salve e abra no browser<span class="tag">&lt;/li&gt;</span>
<span class="tag">&lt;/ol&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="preview-label">👁️ Resultado visual:</div>
            <div class="preview-box">
              <strong>Lista não-ordenada (ul):</strong>
              <ul style="margin:0.3rem 0 0.8rem 1.3rem">
                <li>HTML</li><li>CSS</li><li>JavaScript</li>
              </ul>
              <strong>Lista ordenada (ol):</strong>
              <ol style="margin:0.3rem 0 0 1.3rem">
                <li>Abra o VS Code</li><li>Crie um arquivo .html</li><li>Salve e abra no browser</li>
              </ol>
            </div>
            <div class="callout callout-info mt-1" style="font-size:0.78rem">
              <span class="callout-icon">💡</span>
              <span>Use <code>&lt;ul&gt;</code> quando a ordem não importa. Use <code>&lt;ol&gt;</code> para passos, rankings ou sequências onde a ordem é significativa.</span>
            </div>
          </div>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O link abre numa nova aba mas o site original foi redirecionado para uma página maliciosa (ataque tabnabbing). O que causou isso?",
      code:`<a href="https://parceiro.com" target="_blank">\n  Ver site parceiro\n</a>`,
      options:[
        {t:"O problema é usar target='_blank'",c:false,fb:"target='_blank' em si não é o problema — o problema é usar sem rel."},
        {t:"Falta rel='noopener noreferrer' para impedir acesso ao window.opener",c:true,fb:"✅ Correto! Sem rel='noopener noreferrer', a nova aba pode acessar window.opener e redirecionar a página original — um ataque chamado tabnabbing."},
        {t:"O href deveria ser relativo, não absoluto",c:false,fb:"Links externos precisam de URL completa com https://. O problema é o rel ausente."},
        {t:"Links externos não podem abrir em nova aba",c:false,fb:"Podem abrir em nova aba, mas com rel='noopener noreferrer' por segurança."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"A imagem não aparece para usuários de leitor de tela e o Google não consegue indexar o conteúdo da imagem. O que falta?",
      code:`<img src="produto-camisa.jpg" width="300" height="300">`,
      options:[
        {t:"Falta o atributo class para estilizar",c:false,fb:"class é para CSS, não afeta acessibilidade ou indexação."},
        {t:"Falta o atributo alt com descrição da imagem",c:true,fb:"✅ Correto! O atributo alt é obrigatório (ou deve ser alt='' para decorativas). Descreve o conteúdo para leitores de tela e motores de busca."},
        {t:"Falta o atributo title",c:false,fb:"title mostra um tooltip ao passar o mouse — não substitui o alt."},
        {t:"Falta fechar a tag com &lt;/img&gt;",c:false,fb:"&lt;img&gt; é uma tag void — não precisa de fechamento."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um site de receitas usa &lt;ol&gt; para listar ingredientes. Está correto?",
      code:`<h2>Ingredientes</h2>\n<ol>\n  <li>2 xícaras de farinha</li>\n  <li>3 ovos</li>\n  <li>1 xícara de açúcar</li>\n  <li>100g de manteiga</li>\n</ol>`,
      options:[
        {t:"Sim, &lt;ol&gt; é correto para qualquer lista",c:false,fb:"&lt;ol&gt; é para quando a ORDEM importa. Ingredientes não têm ordem necessária — &lt;ul&gt; seria mais semântico."},
        {t:"Não — ingredientes não têm ordem obrigatória, então &lt;ul&gt; é mais semântico",c:true,fb:"✅ Correto! Use &lt;ul&gt; para ingredientes (ordem não importa) e &lt;ol&gt; para o modo de preparo (passos em ordem)."},
        {t:"Não — ingredientes devem estar em uma tabela",c:false,fb:"Tabelas são para dados relacionais. Listas são mais apropriadas para itens simples."},
        {t:"Não — falta o atributo type='ingredients'",c:false,fb:"Esse atributo não existe em HTML."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"Ao clicar no link, o usuário vai para o topo da página em vez de ir para a seção de contato. O que está errado?",
      code:`<!-- No menu: -->\n<a href="contato">Ir para Contato</a>\n\n<!-- Na seção: -->\n<section id="contato">\n  <h2>Contato</h2>\n</section>`,
      options:[
        {t:"Falta target='_self' no link",c:false,fb:"target='_self' é o padrão — abre na mesma aba. Não é o problema."},
        {t:"Falta o # no href — deveria ser href='#contato'",c:true,fb:"✅ Correto! Para links de âncora (links para seções da mesma página), o href deve começar com #. Sem o #, o browser tenta abrir uma página chamada 'contato'."},
        {t:"Falta o atributo scroll='smooth' no link",c:false,fb:"scroll smooth é feito via CSS (scroll-behavior: smooth no html) ou JavaScript, não com atributo no link."},
        {t:"O id da section deveria ser class='contato'",c:false,fb:"Links âncora usam id, não class. O id='contato' está correto."}
      ]
    },
    {
      type:"🎯 Desafio — Lista aninhada",
      question:"Qual código representa corretamente um menu de navegação com sub-itens?",
      code:`<!-- Menu com sub-itens -->`,
      options:[
        {t:"&lt;ul&gt;&lt;li&gt;Home&lt;/li&gt;&lt;li&gt;Serviços &lt;ul&gt;&lt;li&gt;Web Design&lt;/li&gt;&lt;li&gt;SEO&lt;/li&gt;&lt;/ul&gt;&lt;/li&gt;&lt;/ul&gt;",c:true,fb:"✅ Perfeito! Listas aninhadas: o &lt;ul&gt; interno fica DENTRO do &lt;li&gt; pai. Essa é a estrutura correta para menus dropdown."},
        {t:"&lt;ul&gt;&lt;li&gt;Home&lt;/li&gt;&lt;/ul&gt;&lt;ul&gt;&lt;li&gt;Web Design&lt;/li&gt;&lt;/ul&gt;",c:false,fb:"Duas listas separadas não mostram a relação de pai/filho. Os sub-itens devem ficar dentro do &lt;li&gt; pai."},
        {t:"&lt;list&gt;&lt;item&gt;Home&lt;/item&gt;&lt;sublist&gt;&lt;item&gt;Web&lt;/item&gt;&lt;/sublist&gt;&lt;/list&gt;",c:false,fb:"As tags list, item e sublist não existem em HTML."},
        {t:"&lt;ol&gt;&lt;li&gt;Home&lt;/li&gt;&lt;li&gt;Web Design (sub)&lt;/li&gt;&lt;/ol&gt;",c:false,fb:"Menus não são ordenados numericamente. Além disso, falta a estrutura de aninhamento."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 5 — div e span
// ══════════════════════════════════════════
{
  num:"05", icon:"📦",
  title:"div e span — Agrupamento e Estrutura",
  desc:"Como usar &lt;div&gt; e &lt;span&gt; para agrupar, separar e estruturar conteúdos dentro da interface.",
  tags:["Layout","CSS","Intermediário"],
  sections:[
    {
      title:"div vs span — Quando usar cada um?",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block neutral">
              <div class="code-block-header">📝 &lt;div&gt; — block-level</div>
              <pre><span class="cmt">&lt;!-- div ocupa linha inteira --&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"card"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;h2&gt;</span>Produto A<span class="tag">&lt;/h2&gt;</span>
  <span class="tag">&lt;p&gt;</span>Descrição do produto...<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;button&gt;</span>Comprar<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/div&gt;</span>

<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"card"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;h2&gt;</span>Produto B<span class="tag">&lt;/h2&gt;</span>
  <span class="tag">&lt;p&gt;</span>Descrição...<span class="tag">&lt;/p&gt;</span>
<span class="tag">&lt;/div&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block neutral">
              <div class="code-block-header">📝 &lt;span&gt; — inline</div>
              <pre><span class="cmt">&lt;!-- span fica inline no texto --&gt;</span>
<span class="tag">&lt;p&gt;</span>
  O preço é
  <span class="tag">&lt;span</span> <span class="attr">class</span>=<span class="val">"preco"</span><span class="tag">&gt;</span>
    R$ 49,90
  <span class="tag">&lt;/span&gt;</span>
  à vista.
<span class="tag">&lt;/p&gt;</span>

<span class="tag">&lt;p&gt;</span>
  Status:
  <span class="tag">&lt;span</span> <span class="attr">class</span>=<span class="val">"badge verde"</span><span class="tag">&gt;</span>
    Ativo
  <span class="tag">&lt;/span&gt;</span>
<span class="tag">&lt;/p&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="preview-label">👁️ div (block) vs span (inline) — veja a diferença:</div>
        <div class="preview-box">
          <div style="margin-bottom:12px">
            <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">Dois &lt;div&gt; — cada um ocupa a linha inteira (block):</div>
            <div style="border:2px dashed #7c6fff;border-radius:6px;padding:8px 12px;background:rgba(124,111,255,.07);margin-bottom:6px;font-size:0.85rem">
              📦 div.card — Produto A &nbsp;<span style="font-size:0.7rem;color:var(--text3)">(ocupa 100% da largura)</span>
            </div>
            <div style="border:2px dashed #7c6fff;border-radius:6px;padding:8px 12px;background:rgba(124,111,255,.07);font-size:0.85rem">
              📦 div.card — Produto B &nbsp;<span style="font-size:0.7rem;color:var(--text3)">(começa numa nova linha)</span>
            </div>
          </div>
          <div>
            <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:6px;text-transform:uppercase;letter-spacing:.05em">&lt;span&gt; — fica inline dentro do texto:</div>
            <p style="margin:0;font-size:0.9rem;line-height:1.8">O preço é <span style="background:#7c6fff;color:white;padding:2px 8px;border-radius:4px;font-weight:700">R$ 49,90</span> à vista. &nbsp;Status: <span style="background:#4ade80;color:#14532d;padding:2px 8px;border-radius:10px;font-size:0.78rem;font-weight:700">Ativo</span></p>
            <div style="margin-top:6px;font-size:0.73rem;color:var(--text3)">⬆️ span fica na mesma linha do texto — não quebra o parágrafo</div>
          </div>
        </div>
        <div class="callout callout-tip">
          <span class="callout-icon">💡</span>
          <span><strong>Regra prática:</strong> Use <code>&lt;div&gt;</code> para agrupar blocos de conteúdo (cartões, seções, containers). Use <code>&lt;span&gt;</code> para estilizar partes específicas dentro de um texto ou linha.</span>
        </div>
        <div class="callout callout-danger">
          <span class="callout-icon">⚠️</span>
          <span><strong>"Div soup"</strong> é o anti-padrão de usar divs para tudo, sem semântica. Antes de usar um &lt;div&gt;, pergunte: "existe uma tag semântica para isso?" (header, nav, main, article, section, footer...)</span>
        </div>
        <table class="compare-table">
          <tr><th>Tag</th><th>Tipo</th><th>Uso</th><th>Tem semântica?</th></tr>
          <tr><td>&lt;div&gt;</td><td>Block</td><td>Agrupar blocos de conteúdo</td><td>❌ Nenhuma</td></tr>
          <tr><td>&lt;span&gt;</td><td>Inline</td><td>Estilizar trechos de texto</td><td>❌ Nenhuma</td></tr>
          <tr><td>&lt;section&gt;</td><td>Block</td><td>Seção temática com heading</td><td>✅ "region"</td></tr>
          <tr><td>&lt;article&gt;</td><td>Block</td><td>Conteúdo independente</td><td>✅ "article"</td></tr>
          <tr><td>&lt;nav&gt;</td><td>Block</td><td>Navegação</td><td>✅ "navigation"</td></tr>
        </table>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O desenvolvedor colocou um &lt;div&gt; dentro de um &lt;p&gt; e o layout ficou quebrado. Por quê?",
      code:`<p>\n  Olá! Bem-vindo.\n  <div class="destaque">Aproveite a promoção!</div>\n  Até logo!\n</p>`,
      options:[
        {t:"O &lt;div&gt; precisa ter um class diferente",c:false,fb:"O class não é o problema aqui."},
        {t:"&lt;div&gt; é block-level e não pode ficar dentro de &lt;p&gt; — o browser quebra o &lt;p&gt; automaticamente",c:true,fb:"✅ Correto! Tags block (div) não podem ficar dentro de tags inline (p). O browser tenta corrigir isso e fecha o &lt;p&gt; automaticamente, quebrando o layout."},
        {t:"Falta fechar o &lt;div&gt; antes do &lt;/p&gt;",c:false,fb:"O &lt;div&gt; está fechado. O problema é estrutural — div não pode ficar dentro de p."},
        {t:"O &lt;p&gt; deveria ter display: block no CSS",c:false,fb:"&lt;p&gt; já é block por padrão. O problema é a regra HTML que proíbe block dentro de &lt;p&gt;."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O desenvolvedor quer destacar apenas a palavra 'desconto' em vermelho dentro do parágrafo. O que deve usar?",
      code:`<p>\n  Aproveite o desconto especial de hoje!\n</p>`,
      options:[
        {t:"Deve envolver 'desconto' em &lt;div class='vermelho'&gt;",c:false,fb:"&lt;div&gt; é block-level e quebraria o layout do parágrafo."},
        {t:"Deve envolver 'desconto' em &lt;span class='vermelho'&gt;",c:true,fb:"✅ Correto! &lt;span&gt; é inline — fica dentro do parágrafo sem quebrar a linha. Perfeito para estilizar partes de texto."},
        {t:"Deve usar &lt;highlight&gt;desconto&lt;/highlight&gt;",c:false,fb:"Essa tag não existe em HTML padrão."},
        {t:"Deve usar &lt;p style='color:red'&gt; no parágrafo inteiro",c:false,fb:"Isso deixaria todo o parágrafo vermelho, não só a palavra 'desconto'."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um desenvolvedor usou apenas &lt;div&gt; para toda a estrutura da página. Está correto?",
      code:`<div id="cabecalho">\n  <div id="logo">HTMLMaster</div>\n  <div id="menu">...</div>\n</div>\n<div id="conteudo">\n  <div id="post">...</div>\n</div>\n<div id="rodape">...</div>`,
      options:[
        {t:"Sim, divs com IDs são suficientes para estruturar qualquer página",c:false,fb:"Funciona visualmente, mas perde toda a semântica — leitores de tela e buscadores não conseguem identificar o propósito de cada seção."},
        {t:"Não — deveria usar tags semânticas: &lt;header&gt;, &lt;nav&gt;, &lt;main&gt;, &lt;article&gt;, &lt;footer&gt;",c:true,fb:"✅ Correto! Tags semânticas comunicam o propósito ao navegador, leitores de tela e buscadores. Isso melhora acessibilidade e SEO."},
        {t:"Não — IDs não podem ser usados em divs",c:false,fb:"IDs em divs são válidos. O problema é a ausência de semântica."},
        {t:"Sim, desde que o CSS esteja correto",c:false,fb:"CSS resolve a aparência, mas não a semântica. Tags corretas são necessárias para acessibilidade e SEO."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um badge de status foi criado com &lt;span&gt;. Está correto?",
      code:`<p>\n  Pedido #1234 — Status:\n  <span class="badge ativo">Enviado</span>\n</p>`,
      options:[
        {t:"Não — badges devem ser &lt;div&gt;",c:false,fb:"&lt;div&gt; quebraria a linha dentro do parágrafo. &lt;span&gt; é a escolha correta para elementos inline."},
        {t:"Sim — &lt;span&gt; é perfeito para elementos inline dentro de texto",c:true,fb:"✅ Perfeito! &lt;span&gt; inline mantém o badge na mesma linha do texto. Com CSS você adiciona cor, borda e border-radius para criar o visual de badge."},
        {t:"Não — falta o atributo role='badge'",c:false,fb:"O atributo role='badge' não existe em ARIA. Para melhorar acessibilidade, poderia usar role='status'."},
        {t:"Não — spans não podem ter classes",c:false,fb:"Spans absolutamente podem ter classes — é exatamente para isso que são usados: adicionar estilo via CSS."}
      ]
    },
    {
      type:"🎯 Desafio — div vs semântica",
      question:"Qual versão está mais correta semanticamente para um card de produto em uma loja?",
      code:`<!-- Card de produto em e-commerce -->`,
      options:[
        {t:"&lt;div class='card'&gt;&lt;div class='titulo'&gt;Camisa&lt;/div&gt;&lt;div class='preco'&gt;R$49&lt;/div&gt;&lt;/div&gt;",c:false,fb:"Funciona mas perde semântica. Sem headings, leitores de tela não conseguem navegar entre produtos."},
        {t:"&lt;article&gt;&lt;h3&gt;Camisa&lt;/h3&gt;&lt;p&gt;&lt;strong&gt;R$ 49,90&lt;/strong&gt;&lt;/p&gt;&lt;a href='/produto/camisa'&gt;Ver produto&lt;/a&gt;&lt;/article&gt;",c:true,fb:"✅ Excelente! &lt;article&gt; para conteúdo independente, h3 para o nome (com hierarquia de headings), strong para destacar preço, link acessível."},
        {t:"&lt;span&gt;&lt;span&gt;Camisa&lt;/span&gt;&lt;span&gt;R$49&lt;/span&gt;&lt;/span&gt;",c:false,fb:"&lt;span&gt; é inline — não deve ser usado para estruturar blocos de conteúdo."},
        {t:"&lt;p&gt;Camisa — R$49&lt;/p&gt;",c:false,fb:"Um parágrafo não transmite a estrutura de um card com título, preço e ação."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 6 — Tags Semânticas HTML5
// ══════════════════════════════════════════
{
  num:"06", icon:"🏛️",
  title:"Tags Semânticas HTML5",
  desc:"header, nav, main, section, article, aside e footer — e por que elas existem.",
  tags:["Semântica","HTML5","Acessibilidade"],
  sections:[
    {
      title:"HTML4 vs HTML5 — A revolução semântica",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ HTML4 — 'div soup'</div>
              <pre><span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"header"</span><span class="tag">&gt;</span>...<span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"nav"</span><span class="tag">&gt;</span>...<span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"main"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"article"</span><span class="tag">&gt;</span>...<span class="tag">&lt;/div&gt;</span>
  <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"sidebar"</span><span class="tag">&gt;</span>...<span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="val">"footer"</span><span class="tag">&gt;</span>...<span class="tag">&lt;/div&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ HTML5 — semântico</div>
              <pre><span class="tag">&lt;header&gt;</span>...<span class="tag">&lt;/header&gt;</span>
<span class="tag">&lt;nav&gt;</span>...<span class="tag">&lt;/nav&gt;</span>
<span class="tag">&lt;main&gt;</span>
  <span class="tag">&lt;article&gt;</span>...<span class="tag">&lt;/article&gt;</span>
  <span class="tag">&lt;aside&gt;</span>...<span class="tag">&lt;/aside&gt;</span>
<span class="tag">&lt;/main&gt;</span>
<span class="tag">&lt;footer&gt;</span>...<span class="tag">&lt;/footer&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="section-title">Visualização de layout semântico:</div>
        <div class="semantic-layout">
          <div class="sem-block sem-header">&lt;header&gt; Logo + Título</div>
          <div class="sem-block sem-nav">&lt;nav&gt; Menu de navegação</div>
          <div class="sem-row">
            <div class="sem-block sem-main">&lt;main&gt;<br>&lt;section&gt; + &lt;article&gt;</div>
            <div class="sem-block sem-aside">&lt;aside&gt;<br>Sidebar</div>
          </div>
          <div class="sem-block sem-footer">&lt;footer&gt; Rodapé</div>
        </div>
        <div style="margin-top:1.2rem" class="tag-demo-grid">
          <div class="tag-card"><div class="tag-card-label">&lt;header&gt;</div><div class="tag-card-desc">Cabeçalho da página ou seção. Geralmente contém logo, título e &lt;nav&gt;.</div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;nav&gt;</div><div class="tag-card-desc">Bloco de navegação. Leitores de tela oferecem atalho direto para ele.</div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;main&gt;</div><div class="tag-card-desc">Conteúdo principal. <strong>Use apenas 1 por página!</strong></div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;section&gt;</div><div class="tag-card-desc">Agrupa conteúdo tematicamente. Deve ter um heading (h2, h3...).</div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;article&gt;</div><div class="tag-card-desc">Conteúdo independente: post, notícia, produto. Faz sentido lido isolado.</div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;aside&gt;</div><div class="tag-card-desc">Conteúdo relacionado mas não essencial: sidebar, anúncios, links relacionados.</div></div>
          <div class="tag-card"><div class="tag-card-label">&lt;footer&gt;</div><div class="tag-card-desc">Rodapé: copyright, links legais, redes sociais, contato.</div></div>
        </div>
        <div class="preview-label">👁️ Renderização de um site semântico completo:</div>
        <div class="preview-box" style="padding:0;overflow:hidden;border-radius:10px;border:1px solid var(--border)">
          <div style="background:#7c6fff;color:white;padding:10px 14px;font-weight:700;font-size:0.85rem">
            &lt;header&gt; — 🏠 MeuSite &nbsp;<span style="font-weight:400;opacity:.8">| Logo e título ficam aqui</span>
          </div>
          <div style="background:#5855d6;color:white;padding:7px 14px;font-size:0.78rem">
            &lt;nav&gt; — <a href="#" onclick="return false" style="color:#c7d2fe;margin-right:12px">Home</a><a href="#" onclick="return false" style="color:#c7d2fe;margin-right:12px">Sobre</a><a href="#" onclick="return false" style="color:#c7d2fe">Contato</a>
          </div>
          <div style="display:grid;grid-template-columns:1fr 200px;min-height:80px">
            <div style="padding:12px 14px;border-right:1px solid var(--border)">
              <div style="font-size:0.7rem;color:var(--text3);margin-bottom:6px">&lt;main&gt; → &lt;section&gt;</div>
              <div style="border:1px dashed var(--border);border-radius:6px;padding:8px 10px;margin-bottom:6px;font-size:0.8rem">
                <span style="font-size:0.65rem;color:var(--text3)">&lt;article&gt;</span><br>
                <strong style="font-size:0.85rem">Post: Aprenda HTML</strong><br>
                <span style="font-size:0.78rem;color:var(--text2)">Conteúdo independente — pode ser lido fora de contexto.</span>
              </div>
            </div>
            <div style="padding:10px 12px;background:var(--bg3)">
              <div style="font-size:0.7rem;color:var(--text3);margin-bottom:6px">&lt;aside&gt;</div>
              <div style="font-size:0.75rem;color:var(--text2)">📌 Links relacionados<br>📌 Publicidade<br>📌 Últimas notícias</div>
            </div>
          </div>
          <div style="background:var(--bg3);border-top:1px solid var(--border);padding:8px 14px;font-size:0.75rem;color:var(--text3)">
            &lt;footer&gt; — © 2026 MeuSite. Todos os direitos reservados.
          </div>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"A página tem dois &lt;main&gt; e um leitor de tela está se comportando de forma estranha. Qual é o problema?",
      code:`<body>\n  <main>\n    <h1>Blog</h1>\n    <article>Post 1</article>\n  </main>\n  <main>\n    <h2>Sidebar</h2>\n    <p>Links relacionados</p>\n  </main>\n</body>`,
      options:[
        {t:"O segundo main deveria ser &lt;section&gt;",c:false,fb:"Poderia ser section ou aside, mas a questão principal é que há dois &lt;main&gt;."},
        {t:"Só pode haver um &lt;main&gt; por página — o segundo deveria ser &lt;aside&gt; para sidebar",c:true,fb:"✅ Correto! O HTML5 especifica apenas um &lt;main&gt; por documento. Sidebar é conteúdo secundário — use &lt;aside&gt;."},
        {t:"O problema é que article não tem um h2",c:false,fb:"Article sem heading pode ser aceitável. O problema principal são dois &lt;main&gt;."},
        {t:"Falta o atributo role='main' no main",c:false,fb:"role='main' é implícito na tag &lt;main&gt; — não precisa ser adicionado."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"Uma seção de Serviços está mal estruturada para leitores de tela. O que falta?",
      code:`<section>\n  <div>Web Design</div>\n  <div>Desenvolvimento</div>\n  <div>Marketing</div>\n</section>`,
      options:[
        {t:"Falta um heading (h2 ou h3) no início da section",c:true,fb:"✅ Correto! Sections devem ter um heading que descreve o tema. Sem isso, leitores de tela não conseguem anunciar do que se trata a seção."},
        {t:"Falta o atributo class='section'",c:false,fb:"Classes são para CSS. O problema aqui é estrutural."},
        {t:"Os divs deveriam ser articles",c:false,fb:"Poderia ser, mas o problema principal é a ausência do heading na section."},
        {t:"Falta o atributo role='region'",c:false,fb:"role='region' é adicionado automaticamente quando uma section tem heading acessível."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um desenvolvedor usou &lt;article&gt; para cada post de blog. Está correto?",
      code:`<main>\n  <article>\n    <h2>Como aprender HTML</h2>\n    <p>Publicado em 15/04/2026</p>\n    <p>Conteúdo do post...</p>\n  </article>\n  <article>\n    <h2>CSS para iniciantes</h2>\n    <p>Publicado em 10/04/2026</p>\n  </article>\n</main>`,
      options:[
        {t:"Não — posts de blog deveriam usar &lt;section&gt;",c:false,fb:"Posts de blog são conteúdo autocontido — &lt;article&gt; é exatamente a tag correta."},
        {t:"Sim — &lt;article&gt; é perfeito pois cada post faz sentido lido isoladamente",c:true,fb:"✅ Correto! Articles são para conteúdo independente. Um post de blog lido isoladamente ainda faz sentido completo."},
        {t:"Não — falta um &lt;blog&gt; wrapper",c:false,fb:"A tag &lt;blog&gt; não existe em HTML."},
        {t:"Não — articles só podem conter texto",c:false,fb:"Articles podem conter qualquer conteúdo HTML."}
      ]
    },
    {
      type:"💥 Por que esse código deu errado?",
      question:"O menu de navegação não é anunciado como 'navegação' pelo leitor de tela. Por quê?",
      code:`<div class="navigation">\n  <ul>\n    <li><a href="/">Home</a></li>\n    <li><a href="/sobre">Sobre</a></li>\n  </ul>\n</div>`,
      options:[
        {t:"Falta o atributo role='navigation' na div",c:false,fb:"Funciona adicionar role='navigation', mas a solução semântica correta é usar a tag &lt;nav&gt;."},
        {t:"Deveria usar &lt;nav&gt; em vez de &lt;div class='navigation'&gt;",c:true,fb:"✅ Correto! A tag &lt;nav&gt; automaticamente tem o papel ARIA de 'navigation'. Leitores de tela anunciam 'Nav, lista com 2 itens'."},
        {t:"Falta um &lt;h2&gt;Navegação&lt;/h2&gt; antes da ul",c:false,fb:"Um heading pode ajudar, mas o problema principal é usar div em vez de nav."},
        {t:"Listas dentro de div nunca são lidas como navegação",c:false,fb:"Com role='navigation' ou usando &lt;nav&gt;, funciona. A questão é sobre a melhor prática."}
      ]
    },
    {
      type:"🎯 Desafio — Estrutura completa",
      question:"Qual estrutura semântica completa está CORRETA para uma página de portfólio?",
      code:`<!-- Escolha a estrutura mais semântica -->`,
      options:[
        {t:"&lt;div id='top'&gt;&lt;div id='menu'&gt;...&lt;/div&gt;&lt;/div&gt;&lt;div id='content'&gt;...&lt;/div&gt;&lt;div id='bottom'&gt;...&lt;/div&gt;",c:false,fb:"Isso é 'div soup' do pré-HTML5. Sem semântica alguma."},
        {t:"&lt;header&gt;&lt;nav&gt;...&lt;/nav&gt;&lt;/header&gt;&lt;main&gt;&lt;section&gt;&lt;h2&gt;Projetos&lt;/h2&gt;&lt;article&gt;...&lt;/article&gt;&lt;/section&gt;&lt;/main&gt;&lt;footer&gt;...&lt;/footer&gt;",c:true,fb:"✅ Perfeito! header para o topo, nav dentro, main para conteúdo principal, section agrupando artigos, footer no rodapé."},
        {t:"&lt;top&gt;&lt;menu&gt;...&lt;/menu&gt;&lt;/top&gt;&lt;content&gt;...&lt;/content&gt;&lt;bottom&gt;...&lt;/bottom&gt;",c:false,fb:"top, content, bottom e menu não são tags HTML válidas."},
        {t:"&lt;header&gt;&lt;main&gt;&lt;footer&gt;",c:false,fb:"main não pode ficar dentro de header. São elementos irmãos."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 7 — Semântica, Acessibilidade e SEO
// ══════════════════════════════════════════
{
  num:"07", icon:"♿",
  title:"Semântica, Acessibilidade e SEO",
  desc:"Como tags semânticas ajudam leitores de tela, e como meta tags e títulos corretos melhoram sua posição no Google.",
  tags:["Acessibilidade","SEO","Avançado"],
  sections:[
    {
      title:"Por que acessibilidade importa?",
      content:`
        <div class="callout callout-info">
          <span class="callout-icon">♿</span>
          <span><strong>1,3 bilhão de pessoas</strong> no mundo têm alguma deficiência. Isso inclui pessoas com deficiência visual que usam leitores de tela (como NVDA, JAWS, VoiceOver), deficiência auditiva, motora ou cognitiva. Um site acessível alcança mais pessoas e evita problemas legais.</span>
        </div>
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Inacessível</div>
              <pre><span class="cmt">&lt;!-- Botão feito com div --&gt;</span>
<span class="tag">&lt;div</span> <span class="attr">onclick</span>=<span class="val">"enviar()"</span><span class="tag">&gt;</span>
  Enviar
<span class="tag">&lt;/div&gt;</span>

<span class="cmt">&lt;!-- Imagem sem alt --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="val">"grafico.png"</span><span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Cor como único indicador --&gt;</span>
<span class="tag">&lt;p</span> <span class="attr">style</span>=<span class="val">"color:red"</span><span class="tag">&gt;</span>
  Campo obrigatório
<span class="tag">&lt;/p&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Acessível</div>
              <pre><span class="cmt">&lt;!-- Botão real --&gt;</span>
<span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="val">"submit"</span>
        <span class="attr">aria-label</span>=<span class="val">"Enviar formulário"</span><span class="tag">&gt;</span>
  Enviar
<span class="tag">&lt;/button&gt;</span>

<span class="cmt">&lt;!-- Imagem com alt descritivo --&gt;</span>
<span class="tag">&lt;img</span> <span class="attr">src</span>=<span class="val">"grafico.png"</span>
     <span class="attr">alt</span>=<span class="val">"Gráfico: vendas cresceram 30% em 2026"</span><span class="tag">&gt;</span>

<span class="cmt">&lt;!-- Texto + ícone --&gt;</span>
<span class="tag">&lt;p&gt;</span>
  <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="val">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
  Campo obrigatório
<span class="tag">&lt;/p&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="quick-ref">
          <div class="quick-ref-title">📌 Regras básicas de acessibilidade</div>
          <ul>
            <li>Sempre use tags semânticas corretas (button, nav, header...)</li>
            <li>Toda imagem informativa precisa de alt descritivo</li>
            <li>Inputs de formulário precisam de &lt;label&gt; associado</li>
            <li>Não dependa só de cor para transmitir informação</li>
            <li>Links devem ter texto que descreva o destino (não "clique aqui")</li>
            <li>Use lang="pt-BR" no &lt;html&gt; para leitores de tela</li>
          </ul>
        </div>
        <div class="preview-label">👁️ Inacessível ❌ vs Acessível ✅ — diferença real:</div>
        <div class="preview-box">
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
            <div>
              <div style="font-size:0.72rem;font-weight:700;color:#dc2626;margin-bottom:8px">❌ INACESSÍVEL</div>
              <div style="background:#fef2f2;border:1px solid #fecaca;border-radius:8px;padding:12px;font-size:0.82rem">
                <div style="background:#f87171;color:white;padding:6px 12px;border-radius:4px;display:inline-block;cursor:pointer;margin-bottom:8px">Enviar</div>
                <div style="font-size:0.72rem;color:#dc2626">☝️ Div com onclick — não focável por teclado, leitor de tela não anuncia como botão</div>
                <hr style="border:none;border-top:1px solid #fecaca;margin:8px 0">
                <input type="text" placeholder="Nome" style="border:1px solid #fca5a5;border-radius:4px;padding:4px 8px;width:100%;font-size:0.8rem;background:white;color:black">
                <div style="font-size:0.72rem;color:#dc2626;margin-top:4px">☝️ Sem label — leitor de tela lê "Nome" mas quando usuário foca o campo, não sabe para que serve</div>
              </div>
            </div>
            <div>
              <div style="font-size:0.72rem;font-weight:700;color:#16a34a;margin-bottom:8px">✅ ACESSÍVEL</div>
              <div style="background:#f0fdf4;border:1px solid #4ade80;border-radius:8px;padding:12px;font-size:0.82rem">
                <button type="button" style="background:#7c6fff;color:white;padding:6px 14px;border-radius:4px;border:none;cursor:pointer;margin-bottom:8px;font-size:0.82rem" aria-label="Enviar formulário">Enviar</button>
                <div style="font-size:0.72rem;color:#16a34a">☝️ &lt;button&gt; real — focável com Tab, Enter ativa, leitor anuncia "Botão: Enviar"</div>
                <hr style="border:none;border-top:1px solid #4ade80;margin:8px 0">
                <label for="acc-demo" style="display:block;font-size:0.78rem;font-weight:600;margin-bottom:3px;color:var(--text1)">Nome completo:</label>
                <input type="text" id="acc-demo" name="nome" style="border:1px solid #4ade80;border-radius:4px;padding:4px 8px;width:100%;font-size:0.8rem;background:white;color:black">
                <div style="font-size:0.72rem;color:#16a34a;margin-top:4px">☝️ Label conectado — ao focar, leitor anuncia "Nome completo, campo de texto"</div>
              </div>
            </div>
          </div>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"Um usuário de leitor de tela não consegue usar o botão de enviar. Por quê?",
      code:`<div class="btn" onclick="enviarForm()">\n  Enviar\n</div>`,
      options:[
        {t:"O onclick deveria ser um atributo diferente",c:false,fb:"O onclick funciona com mouse. O problema é a falta de acessibilidade por teclado."},
        {t:"&lt;div&gt; não é focável por teclado e leitores de tela não o anunciam como botão",c:true,fb:"✅ Correto! &lt;div&gt; não tem role de botão, não é focável com Tab e não responde a Enter/Espaço. Use &lt;button&gt; que tem tudo isso nativamente."},
        {t:"Falta o atributo type='button' no div",c:false,fb:"Mesmo com type='button', um &lt;div&gt; não tem comportamento de botão. Use a tag &lt;button&gt;."},
        {t:"O texto 'Enviar' está errado",c:false,fb:"'Enviar' é um texto perfeitamente descritivo. O problema é a tag usada."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O formulário é inacessível — usuários de leitor de tela não sabem para que serve cada campo. O que falta?",
      code:`<form>\n  <input type="text" placeholder="Nome">\n  <input type="email" placeholder="Email">\n  <button type="submit">Enviar</button>\n</form>`,
      options:[
        {t:"Falta o atributo name nos inputs",c:false,fb:"name é importante para envio dos dados, mas não é o que afeta acessibilidade de leitores de tela."},
        {t:"Falta &lt;label&gt; associado a cada input",c:true,fb:"✅ Correto! &lt;label for='id'&gt; associado ao input é o que leitores de tela anunciam. Placeholder some quando o usuário começa a digitar e não é suficiente como label."},
        {t:"Falta o atributo required",c:false,fb:"required ajuda na validação, mas não substitui labels para acessibilidade."},
        {t:"Falta o atributo action no form",c:false,fb:"action define para onde enviar, mas não afeta acessibilidade dos campos."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Esse código de formulário acessível está correto?",
      code:`<form>\n  <label for="nome">Nome completo:</label>\n  <input type="text" id="nome" name="nome" required\n         aria-describedby="nome-dica">\n  <span id="nome-dica">Use seu nome como no RG</span>\n  <button type="submit">Cadastrar</button>\n</form>`,
      options:[
        {t:"Não — label e input não podem ficar juntos sem uma div",c:false,fb:"Label e input podem ficar juntos sem wrapper. É até recomendado para simplicidade."},
        {t:"Sim — label com for/id, aria-describedby para dica, e button type submit. Exemplar!",c:true,fb:"✅ Perfeito! label associado ao input, aria-describedby para instrução extra, button com type definido. Acessibilidade exemplar."},
        {t:"Não — aria-describedby não existe",c:false,fb:"aria-describedby existe e é muito usado em formulários acessíveis para vincular descrições extras aos campos."},
        {t:"Não — required deveria ser required='true'",c:false,fb:"Em HTML5, required é um atributo booleano — basta escrever required sem valor."}
      ]
    },
    {
      type:"💥 Por que esse código deu errado?",
      question:"A página não aparece bem nos resultados do Google. O título no Google mostra 'Untitled' e sem descrição. O que está errado?",
      code:`<!DOCTYPE html>\n<html>\n<head>\n  <meta charset="UTF-8">\n</head>\n<body>\n  <h1>Loja de Eletrônicos - Melhores Preços</h1>\n</body>\n</html>`,
      options:[
        {t:"O h1 deveria estar no &lt;head&gt;",c:false,fb:"h1 deve ficar no body, como conteúdo visível. Nunca no head."},
        {t:"Faltam &lt;title&gt; e &lt;meta name='description'&gt; no head",c:true,fb:"✅ Correto! &lt;title&gt; é o que o Google mostra como título clicável nos resultados. &lt;meta description&gt; é o texto descritivo abaixo. Sem eles, o Google improvisa (mal)."},
        {t:"Falta o atributo lang no html",c:false,fb:"lang melhora acessibilidade e localização, mas não é o principal para SEO nos resultados do Google."},
        {t:"O charset deveria ser ASCII",c:false,fb:"UTF-8 é o charset correto e mais completo. ASCII não suporta acentos."}
      ]
    },
    {
      type:"🎯 Desafio — Acessibilidade completa",
      question:"Qual código de imagem está TOTALMENTE correto para acessibilidade e performance?",
      code:`<!-- Foto do produto principal da loja -->`,
      options:[
        {t:"&lt;img src='produto.jpg'&gt;",c:false,fb:"Sem alt — inacessível para leitores de tela e sem texto para buscadores."},
        {t:"&lt;img src='produto.jpg' alt='Foto produto'&gt;",c:false,fb:"Alt genérico 'Foto produto' é quase inútil. Descreva o que está na imagem de forma específica."},
        {t:"&lt;img src='tenis-nike-air-max-branco.jpg' alt='Tênis Nike Air Max branco, tamanho 42' width='400' height='400' loading='lazy'&gt;",c:true,fb:"✅ Perfeito! Alt descritivo e específico, dimensões para evitar layout shift, loading='lazy' para performance."},
        {t:"&lt;img src='produto.jpg' title='Produto' alt=''&gt;",c:false,fb:"alt='' vazio é para imagens DECORATIVAS. A foto principal de um produto tem conteúdo informativo — precisa de alt descritivo."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 8 — Formulários
// ══════════════════════════════════════════
{
  num:"08", icon:"📝",
  title:"Formulários com form, input, label e button",
  desc:"Como criar formulários acessíveis, com validação nativa e todos os tipos de input disponíveis no HTML5.",
  tags:["Formulários","Interação","Intermediário"],
  sections:[
    {
      title:"Estrutura de um formulário completo",
      content:`
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Formulário problemático</div>
              <pre><span class="tag">&lt;form&gt;</span>
  <span class="cmt">&lt;!-- Sem label, sem name, sem type --&gt;</span>
  <span class="tag">&lt;input</span> <span class="attr">placeholder</span>=<span class="val">"nome"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;input</span> <span class="attr">placeholder</span>=<span class="val">"email"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- Div como botão --&gt;</span>
  <span class="tag">&lt;div</span> <span class="attr">onclick</span>=<span class="val">"send()"</span><span class="tag">&gt;</span>
    Enviar
  <span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;/form&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Formulário correto e acessível</div>
              <pre><span class="tag">&lt;form</span> <span class="attr">action</span>=<span class="val">"/cadastro"</span> <span class="attr">method</span>=<span class="val">"post"</span><span class="tag">&gt;</span>

  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="val">"nome"</span><span class="tag">&gt;</span>Nome:<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span> <span class="attr">type</span>=<span class="val">"text"</span>
         <span class="attr">id</span>=<span class="val">"nome"</span>
         <span class="attr">name</span>=<span class="val">"nome"</span>
         <span class="attr">required</span>
         <span class="attr">minlength</span>=<span class="val">"2"</span><span class="tag">&gt;</span>

  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="val">"email"</span><span class="tag">&gt;</span>Email:<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span> <span class="attr">type</span>=<span class="val">"email"</span>
         <span class="attr">id</span>=<span class="val">"email"</span>
         <span class="attr">name</span>=<span class="val">"email"</span>
         <span class="attr">required</span><span class="tag">&gt;</span>

  <span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="val">"submit"</span><span class="tag">&gt;</span>Cadastrar<span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/form&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="section-title">Tipos de input do HTML5:</div>
        <table class="compare-table">
          <tr><th>type</th><th>Para que serve</th><th>Validação automática</th></tr>
          <tr><td>text</td><td>Texto livre</td><td>minlength, maxlength</td></tr>
          <tr><td>email</td><td>Endereço de email</td><td>Formato x@x.x</td></tr>
          <tr><td>password</td><td>Senha (oculta caracteres)</td><td>minlength</td></tr>
          <tr><td>number</td><td>Números</td><td>min, max, step</td></tr>
          <tr><td>tel</td><td>Telefone</td><td>pattern</td></tr>
          <tr><td>date</td><td>Data com seletor</td><td>min, max</td></tr>
          <tr><td>checkbox</td><td>Caixas de seleção múltipla</td><td>required</td></tr>
          <tr><td>radio</td><td>Seleção única de um grupo</td><td>required</td></tr>
          <tr><td>file</td><td>Upload de arquivos</td><td>accept, multiple</td></tr>
          <tr><td>textarea</td><td>Texto longo multilinha</td><td>rows, cols</td></tr>
        </table>
        <div class="preview-label">👁️ Formulário em ação:</div>
        <div class="preview-box">
          <div class="form-demo">
            <div class="field"><label for="demo-n">Nome:</label><input type="text" id="demo-n" placeholder="Seu nome"></div>
            <div class="field"><label for="demo-e">Email:</label><input type="email" id="demo-e" placeholder="seu@email.com"></div>
            <div class="field"><label for="demo-s">Senha:</label><input type="password" id="demo-s" placeholder="••••••"></div>
            <div class="field"><label><input type="checkbox"> Aceito os termos de uso</label></div>
            <button>Cadastrar</button>
          </div>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O formulário envia mas os dados chegam ao servidor como campos vazios. Qual é a causa?",
      code:`<form action="/cadastro" method="post">\n  <label for="nome">Nome:</label>\n  <input type="text" id="nome" required>\n\n  <label for="email">Email:</label>\n  <input type="email" id="email" required>\n\n  <button type="submit">Cadastrar</button>\n</form>`,
      options:[
        {t:"O method deveria ser 'get'",c:false,fb:"GET envia dados na URL (visível). POST é correto para dados de cadastro. Não é o problema aqui."},
        {t:"Falta o atributo name em cada input — sem name, os dados não são incluídos no envio",c:true,fb:"✅ Correto! O atributo id liga o input ao label (acessibilidade). O atributo name define a chave no envio do formulário. São funções diferentes — ambos são necessários."},
        {t:"Falta enctype='multipart/form-data'",c:false,fb:"enctype multipart é necessário apenas para upload de arquivos."},
        {t:"O button precisa de onclick='submit()'",c:false,fb:"type='submit' já cuida do envio automaticamente."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O campo de senha aceita qualquer texto, inclusive senhas de 1 caractere. O que falta para validação mínima?",
      code:`<label for="senha">Senha:</label>\n<input type="password" id="senha" name="senha" required>`,
      options:[
        {t:"Falta type='secure'",c:false,fb:"O type='secure' não existe. O type='password' já oculta os caracteres."},
        {t:"Falta minlength='8' para exigir mínimo de 8 caracteres",c:true,fb:"✅ Correto! minlength='8' adiciona validação nativa do browser — sem precisar de JavaScript. Também pode combinar com pattern para exigir números e letras."},
        {t:"Falta o atributo secure='true'",c:false,fb:"Esse atributo não existe em HTML."},
        {t:"Falta um script para validar a senha",c:false,fb:"JavaScript pode ajudar, mas o HTML5 tem validação nativa com minlength e pattern que funciona sem JS."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um grupo de opções de pagamento foi criado com radio buttons. Está correto?",
      code:`<fieldset>\n  <legend>Forma de pagamento:</legend>\n  <label><input type="radio" name="pagamento" value="cartao"> Cartão</label>\n  <label><input type="radio" name="pagamento" value="pix"> PIX</label>\n  <label><input type="radio" name="pagamento" value="boleto"> Boleto</label>\n</fieldset>`,
      options:[
        {t:"Não — radio buttons precisam de id e label separados",c:false,fb:"Label envolvendo o input também é válido e acessível. Ambas as formas funcionam."},
        {t:"Sim — fieldset/legend para o grupo, mesmo name para vinculá-los, values diferentes. Perfeito!",c:true,fb:"✅ Correto! fieldset agrupa os campos, legend descreve o grupo, name igual garante que apenas um seja selecionado, values diferentes identificam cada opção."},
        {t:"Não — deveria usar &lt;select&gt; para opções de pagamento",c:false,fb:"select seria uma alternativa válida, mas radio buttons explícitos são mais acessíveis quando há poucas opções."},
        {t:"Não — falta o atributo required em cada radio",c:false,fb:"Basta um required em qualquer radio do grupo. Mas o código não está errado por isso."}
      ]
    },
    {
      type:"💥 Por que esse código deu errado?",
      question:"O campo de busca aceita envio em branco, mesmo com required. Por quê?",
      code:`<form>\n  <input type="search" name="q" required>\n  <button type="button" onclick="buscar()">Buscar</button>\n</form>`,
      options:[
        {t:"required não funciona com type='search'",c:false,fb:"required funciona com type='search'. O problema é outro."},
        {t:"O button tem type='button' — esse tipo NÃO submete o form, então a validação required nunca é acionada",c:true,fb:"✅ Correto! type='button' executa o onclick mas não submete o form — portanto a validação HTML5 (required) nunca é checada. Use type='submit' para acionar a validação nativa."},
        {t:"Falta o atributo action no form",c:false,fb:"action é necessário para enviar para servidor, mas não afeta a validação required."},
        {t:"required precisa de required='true'",c:false,fb:"required é booleano em HTML5 — basta escrever required sem valor."}
      ]
    },
    {
      type:"🎯 Desafio — Formulário completo",
      question:"Qual versão do formulário está TOTALMENTE correta e profissional?",
      code:`<!-- Formulário de cadastro de usuário -->`,
      options:[
        {t:"&lt;form&gt;&lt;input placeholder='nome'&gt;&lt;input placeholder='email'&gt;&lt;div onclick='send()'&gt;Cadastrar&lt;/div&gt;&lt;/form&gt;",c:false,fb:"Sem labels (inacessível), sem name (não envia dados), sem types, botão como div (inacessível), sem method/action."},
        {t:"&lt;form action='/cadastro' method='post'&gt;&lt;label for='n'&gt;Nome:&lt;/label&gt;&lt;input type='text' id='n' name='nome' required&gt;&lt;label for='e'&gt;Email:&lt;/label&gt;&lt;input type='email' id='e' name='email' required&gt;&lt;button type='submit'&gt;Criar conta&lt;/button&gt;&lt;/form&gt;",c:true,fb:"✅ Perfeito! action+method, labels com for/id, name em todos os inputs, types corretos, validação required, button type submit."},
        {t:"&lt;form&gt;&lt;table&gt;&lt;tr&gt;&lt;td&gt;Nome:&lt;/td&gt;&lt;td&gt;&lt;input name='nome'&gt;&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;&lt;/form&gt;",c:false,fb:"Usar tabela para layout de formulário é prática obsoleta e inacessível."},
        {t:"&lt;form method='get'&gt;&lt;label&gt;Nome: &lt;input type='text' name='nome'&gt;&lt;/label&gt;&lt;/form&gt;",c:false,fb:"method GET expõe dados na URL. Para cadastro com senha, sempre use POST."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 9 — Tabelas, Áudio e Vídeo
// ══════════════════════════════════════════
{
  num:"09", icon:"📊",
  title:"Tabelas, Áudio e Vídeo",
  desc:"Estruturar dados tabulares com table, tr, td e th, e inserir mídias com as tags audio e video do HTML5.",
  tags:["Tabelas","Mídia","Intermediário"],
  sections:[
    {
      title:"Tabelas HTML — estrutura correta",
      content:`
        <div class="callout callout-danger">
          <span class="callout-icon">🚫</span>
          <span><strong>Tabelas NÃO são para layout!</strong> Em HTML antigo, tabelas eram usadas para criar colunas e grids. Hoje use CSS (Flexbox, Grid). Tabelas são apenas para dados tabulares — informações que fazem sentido em linhas e colunas.</span>
        </div>
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Tabela sem acessibilidade</div>
              <pre><span class="tag">&lt;table&gt;</span>
  <span class="tag">&lt;tr&gt;</span>
    <span class="tag">&lt;td&gt;</span>Nome<span class="tag">&lt;/td&gt;</span>
    <span class="tag">&lt;td&gt;</span>Nota<span class="tag">&lt;/td&gt;</span>
  <span class="tag">&lt;/tr&gt;</span>
  <span class="tag">&lt;tr&gt;</span>
    <span class="tag">&lt;td&gt;</span>Ana<span class="tag">&lt;/td&gt;</span>
    <span class="tag">&lt;td&gt;</span>9.5<span class="tag">&lt;/td&gt;</span>
  <span class="tag">&lt;/tr&gt;</span>
<span class="tag">&lt;/table&gt;</span></pre>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Tabela semântica e acessível</div>
              <pre><span class="tag">&lt;table&gt;</span>
  <span class="tag">&lt;caption&gt;</span>Notas do Semestre<span class="tag">&lt;/caption&gt;</span>
  <span class="tag">&lt;thead&gt;</span>
    <span class="tag">&lt;tr&gt;</span>
      <span class="tag">&lt;th</span> <span class="attr">scope</span>=<span class="val">"col"</span><span class="tag">&gt;</span>Nome<span class="tag">&lt;/th&gt;</span>
      <span class="tag">&lt;th</span> <span class="attr">scope</span>=<span class="val">"col"</span><span class="tag">&gt;</span>Nota<span class="tag">&lt;/th&gt;</span>
    <span class="tag">&lt;/tr&gt;</span>
  <span class="tag">&lt;/thead&gt;</span>
  <span class="tag">&lt;tbody&gt;</span>
    <span class="tag">&lt;tr&gt;</span>
      <span class="tag">&lt;td&gt;</span>Ana<span class="tag">&lt;/td&gt;</span>
      <span class="tag">&lt;td&gt;</span>9.5<span class="tag">&lt;/td&gt;</span>
    <span class="tag">&lt;/tr&gt;</span>
  <span class="tag">&lt;/tbody&gt;</span>
<span class="tag">&lt;/table&gt;</span></pre>
            </div>
          </div>
        </div>
        <div class="preview-label">👁️ Resultado visual:</div>
        <div class="preview-box">
          <table class="demo-table">
            <caption style="font-weight:bold;margin-bottom:4px">Notas do Semestre</caption>
            <thead><tr><th>Nome</th><th>Matéria</th><th>Nota</th></tr></thead>
            <tbody>
              <tr><td>Ana Silva</td><td>HTML</td><td>9.5</td></tr>
              <tr><td>Carlos Souza</td><td>HTML</td><td>8.0</td></tr>
              <tr><td>Maria Lima</td><td>HTML</td><td>10.0</td></tr>
            </tbody>
          </table>
        </div>
        <div class="section-title" style="margin-top:1.5rem">Áudio e Vídeo com HTML5:</div>
        <div class="code-block neutral">
          <div class="code-block-header">📝 Código de áudio e vídeo</div>
          <pre><span class="cmt">&lt;!-- Áudio com controles --&gt;</span>
<span class="tag">&lt;audio</span> <span class="attr">controls</span> <span class="attr">preload</span>=<span class="val">"metadata"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;source</span> <span class="attr">src</span>=<span class="val">"musica.mp3"</span> <span class="attr">type</span>=<span class="val">"audio/mpeg"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;source</span> <span class="attr">src</span>=<span class="val">"musica.ogg"</span> <span class="attr">type</span>=<span class="val">"audio/ogg"</span><span class="tag">&gt;</span>
  <span class="cmt">&lt;!-- Fallback para browsers antigos: --&gt;</span>
  Seu navegador não suporta áudio HTML5.
<span class="tag">&lt;/audio&gt;</span>

<span class="cmt">&lt;!-- Vídeo responsivo --&gt;</span>
<span class="tag">&lt;video</span>
  <span class="attr">controls</span>
  <span class="attr">width</span>=<span class="val">"640"</span>
  <span class="attr">height</span>=<span class="val">"360"</span>
  <span class="attr">poster</span>=<span class="val">"thumb.jpg"</span>
  <span class="attr">preload</span>=<span class="val">"metadata"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;source</span> <span class="attr">src</span>=<span class="val">"video.mp4"</span> <span class="attr">type</span>=<span class="val">"video/mp4"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;track</span> <span class="attr">kind</span>=<span class="val">"subtitles"</span> <span class="attr">src</span>=<span class="val">"legenda.vtt"</span>
         <span class="attr">srclang</span>=<span class="val">"pt"</span> <span class="attr">label</span>=<span class="val">"Português"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/video&gt;</span></pre>
        </div>
        <div class="preview-label">👁️ Como os controles nativos aparecem no navegador:</div>
        <div class="preview-box">
          <div style="margin-bottom:14px">
            <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">&lt;audio controls&gt; — Player de áudio nativo:</div>
            <div style="background:#1e1e2e;border-radius:8px;padding:10px 14px;display:flex;align-items:center;gap:10px;border:1px solid var(--border)">
              <div style="background:#7c6fff;color:white;width:30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.8rem;flex-shrink:0">▶</div>
              <div style="flex:1;background:rgba(255,255,255,.15);height:4px;border-radius:2px;position:relative">
                <div style="width:30%;background:#7c6fff;height:100%;border-radius:2px"></div>
              </div>
              <span style="font-size:0.72rem;color:#aaa;flex-shrink:0">0:42 / 3:15</span>
              <div style="font-size:0.9rem">🔊</div>
            </div>
            <div style="font-size:0.72rem;color:var(--text3);margin-top:5px">Aparece com play/pause, barra de progresso, tempo e volume — tudo automático com <code>controls</code></div>
          </div>
          <div>
            <div style="font-size:0.73rem;font-weight:700;color:var(--text3);margin-bottom:8px;text-transform:uppercase;letter-spacing:.05em">&lt;video controls poster="thumb.jpg"&gt; — Player de vídeo nativo:</div>
            <div style="background:#000;border-radius:8px;overflow:hidden;border:1px solid var(--border);max-width:320px">
              <div style="background:linear-gradient(135deg,#1a1a2e,#2d1b69);height:120px;display:flex;align-items:center;justify-content:center;font-size:2.5rem">🎬</div>
              <div style="background:#1e1e2e;padding:8px 12px;display:flex;align-items:center;gap:8px">
                <div style="background:#7c6fff;color:white;width:24px;height:24px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.65rem;flex-shrink:0">▶</div>
                <div style="flex:1;background:rgba(255,255,255,.15);height:3px;border-radius:2px">
                  <div style="width:15%;background:#7c6fff;height:100%;border-radius:2px"></div>
                </div>
                <span style="font-size:0.65rem;color:#aaa;flex-shrink:0">0:22</span>
                <div style="font-size:0.75rem">🔊</div>
                <div style="font-size:0.75rem">⛶</div>
              </div>
            </div>
            <div style="font-size:0.72rem;color:var(--text3);margin-top:5px">O <code>poster</code> define imagem de thumbnail antes do play. <code>&lt;track&gt;</code> adiciona botão CC de legendas.</div>
          </div>
        </div>
      `
    }
  ],
  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"Um leitor de tela lê a tabela mas não sabe distinguir cabeçalhos de dados. Por quê?",
      code:`<table>\n  <tr>\n    <td>Produto</td>\n    <td>Preço</td>\n    <td>Estoque</td>\n  </tr>\n  <tr>\n    <td>Camisa</td>\n    <td>R$49</td>\n    <td>15</td>\n  </tr>\n</table>`,
      options:[
        {t:"Falta o atributo border='1' na tabela",c:false,fb:"border é visual (CSS). O problema é semântico."},
        {t:"Os cabeçalhos deveriam usar &lt;th&gt; em vez de &lt;td&gt;, e estar em &lt;thead&gt;",c:true,fb:"✅ Correto! &lt;th&gt; marca um cabeçalho semanticamente. Leitores de tela anunciam 'Produto, coluna 1' para cada célula. &lt;thead&gt; separa cabeçalho de dados."},
        {t:"Falta o atributo class='header' na primeira linha",c:false,fb:"Classes são para CSS, não para semântica de tabela."},
        {t:"A tabela precisa de um id",c:false,fb:"id é para referenciar via CSS ou JS. Não afeta semântica de cabeçalho."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O vídeo é reproduzido mas usuários surdos não conseguem acompanhar. O que está faltando?",
      code:`<video controls width="640" height="360">\n  <source src="aula.mp4" type="video/mp4">\n</video>`,
      options:[
        {t:"Falta o atributo autoplay",c:false,fb:"autoplay é irritante e inacessível. Não é o que falta."},
        {t:"Falta &lt;track&gt; com legenda/subtitle para usuários surdos",c:true,fb:"✅ Correto! A tag &lt;track kind='subtitles'&gt; adiciona legendas ao vídeo. Essencial para acessibilidade de usuários surdos ou em ambientes sem som."},
        {t:"Falta o atributo muted",c:false,fb:"muted silencia o vídeo — o oposto do que queremos."},
        {t:"Falta o atributo loop",c:false,fb:"loop faz o vídeo repetir. Não está relacionado à acessibilidade para surdos."}
      ]
    },
    {
      type:"✅ Está sendo usado da forma correta?",
      question:"Um desenvolvedor usou uma tabela para criar um layout de duas colunas. Está correto?",
      code:`<table>\n  <tr>\n    <td style="width:70%">\n      <article>Conteúdo principal</article>\n    </td>\n    <td style="width:30%">\n      <aside>Sidebar</aside>\n    </td>\n  </tr>\n</table>`,
      options:[
        {t:"Sim, tabelas são ótimas para layout de colunas",c:false,fb:"Tabelas para layout eram práticas dos anos 2000. Hoje usamos CSS Flexbox ou Grid — mais semântico, acessível e flexível."},
        {t:"Não — tabelas são para dados tabulares. Layout deve ser feito com CSS Flexbox ou Grid",c:true,fb:"✅ Correto! Tabelas de layout são obsoletas, inacessíveis (leitores de tela ficam confusos) e difíceis de manter. Use CSS."},
        {t:"Não — falta o border='0' para esconder as bordas",c:false,fb:"Esconder bordas não resolve o problema fundamental de usar tabela para layout."},
        {t:"Sim, desde que tenha CSS",c:false,fb:"O problema não é visual — é semântico e de acessibilidade."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"O vídeo começa a carregar completamente antes do usuário apertar play, consumindo dados desnecessários. O que falta?",
      code:`<video controls poster="thumb.jpg">\n  <source src="filme.mp4" type="video/mp4">\n</video>`,
      options:[
        {t:"Falta width e height definidos",c:false,fb:"Dimensões ajudam com layout shift, mas não afetam pré-carregamento."},
        {t:"Falta preload='metadata' ou preload='none' para controlar o pré-carregamento",c:true,fb:"✅ Correto! O padrão do browser pode ser preload='auto' (carrega tudo). Use preload='metadata' para carregar apenas metadados (duração, dimensões) ou preload='none' para não carregar nada até o play."},
        {t:"Falta o atributo lazy no video",c:false,fb:"loading='lazy' existe para &lt;img&gt; e &lt;iframe&gt;, não para &lt;video&gt;. Para vídeo, use preload."},
        {t:"Falta src direto no video (sem source)",c:false,fb:"Usar &lt;source&gt; dentro do &lt;video&gt; é a forma recomendada para fornecer múltiplos formatos."}
      ]
    },
    {
      type:"🎯 Desafio — Tabela completa",
      question:"Qual código de tabela está mais completo e correto para dados de alunos?",
      code:`<!-- Tabela de notas dos alunos -->`,
      options:[
        {t:"&lt;table&gt;&lt;tr&gt;&lt;td&gt;Nome&lt;/td&gt;&lt;td&gt;Nota&lt;/td&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Ana&lt;/td&gt;&lt;td&gt;9&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;",c:false,fb:"Sem th (cabeçalhos), sem thead/tbody, sem caption. Funcionalmente mínimo, mas sem semântica."},
        {t:"&lt;table&gt;&lt;caption&gt;Notas&lt;/caption&gt;&lt;thead&gt;&lt;tr&gt;&lt;th scope='col'&gt;Nome&lt;/th&gt;&lt;th scope='col'&gt;Nota&lt;/th&gt;&lt;/tr&gt;&lt;/thead&gt;&lt;tbody&gt;&lt;tr&gt;&lt;td&gt;Ana&lt;/td&gt;&lt;td&gt;9&lt;/td&gt;&lt;/tr&gt;&lt;/tbody&gt;&lt;/table&gt;",c:true,fb:"✅ Perfeito! caption descreve a tabela, thead separa cabeçalhos, th com scope='col' identifica colunas para leitores de tela, tbody agrupa os dados."},
        {t:"&lt;div class='table'&gt;&lt;div class='row'&gt;&lt;div class='cell'&gt;Nome&lt;/div&gt;&lt;/div&gt;&lt;/div&gt;",c:false,fb:"Usar divs como tabela é pior ainda — perde toda a semântica e acessibilidade de tabelas."},
        {t:"&lt;table border='1'&gt;&lt;tr&gt;&lt;th&gt;Nome&lt;/th&gt;&lt;/tr&gt;&lt;tr&gt;&lt;td&gt;Ana&lt;/td&gt;&lt;/tr&gt;&lt;/table&gt;",c:false,fb:"Próximo! Mas border='1' é atributo HTML obsoleto (use CSS). Além disso falta thead, tbody, caption e scope."}
      ]
    }
  ]
},

// ══════════════════════════════════════════
// TÓPICO 10 — Formulário de Cadastro + Projeto Final
// ══════════════════════════════════════════
{
  num:"10", icon:"🚀",
  title:"Formulário de Cadastro & Projeto Final",
  desc:"Aprenda a criar formulários profissionais do zero, passo a passo, com validação nativa, acessibilidade e boas práticas — e depois monte seu projeto final completo.",
  tags:["Projeto","Formulários","Avançado","Prática"],
  sections:[

    // ─── SEÇÃO 1: Por que formulários são especiais ───
    {
      title:"Por que formulários merecem atenção especial?",
      content:`
        <div class="info-card">
          <p>Formulários são o único lugar onde o usuário <strong>envia dados ao servidor</strong>. Um formulário ruim gera dados incorretos, frustra o usuário e é inacessível. Veja o impacto:</p>
        </div>
        <div class="code-compare">
          <div>
            <div class="code-block wrong">
              <div class="code-block-header">❌ Formulário amador (erro clássico)</div>
              <pre><span class="tag">&lt;div&gt;</span>
  Nome: <span class="tag">&lt;input</span> <span class="attr">placeholder</span>=<span class="str">"seu nome"</span><span class="tag">&gt;</span>
  Email: <span class="tag">&lt;input</span> <span class="attr">placeholder</span>=<span class="str">"seu email"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;div</span> <span class="attr">onclick</span>=<span class="str">"enviar()"</span><span class="tag">&gt;</span>Enviar<span class="tag">&lt;/div&gt;</span>
<span class="tag">&lt;/div&gt;</span></pre>
            </div>
            <div class="callout callout-danger mt-1">
              <span class="callout-icon">💀</span>
              <span><strong>Problemas:</strong> sem &lt;form&gt; (não envia dados), sem type nos inputs (sem validação), sem label (inacessível), sem name (dados não chegam ao servidor), div como botão (inacessível por teclado), sem required (aceita vazio).</span>
            </div>
          </div>
          <div>
            <div class="code-block right">
              <div class="code-block-header">✅ Formulário profissional</div>
              <pre><span class="tag">&lt;form</span> <span class="attr">action</span>=<span class="str">"/cadastro"</span> <span class="attr">method</span>=<span class="str">"post"</span><span class="tag">&gt;</span>

  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"nome"</span><span class="tag">&gt;</span>Nome *<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"text"</span>
    <span class="attr">id</span>=<span class="str">"nome"</span>
    <span class="attr">name</span>=<span class="str">"nome"</span>
    <span class="attr">required</span>
    <span class="attr">autocomplete</span>=<span class="str">"name"</span><span class="tag">&gt;</span>

  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"email"</span><span class="tag">&gt;</span>Email *<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"email"</span>
    <span class="attr">id</span>=<span class="str">"email"</span>
    <span class="attr">name</span>=<span class="str">"email"</span>
    <span class="attr">required</span>
    <span class="attr">autocomplete</span>=<span class="str">"email"</span><span class="tag">&gt;</span>

  <span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="str">"submit"</span><span class="tag">&gt;</span>
    Criar conta
  <span class="tag">&lt;/button&gt;</span>
<span class="tag">&lt;/form&gt;</span></pre>
            </div>
          </div>
        </div>
      `
    },

    // ─── SEÇÃO 2: Aprenda Passo a Passo ───
    {
      title:"Construindo um formulário — passo a passo",
      content:`
        <div class="callout callout-tip">
          <span class="callout-icon">📖</span>
          <span>Clique em cada passo para expandir a explicação completa. Vamos construir um formulário de cadastro do zero!</span>
        </div>
        <div class="form-step-list">

          <div class="form-step" id="step1">
            <div class="form-step-header" onclick="toggleStep('step1')">
              <div class="form-step-num">1</div>
              <div class="form-step-title">A tag &lt;form&gt; — o contêiner principal</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p>Todo formulário começa com <code>&lt;form&gt;</code>. Ela define <strong>para onde</strong> os dados vão e <strong>como</strong> são enviados.</p>
              <p><strong>action</strong> — URL que vai receber os dados (seu servidor). Pode ser relativo (<code>"/cadastro"</code>) ou absoluto (<code>"https://site.com/api"</code>). Se omitido, envia para a mesma página.</p>
              <p><strong>method="post"</strong> — os dados vão no corpo da requisição (invisível na URL). Use sempre para dados sensíveis (senha, email, CPF).</p>
              <p><strong>method="get"</strong> — os dados aparecem na URL (<code>?nome=Ana&email=ana@</code>). Use para buscas, filtros — nunca para senhas!</p>
              <div class="code-block right">
                <div class="code-block-header">✅ Form com action e method corretos</div>
                <pre><span class="tag">&lt;form</span>
  <span class="attr">action</span>=<span class="str">"/cadastro"</span>
  <span class="attr">method</span>=<span class="str">"post"</span>
  <span class="attr">novalidate</span>  <span class="cmt">← só se quiser validação customizada via JS</span>
<span class="tag">&gt;</span>
  <span class="cmt">&lt;!-- campos aqui --&gt;</span>
<span class="tag">&lt;/form&gt;</span></pre>
              </div>
            </div>
          </div>

          <div class="form-step" id="step2">
            <div class="form-step-header" onclick="toggleStep('step2')">
              <div class="form-step-num">2</div>
              <div class="form-step-title">A tag &lt;label&gt; — sempre antes do input</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p><strong>Label é obrigatório por 3 motivos:</strong></p>
              <p>1. <strong>Acessibilidade</strong> — leitores de tela leem o label quando o campo recebe foco<br>
              2. <strong>Clicabilidade</strong> — clicar no label foca o input automaticamente<br>
              3. <strong>UX</strong> — usuário sabe exatamente o que preencher</p>
              <p>O atributo <code>for</code> do label deve ser <strong>igual</strong> ao <code>id</code> do input. É assim que eles se conectam.</p>
              <div class="code-compare">
                <div>
                  <div class="code-block wrong">
                    <div class="code-block-header">❌ Label sem conexão</div>
                    <pre><span class="tag">&lt;label&gt;</span>Nome<span class="tag">&lt;/label&gt;</span>
<span class="tag">&lt;input</span> <span class="attr">type</span>=<span class="str">"text"</span><span class="tag">&gt;</span>
<span class="cmt">&lt;!-- sem for/id: não conectados! --&gt;</span></pre>
                  </div>
                </div>
                <div>
                  <div class="code-block right">
                    <div class="code-block-header">✅ Label conectado ao input</div>
                    <pre><span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"nome"</span><span class="tag">&gt;</span>Nome<span class="tag">&lt;/label&gt;</span>
<span class="tag">&lt;input</span>
  <span class="attr">type</span>=<span class="str">"text"</span>
  <span class="attr">id</span>=<span class="str">"nome"</span>
  <span class="attr">name</span>=<span class="str">"nome"</span><span class="tag">&gt;</span>
<span class="cmt">&lt;!-- for="nome" = id="nome" ✅ --&gt;</span></pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="form-step" id="step3">
            <div class="form-step-header" onclick="toggleStep('step3')">
              <div class="form-step-num">3</div>
              <div class="form-step-title">O atributo name — sem ele, o dado some</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p><code>id</code> e <code>name</code> parecem iguais, mas têm funções completamente diferentes:</p>
              <p>→ <code>id</code> conecta o label ao input (JavaScript/CSS também usam)<br>
              → <code>name</code> é a <strong>chave</strong> que identifica o campo no servidor</p>
              <p>Quando o form é enviado com <code>method="post"</code>, o navegador monta: <code>nome=Ana&email=ana@mail.com&senha=123</code>. Os <code>name</code> são as chaves. <strong>Sem name, o campo é ignorado no envio.</strong></p>
              <div class="callout callout-danger">
                <span class="callout-icon">⚠️</span>
                <span>Este é o erro mais comum: o formulário tem <code>id</code> mas esquece o <code>name</code>. O input aparece na tela, mas os dados chegam vazios no servidor!</span>
              </div>
            </div>
          </div>

          <div class="form-step" id="step4">
            <div class="form-step-header" onclick="toggleStep('step4')">
              <div class="form-step-num">4</div>
              <div class="form-step-title">type= correto em cada input</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p>O <code>type</code> do input faz 3 coisas de graça: <strong>valida o formato</strong>, <strong>mostra teclado correto no mobile</strong> e <strong>indica o propósito ao navegador</strong>.</p>
              <div class="input-showcase" id="input-showcase">
                <div class="input-card">
                  <div class="input-card-label">type="text"</div>
                  <div class="input-card-preview"><input type="text" placeholder="Texto livre..."></div>
                  <div class="input-card-desc">Qualquer texto. Sem validação especial. Use para nome, endereço, etc.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="email"</div>
                  <div class="input-card-preview"><input type="email" placeholder="email@exemplo.com"></div>
                  <div class="input-card-desc">Exige @ e domínio. Teclado de email no mobile. Valida antes de enviar.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="password"</div>
                  <div class="input-card-preview"><input type="password" placeholder="••••••••"></div>
                  <div class="input-card-desc">Oculta o texto digitado. Nunca use type="text" para senha!</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="number"</div>
                  <div class="input-card-preview"><input type="number" placeholder="18" min="1" max="120"></div>
                  <div class="input-card-desc">Apenas números. Usa <code>min</code>, <code>max</code>, <code>step</code>. Teclado numérico no mobile.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="tel"</div>
                  <div class="input-card-preview"><input type="tel" placeholder="(11) 99999-9999"></div>
                  <div class="input-card-desc">Teclado numérico no mobile. Não valida formato (use <code>pattern</code>).</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="date"</div>
                  <div class="input-card-preview"><input type="date"></div>
                  <div class="input-card-desc">Abre calendário nativo. Valor enviado no formato YYYY-MM-DD.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="checkbox"</div>
                  <div class="input-card-preview" style="display:flex;align-items:center;gap:6px"><input type="checkbox" id="chk-demo" style="width:auto;margin:0"><label for="chk-demo" style="font-size:0.8rem;color:var(--text2)">Aceito os termos</label></div>
                  <div class="input-card-desc">Verdadeiro/falso. Só é enviado se marcado. Use <code>value</code> para definir o que é enviado.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">type="radio"</div>
                  <div class="input-card-preview" style="display:flex;gap:12px;flex-wrap:wrap">
                    <span style="display:flex;align-items:center;gap:4px"><input type="radio" name="genero" id="r1" value="M" style="width:auto;margin:0"><label for="r1" style="font-size:0.8rem;color:var(--text2)">Masc</label></span>
                    <span style="display:flex;align-items:center;gap:4px"><input type="radio" name="genero" id="r2" value="F" style="width:auto;margin:0"><label for="r2" style="font-size:0.8rem;color:var(--text2)">Fem</label></span>
                  </div>
                  <div class="input-card-desc">Escolha única em grupo. Todos os radios do grupo têm o <strong>mesmo name</strong>.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">&lt;select&gt;</div>
                  <div class="input-card-preview"><select><option value="">Escolha...</option><option value="sp">São Paulo</option><option value="rj">Rio de Janeiro</option></select></div>
                  <div class="input-card-desc">Lista suspensa. Use <code>&lt;option value="..."&gt;</code> para cada item.</div>
                </div>
                <div class="input-card">
                  <div class="input-card-label">&lt;textarea&gt;</div>
                  <div class="input-card-preview"><textarea rows="2" placeholder="Mensagem longa..."></textarea></div>
                  <div class="input-card-desc">Área de texto multilinhas. Use <code>rows</code> e <code>cols</code> para tamanho.</div>
                </div>
              </div>
            </div>
          </div>

          <div class="form-step" id="step5">
            <div class="form-step-header" onclick="toggleStep('step5')">
              <div class="form-step-num">5</div>
              <div class="form-step-title">Validação nativa — sem JavaScript!</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p>HTML5 oferece validação <strong>gratuita e automática</strong> antes de enviar. O navegador mostra mensagens de erro sem precisar escrever nenhuma linha de JS.</p>
              <div class="quick-ref">
                <div class="quick-ref-title">⚡ Atributos de validação</div>
                <ul>
                  <li><code>required</code> — campo não pode ficar vazio</li>
                  <li><code>minlength="8"</code> — mínimo de 8 caracteres</li>
                  <li><code>maxlength="100"</code> — máximo de 100 caracteres</li>
                  <li><code>min="0" max="120"</code> — para numbers: valor mínimo/máximo</li>
                  <li><code>pattern="[A-Za-z]+"</code> — expressão regular para formato</li>
                  <li><code>type="email"</code> — valida formato de email automaticamente</li>
                </ul>
              </div>
              <div class="validation-live">
                <h4>🧪 Teste ao vivo — veja a validação funcionando:</h4>
                <div class="val-row">
                  <input type="email" id="val-email" placeholder="Digite um email..." oninput="checkVal(this,'val-email-status','email')">
                  <span class="val-status" id="val-email-status">aguardando...</span>
                </div>
                <div class="val-hint" style="margin-bottom:0.8rem">↑ type="email" — valida formato automaticamente</div>
                <div class="val-row">
                  <input type="text" id="val-pwd" placeholder="Mínimo 8 caracteres..." minlength="8" oninput="checkVal(this,'val-pwd-status','minlength')">
                  <span class="val-status" id="val-pwd-status">aguardando...</span>
                </div>
                <div class="val-hint">↑ minlength="8" — conta os caracteres automaticamente</div>
              </div>
            </div>
          </div>

          <div class="form-step" id="step6">
            <div class="form-step-header" onclick="toggleStep('step6')">
              <div class="form-step-num">6</div>
              <div class="form-step-title">O botão &lt;button type="submit"&gt;</div>
              <div class="form-step-arrow">▶</div>
            </div>
            <div class="form-step-body">
              <p>O botão de envio deve ser um <code>&lt;button&gt;</code> real, nunca um <code>&lt;div&gt;</code> com <code>onclick</code>.</p>
              <p><strong>type="submit"</strong> — envia o formulário (padrão dentro de form)<br>
              <strong>type="button"</strong> — NÃO envia; use para ações JavaScript como "limpar"<br>
              <strong>type="reset"</strong> — limpa todos os campos do form</p>
              <div class="code-compare">
                <div>
                  <div class="code-block wrong">
                    <div class="code-block-header">❌ Botão errado</div>
                    <pre><span class="tag">&lt;div</span> <span class="attr">onclick</span>=<span class="str">"enviar()"</span><span class="tag">&gt;</span>
  Enviar
<span class="tag">&lt;/div&gt;</span>
<span class="cmt">&lt;!-- inacessível, não é ativado
     por Enter/Space no teclado --&gt;</span></pre>
                  </div>
                </div>
                <div>
                  <div class="code-block right">
                    <div class="code-block-header">✅ Botão correto</div>
                    <pre><span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="str">"submit"</span><span class="tag">&gt;</span>
  Criar conta
<span class="tag">&lt;/button&gt;</span>

<span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="str">"button"</span>
        <span class="attr">onclick</span>=<span class="str">"limpar()"</span><span class="tag">&gt;</span>
  Limpar
<span class="tag">&lt;/button&gt;</span></pre>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      `
    },

    // ─── SEÇÃO 3: Playground — formulário ao vivo ───
    {
      title:"🎮 Playground — Formulário de cadastro real",
      content:`
        <div class="callout callout-info">
          <span class="callout-icon">🎮</span>
          <span>Aqui está um formulário de cadastro <strong>100% funcional</strong>. Preencha e tente enviar — veja a validação nativa do navegador em ação. Alterne entre as abas para ver o código HTML e a explicação de cada campo.</span>
        </div>

        <div class="form-playground">
          <div class="form-playground-header">
            <span>📋 Formulário de Cadastro de Usuário</span>
            <span style="color:var(--accent);font-size:0.72rem">INTERATIVO</span>
          </div>
          <div class="playground-tab-bar">
            <div class="playground-tab active" onclick="switchTab('preview')">👁 Preview</div>
            <div class="playground-tab" onclick="switchTab('html-code')">📄 Código HTML</div>
            <div class="playground-tab" onclick="switchTab('explain')">💡 Explicação</div>
          </div>

          <div class="playground-pane active" id="pane-preview">
            <div class="demo-form-wrap">
              <h3>Criar Conta</h3>
              <div class="demo-form-group">
                <label for="pg-nome">Nome completo <span class="field-required">*</span></label>
                <input type="text" id="pg-nome" name="nome" required autocomplete="name" placeholder="Ana Lima">
                <span class="field-hint">Mínimo 2 palavras</span>
              </div>
              <div class="demo-form-group">
                <label for="pg-email">E-mail <span class="field-required">*</span></label>
                <input type="email" id="pg-email" name="email" required autocomplete="email" placeholder="ana@email.com">
              </div>
              <div class="demo-form-group">
                <label for="pg-tel">Telefone</label>
                <input type="tel" id="pg-tel" name="telefone" autocomplete="tel" placeholder="(11) 99999-9999">
                <span class="field-hint">Opcional</span>
              </div>
              <div class="demo-form-group">
                <label for="pg-nasc">Data de nascimento <span class="field-required">*</span></label>
                <input type="date" id="pg-nasc" name="nascimento" required>
              </div>
              <div class="demo-form-group">
                <label for="pg-estado">Estado</label>
                <select id="pg-estado" name="estado">
                  <option value="">Selecione...</option>
                  <option value="SP">São Paulo</option>
                  <option value="RJ">Rio de Janeiro</option>
                  <option value="MG">Minas Gerais</option>
                  <option value="PE">Pernambuco</option>
                  <option value="BA">Bahia</option>
                  <option value="outro">Outro</option>
                </select>
              </div>
              <div class="demo-form-group">
                <label for="pg-senha">Senha <span class="field-required">*</span></label>
                <input type="password" id="pg-senha" name="senha" required minlength="8" placeholder="Mínimo 8 caracteres">
                <span class="field-hint">Mínimo 8 caracteres</span>
              </div>
              <div class="demo-form-group">
                <label for="pg-bio">Sobre você</label>
                <textarea id="pg-bio" name="bio" rows="3" placeholder="Conte um pouco sobre você..." maxlength="300"></textarea>
                <span class="field-hint">Máximo 300 caracteres</span>
              </div>
              <div class="demo-form-group" style="flex-direction:row;align-items:flex-start;gap:8px">
                <input type="checkbox" id="pg-termos" name="termos" value="aceito" required style="width:auto;margin-top:2px">
                <label for="pg-termos" style="font-weight:400">Li e aceito os <a href="#" style="color:#7c6fff">Termos de Uso</a> e a <a href="#" style="color:#7c6fff">Política de Privacidade</a> <span class="field-required">*</span></label>
              </div>
              <button type="button" onclick="submitDemoForm()">Criar minha conta →</button>
              <div id="form-result" style="margin-top:0.8rem;font-size:0.82rem;display:none"></div>
            </div>
          </div>

          <div class="playground-pane" id="pane-html-code">
            <div class="code-block right" style="margin:0">
              <div class="code-block-header">📄 HTML completo do formulário — 100% do código, campo por campo</div>
              <pre><span class="cmt">&lt;!-- ═══════════════════════════════════════
     FORMULÁRIO DE CADASTRO COMPLETO
     Todos os campos com boas práticas:
     ✅ action + method
     ✅ label conectado (for = id)
     ✅ name em todos os campos
     ✅ type correto por campo
     ✅ required nos obrigatórios
     ✅ autocomplete para melhor UX
     ✅ validações nativas (minlength, maxlength)
     ═══════════════════════════════════════ --&gt;</span>

<span class="tag">&lt;form</span>
  <span class="attr">action</span>=<span class="str">"/cadastro"</span>
  <span class="attr">method</span>=<span class="str">"post"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- ① NOME — type="text" + autocomplete --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"nome"</span><span class="tag">&gt;</span>
    Nome completo <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="str">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
  <span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"text"</span>
    <span class="attr">id</span>=<span class="str">"nome"</span>
    <span class="attr">name</span>=<span class="str">"nome"</span>
    <span class="attr">required</span>
    <span class="attr">autocomplete</span>=<span class="str">"name"</span>
    <span class="attr">placeholder</span>=<span class="str">"Ana Lima"</span>
    <span class="attr">minlength</span>=<span class="str">"3"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- ② EMAIL — type="email" valida @ e domínio --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"email"</span><span class="tag">&gt;</span>
    E-mail <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="str">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
  <span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"email"</span>
    <span class="attr">id</span>=<span class="str">"email"</span>
    <span class="attr">name</span>=<span class="str">"email"</span>
    <span class="attr">required</span>
    <span class="attr">autocomplete</span>=<span class="str">"email"</span>
    <span class="attr">placeholder</span>=<span class="str">"ana@email.com"</span><span class="tag">&gt;</span>

  <span class="cmt">&lt;!-- ③ TELEFONE — type="tel" abre teclado numérico no mobile --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"telefone"</span><span class="tag">&gt;</span>Telefone<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"tel"</span>
    <span class="attr">id</span>=<span class="str">"telefone"</span>
    <span class="attr">name</span>=<span class="str">"telefone"</span>
    <span class="attr">autocomplete</span>=<span class="str">"tel"</span>
    <span class="attr">placeholder</span>=<span class="str">"(11) 99999-9999"</span><span class="tag">&gt;</span>
  <span class="cmt">&lt;!-- Opcional — sem required --&gt;</span>

  <span class="cmt">&lt;!-- ④ DATA DE NASCIMENTO — type="date" abre calendário nativo --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"nascimento"</span><span class="tag">&gt;</span>
    Data de nascimento <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="str">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
  <span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"date"</span>
    <span class="attr">id</span>=<span class="str">"nascimento"</span>
    <span class="attr">name</span>=<span class="str">"nascimento"</span>
    <span class="attr">required</span>
    <span class="attr">max</span>=<span class="str">"2010-12-31"</span><span class="tag">&gt;</span>
  <span class="cmt">&lt;!-- max= impede datas futuras inválidas --&gt;</span>

  <span class="cmt">&lt;!-- ⑤ SELECT — lista suspensa de opções --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"estado"</span><span class="tag">&gt;</span>Estado<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;select</span>
    <span class="attr">id</span>=<span class="str">"estado"</span>
    <span class="attr">name</span>=<span class="str">"estado"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">""</span><span class="tag">&gt;</span>Selecione seu estado...<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"SP"</span><span class="tag">&gt;</span>São Paulo<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"RJ"</span><span class="tag">&gt;</span>Rio de Janeiro<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"MG"</span><span class="tag">&gt;</span>Minas Gerais<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"PE"</span><span class="tag">&gt;</span>Pernambuco<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"BA"</span><span class="tag">&gt;</span>Bahia<span class="tag">&lt;/option&gt;</span>
    <span class="tag">&lt;option</span> <span class="attr">value</span>=<span class="str">"outro"</span><span class="tag">&gt;</span>Outro<span class="tag">&lt;/option&gt;</span>
  <span class="tag">&lt;/select&gt;</span>

  <span class="cmt">&lt;!-- ⑥ SENHA — type="password" + minlength --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"senha"</span><span class="tag">&gt;</span>
    Senha <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="str">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
  <span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;input</span>
    <span class="attr">type</span>=<span class="str">"password"</span>
    <span class="attr">id</span>=<span class="str">"senha"</span>
    <span class="attr">name</span>=<span class="str">"senha"</span>
    <span class="attr">required</span>
    <span class="attr">minlength</span>=<span class="str">"8"</span>
    <span class="attr">autocomplete</span>=<span class="str">"new-password"</span>
    <span class="attr">placeholder</span>=<span class="str">"Mínimo 8 caracteres"</span><span class="tag">&gt;</span>
  <span class="cmt">&lt;!-- autocomplete="new-password" evita sugestão
       de senha salva pelo navegador --&gt;</span>

  <span class="cmt">&lt;!-- ⑦ TEXTAREA — texto longo multilinha --&gt;</span>
  <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"bio"</span><span class="tag">&gt;</span>Sobre você<span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;textarea</span>
    <span class="attr">id</span>=<span class="str">"bio"</span>
    <span class="attr">name</span>=<span class="str">"bio"</span>
    <span class="attr">rows</span>=<span class="str">"3"</span>
    <span class="attr">maxlength</span>=<span class="str">"300"</span>
    <span class="attr">placeholder</span>=<span class="str">"Conte um pouco sobre você..."</span><span class="tag">&gt;</span>
  <span class="tag">&lt;/textarea&gt;</span>
  <span class="cmt">&lt;!-- maxlength="300" limita caracteres.
       rows="3" define altura inicial visível --&gt;</span>

  <span class="cmt">&lt;!-- ⑧ CHECKBOX — aceite obrigatório --&gt;</span>
  <span class="tag">&lt;div</span> <span class="attr">class</span>=<span class="str">"checkbox-group"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;input</span>
      <span class="attr">type</span>=<span class="str">"checkbox"</span>
      <span class="attr">id</span>=<span class="str">"termos"</span>
      <span class="attr">name</span>=<span class="str">"termos"</span>
      <span class="attr">value</span>=<span class="str">"aceito"</span>
      <span class="attr">required</span><span class="tag">&gt;</span>
    <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"termos"</span><span class="tag">&gt;</span>
      Li e aceito os
      <span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="str">"/termos"</span><span class="tag">&gt;</span>Termos de Uso<span class="tag">&lt;/a&gt;</span>
      e a
      <span class="tag">&lt;a</span> <span class="attr">href</span>=<span class="str">"/privacidade"</span><span class="tag">&gt;</span>Política de Privacidade<span class="tag">&lt;/a&gt;</span>
      <span class="tag">&lt;span</span> <span class="attr">aria-hidden</span>=<span class="str">"true"</span><span class="tag">&gt;</span>*<span class="tag">&lt;/span&gt;</span>
    <span class="tag">&lt;/label&gt;</span>
  <span class="tag">&lt;/div&gt;</span>
  <span class="cmt">&lt;!-- value="aceito" — é o que chega no servidor
       quando a caixa está marcada --&gt;</span>

  <span class="cmt">&lt;!-- ⑨ BOTÃO DE ENVIO --&gt;</span>
  <span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="str">"submit"</span><span class="tag">&gt;</span>
    Criar minha conta →
  <span class="tag">&lt;/button&gt;</span>
  <span class="cmt">&lt;!-- type="submit" envia o form E aciona todas
       as validações nativas (required, minlength, email...) --&gt;</span>

<span class="tag">&lt;/form&gt;</span></pre>
            </div>
            <div class="callout callout-tip" style="margin:8px 0 0">
              <span class="callout-icon">💡</span>
              <span><strong>⑨ campos, ⑨ decisões:</strong> Cada campo acima usa o <code>type</code> certo, tem <code>label</code> conectado via <code>for/id</code>, tem <code>name</code> para o servidor, e os obrigatórios têm <code>required</code>. Esse é o padrão profissional.</span>
            </div>
          </div>

          <div class="playground-pane" id="pane-explain">
            <div class="tag-demo-grid">
              <div class="tag-card">
                <div class="tag-card-label">action="/cadastro"</div>
                <div class="tag-card-desc">URL do servidor que vai receber os dados. Sem action, envia para a mesma página.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">method="post"</div>
                <div class="tag-card-desc">Dados vão no corpo da requisição (invisível). Use sempre para dados privados.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">label for="x" + id="x"</div>
                <div class="tag-card-desc">Conectam label ao input. Clicar no label foca o campo. Essencial para acessibilidade.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">name="campo"</div>
                <div class="tag-card-desc">Define a chave no envio. Sem name, o campo não aparece no servidor!</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">required</div>
                <div class="tag-card-desc">Bloqueia envio se vazio. O navegador mostra mensagem de erro automática.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">autocomplete="email"</div>
                <div class="tag-card-desc">Habilita autopreenchimento do navegador. Melhora muito a UX em formulários longos.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">minlength="8"</div>
                <div class="tag-card-desc">Exige mínimo de 8 caracteres. Ótimo para senhas. O navegador valida automaticamente.</div>
              </div>
              <div class="tag-card">
                <div class="tag-card-label">placeholder="..."</div>
                <div class="tag-card-desc">Texto de dica dentro do campo. Desaparece ao digitar. NÃO substitui o label!</div>
              </div>
            </div>
          </div>
        </div>
      `
    },

    // ─── SEÇÃO 4: Projeto Final Completo ───
    {
      title:"🏗 Projeto Final — Site estático completo",
      content:`
        <div class="info-card">
          <p>Agora junte <strong>tudo que você aprendeu</strong> nos 10 tópicos. O projeto é um site de portfólio pessoal com: estrutura semântica, navegação funcional, seção sobre, projetos, tabela de habilidades e formulário de contato.</p>
        </div>

        <div class="project-steps">
          <div class="project-step">
            <div class="project-step-dot">1</div>
            <h4>Crie a pasta do projeto</h4>
            <p>Crie uma pasta chamada <code>meu-portfolio/</code> e dentro dela 3 arquivos: <code>index.html</code>, <code>style.css</code>, <code>app.js</code></p>
          </div>
          <div class="project-step">
            <div class="project-step-dot">2</div>
            <h4>Estrutura base (tópicos 1 e 2)</h4>
            <p>Comece pelo <code>index.html</code> com a estrutura completa: DOCTYPE, html lang, head com charset/viewport/title/description, e body.</p>
          </div>
          <div class="project-step">
            <div class="project-step-dot">3</div>
            <h4>Tags semânticas (tópicos 5 e 6)</h4>
            <p>Adicione <code>&lt;header&gt;</code>, <code>&lt;nav&gt;</code>, <code>&lt;main&gt;</code> com sections/articles, <code>&lt;aside&gt;</code> e <code>&lt;footer&gt;</code>. Hierarquia: h1 no header, h2 nas sections, h3 nos articles.</p>
          </div>
          <div class="project-step">
            <div class="project-step-dot">4</div>
            <h4>Formulário de contato (tópico 8 e 10)</h4>
            <p>Na section de contato, adicione um <code>&lt;form&gt;</code> com campos de nome, email, mensagem (textarea) e botão submit. Todos com label, id, name e required.</p>
          </div>
          <div class="project-step">
            <div class="project-step-dot">5</div>
            <h4>Tabela de habilidades (tópico 9)</h4>
            <p>Adicione uma <code>&lt;table&gt;</code> com caption, thead (th com scope), tbody (td). Exemplo: Habilidade | Nível | Anos de experiência.</p>
          </div>
          <div class="project-step">
            <div class="project-step-dot">6</div>
            <h4>Abra com Live Server e valide</h4>
            <p>No VS Code, botão direito no index.html → "Open with Live Server". Depois visite <code>validator.w3.org</code> e cole seu HTML para encontrar erros.</p>
          </div>
        </div>

        <div class="code-block right">
          <div class="code-block-header">📋 Template completo do projeto final (copie e personalize!)</div>
          <pre><span class="kw">&lt;!DOCTYPE html&gt;</span>
<span class="tag">&lt;html</span> <span class="attr">lang</span>=<span class="str">"pt-BR"</span><span class="tag">&gt;</span>
<span class="tag">&lt;head&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">charset</span>=<span class="str">"UTF-8"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="str">"viewport"</span> <span class="attr">content</span>=<span class="str">"width=device-width, initial-scale=1.0"</span><span class="tag">&gt;</span>
  <span class="tag">&lt;title&gt;</span>Portfólio — Seu Nome | Dev Front-end<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;meta</span> <span class="attr">name</span>=<span class="str">"description"</span>
        <span class="attr">content</span>=<span class="str">"Portfólio de [SEU NOME], desenvolvedor(a) front-end."</span><span class="tag">&gt;</span>
  <span class="tag">&lt;link</span> <span class="attr">rel</span>=<span class="str">"stylesheet"</span> <span class="attr">href</span>=<span class="str">"style.css"</span><span class="tag">&gt;</span>
<span class="tag">&lt;/head&gt;</span>
<span class="tag">&lt;body&gt;</span>

  <span class="cmt">&lt;!-- ── CABEÇALHO ── --&gt;</span>
  <span class="tag">&lt;header&gt;</span>
    <span class="tag">&lt;h1&gt;</span>Seu Nome<span class="tag">&lt;/h1&gt;</span>
    <span class="tag">&lt;p&gt;</span>Desenvolvedora Front-end<span class="tag">&lt;/p&gt;</span>
    <span class="tag">&lt;nav</span> <span class="attr">aria-label</span>=<span class="str">"Navegação principal"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;ul&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="str">"#sobre"</span><span class="tag">&gt;</span>Sobre<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="str">"#projetos"</span><span class="tag">&gt;</span>Projetos<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="str">"#habilidades"</span><span class="tag">&gt;</span>Habilidades<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
        <span class="tag">&lt;li&gt;&lt;a</span> <span class="attr">href</span>=<span class="str">"#contato"</span><span class="tag">&gt;</span>Contato<span class="tag">&lt;/a&gt;&lt;/li&gt;</span>
      <span class="tag">&lt;/ul&gt;</span>
    <span class="tag">&lt;/nav&gt;</span>
  <span class="tag">&lt;/header&gt;</span>

  <span class="tag">&lt;main&gt;</span>

    <span class="cmt">&lt;!-- ── SOBRE MIM ── --&gt;</span>
    <span class="tag">&lt;section</span> <span class="attr">id</span>=<span class="str">"sobre"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;h2&gt;</span>Sobre Mim<span class="tag">&lt;/h2&gt;</span>
      <span class="tag">&lt;img</span>
        <span class="attr">src</span>=<span class="str">"foto.jpg"</span>
        <span class="attr">alt</span>=<span class="str">"[Seu nome] sorrindo"</span>
        <span class="attr">width</span>=<span class="str">"200"</span>
        <span class="attr">height</span>=<span class="str">"200"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;p&gt;</span>Sou dev front-end apaixonada por
         <span class="tag">&lt;strong&gt;</span>HTML semântico<span class="tag">&lt;/strong&gt;</span> e
         <span class="tag">&lt;em&gt;</span>acessibilidade<span class="tag">&lt;/em&gt;</span>.
      <span class="tag">&lt;/p&gt;</span>
    <span class="tag">&lt;/section&gt;</span>

    <span class="cmt">&lt;!-- ── PROJETOS ── --&gt;</span>
    <span class="tag">&lt;section</span> <span class="attr">id</span>=<span class="str">"projetos"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;h2&gt;</span>Projetos<span class="tag">&lt;/h2&gt;</span>
      <span class="tag">&lt;article&gt;</span>
        <span class="tag">&lt;h3&gt;</span>Projeto 1<span class="tag">&lt;/h3&gt;</span>
        <span class="tag">&lt;p&gt;</span>Descrição do projeto.<span class="tag">&lt;/p&gt;</span>
        <span class="tag">&lt;a</span>
          <span class="attr">href</span>=<span class="str">"https://github.com/..."</span>
          <span class="attr">target</span>=<span class="str">"_blank"</span>
          <span class="attr">rel</span>=<span class="str">"noopener noreferrer"</span><span class="tag">&gt;</span>
          Ver código no GitHub
        <span class="tag">&lt;/a&gt;</span>
      <span class="tag">&lt;/article&gt;</span>
    <span class="tag">&lt;/section&gt;</span>

    <span class="cmt">&lt;!-- ── HABILIDADES (tabela) ── --&gt;</span>
    <span class="tag">&lt;section</span> <span class="attr">id</span>=<span class="str">"habilidades"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;h2&gt;</span>Habilidades<span class="tag">&lt;/h2&gt;</span>
      <span class="tag">&lt;table&gt;</span>
        <span class="tag">&lt;caption&gt;</span>Minhas habilidades técnicas<span class="tag">&lt;/caption&gt;</span>
        <span class="tag">&lt;thead&gt;</span>
          <span class="tag">&lt;tr&gt;</span>
            <span class="tag">&lt;th</span> <span class="attr">scope</span>=<span class="str">"col"</span><span class="tag">&gt;</span>Tecnologia<span class="tag">&lt;/th&gt;</span>
            <span class="tag">&lt;th</span> <span class="attr">scope</span>=<span class="str">"col"</span><span class="tag">&gt;</span>Nível<span class="tag">&lt;/th&gt;</span>
            <span class="tag">&lt;th</span> <span class="attr">scope</span>=<span class="str">"col"</span><span class="tag">&gt;</span>Anos<span class="tag">&lt;/th&gt;</span>
          <span class="tag">&lt;/tr&gt;</span>
        <span class="tag">&lt;/thead&gt;</span>
        <span class="tag">&lt;tbody&gt;</span>
          <span class="tag">&lt;tr&gt;</span>
            <span class="tag">&lt;td&gt;</span>HTML5<span class="tag">&lt;/td&gt;</span>
            <span class="tag">&lt;td&gt;</span>Avançado<span class="tag">&lt;/td&gt;</span>
            <span class="tag">&lt;td&gt;</span>2<span class="tag">&lt;/td&gt;</span>
          <span class="tag">&lt;/tr&gt;</span>
          <span class="tag">&lt;tr&gt;</span>
            <span class="tag">&lt;td&gt;</span>CSS3<span class="tag">&lt;/td&gt;</span>
            <span class="tag">&lt;td&gt;</span>Intermediário<span class="tag">&lt;/td&gt;</span>
            <span class="tag">&lt;td&gt;</span>1<span class="tag">&lt;/td&gt;</span>
          <span class="tag">&lt;/tr&gt;</span>
        <span class="tag">&lt;/tbody&gt;</span>
      <span class="tag">&lt;/table&gt;</span>
    <span class="tag">&lt;/section&gt;</span>

    <span class="cmt">&lt;!-- ── CONTATO (formulário) ── --&gt;</span>
    <span class="tag">&lt;section</span> <span class="attr">id</span>=<span class="str">"contato"</span><span class="tag">&gt;</span>
      <span class="tag">&lt;h2&gt;</span>Contato<span class="tag">&lt;/h2&gt;</span>
      <span class="tag">&lt;form</span> <span class="attr">action</span>=<span class="str">"/contato"</span> <span class="attr">method</span>=<span class="str">"post"</span><span class="tag">&gt;</span>

        <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"c-nome"</span><span class="tag">&gt;</span>Nome:<span class="tag">&lt;/label&gt;</span>
        <span class="tag">&lt;input</span>
          <span class="attr">type</span>=<span class="str">"text"</span>
          <span class="attr">id</span>=<span class="str">"c-nome"</span>
          <span class="attr">name</span>=<span class="str">"nome"</span>
          <span class="attr">required</span>
          <span class="attr">autocomplete</span>=<span class="str">"name"</span><span class="tag">&gt;</span>

        <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"c-email"</span><span class="tag">&gt;</span>Email:<span class="tag">&lt;/label&gt;</span>
        <span class="tag">&lt;input</span>
          <span class="attr">type</span>=<span class="str">"email"</span>
          <span class="attr">id</span>=<span class="str">"c-email"</span>
          <span class="attr">name</span>=<span class="str">"email"</span>
          <span class="attr">required</span>
          <span class="attr">autocomplete</span>=<span class="str">"email"</span><span class="tag">&gt;</span>

        <span class="tag">&lt;label</span> <span class="attr">for</span>=<span class="str">"c-msg"</span><span class="tag">&gt;</span>Mensagem:<span class="tag">&lt;/label&gt;</span>
        <span class="tag">&lt;textarea</span>
          <span class="attr">id</span>=<span class="str">"c-msg"</span>
          <span class="attr">name</span>=<span class="str">"mensagem"</span>
          <span class="attr">rows</span>=<span class="str">"5"</span>
          <span class="attr">required</span><span class="tag">&gt;&lt;/textarea&gt;</span>

        <span class="tag">&lt;button</span> <span class="attr">type</span>=<span class="str">"submit"</span><span class="tag">&gt;</span>
          Enviar mensagem
        <span class="tag">&lt;/button&gt;</span>
      <span class="tag">&lt;/form&gt;</span>
    <span class="tag">&lt;/section&gt;</span>

  <span class="tag">&lt;/main&gt;</span>

  <span class="tag">&lt;footer&gt;</span>
    <span class="tag">&lt;p&gt;</span>&amp;copy; <span class="num">2026</span> Seu Nome. Todos os direitos reservados.<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;/footer&gt;</span>

  <span class="tag">&lt;script</span> <span class="attr">defer</span> <span class="attr">src</span>=<span class="str">"app.js"</span><span class="tag">&gt;&lt;/script&gt;</span>
<span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span></pre>
        </div>

        <div class="preview-label">👁️ Como o projeto final renderiza no navegador:</div>
        <div class="preview-box" style="padding:0;overflow:hidden;border-radius:10px;border:1px solid var(--border)">
          <div style="background:linear-gradient(135deg,#7c6fff,#5855d6);color:white;padding:16px 20px">
            <h1 style="font-size:1.3rem;margin:0 0 2px">Seu Nome</h1>
            <p style="margin:0 0 10px;opacity:.85;font-size:0.85rem">Desenvolvedora Front-end</p>
            <nav style="display:flex;gap:16px;font-size:0.8rem">
              <a href="#" onclick="return false" style="color:#c7d2fe">Sobre</a>
              <a href="#" onclick="return false" style="color:#c7d2fe">Projetos</a>
              <a href="#" onclick="return false" style="color:#c7d2fe">Habilidades</a>
              <a href="#" onclick="return false" style="color:#c7d2fe">Contato</a>
            </nav>
          </div>
          <div style="padding:16px 20px;border-bottom:1px solid var(--border)">
            <h2 style="font-size:1rem;margin:0 0 6px;color:var(--text1)">Sobre Mim</h2>
            <p style="font-size:0.82rem;color:var(--text2);margin:0">Sou dev front-end apaixonada por <strong>HTML semântico</strong> e <em>acessibilidade</em>.</p>
          </div>
          <div style="padding:16px 20px;border-bottom:1px solid var(--border)">
            <h2 style="font-size:1rem;margin:0 0 8px;color:var(--text1)">Habilidades</h2>
            <table style="width:100%;font-size:0.78rem;border-collapse:collapse">
              <thead><tr style="background:var(--bg3)"><th style="padding:5px 8px;text-align:left;border:1px solid var(--border)">Tecnologia</th><th style="padding:5px 8px;text-align:left;border:1px solid var(--border)">Nível</th><th style="padding:5px 8px;text-align:left;border:1px solid var(--border)">Anos</th></tr></thead>
              <tbody>
                <tr><td style="padding:5px 8px;border:1px solid var(--border)">HTML5</td><td style="padding:5px 8px;border:1px solid var(--border)">Avançado</td><td style="padding:5px 8px;border:1px solid var(--border)">2</td></tr>
                <tr style="background:var(--bg3)"><td style="padding:5px 8px;border:1px solid var(--border)">CSS3</td><td style="padding:5px 8px;border:1px solid var(--border)">Intermediário</td><td style="padding:5px 8px;border:1px solid var(--border)">1</td></tr>
              </tbody>
            </table>
          </div>
          <div style="padding:16px 20px;border-bottom:1px solid var(--border)">
            <h2 style="font-size:1rem;margin:0 0 10px;color:var(--text1)">Contato</h2>
            <div style="display:flex;flex-direction:column;gap:7px;max-width:280px">
              <div style="display:flex;flex-direction:column;gap:2px">
                <label style="font-size:0.72rem;font-weight:600;color:var(--text2)">Nome:</label>
                <input type="text" placeholder="Seu nome" style="border:1px solid var(--border);border-radius:5px;padding:5px 8px;font-size:0.8rem;background:var(--bg2);color:var(--text1)">
              </div>
              <div style="display:flex;flex-direction:column;gap:2px">
                <label style="font-size:0.72rem;font-weight:600;color:var(--text2)">Email:</label>
                <input type="email" placeholder="seu@email.com" style="border:1px solid var(--border);border-radius:5px;padding:5px 8px;font-size:0.8rem;background:var(--bg2);color:var(--text1)">
              </div>
              <div style="display:flex;flex-direction:column;gap:2px">
                <label style="font-size:0.72rem;font-weight:600;color:var(--text2)">Mensagem:</label>
                <textarea rows="2" placeholder="Olá! Gostaria de..." style="border:1px solid var(--border);border-radius:5px;padding:5px 8px;font-size:0.8rem;background:var(--bg2);color:var(--text1);resize:none"></textarea>
              </div>
              <button type="button" style="background:#7c6fff;color:white;border:none;padding:7px 14px;border-radius:5px;font-size:0.82rem;cursor:pointer;align-self:flex-start">Enviar mensagem</button>
            </div>
          </div>
          <div style="background:var(--bg3);padding:10px 20px;font-size:0.75rem;color:var(--text3)">
            &lt;footer&gt; © 2026 Seu Nome. Todos os direitos reservados.
          </div>
        </div>
        <div class="callout callout-success">
          <span class="callout-icon">🎯</span>
          <span><strong>Checklist final:</strong> DOCTYPE ✅ | charset ✅ | viewport ✅ | title descritivo ✅ | meta description ✅ | lang="pt-BR" ✅ | header/nav/main/footer ✅ | 1 único h1 ✅ | hierarquia h1→h2→h3 ✅ | alt em todas as imagens ✅ | label+id em todos os inputs ✅ | name em todos os inputs ✅ | required nos obrigatórios ✅ | button type="submit" ✅ | rel noopener em links externos ✅</span>
        </div>

        <div class="section-title" style="margin-top:1.5rem">✅ Checklist interativa — marque o que você já fez no seu projeto</div>
        <div class="checklist">
          <label><input type="checkbox"> Criei a pasta do projeto com index.html, style.css e app.js</label>
          <label><input type="checkbox"> Adicionei DOCTYPE, html lang, charset e viewport</label>
          <label><input type="checkbox"> Escrevi um title descritivo (até 60 caracteres)</label>
          <label><input type="checkbox"> Adicionei meta description (até 160 caracteres)</label>
          <label><input type="checkbox"> Usei header, nav, main, section/article e footer</label>
          <label><input type="checkbox"> Tenho exatamente 1 h1 na página</label>
          <label><input type="checkbox"> Todas as imagens têm alt descritivo</label>
          <label><input type="checkbox"> Links externos têm target="_blank" e rel="noopener noreferrer"</label>
          <label><input type="checkbox"> Meu formulário tem label conectado a cada campo (for=id)</label>
          <label><input type="checkbox"> Todos os inputs têm name, type correto e required se obrigatório</label>
          <label><input type="checkbox"> O botão de envio é button type="submit"</label>
          <label><input type="checkbox"> Testei no W3C Validator (validator.w3.org) — zero erros!</label>
        </div>
      `
    }

  ],

  exercises:[
    {
      type:"💥 Por que esse código deu errado?",
      question:"O formulário é enviado mas o servidor recebe todos os campos vazios. O programador jurou que os campos estão preenchidos. O que aconteceu?",
      code:`<form action="/cadastro" method="post">\n  <label for="nome">Nome:</label>\n  <input type="text" id="nome" required>\n\n  <label for="email">Email:</label>\n  <input type="email" id="email" required>\n\n  <button type="submit">Enviar</button>\n</form>`,
      options:[
        {t:"O método deveria ser 'get' para funcionar",c:false,fb:"'get' enviaria os dados na URL — não é o problema. O servidor receberia dados na URL, mas o real problema é outro."},
        {t:"Falta o atributo name em cada input — sem name o campo não é incluído no envio",c:true,fb:"✅ Exato! <code>id</code> conecta o label ao input. <code>name</code> é a chave no envio dos dados. São funções completamente diferentes — você precisa dos dois. Sem name, o dado simplesmente não existe para o servidor."},
        {t:"Falta o atributo value nos inputs",c:false,fb:"value nos inputs de texto definiria um valor padrão, não está relacionado ao problema do envio."},
        {t:"O action deveria ser uma URL absoluta com https://",c:false,fb:"action relativo ('/cadastro') funciona perfeitamente. Não é o problema."}
      ]
    },
    {
      type:"🔍 O que falta nesse código?",
      question:"Um usuário reclama que o campo de senha aceita '123' como senha, sendo que o sistema exige mínimo de 8 caracteres. O código está abaixo:",
      code:`<label for="senha">Senha:</label>\n<input\n  type="password"\n  id="senha"\n  name="senha"\n  required\n  placeholder="Mínimo 8 caracteres">`,
      options:[
        {t:"Falta o atributo maxlength='8'",c:false,fb:"maxlength limita o máximo, não o mínimo. E maxlength='8' não seria '8 ou mais' — seria exatamente até 8."},
        {t:"Falta o atributo minlength='8' para validar o tamanho mínimo",c:true,fb:"✅ Correto! <code>placeholder</code> é apenas um texto de dica visual — não valida nada. O atributo <code>minlength='8'</code> instrui o navegador a bloquear o envio se o campo tiver menos de 8 caracteres."},
        {t:"Falta o pattern='[0-9]{8}'",c:false,fb:"Pattern com [0-9]{8} exigiria exatamente 8 dígitos numéricos — muito restritivo para uma senha. O problema aqui é mais simples."},
        {t:"O placeholder precisa ser removido para a validação funcionar",c:false,fb:"Placeholder e validação são completamente independentes. O placeholder pode existir sem afetar a validação."}
      ]
    },
    {
      type:"✅ Esse formulário está correto e acessível?",
      question:"Analise esse trecho de formulário de contato:",
      code:`<form action="/contato" method="post">\n  <label for="msg-nome">Nome completo:</label>\n  <input type="text" id="msg-nome" name="nome" required autocomplete="name">\n\n  <label for="msg-email">E-mail:</label>\n  <input type="email" id="msg-email" name="email" required autocomplete="email">\n\n  <label for="msg-texto">Mensagem:</label>\n  <textarea id="msg-texto" name="mensagem" rows="5" required></textarea>\n\n  <button type="submit">Enviar mensagem</button>\n</form>`,
      options:[
        {t:"Não — textarea não pode ter required",c:false,fb:"Textarea suporta required normalmente. O navegador bloqueia o envio se estiver vazio."},
        {t:"Sim — action, method, labels com for/id, names, types corretos, required, autocomplete e button submit. Perfeito!",c:true,fb:"✅ Excelente análise! Esse formulário tem tudo: ação e método definidos, labels conectados (for=id), name em todos os campos, tipos corretos (text, email, textarea), required nos obrigatórios, autocomplete para melhorar UX e button type submit."},
        {t:"Não — o textarea deveria ser um input type='textarea'",c:false,fb:"Não existe input type='textarea'. textarea é um elemento separado, e está sendo usado corretamente no exemplo."},
        {t:"Não — falta enctype='multipart/form-data'",c:false,fb:"enctype multipart é necessário apenas para upload de arquivos (input type='file'). Para campos de texto simples, o padrão 'application/x-www-form-urlencoded' já funciona."}
      ]
    },
    {
      type:"💥 Por que esse campo não funciona no mobile?",
      question:"Em celulares, quando o usuário toca no campo de telefone, abre o teclado de texto normal com letras. O ideal seria abrir o teclado numérico. O código:",
      code:`<label for="tel">Telefone:</label>\n<input\n  type="text"\n  id="tel"\n  name="telefone"\n  placeholder="(11) 99999-9999">`,
      options:[
        {t:"Falta o atributo inputmode='numeric'",c:false,fb:"inputmode='numeric' funciona, mas existe uma solução mais semântica e correta para campo de telefone especificamente."},
        {t:"O type deveria ser 'tel' — abre teclado de telefone no mobile automaticamente",c:true,fb:"✅ Correto! <code>type='tel'</code> sinaliza ao navegador móvel que é um campo de telefone, abrindo o teclado numérico com símbolos de telefonia (#, *). Além disso, o navegador pode oferecer autopreenchimento com contatos do usuário."},
        {t:"Falta o atributo keyboard='numeric'",c:false,fb:"O atributo keyboard não existe em HTML. A solução correta está no type do input."},
        {t:"Precisa de JavaScript para detectar mobile e mudar o teclado",c:false,fb:"HTML resolve isso de forma nativa com o type correto — sem JavaScript necessário."}
      ]
    },
    {
      type:"🎯 Desafio — Qual versão do formulário é a mais completa e correta?",
      question:"Você precisa criar um formulário de cadastro profissional com nome, email e senha. Qual opção está CORRETA?",
      code:`<!-- Compare as 4 versões -->`,
      options:[
        {t:"<form><input placeholder='nome'><input placeholder='email'><input placeholder='senha'><div onclick='send()'>Cadastrar</div></form>",c:false,fb:"5 erros: sem action/method, sem labels, sem type nos inputs, sem name, botão como div (inacessível). Esse formulário não funciona e não é acessível."},
        {t:"<form action='/cadastro' method='post'><label for='n'>Nome:</label><input type='text' id='n' name='nome' required><label for='e'>Email:</label><input type='email' id='e' name='email' required><label for='s'>Senha:</label><input type='password' id='s' name='senha' minlength='8' required><button type='submit'>Criar conta</button></form>",c:true,fb:"✅ Perfeito! Tem tudo: action+method, labels com for=id, name em todos, types corretos (text/email/password), validações (required+minlength), e button type='submit'. É o formulário profissional correto."},
        {t:"<form method='get'><label>Nome<input name='nome'></label><label>Email<input name='email'></label><label>Senha<input name='senha'></label><input type='submit'></form>",c:false,fb:"Quase! Mas: method='get' expõe a senha na URL (péssimo!), falta type='email' e type='password' nos inputs, e falta required. Use sempre POST para dados sensíveis."},
        {t:"<form action='/cadastro'><label for='n'>Nome:</label><input id='n'><label for='e'>Email:</label><input id='e'><button>Enviar</button></form>",c:false,fb:"Vários problemas: falta method='post', falta name em todos os inputs (dados não chegam ao servidor), falta type nos inputs, falta required, e button sem type='submit'."}
      ]
    }
  ]
}

]; // end TOPICS

// ─── ENGINE v2 ─────────────────────────────────

const scores   = {};
const answered = {};
const rendered = {};
const topicsDone = {};
let currentTopic = 0;

// Build sidebar nav
function buildNav() {
  const nav = document.getElementById('nav');
  TOPICS.forEach((t, i) => {
    const div = document.createElement('div');
    div.className = 'nav-item' + (i === 0 ? ' active' : '');
    div.id = 'nav-' + i;
    div.innerHTML =
      `<span class="nav-num">${t.num}</span>` +
      `<span style="flex:1;line-height:1.3">${t.icon} ${t.title}</span>` +
      `<span class="nav-check">✓</span>`;
    div.onclick = () => showTopic(i);
    nav.appendChild(div);
  });
}

// Build a single topic DOM element
function buildTopic(t, ti) {
  const div = document.createElement('div');
  div.className = 'topic';
  div.id = 'topic-' + ti;

  // Header
  const tags = t.tags.map(tag => `<span>${tag}</span>`).join('');
  let html = `
    <div class="topic-header">
      <div class="topic-badge">${t.icon} Tópico ${t.num} de 10</div>
      <h1 class="topic-title">${t.title}</h1>
      <p class="topic-desc">${t.desc}</p>
      <div class="topic-meta">${tags}</div>
    </div>`;

  // Sections
  t.sections.forEach(s => {
    html += `<div class="section"><div class="section-title">${s.title}</div>${s.content}</div>`;
  });

  // Exercises
  html += `
    <div class="exercises">
      <div class="exercises-title">🎯 Exercícios Práticos</div>
      <div class="exercises-sub">Tópico ${t.num} — ${t.exercises.length} questões. Clique na opção que você acha correta.</div>
      <div class="score-bar">
        <span class="score-label">Pontuação:</span>
        <span class="score-val" id="score-${ti}">0/${t.exercises.length}</span>
        <span class="score-label" id="score-msg-${ti}"> — responda todas para ver seu resultado!</span>
      </div>`;

  t.exercises.forEach((ex, ei) => {
    const exId = `t${ti}e${ei}`;
    const opts = ex.options.map((o, oi) =>
      `<div class="option" id="${exId}o${oi}"
            onclick="answer('${exId}',${oi},${o.c},'${escJS(o.fb)}',${ti},${ei})">
         <div class="option-letter">${String.fromCharCode(65+oi)}</div>
         <div>${o.t}</div>
       </div>`
    ).join('');

    html += `
      <div class="exercise">
        <div class="exercise-num">Questão ${ei+1} de ${t.exercises.length}</div>
        <div class="exercise-type">${ex.type}</div>
        <div class="exercise-question">${ex.question}</div>
        <div class="exercise-code">${esc(ex.code)}</div>
        <div class="options">${opts}</div>
        <div class="feedback" id="${exId}fb"></div>
      </div>`;
  });

  html += `</div>`; // close exercises
  div.innerHTML = html;
  return div;
}

// Lazy render + show
function showTopic(i) {
  if (!rendered[i]) {
    rendered[i] = true;
    document.getElementById('topics-container')
      .appendChild(buildTopic(TOPICS[i], i));
  }
  document.querySelectorAll('.topic').forEach(t => t.classList.remove('active'));
  document.querySelectorAll('.nav-item').forEach(n => n.classList.remove('active'));
  document.getElementById('topic-' + i).classList.add('active');
  document.getElementById('nav-' + i).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  currentTopic = i;
  if (window.innerWidth <= 960) {
    document.getElementById('sidebar').classList.remove('open');
  }
}

// Answer handler
function answer(exId, optIdx, isCorrect, feedback, topicIdx, exIdx) {
  if (answered[exId]) return;
  answered[exId] = true;

  const opts = document.querySelectorAll(`[id^="${exId}o"]`);
  opts.forEach((opt, i) => {
    opt.classList.add('disabled');
    if (TOPICS[topicIdx].exercises[exIdx].options[i].c) {
      opt.classList.add('correct');
    } else if (i === optIdx && !isCorrect) {
      opt.classList.add('wrong');
    }
  });

  const fb = document.getElementById(exId + 'fb');
  fb.innerHTML = feedback;
  fb.className = 'feedback show ' + (isCorrect ? 'correct' : 'incorrect');

  if (isCorrect) {
    scores[topicIdx] = (scores[topicIdx] || 0) + 1;
    showToast('✅ Resposta correta!');
  } else {
    showToast('❌ Não era essa. Veja a explicação!');
  }

  const total = TOPICS[topicIdx].exercises.length;
  const done  = Object.keys(answered).filter(k => k.startsWith(`t${topicIdx}e`)).length;
  const correctCount = scores[topicIdx] || 0;
  const scoreEl = document.getElementById('score-' + topicIdx);
  scoreEl.textContent = `${correctCount}/${done}`;

  if (done === total && !topicsDone[topicIdx]) {
    topicsDone[topicIdx] = true;
    const pct = Math.round(correctCount/total*100);
    document.getElementById('score-msg-' + topicIdx).textContent =
      ` — ${pct >= 80 ? '🏆 Excelente!' : pct >= 60 ? '👍 Bom trabalho!' : '📚 Continue estudando!'} (${pct}% de acerto)`;
    document.getElementById('nav-' + topicIdx).classList.add('done');
    updateProgress();
    setTimeout(() => showToast('🎉 Tópico ' + TOPICS[topicIdx].num + ' concluído!'), 500);
  }
}

function updateProgress() {
  const done = Object.keys(topicsDone).length;
  const pct  = Math.round((done / TOPICS.length) * 100);
  document.getElementById('progress-text').textContent = `${done} de ${TOPICS.length} tópicos`;
  document.getElementById('progress-pct').textContent  = pct + '%';
  document.getElementById('progress-fill').style.width = pct + '%';
}

// Sidebar toggle
function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
}

// Filter topics by search
function filterTopics(val) {
  const q = val.toLowerCase().trim();
  document.querySelectorAll('.nav-item').forEach((el, i) => {
    const t = TOPICS[i];
    const match = !q || t.title.toLowerCase().includes(q) ||
      t.tags.some(tag => tag.toLowerCase().includes(q)) ||
      t.desc.toLowerCase().includes(q);
    el.classList.toggle('hidden', !match);
  });
}

// Toast notification
let toastTimer;
function showToast(msg) {
  const toast = document.getElementById('toast');
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2200);
}

// ── Topic-10 Helpers ──

// Step accordion
function toggleStep(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const isOpen = el.classList.contains('open');
  // Close all
  document.querySelectorAll('.form-step').forEach(s => s.classList.remove('open'));
  // Toggle this
  if (!isOpen) el.classList.add('open');
}

// Playground tabs
function switchTab(name) {
  document.querySelectorAll('.playground-tab').forEach((tab, i) => {
    const panes = ['preview','html-code','explain'];
    tab.classList.toggle('active', panes[i] === name);
  });
  document.querySelectorAll('.playground-pane').forEach(pane => {
    pane.classList.toggle('active', pane.id === 'pane-' + name);
  });
}

// Live validation demo
function checkVal(input, statusId, type) {
  const status = document.getElementById(statusId);
  if (!status) return;
  let ok = false;
  const val = input.value;
  if (type === 'email') {
    ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val);
  } else if (type === 'minlength') {
    ok = val.length >= 8;
  }
  if (!val) {
    status.textContent = 'aguardando...';
    status.className = 'val-status';
    input.classList.remove('ok','bad');
  } else if (ok) {
    status.textContent = '✅ válido!';
    status.className = 'val-status ok';
    input.classList.add('ok'); input.classList.remove('bad');
  } else {
    const msg = type === 'email' ? '❌ formato inválido' : `❌ ${val.length}/8 caracteres`;
    status.textContent = msg;
    status.className = 'val-status bad';
    input.classList.add('bad'); input.classList.remove('ok');
  }
}

// Demo form submit
function submitDemoForm() {
  const nome  = document.getElementById('pg-nome');
  const email = document.getElementById('pg-email');
  const nasc  = document.getElementById('pg-nasc');
  const senha = document.getElementById('pg-senha');
  const termos = document.getElementById('pg-termos');
  const result = document.getElementById('form-result');

  const errors = [];
  if (!nome || !nome.value.trim())    errors.push('Nome é obrigatório');
  if (!email || !email.value.trim())  errors.push('Email é obrigatório');
  if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) errors.push('Email inválido');
  if (!nasc || !nasc.value)           errors.push('Data de nascimento é obrigatória');
  if (!senha || senha.value.length < 8) errors.push('Senha precisa ter mínimo 8 caracteres');
  if (!termos || !termos.checked)     errors.push('Você precisa aceitar os termos');

  if (!result) return;
  result.style.display = 'block';
  if (errors.length) {
    result.style.background = '#fef2f2';
    result.style.border = '1px solid #fecaca';
    result.style.color = '#dc2626';
    result.style.borderRadius = '8px';
    result.style.padding = '10px 14px';
    result.innerHTML = '<strong>⚠️ Corrija os erros:</strong><ul style="margin:6px 0 0 16px">' +
      errors.map(e => `<li>${e}</li>`).join('') + '</ul>';
  } else {
    result.style.background = '#f0fdf4';
    result.style.border = '1px solid #bbf7d0';
    result.style.color = '#16a34a';
    result.style.borderRadius = '8px';
    result.style.padding = '10px 14px';
    result.innerHTML = `<strong>🎉 Conta criada com sucesso!</strong><br>
      <small style="color:#555">Nome: ${nome.value} | Email: ${email.value}</small><br>
      <small style="color:#888;margin-top:4px;display:block">(Isso é uma demonstração — nenhum dado foi enviado)</small>`;
  }
}

// ── KEYBOARD NAVIGATION ──
document.addEventListener('keydown', e => {
  if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT') return;
  if (e.key === 'ArrowRight' && currentTopic < TOPICS.length - 1) showTopic(currentTopic + 1);
  if (e.key === 'ArrowLeft'  && currentTopic > 0)                  showTopic(currentTopic - 1);
});

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  buildNav();
  rendered[0] = true;
  document.getElementById('topics-container')
    .appendChild(buildTopic(TOPICS[0], 0));
  document.getElementById('topic-0').classList.add('active');

  // Pre-render others in idle time
  let next = 1;
  function preRender() {
    if (next < TOPICS.length) {
      if (!rendered[next]) {
        rendered[next] = true;
        document.getElementById('topics-container')
          .appendChild(buildTopic(TOPICS[next], next));
      }
      next++;
      if ('requestIdleCallback' in window) {
        requestIdleCallback(preRender, { timeout: 3000 });
      } else {
        setTimeout(preRender, 300);
      }
    }
  }
  if ('requestIdleCallback' in window) {
    requestIdleCallback(preRender, { timeout: 1000 });
  } else {
    setTimeout(preRender, 500);
  }
});
