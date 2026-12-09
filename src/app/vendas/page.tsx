import type { Metadata } from "next";
import { MODULOS } from "@/content/aulas";
import { ICONES } from "@/content/icones";
import "./vendas.css";

export const metadata: Metadata = {
  title: "Aulas de Crochê · 962 aulas do primeiro ponto às peças que vendem",
  description:
    "962 aulas de crochê em vídeo, organizadas em 10 módulos, com até 2 explicações por aula. Acesso pelo celular por R$ 19,90, pagamento único.",
  openGraph: {
    title: "Aulas de Crochê · do primeiro ponto às peças que vendem",
    description: "962 aulas em vídeo, 10 módulos, até 2 explicações por aula. R$ 19,90, pagamento único.",
    images: [{ url: "/capa.png", width: 1080, height: 1080 }],
    locale: "pt_BR",
    type: "website",
  },
};

const CHECKOUT = "https://pay.kiwify.com.br/Ny1T6fT";
const PRECO = "19,90";

const COR: Record<string, [string, string]> = {
  "Primeiros passos": ["sprout", "#2e7d4f"],
  "Técnicas": ["hook", "#8e2a4b"],
  "Ler receitas e gráficos": ["book", "#2a5d9f"],
  "Pontos decorativos": ["flower", "#c2185b"],
  "Casa": ["house", "#b35a1f"],
  "Moda e acessórios": ["bag", "#6a3fa0"],
  "Bebê e infantil": ["shoe", "#13827a"],
  "Amigurumi": ["bear", "#7a5230"],
  "Datas especiais": ["star", "#a47100"],
  "Transformar em renda": ["coin", "#3d6b1f"],
};

const TOTAL = MODULOS.reduce((n, m) => n + m.aulas.length, 0);
const PECAS = MODULOS.reduce((n, m) => n + m.aulas.filter((a) => a.peca).length, 0);

function Icone({ nome, className = "" }: { nome: string; className?: string }) {
  return <svg className={`v-i ${className}`} viewBox="0 0 24 24" aria-hidden="true" dangerouslySetInnerHTML={{ __html: ICONES[nome] }} />;
}

function Botao({ texto = `Quero começar por R$ ${PRECO}` }: { texto?: string }) {
  return (
    <a className="v-cta" href={CHECKOUT}>
      {texto}
      <Icone nome="next" />
    </a>
  );
}

export default function Vendas() {
  return (
    <div className="v">
      {/* ───── Topo ───── */}
      <header className="v-hero">
        <div className="v-wrap v-hero-in">
          <div className="v-hero-tx">
            <p className="v-marca"><Icone nome="yarn" /> Aulas de Crochê</p>
            <span className="v-pill">Curso completo em vídeo</span>
            <h1>Aprenda crochê do primeiro ponto às peças que vendem</h1>
            <p className="v-lead">
              <b>{TOTAL} aulas</b> organizadas em 10 módulos, com <b>até 2 explicações por aula</b> para você escolher a que entende melhor.
              Tudo pelo celular, no seu ritmo.
            </p>
            <Botao />
            <p className="v-nota"><Icone nome="checkc" /> Pagamento único · acesso imediato no seu e-mail</p>
          </div>

          <div className="v-fone" aria-hidden="true">
            <div className="v-fone-tela">
              <div className="f-bar"><Icone nome="yarn" /> Aulas de Crochê</div>
              <div className="f-hi">Vamos crochetar?</div>
              <div className="f-pg">107 de {TOTAL} aulas feitas<span><i /></span></div>
              <div className="f-cont"><div className="f-v"><span><Icone nome="play" /></span></div><p>Próxima aula · Ponto baixo</p></div>
              <div className="f-grid">
                {MODULOS.slice(0, 4).map((m) => (
                  <div key={m.id} className="f-m" style={{ ["--c" as string]: COR[m.nome][1] }}>
                    <em><Icone nome={COR[m.nome][0]} /></em>{m.nome}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ───── Problema ───── */}
      <section className="v-sec v-wrap">
        <h2>Já tentou aprender crochê pelo YouTube e se perdeu?</h2>
        <div className="v-dores">
          <div><Icone nome="search" /><p>Você procura um ponto e aparecem <b>centenas de vídeos</b>, sem saber qual assistir.</p></div>
          <div><Icone nome="zap" /><p>A explicação é <b>rápida demais</b>, ou longa demais, e você desiste no meio.</p></div>
          <div><Icone nome="frown" /><p>Não sabe <b>por onde começar</b> nem o que aprender depois.</p></div>
        </div>
        <p className="v-virada">
          A gente <b>escolheu e organizou</b> as melhores aulas de professoras de crochê do Brasil numa trilha só, do zero ao avançado.
          Você só precisa apertar o play.
        </p>
      </section>

      {/* ───── Como funciona ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap">
          <h2>Como funciona</h2>
          <ol className="v-passos">
            <li><span>1</span><div><b>Escolha o módulo</b><p>Comece pelos primeiros passos ou vá direto para a peça que quer fazer.</p></div></li>
            <li><span>2</span><div><b>Assista e escolha a explicação</b><p>A maioria das aulas tem duas opções: uma mais direta e outra mais detalhada. Use a que for melhor para você.</p></div></li>
            <li><span>3</span><div><b>Marque “Já aprendi”</b><p>Seu progresso fica salvo. Na próxima vez, você continua de onde parou.</p></div></li>
          </ol>
        </div>
      </section>

      {/* ───── O que tem dentro ───── */}
      <section className="v-sec v-wrap">
        <h2>O que tem dentro</h2>
        <p className="v-sub">{TOTAL} aulas em 10 módulos, sendo {PECAS} de peças completas para fazer e vender.</p>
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
      </section>

      {/* ───── Diferenciais ───── */}
      <section className="v-sec v-faixa">
        <div className="v-wrap">
          <h2>Feito para ser fácil</h2>
          <div className="v-difs">
            <div><Icone nome="cap" /><b>Até 2 explicações por aula</b><p>Se uma professora não ficou clara, assista a outra.</p></div>
            <div><Icone nome="hand" /><b>Aulas para canhotas</b><p>Correntinha, ponto baixo e ponto alto com professora canhota.</p></div>
            <div><Icone nome="checkc" /><b>Progresso salvo</b><p>Marque o que já aprendeu e veja quanto falta.</p></div>
            <div><Icone nome="search" /><b>Busca de aulas</b><p>Digite “bolsa” ou “sapatinho” e encontre na hora.</p></div>
            <div><Icone nome="box" /><b>Lista de materiais</b><p>Cada aula diz qual linha e agulha usar.</p></div>
            <div><Icone nome="home" /><b>Feito para o celular</b><p>Letras grandes e botões fáceis de tocar.</p></div>
          </div>
        </div>
      </section>

      {/* ───── Para quem é ───── */}
      <section className="v-sec v-wrap v-quem">
        <h2>Para quem é</h2>
        <ul>
          <li><Icone nome="check" /><span>Quem <b>nunca pegou numa agulha</b> e quer começar do jeito certo</span></li>
          <li><Icone nome="check" /><span>Quem já faz crochê e quer <b>aprender peças novas</b></span></li>
          <li><Icone nome="check" /><span>Quem quer <b>fazer peças para vender</b> e ganhar uma renda extra</span></li>
          <li><Icone nome="check" /><span>Quem se perde com vídeos soltos e quer <b>uma trilha organizada</b></span></li>
        </ul>
      </section>

      {/* ───── Oferta ───── */}
      <section className="v-sec v-oferta" id="oferta">
        <div className="v-wrap">
          <div className="v-box">
            <span className="v-pill">Acesso completo</span>
            <h2>Aulas de Crochê</h2>
            <ul>
              <li><Icone nome="check" /><span>{TOTAL} aulas em vídeo, em 10 módulos</span></li>
              <li><Icone nome="check" /><span>Até 2 explicações por aula</span></li>
              <li><Icone nome="check" /><span>{PECAS} peças completas: casa, moda, bebê, amigurumi e datas</span></li>
              <li><Icone nome="check" /><span>Módulo de como precificar, fotografar e vender</span></li>
              <li><Icone nome="check" /><span>Progresso salvo e busca de aulas</span></li>
            </ul>
            <p className="v-preco"><small>Pagamento único de</small><b>R$ {PRECO}</b><span>ou parcelado no cartão · Pix · boleto</span></p>
            <Botao texto="Quero meu acesso agora" />
            <p className="v-garantia"><Icone nome="info" />Garantia de 7 dias: se não gostar, peça o reembolso pela Kiwify.</p>
          </div>
        </div>
      </section>

      {/* ───── Perguntas ───── */}
      <section className="v-sec v-wrap v-faq">
        <h2>Perguntas frequentes</h2>
        <details><summary>Preciso saber alguma coisa de crochê?</summary><p>Não. O primeiro módulo ensina desde quais materiais comprar e como segurar a agulha.</p></details>
        <details><summary>Como recebo o acesso?</summary><p>Logo depois da compra, chega no seu e-mail o link, seu login e sua senha. Se não achar, olhe em Promoções ou Spam.</p></details>
        <details><summary>Funciona no celular?</summary><p>Sim. Foi feito pensando no celular: é só entrar pelo navegador. Dá para colocar um atalho na tela inicial.</p></details>
        <details><summary>As aulas são de quem?</summary><p>São aulas de professoras de crochê brasileiras que publicam no YouTube, com o nome de cada uma em todas as aulas. O que você recebe aqui é a seleção e a organização: as melhores aulas de cada assunto numa trilha só, com até duas opções de explicação, progresso salvo e busca.</p></details>
        <details><summary>É assinatura? Vou pagar todo mês?</summary><p>Não. É um pagamento único de R$ {PRECO}.</p></details>
        <details><summary>E se eu não gostar?</summary><p>Você tem 7 dias de garantia. É só pedir o reembolso pela Kiwify.</p></details>
      </section>

      {/* ───── Final ───── */}
      <section className="v-fim">
        <div className="v-wrap">
          <h2>Comece hoje o seu primeiro ponto</h2>
          <Botao />
          <p className="v-nota"><Icone nome="checkc" /> Pagamento único · acesso imediato no seu e-mail</p>
        </div>
      </section>

      <footer className="v-rodape v-wrap">
        <p>Aulas de Crochê · Já é aluna? <a href="/entrar">Entrar</a></p>
      </footer>
    </div>
  );
}
