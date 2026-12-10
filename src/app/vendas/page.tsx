import type { Metadata } from "next";
import Script from "next/script";
import { MODULOS } from "@/content/aulas";
import { ICONES } from "@/content/icones";
import "./vendas.css";

export const metadata: Metadata = {
  title: "Aulas de Crochê · todas as aulas de crochê num só lugar",
  description:
    "Todas as aulas de crochê que você procura, organizadas num app só: 962 aulas em vídeo, do primeiro ponto à peça pronta. R$ 19,90, pagamento único.",
  openGraph: {
    title: "Aulas de Crochê · todas as aulas num só lugar",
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
            <span className="v-pill">Pra quem já sabe crochetar</span>
            <h1>Todas as aulas de crochê que você procura, <em>num só lugar.</em></h1>
            <p className="v-lead">
              Tapete barroco, bolsa de ráfia, cropped, amigurumi, peças de Natal… São <b>{PECAS} peças com receita passo a passo em vídeo</b>,
              dentro de {TOTAL} aulas organizadas num app só. Chega de caçar vídeo e print: é só escolher a próxima peça.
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

      {/* ───── Peças ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap">
          <h2>Qual vai ser a <em>sua próxima peça?</em></h2>
          <p className="v-sub">{PECAS} peças com receita passo a passo em vídeo. Do tapete à bolsa, do amigurumi ao sapatinho.</p>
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

      {/* ───── Problema ───── */}
      <section className="v-sec v-wrap">
        <h2>Vídeo pra todo lado, <em>receita salva aqui, print ali…</em></h2>
        <div className="v-dores">
          <div><Icone nome="frown" /><p>Você cansou de fazer <b>sempre as mesmas peças</b> e não acha ideia nova que valha a pena.</p></div>
          <div><Icone nome="box" /><p>As receitas ficam <b>espalhadas</b> entre vídeos salvos, prints e grupos, e somem quando você precisa.</p></div>
          <div><Icone nome="search" /><p>Perde mais tempo <b>caçando vídeo bom</b> no YouTube do que crochetando.</p></div>
        </div>
        <p className="v-virada">
          <b>Acabou.</b> A gente juntou as melhores aulas de professoras de crochê do Brasil e <b>organizou tudo num app só</b>:{" "}
          {PECAS} peças com receita passo a passo, separadas por Casa, Moda, Bebê, Amigurumi e Datas especiais. É só abrir e escolher a próxima.
        </p>
      </section>

      {/* ───── Como funciona ───── */}
      <section className="v-sec v-wrap v-como">
        <div>
          <h2>Como funciona</h2>
          <ol className="v-passos">
            <li><span>1</span><div><b>Escolha a peça</b><p>Navegue por Casa, Moda, Bebê, Amigurumi e Datas especiais, ou busque pelo nome: “tapete”, “bolsa”, “sapatinho”.</p></div></li>
            <li><span>2</span><div><b>Escolha a explicação</b><p>A maioria das aulas tem duas opções: uma mais direta e outra mais detalhada. Use a que for melhor para você.</p></div></li>
            <li><span>3</span><div><b>Marque o que já fez</b><p>Seu progresso fica salvo. Na próxima vez, você continua de onde parou.</p></div></li>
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
            <li><Icone nome="check" /><span>Quem já sabe crochetar e quer <b>variedade de peças novas</b> pra fazer</span></li>
            <li><Icone nome="check" /><span>Quem <b>vende crochê</b> e precisa de peças novas pra oferecer às clientes</span></li>
            <li><Icone nome="check" /><span>Quem vive <b>salvando vídeo e print de receita</b> e quer tudo num lugar só</span></li>
            <li><Icone nome="check" /><span>E se estiver começando agora, também tem os <b>primeiros passos e todos os pontos</b> na ordem</span></li>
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
              <li><Icone nome="check" /><span>{PECAS} peças com receita: casa, moda, bebê, amigurumi e datas</span></li>
              <li><Icone nome="check" /><span>{TOTAL} aulas em vídeo, em 10 módulos</span></li>
              <li><Icone nome="check" /><span>Até 2 explicações por aula</span></li>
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
        <details><summary>Eu já sei crochetar. Serve pra mim?</summary><p>Serve, e foi pensado principalmente pra você: são {PECAS} peças com receita passo a passo, de tapete e bolsa a amigurumi e peças de Natal, além dos pontos decorativos. Quem está começando também encontra os primeiros passos.</p></details>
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
