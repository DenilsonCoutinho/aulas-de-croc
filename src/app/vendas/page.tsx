import type { Metadata } from "next";
import Script from "next/script";
import { MODULOS } from "@/content/aulas";
import { ICONES } from "@/content/icones";
import "./vendas.css";

export const metadata: Metadata = {
  title: "Aulas de Crochê · 962 aulas do primeiro ponto à peça pronta",
  description:
    "962 aulas de crochê em vídeo, organizadas em 10 módulos, com até 2 explicações por aula. Acesso pelo celular por R$ 19,90, pagamento único.",
  openGraph: {
    title: "Aulas de Crochê · do primeiro ponto à peça pronta",
    description: "962 aulas em vídeo, 10 módulos, até 2 explicações por aula. R$ 19,90, pagamento único.",
    images: [{ url: "/capa.png", width: 1080, height: 1080 }],
    locale: "pt_BR",
    type: "website",
  },
};

const CHECKOUT = "https://pay.kiwify.com.br/Ny1T6fT";
const PRECO = "19,90";

// Mesmo ícone e mesma cor de cada módulo dentro do app
const COR: Record<string, [string, string]> = {
  "Primeiros passos": ["sprout", "#5f8a5c"],
  "Técnicas": ["hook", "#9a4560"],
  "Ler receitas e gráficos": ["book", "#4f6f8f"],
  "Pontos decorativos": ["flower", "#b0566f"],
  "Casa": ["house", "#b0653c"],
  "Moda e acessórios": ["bag", "#7a5888"],
  "Bebê e infantil": ["shoe", "#3f7f7a"],
  "Amigurumi": ["bear", "#8a6243"],
  "Datas especiais": ["star", "#9a7a26"],
  "Transformar em renda": ["coin", "#62763a"],
};

const PECAS_FOTO: [string, string][] = [
  ["tapete", "Tapete barroco"],
  ["bolsa", "Bolsa de ráfia"],
  ["cropped", "Cropped de squares"],
  ["amigurumi", "Amigurumis"],
  ["sapatinho", "Sapatinho de bebê"],
  ["guirlanda", "Guirlanda de Natal"],
];

const TOTAL = MODULOS.reduce((n, m) => n + m.aulas.length, 0);
const PECAS = MODULOS.reduce((n, m) => n + m.aulas.filter((a) => a.peca).length, 0);

function Icone({ nome, className = "" }: { nome: string; className?: string }) {
  return <svg className={`v-i ${className}`} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONES[nome] }} />;
}

function Botao({ texto = "Quero começar agora" }: { texto?: string }) {
  return (
    <a className="v-cta" href={CHECKOUT}>
      {texto}
      <Icone nome="next" />
    </a>
  );
}

function Celular({ src, alt, className = "" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`v-fone ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} width={540} height={1169} loading="lazy" />
    </div>
  );
}

export default function Vendas() {
  return (
    <div className="v">
      <Script id="clarity-aulas" strategy="afterInteractive">{`
        (function(c,l,a,r,i,t,y){
          c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
          t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
          y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
        })(window,document,"clarity","script","zql5sjhfs2");
      `}</Script>
      <Script id="meta-pixel-aulas" strategy="afterInteractive">{`
        !function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;
        n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}
        (window,document,'script','https://connect.facebook.net/en_US/fbevents.js');
        if (!window.__aulasPixelInitialized) {
          window.__aulasPixelInitialized = true;
          fbq('init','1797927608166880');
        }
        fbq('trackSingle','1797927608166880','PageView');
        fbq('trackSingle','1797927608166880','ViewContent',{content_name:'Aulas de Crochê',content_type:'product',value:19.90,currency:'BRL'});
        if (!window.__aulasCheckoutListener) {
          window.__aulasCheckoutListener = true;
          document.addEventListener('click',function(event) {
            var target = event.target;
            var link = target && target.closest && target.closest('a.v-cta');
            if (!link || !link.href.startsWith('https://pay.kiwify.com.br/Ny1T6fT')) return;
            fbq('trackSingle','1797927608166880','InitiateCheckout',{content_name:'Aulas de Crochê',value:19.90,currency:'BRL',num_items:1});
          },true);
        }
      `}</Script>
      {/* ───── Topo ───── */}
      <header className="v-hero">
        <div className="v-wrap v-hero-in">
          <div className="v-hero-tx">
            <p className="v-marca">{/* eslint-disable-next-line @next/next/no-img-element */}<img src="/logo.svg" alt="" width={56} height={44} /><span>Aulas de <em>Crochê</em></span></p>
            <span className="v-pill">{TOTAL} aulas em vídeo</span>
            <h1>Aprenda crochê do primeiro ponto <em>à peça pronta.</em></h1>
            <p className="v-lead">
              Todas as aulas organizadas num app só, em 10 módulos. A maioria tem <b>duas professoras</b> para você escolher a que entende melhor.
              Tudo pelo celular, no seu ritmo.
            </p>
            <Botao />
            <p className="v-nota"><Icone nome="checkc" /> Pagamento único de R$ {PRECO} · acesso na hora pelo e-mail</p>
          </div>
          <div className="v-hero-fones" aria-hidden="true">
            <Celular src="/vendas/app-modulo.jpg" alt="" className="v-fone-tras" />
            <Celular src="/vendas/app-inicio.jpg" alt="Tela inicial do app Aulas de Crochê" />
          </div>
        </div>
      </header>

      {/* ───── Problema ───── */}
      <section className="v-sec v-wrap">
        <h2>Já tentou aprender crochê pelo YouTube <em>e se perdeu?</em></h2>
        <div className="v-dores">
          <div><Icone nome="search" /><p>Você procura um ponto e aparecem <b>centenas de vídeos</b>, sem saber qual assistir.</p></div>
          <div><Icone nome="zap" /><p>A explicação é <b>rápida demais</b>, ou longa demais, e você desiste no meio.</p></div>
          <div><Icone nome="frown" /><p>Salva um monte de vídeo e <b>não sabe por onde começar</b>.</p></div>
        </div>
        <p className="v-virada">
          A gente <b>escolheu e organizou</b> as melhores aulas de professoras de crochê do Brasil numa trilha só, do zero ao avançado.
          Você só precisa apertar o play.
        </p>
      </section>

      {/* ───── Peças ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap">
          <h2>{PECAS} peças com receita <em>passo a passo</em></h2>
          <p className="v-sub">Do tapete à bolsa, do amigurumi ao sapatinho. Escolhe qual vai ser a próxima.</p>
          <div className="v-pecas">
            {PECAS_FOTO.map(([f, n], i) => (
              <figure key={f} style={{ ["--r" as string]: `${i % 2 ? 1.5 : -1.5}deg` }}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/vendas/${f}.jpg`} alt={n} width={600} height={900} loading="lazy" />
                <figcaption>{n}</figcaption>
              </figure>
            ))}
          </div>
          <p className="v-pecas-nota">Fotos ilustrativas de peças que você aprende a fazer nas aulas.</p>
        </div>
      </section>

      {/* ───── Como funciona ───── */}
      <section className="v-sec v-wrap v-como">
        <div>
          <h2>Como funciona</h2>
          <ol className="v-passos">
            <li><span>1</span><div><b>Escolha o módulo</b><p>Comece pelos primeiros passos ou vá direto para a peça que quer fazer.</p></div></li>
            <li><span>2</span><div><b>Escolha a explicação</b><p>A maioria das aulas tem duas opções: uma mais direta e outra mais detalhada. Use a que for melhor para você.</p></div></li>
            <li><span>3</span><div><b>Marque “Já aprendi”</b><p>Seu progresso fica salvo. Na próxima vez, você continua de onde parou.</p></div></li>
          </ol>
        </div>
        <Celular src="/vendas/app-aula.jpg" alt="Aula com duas opções de explicação" />
      </section>

      {/* ───── O que tem dentro ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap">
          <h2>O que tem dentro</h2>
          <p className="v-sub">{TOTAL} aulas em 10 módulos.</p>
          <div className="v-mods">
            {MODULOS.map((m) => {
              const [ic, c] = COR[m.nome];
              return (
                <article key={m.id} className="v-mod" style={{ ["--c" as string]: c }}>
                  <div className="v-mod-top">
                    <em><Icone nome={ic} /></em>
                    <div><b>{m.nome}</b><span>{m.aulas.length} aulas</span></div>
                  </div>
                  <p>{m.aulas.slice(0, 5).map((a) => a.titulo).join(" · ")}{m.aulas.length > 5 ? " e mais" : ""}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ───── Diferenciais ───── */}
      <section className="v-sec v-wrap">
        <h2>Feito para ser <em>fácil</em></h2>
        <div className="v-difs">
          <div><Icone nome="cap" /><b>Até 2 explicações por aula</b><p>Se uma professora não ficou clara, assista a outra.</p></div>
          <div><Icone nome="hand" /><b>Aulas para canhotas</b><p>Correntinha, ponto baixo e ponto alto com professora canhota.</p></div>
          <div><Icone nome="checkc" /><b>Progresso salvo</b><p>Marque o que já aprendeu e veja quanto falta.</p></div>
          <div><Icone nome="search" /><b>Busca de aulas</b><p>Digite “bolsa” ou “sapatinho” e encontre na hora.</p></div>
          <div><Icone nome="box" /><b>Lista de materiais</b><p>Cada aula diz qual linha e agulha usar.</p></div>
          <div><Icone nome="home" /><b>Feito para o celular</b><p>Letras grandes e botões fáceis de tocar. Sem baixar nada.</p></div>
        </div>
      </section>

      {/* ───── Para quem é ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap v-quem">
          <h2>Para quem é</h2>
          <ul>
            <li><Icone nome="check" /><span>Quem <b>nunca pegou numa agulha</b> e quer começar do jeito certo</span></li>
            <li><Icone nome="check" /><span>Quem já faz crochê e quer <b>variedade de peças novas</b></span></li>
            <li><Icone nome="check" /><span>Quem quer <b>fazer peças para vender</b> e ganhar uma renda extra</span></li>
            <li><Icone nome="check" /><span>Quem se perde com vídeos soltos e quer <b>uma trilha organizada</b></span></li>
          </ul>
        </div>
      </section>

      {/* ───── Oferta ───── */}
      <section className="v-sec v-oferta" id="oferta">
        <div className="v-wrap">
          <div className="v-box">
            <span className="v-pill">Acesso completo</span>
            <h2>Aulas de <em>Crochê</em></h2>
            <ul>
              <li><Icone nome="check" /><span>{TOTAL} aulas em vídeo, em 10 módulos</span></li>
              <li><Icone nome="check" /><span>Até 2 explicações por aula</span></li>
              <li><Icone nome="check" /><span>{PECAS} peças completas: casa, moda, bebê, amigurumi e datas</span></li>
              <li><Icone nome="check" /><span>Módulo de como precificar, fotografar e vender</span></li>
              <li><Icone nome="check" /><span>Progresso salvo e busca de aulas</span></li>
            </ul>
            <p className="v-preco"><small>Pagamento único de</small><b>R$ {PRECO}</b><span>Pix, cartão ou boleto · sem mensalidade</span></p>
            <Botao texto="Quero meu acesso agora" />
            <p className="v-garantia"><Icone nome="info" />Garantia de 7 dias: se não gostar, peça o reembolso pela Kiwify.</p>
          </div>
        </div>
      </section>

      {/* ───── Perguntas ───── */}
      <section className="v-sec v-wrap v-faq">
        <h2>Perguntas frequentes</h2>
        <details><summary>Preciso saber alguma coisa de crochê?</summary><p>Não. O primeiro módulo ensina desde quais materiais comprar e como segurar a agulha.</p></details>
        <details><summary>Como recebo o acesso?</summary><p>Logo depois da compra, chega no seu e-mail um botão para você criar a sua senha. Depois é só entrar com o seu e-mail e essa senha. Se não achar o e-mail, olhe em Promoções ou Spam.</p></details>
        <details><summary>Funciona no celular?</summary><p>Sim. Foi feito pensando no celular: é só entrar pelo navegador, sem baixar nada. Dá para colocar um atalho na tela inicial.</p></details>
        <details><summary>As aulas são de quem?</summary><p>São aulas de professoras de crochê brasileiras que publicam no YouTube, com o nome de cada uma em todas as aulas. O que você recebe aqui é a seleção e a organização: as melhores aulas de cada assunto numa trilha só, com até duas opções de explicação, progresso salvo e busca.</p></details>
        <details><summary>É assinatura? Vou pagar todo mês?</summary><p>Não. É um pagamento único de R$ {PRECO}.</p></details>
        <details><summary>E se eu não gostar?</summary><p>Você tem 7 dias de garantia. É só pedir o reembolso pela Kiwify.</p></details>
      </section>

      {/* ───── Final ───── */}
      <section className="v-fim">
        <div className="v-wrap">
          <h2>Comece hoje a sua <em>próxima peça.</em></h2>
          <Botao />
          <p className="v-nota"><Icone nome="checkc" /> Pagamento único · acesso na hora pelo e-mail</p>
        </div>
      </section>

      <footer className="v-rodape v-wrap">
        <p>Aulas de Crochê · Já é aluna? <a href="/entrar">Entrar</a></p>
      </footer>
    </div>
  );
}
