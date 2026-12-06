// Aulas e vídeos (curadoria do YouTube, dez/2026).
// O "id" de cada aula é fixo: é ele que liga o progresso das alunas no banco.
// Para renomear uma aula, mude só o "titulo"; nunca o "id".

export type Video = { youtube: string; canal: string; duracao: string; rotulo?: string };
export type Aula = { id: string; titulo: string; materiais: string; peca: boolean; videos: Video[] };
export type Modulo = { id: string; nome: string; aulas: Aula[] };

export const MODULOS: Modulo[] = [
 {
  "id": "primeiros-passos",
  "nome": "Primeiros passos",
  "aulas": [
   {
    "id": "primeiros-passos/o-que-comprar-para-comecar",
    "titulo": "O que comprar para começar",
    "materiais": "Nada ainda, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "ZQM1GS3uDz8",
      "canal": "JNY Crochê",
      "duracao": "24:33"
     },
     {
      "youtube": "6C3M9YU-xBM",
      "canal": "Nica Pascuet - Filat Crochet",
      "duracao": "17:41"
     }
    ]
   },
   {
    "id": "primeiros-passos/tamanho-de-agulha-para-cada-linha",
    "titulo": "Tamanho de agulha para cada linha",
    "materiais": "Linhas e agulhas que você tem",
    "peca": false,
    "videos": [
     {
      "youtube": "GSNbRlEYuIU",
      "canal": "DICAS DA VOVÓ NEIDE",
      "duracao": "4:42"
     },
     {
      "youtube": "xy6NOFGJYEc",
      "canal": "Canal de Crochê",
      "duracao": "10:58"
     }
    ]
   },
   {
    "id": "primeiros-passos/como-segurar-a-agulha-e-a-linha",
    "titulo": "Como segurar a agulha e a linha",
    "materiais": "Agulha 4 mm, linha de algodão grossa",
    "peca": false,
    "videos": [
     {
      "youtube": "61eSSt2mpE4",
      "canal": "Aprendendo Crochê",
      "duracao": "2:04"
     },
     {
      "youtube": "vu2NWGcYMY8",
      "canal": "Feitos por Ste",
      "duracao": "4:19"
     }
    ]
   },
   {
    "id": "primeiros-passos/correntinha",
    "titulo": "Correntinha",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "TRLyB8K31xQ",
      "canal": "Feitos por Ste",
      "duracao": "9:26"
     },
     {
      "youtube": "irT88tuZdkc",
      "canal": "Crochetando com a Mi",
      "duracao": "7:07"
     },
     {
      "youtube": "D3n1OT70tcU",
      "canal": "Crochê com Solange Lima",
      "duracao": "6:55",
      "rotulo": "Para canhotas"
     }
    ]
   },
   {
    "id": "primeiros-passos/ponto-baixissimo",
    "titulo": "Ponto baixíssimo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "wwsBMiPCITI",
      "canal": "Feitos por Ste",
      "duracao": "6:51"
     },
     {
      "youtube": "8vtrxf6uX4E",
      "canal": "Aprendendo Crochê",
      "duracao": "6:19"
     }
    ]
   },
   {
    "id": "primeiros-passos/ponto-baixo",
    "titulo": "Ponto baixo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "J5vof2o91yM",
      "canal": "JNY Crochê",
      "duracao": "22:39"
     },
     {
      "youtube": "JvKZ2MPgFV4",
      "canal": "Círculo Ltda",
      "duracao": "1:22"
     },
     {
      "youtube": "XRhKrIcHUm8",
      "canal": "Crochê com Solange Lima",
      "duracao": "13:26",
      "rotulo": "Para canhotas"
     }
    ]
   },
   {
    "id": "primeiros-passos/meio-ponto-alto",
    "titulo": "Meio ponto alto",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "KETfpt3qopo",
      "canal": "JNY Crochê",
      "duracao": "10:08"
     },
     {
      "youtube": "HZJZ5KX8u08",
      "canal": "Feitos por Ste",
      "duracao": "6:05"
     }
    ]
   },
   {
    "id": "primeiros-passos/ponto-alto",
    "titulo": "Ponto alto",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "dKObA3-W1U0",
      "canal": "Wagner Reis",
      "duracao": "7:38"
     },
     {
      "youtube": "voNB2MvNxLU",
      "canal": "JNY Crochê",
      "duracao": "9:58"
     },
     {
      "youtube": "CIO4_46evyE",
      "canal": "Crochê com Solange Lima",
      "duracao": "9:36",
      "rotulo": "Para canhotas"
     }
    ]
   },
   {
    "id": "primeiros-passos/ponto-alto-duplo",
    "titulo": "Ponto alto duplo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "gJclGm12Qh8",
      "canal": "Círculo Ltda",
      "duracao": "1:40"
     },
     {
      "youtube": "qCtNzAn7q8Q",
      "canal": "Marcelo Nunes Croche",
      "duracao": "1:36"
     }
    ]
   },
   {
    "id": "primeiros-passos/correntinhas-de-subida-virar-a-carreira",
    "titulo": "Correntinhas de subida (virar a carreira)",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "MhvT-1qzvxg",
      "canal": "Blog do crochê",
      "duracao": "4:27"
     },
     {
      "youtube": "gKEySVd-drc",
      "canal": "Condado do Crochê",
      "duracao": "6:49"
     }
    ]
   },
   {
    "id": "primeiros-passos/contar-pontos-e-carreiras",
    "titulo": "Contar pontos e carreiras",
    "materiais": "Uma amostra que você fez",
    "peca": false,
    "videos": [
     {
      "youtube": "2VNfipZbIWo",
      "canal": "Andreia Passote",
      "duracao": "9:32"
     },
     {
      "youtube": "YelQ7Cr7zl4",
      "canal": "JNY Crochê",
      "duracao": "3:04"
     }
    ]
   },
   {
    "id": "primeiros-passos/arrematar-e-esconder-as-pontas",
    "titulo": "Arrematar e esconder as pontas",
    "materiais": "Agulha de tapeçaria, tesoura",
    "peca": false,
    "videos": [
     {
      "youtube": "N1pmRrAnONE",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "4:35"
     },
     {
      "youtube": "nq4IcTrO2XE",
      "canal": "Aprenda com Dani Baroni",
      "duracao": "8:04"
     }
    ]
   },
   {
    "id": "primeiros-passos/erros-comuns-de-quem-esta-comecando",
    "titulo": "Erros comuns de quem está começando",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "z_pPLdW6NFU",
      "canal": "Anne Galante - Escola de Artes Manuais",
      "duracao": "8:11"
     },
     {
      "youtube": "vGxcU5ncmj0",
      "canal": "Nica Pascuet - Filat Crochet",
      "duracao": "6:14"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-porta-copos",
    "titulo": "Primeira peça: porta-copos",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "gO0lveEcOEo",
      "canal": "Marcelo Nunes Croche",
      "duracao": "20:03"
     },
     {
      "youtube": "o9FRcVQKFFE",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "16:28"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-bico-de-pano-de-prato",
    "titulo": "Primeira peça: bico de pano de prato",
    "materiais": "Pano de prato, linha fina, agulha 1,75 a 2 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "XRE9-zhlKRA",
      "canal": "JNY Crochê",
      "duracao": "17:51"
     },
     {
      "youtube": "2EC-C9vmOgk",
      "canal": "crocheteira na net",
      "duracao": "19:49"
     }
    ]
   },
   {
    "id": "primeiros-passos/tipos-de-linha-e-barbante",
    "titulo": "Tipos de linha e barbante",
    "materiais": "Nada ainda, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "r_fbskzNWw0",
      "canal": "Crochê de Valor",
      "duracao": "28:48"
     },
     {
      "youtube": "n3QE_I1Dm9M",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "13:56"
     }
    ]
   },
   {
    "id": "primeiros-passos/lacada-inicial-no-corredico",
    "titulo": "Laçada inicial (nó corrediço)",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "azLFdnza13A",
      "canal": "Aprendendo Crochê",
      "duracao": "2:20"
     },
     {
      "youtube": "JPc_zK5dXIg",
      "canal": "La Kroche",
      "duracao": "1:42"
     }
    ]
   },
   {
    "id": "primeiros-passos/evitar-dor-nas-maos",
    "titulo": "Evitar dor nas mãos",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "S4iD6dElrDA",
      "canal": "Dr. Alexandre Mota",
      "duracao": "10:31"
     },
     {
      "youtube": "cqfXCd3GAv4",
      "canal": "NaMaria Ferreira",
      "duracao": "9:21"
     }
    ]
   }
  ]
 },
 {
  "id": "tecnicas",
  "nome": "Técnicas",
  "aulas": [
   {
    "id": "tecnicas/anel-magico",
    "titulo": "Anel mágico",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "V5CJ5zVtbhk",
      "canal": "Blog do crochê",
      "duracao": "0:41"
     },
     {
      "youtube": "qapyynJlNCM",
      "canal": "Feitos por Ste",
      "duracao": "5:20"
     }
    ]
   },
   {
    "id": "tecnicas/croche-em-circulo",
    "titulo": "Crochê em círculo",
    "materiais": "Agulha, linha, marcador de ponto",
    "peca": false,
    "videos": [
     {
      "youtube": "CeIre6s1MRE",
      "canal": "Crochê com Liora",
      "duracao": "11:13"
     },
     {
      "youtube": "Qr6-MaR3Glw",
      "canal": "Marcelo Nunes Croche",
      "duracao": "23:12"
     }
    ]
   },
   {
    "id": "tecnicas/base-quadrada",
    "titulo": "Base quadrada",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "7bpeaouqKcE",
      "canal": "JNY Crochê",
      "duracao": "11:59"
     },
     {
      "youtube": "8Gq1lZIIOeM",
      "canal": "Marcelo Nunes Croche",
      "duracao": "23:23"
     }
    ]
   },
   {
    "id": "tecnicas/base-retangular-e-oval",
    "titulo": "Base retangular e oval",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "W1r1pDToe5c",
      "canal": "Marcelo Nunes Croche",
      "duracao": "25:42"
     },
     {
      "youtube": "n7k0rIjvBrQ",
      "canal": "Lany Artes Crochê",
      "duracao": "13:54"
     }
    ]
   },
   {
    "id": "tecnicas/aumentar-e-diminuir-pontos",
    "titulo": "Aumentar e diminuir pontos",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "0HBolRk_NUo",
      "canal": "Bianca Costa",
      "duracao": "3:40"
     },
     {
      "youtube": "aytycL8GTnk",
      "canal": "JNY Crochê",
      "duracao": "11:46"
     }
    ]
   },
   {
    "id": "tecnicas/trocar-de-cor",
    "titulo": "Trocar de cor",
    "materiais": "Linhas de 2 cores",
    "peca": false,
    "videos": [
     {
      "youtube": "S5-We2GoxGE",
      "canal": "Vana Crochet",
      "duracao": "3:50"
     },
     {
      "youtube": "MizhaMUYd_s",
      "canal": "Lamuca Ateliê",
      "duracao": "7:13"
     }
    ]
   },
   {
    "id": "tecnicas/emendar-a-linha-sem-no",
    "titulo": "Emendar a linha sem nó",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "OrgwR05wbLo",
      "canal": "Alice Arteira",
      "duracao": "15:15"
     },
     {
      "youtube": "PtSan6GZk9k",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "5:36"
     }
    ]
   },
   {
    "id": "tecnicas/fio-conduzido-varias-cores",
    "titulo": "Fio conduzido (várias cores)",
    "materiais": "Linhas de 2 ou 3 cores",
    "peca": false,
    "videos": [
     {
      "youtube": "BmkFVeBP494",
      "canal": "Gisele Barrados e Bordados",
      "duracao": "5:43"
     },
     {
      "youtube": "Vc3v6hPyY3g",
      "canal": "Blog do crochê",
      "duracao": "3:27"
     }
    ]
   },
   {
    "id": "tecnicas/croche-tapecaria-desenho-com-cores",
    "titulo": "Crochê tapeçaria (desenho com cores)",
    "materiais": "Linhas de várias cores",
    "peca": false,
    "videos": [
     {
      "youtube": "JGn4LhyNCaw",
      "canal": "Crochet Time Brazil",
      "duracao": "16:07"
     },
     {
      "youtube": "dkI-7wpycGQ",
      "canal": "Crochet da Marina",
      "duracao": "38:59"
     }
    ]
   },
   {
    "id": "tecnicas/pegar-so-na-alca-da-frente-ou-de-tras",
    "titulo": "Pegar só na alça da frente ou de trás",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "U0hv8TlAjpA",
      "canal": "Angela Souza Crochê",
      "duracao": "5:16"
     },
     {
      "youtube": "H0RMJyIkkKI",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "1:21"
     }
    ]
   },
   {
    "id": "tecnicas/ponto-alto-em-relevo",
    "titulo": "Ponto alto em relevo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "dS1Sd-_P4Uw",
      "canal": "Atelie Eli Crochê",
      "duracao": "7:35"
     },
     {
      "youtube": "PWu6Crkt9RM",
      "canal": "Crochetando com a Mi",
      "duracao": "3:06"
     }
    ]
   },
   {
    "id": "tecnicas/unir-quadradinhos",
    "titulo": "Unir quadradinhos",
    "materiais": "Quadradinhos prontos, agulha de tapeçaria",
    "peca": false,
    "videos": [
     {
      "youtube": "o7yQDQxsUFw",
      "canal": "Claudinha Crochê",
      "duracao": "23:21"
     },
     {
      "youtube": "2pEeRSOAXxY",
      "canal": "Blog do crochê",
      "duracao": "17:55"
     }
    ]
   },
   {
    "id": "tecnicas/bordas-faceis",
    "titulo": "Bordas fáceis",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "d9eR1IpABfM",
      "canal": "Franci Klein Crochê",
      "duracao": "8:46"
     },
     {
      "youtube": "PurRKUXemhg",
      "canal": "LAR E ARTE",
      "duracao": "21:38"
     }
    ]
   },
   {
    "id": "tecnicas/controlar-a-tensao-da-linha",
    "titulo": "Controlar a tensão da linha",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "YTdehEC3fmw",
      "canal": "Blog do crochê",
      "duracao": "8:02"
     },
     {
      "youtube": "x_EgwYC885I",
      "canal": "Crochê Detalhado",
      "duracao": "0:53"
     }
    ]
   },
   {
    "id": "tecnicas/blocagem-deixar-a-peca-certinha",
    "titulo": "Blocagem (deixar a peça certinha)",
    "materiais": "Peça pronta, água, alfinetes",
    "peca": false,
    "videos": [
     {
      "youtube": "lqDtonp_61M",
      "canal": "Sara da Casa Criativa",
      "duracao": "3:32"
     },
     {
      "youtube": "rzeytMRr4yU",
      "canal": "Crochê da Alessandra",
      "duracao": "10:29"
     }
    ]
   },
   {
    "id": "tecnicas/desmanchar-e-corrigir-erros",
    "titulo": "Desmanchar e corrigir erros",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "NuF0OP15CMo",
      "canal": "Claudete Azevedo Crochê",
      "duracao": "16:49"
     },
     {
      "youtube": "5JeIliIgfJw",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "6:53"
     }
    ]
   },
   {
    "id": "tecnicas/square-da-vovo-granny",
    "titulo": "Square da vovó (granny)",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "7Tl1VGaJlgI",
      "canal": "Blog do crochê",
      "duracao": "19:42"
     },
     {
      "youtube": "E8rAAGCGY0E",
      "canal": "Guria Do Ateliê",
      "duracao": "19:51"
     }
    ]
   },
   {
    "id": "tecnicas/hexagono",
    "titulo": "Hexágono",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "JBHiMc6kmyY",
      "canal": "Square Crochê Arte de Amar",
      "duracao": "10:52"
     },
     {
      "youtube": "5M4Y93MymJs",
      "canal": "Aviv'ana Ateliê",
      "duracao": "27:41"
     }
    ]
   },
   {
    "id": "tecnicas/triangulo",
    "titulo": "Triângulo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "n4OkzNMJbk0",
      "canal": "MGD Crochet",
      "duracao": "5:30"
     },
     {
      "youtube": "tLC6ZwR2h2o",
      "canal": "Ateliê MariaRê",
      "duracao": "23:06"
     }
    ]
   },
   {
    "id": "tecnicas/croche-em-espiral",
    "titulo": "Crochê em espiral",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "Q5dkXShVcrg",
      "canal": "Dona Maria Crocheteira",
      "duracao": "24:46"
     },
     {
      "youtube": "1bOinAfoumE",
      "canal": "Square Crochê Arte de Amar",
      "duracao": "22:17"
     }
    ]
   },
   {
    "id": "tecnicas/fechamento-invisivel",
    "titulo": "Fechamento invisível",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "tXGChkqDVKg",
      "canal": "Marcelo Nunes Croche",
      "duracao": "6:10"
     }
    ]
   },
   {
    "id": "tecnicas/base-sem-correntinha",
    "titulo": "Base sem correntinha",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "x3Ww7LL51E4",
      "canal": "Aprenda Croche com Geci",
      "duracao": "5:21"
     },
     {
      "youtube": "D4V3rs2xCWU",
      "canal": "July Martins Crochet",
      "duracao": "7:27"
     }
    ]
   },
   {
    "id": "tecnicas/alca-de-bolsa",
    "titulo": "Alça de bolsa",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "gNYOHKt2gkE",
      "canal": "Midala Armarinho",
      "duracao": "2:01"
     },
     {
      "youtube": "bmXA0aczqEo",
      "canal": "Marcelo Nunes Croche",
      "duracao": "13:20"
     }
    ]
   },
   {
    "id": "tecnicas/forrar-bolsa-com-tecido",
    "titulo": "Forrar bolsa com tecido",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "OSUcz_-u3EA",
      "canal": "Croche Ponto a Ponto",
      "duracao": "13:38"
     }
    ]
   },
   {
    "id": "tecnicas/colocar-ziper-no-croche",
    "titulo": "Colocar zíper no crochê",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "LBZ-3EEVWME",
      "canal": "Camila Passadori handmade",
      "duracao": "28:53"
     },
     {
      "youtube": "GUSFv-vf-nY",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "11:04"
     }
    ]
   },
   {
    "id": "tecnicas/botao-de-croche",
    "titulo": "Botão de crochê",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "g8RYkMfrcXY",
      "canal": "Alice Arteira",
      "duracao": "8:30"
     },
     {
      "youtube": "MVxPF3gFgZ8",
      "canal": "ponto a ponto",
      "duracao": "4:21"
     }
    ]
   },
   {
    "id": "tecnicas/casa-de-botao",
    "titulo": "Casa de botão",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "uUQyYCCW9C0",
      "canal": "Gisele Rogge",
      "duracao": "10:03"
     },
     {
      "youtube": "EiPLdS99IpI",
      "canal": "Agasalhos e Bugalhos",
      "duracao": "10:21"
     }
    ]
   },
   {
    "id": "tecnicas/franja",
    "titulo": "Franja",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "rBWgHdj9ep4",
      "canal": "niina crochê",
      "duracao": "23:01"
     },
     {
      "youtube": "fu2UwD7nkLg",
      "canal": "Julia Rildy Crochê",
      "duracao": "28:13"
     }
    ]
   },
   {
    "id": "tecnicas/pompom",
    "titulo": "Pompom",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "0GXT7bZSURE",
      "canal": "Tricô e Tal por Rosiene",
      "duracao": "4:39"
     },
     {
      "youtube": "4siMci3IRDo",
      "canal": "Tricô da Thai",
      "duracao": "8:28"
     }
    ]
   },
   {
    "id": "tecnicas/cordao-de-croche",
    "titulo": "Cordão de crochê",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "mURrbvzWgCE",
      "canal": "Luciane Mareth",
      "duracao": "11:31"
     },
     {
      "youtube": "x6dSuzEscmg",
      "canal": "Graciela Adriana",
      "duracao": "6:56"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-fio-duplo",
    "titulo": "Crochê com fio duplo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "SZE2r7KxrnE",
      "canal": "Blog do crochê",
      "duracao": "2:20"
     },
     {
      "youtube": "Y4RIOZ-U39k",
      "canal": "Make Amigurumi",
      "duracao": "3:56"
     }
    ]
   },
   {
    "id": "tecnicas/trabalhar-com-fio-de-malha",
    "titulo": "Trabalhar com fio de malha",
    "materiais": "Fio de malha, agulha 7 a 10 mm",
    "peca": false,
    "videos": [
     {
      "youtube": "NSOHzYkn97A",
      "canal": "ponto a ponto",
      "duracao": "13:45"
     },
     {
      "youtube": "EGn8B6JN9aA",
      "canal": "Um mimo di fio",
      "duracao": "24:35"
     }
    ]
   },
   {
    "id": "tecnicas/trabalhar-com-rafia",
    "titulo": "Trabalhar com ráfia",
    "materiais": "Fio de ráfia, agulha 4 mm",
    "peca": false,
    "videos": [
     {
      "youtube": "bl2LciWyhEI",
      "canal": "Marcelo Nunes Croche",
      "duracao": "32:35"
     },
     {
      "youtube": "nwky8Gt9Up4",
      "canal": "Arte com EuroRoma",
      "duracao": "20:16"
     }
    ]
   },
   {
    "id": "tecnicas/aplicar-flores-na-peca",
    "titulo": "Aplicar flores na peça",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "K6bqwnIQqdU",
      "canal": "Domingas Crochê",
      "duracao": "29:13"
     },
     {
      "youtube": "67AJwuvyprA",
      "canal": "samila crochê",
      "duracao": "28:33"
     }
    ]
   },
   {
    "id": "tecnicas/bordar-sobre-o-croche",
    "titulo": "Bordar sobre o crochê",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "rS4zNrtxAgw",
      "canal": "Rose Castilho Crochê",
      "duracao": "7:22"
     }
    ]
   },
   {
    "id": "tecnicas/croche-sobre-argola",
    "titulo": "Crochê sobre argola",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "iv0AnN8sEPQ",
      "canal": "Dhiva Ribeiro",
      "duracao": "10:52"
     },
     {
      "youtube": "ceO2pjjxanE",
      "canal": "Luzia Figueiredo Crochê",
      "duracao": "16:53"
     }
    ]
   },
   {
    "id": "tecnicas/croche-em-fileiras-retas",
    "titulo": "Crochê em fileiras retas",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "t-OrGRAqAjs",
      "canal": "Cacatua Crochê - Aprenda Crochê",
      "duracao": "25:19"
     },
     {
      "youtube": "6lM-aKhX5y8",
      "canal": "Blog do crochê",
      "duracao": "1:28"
     }
    ]
   },
   {
    "id": "tecnicas/mais-modelos-de-square",
    "titulo": "Mais modelos de square",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "rfwZHjhn0T8",
      "canal": "Desalinha Crochê",
      "duracao": "29:17"
     },
     {
      "youtube": "ASOlwfhUV7g",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "33:56"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-micangas",
    "titulo": "Crochê com miçangas",
    "materiais": "Linha, miçangas, agulha fina",
    "peca": false,
    "videos": [
     {
      "youtube": "c1nqPaeZ-ik",
      "canal": "Talita Bea",
      "duracao": "29:59"
     },
     {
      "youtube": "ZsSESEdw8AI",
      "canal": "Fio Fibers",
      "duracao": "5:13"
     }
    ]
   },
   {
    "id": "tecnicas/croche-mosaico",
    "titulo": "Crochê mosaico",
    "materiais": "Linhas de 2 cores e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "4SB51LNNof0",
      "canal": "Tricô, Crochê & Knitting by Luane Correia",
      "duracao": "37:33"
     }
    ]
   },
   {
    "id": "tecnicas/croche-c2c-canto-a-canto",
    "titulo": "Crochê C2C (canto a canto)",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "MQvbR2UFQFI",
      "canal": "Leila Nunes designer crochê",
      "duracao": "24:24"
     },
     {
      "youtube": "aJjqBoqBzNs",
      "canal": "Cintia Nicolau",
      "duracao": "19:10"
     }
    ]
   },
   {
    "id": "tecnicas/croche-irlandes",
    "titulo": "Crochê irlandês",
    "materiais": "Linha fina e agulha fina",
    "peca": false,
    "videos": [
     {
      "youtube": "rAdP6HBaZcY",
      "canal": "Marlene Crochês Irlandês",
      "duracao": "13:18"
     },
     {
      "youtube": "H2cWN-p9E0A",
      "canal": "Atelier Adriana Nunes",
      "duracao": "10:06"
     }
    ]
   },
   {
    "id": "tecnicas/croche-de-grampo",
    "titulo": "Crochê de grampo",
    "materiais": "Linha, agulha e grampo",
    "peca": false,
    "videos": [
     {
      "youtube": "nsh9behSQ-s",
      "canal": "TVSECULO21",
      "duracao": "13:02"
     },
     {
      "youtube": "LboqaIK5UqM",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "13:19"
     }
    ]
   },
   {
    "id": "tecnicas/engomar-e-endurecer-o-croche",
    "titulo": "Engomar e endurecer o crochê",
    "materiais": "Peça pronta, goma",
    "peca": false,
    "videos": [
     {
      "youtube": "HLMBKwoZYn4",
      "canal": "Aventuras da Vovó Zete-Crochê",
      "duracao": "8:21"
     },
     {
      "youtube": "KpWNkVmdRgc",
      "canal": "Dona Fonseca",
      "duracao": "4:19"
     }
    ]
   },
   {
    "id": "tecnicas/aumento-invisivel",
    "titulo": "Aumento invisível",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "HxmIyzG8XqI",
      "canal": "Glê Negri",
      "duracao": "9:17"
     },
     {
      "youtube": "McEF-yre6XA",
      "canal": "Marcelo Nunes Croche",
      "duracao": "13:46"
     }
    ]
   },
   {
    "id": "tecnicas/diminuicao-invisivel",
    "titulo": "Diminuição invisível",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "3PMkDXudtGk",
      "canal": "Círculo Ltda",
      "duracao": "0:59"
     },
     {
      "youtube": "uXYlpNHtE9o",
      "canal": "Violeta Crochê",
      "duracao": "2:08"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-linha-fina",
    "titulo": "Crochê com linha fina",
    "materiais": "Linha fina e agulha 1,0 a 1,75 mm",
    "peca": false,
    "videos": [
     {
      "youtube": "rC5-ZwToXAQ",
      "canal": "Tatiane Bourguignon",
      "duracao": "8:17"
     }
    ]
   },
   {
    "id": "tecnicas/cantos-arredondados",
    "titulo": "Cantos arredondados",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "GivHbJ0r51g",
      "canal": "Blog do crochê",
      "duracao": "23:37"
     }
    ]
   }
  ]
 },
 {
  "id": "ler-receitas-e-graficos",
  "nome": "Ler receitas e gráficos",
  "aulas": [
   {
    "id": "ler-receitas-e-graficos/abreviacoes-das-receitas",
    "titulo": "Abreviações das receitas",
    "materiais": "Papel e caneta",
    "peca": false,
    "videos": [
     {
      "youtube": "xRuuN1VHMbw",
      "canal": "Two Bee - Bia Moraes",
      "duracao": "19:34"
     },
     {
      "youtube": "pTMsA7si4gk",
      "canal": "Arte com EuroRoma",
      "duracao": "18:22"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-simbolos",
    "titulo": "Ler gráfico de símbolos",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "PaacBm6Pb0E",
      "canal": "Abelhas Crocheteiras",
      "duracao": "21:36"
     },
     {
      "youtube": "oTBVxG5cfLs",
      "canal": "Mirian Brito Crochê",
      "duracao": "8:14"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-circular",
    "titulo": "Ler gráfico circular",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "-_5_LIeVm00",
      "canal": "Aprendendo Crochê",
      "duracao": "10:27"
     },
     {
      "youtube": "XKUxo3OnWCI",
      "canal": "Nica Pascuet - Filat Crochet",
      "duracao": "21:29"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/grafico-de-cores-quadradinhos",
    "titulo": "Gráfico de cores (quadradinhos)",
    "materiais": "Um gráfico de cores",
    "peca": false,
    "videos": [
     {
      "youtube": "8gGk3UJCnB8",
      "canal": "Crochet Time Brazil",
      "duracao": "13:59"
     },
     {
      "youtube": "wPsVgDTCVh0",
      "canal": "amigaday",
      "duracao": "26:29"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/amostra-e-tamanho-da-peca",
    "titulo": "Amostra e tamanho da peça",
    "materiais": "Fita métrica, amostra",
    "peca": false,
    "videos": [
     {
      "youtube": "hfoIAeivNvg",
      "canal": "RoFuruno Crochê",
      "duracao": "5:00"
     },
     {
      "youtube": "MwcXpPEIKqY",
      "canal": "Aninha crochê Redex",
      "duracao": "14:56"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-amigurumi",
    "titulo": "Ler gráfico de amigurumi",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "7FPq6WpD8RM",
      "canal": "Made by You Store",
      "duracao": "32:26"
     },
     {
      "youtube": "Dk1_aVpqbOg",
      "canal": "Amanita crochet",
      "duracao": "10:22"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/termos-de-receita-em-ingles",
    "titulo": "Termos de receita em inglês",
    "materiais": "Uma receita em inglês",
    "peca": false,
    "videos": [
     {
      "youtube": "FuvcSn4Z7LI",
      "canal": "LuvandCrafts",
      "duracao": "19:19"
     },
     {
      "youtube": "RMeCigK52zM",
      "canal": "Mania de artesã",
      "duracao": "21:05"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-bico",
    "titulo": "Ler gráfico de bico",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "MRM_1uX0g-s",
      "canal": "Crochê Arte em Casa",
      "duracao": "13:04"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-square",
    "titulo": "Ler gráfico de square",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "xkD9NIsTEVg",
      "canal": "Midala Armarinho",
      "duracao": "32:32"
     },
     {
      "youtube": "51OA5K7JVC4",
      "canal": "Square de crochê da Mila",
      "duracao": "21:48"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-tapete",
    "titulo": "Ler gráfico de tapete",
    "materiais": "Um gráfico impresso",
    "peca": false,
    "videos": [
     {
      "youtube": "8kBsr4wTkD0",
      "canal": "Marcelo Nunes Croche",
      "duracao": "21:30"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/entender-medidas-e-tamanhos",
    "titulo": "Entender medidas e tamanhos",
    "materiais": "Fita métrica",
    "peca": false,
    "videos": [
     {
      "youtube": "RuZOjy1WfDM",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "6:29"
     },
     {
      "youtube": "AVxmdYYZGHU",
      "canal": "Helena I Criativa I Crochet",
      "duracao": "7:35"
     }
    ]
   }
  ]
 },
 {
  "id": "pontos-decorativos",
  "nome": "Pontos decorativos",
  "aulas": [
   {
    "id": "pontos-decorativos/ponto-pipoca",
    "titulo": "Ponto pipoca",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "h-6C8gAkW7k",
      "canal": "Com a Mô",
      "duracao": "2:21"
     },
     {
      "youtube": "bX-R2DUFsrc",
      "canal": "Sara Steyer",
      "duracao": "6:10"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-leque",
    "titulo": "Ponto leque",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "y9EpNScjwpM",
      "canal": "Aprendendo Crochê",
      "duracao": "6:20"
     },
     {
      "youtube": "c5uk8Kph20o",
      "canal": "Regina Rodhrigues Crochê",
      "duracao": "20:13"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-puff",
    "titulo": "Ponto puff",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "fx6FLQd2A9w",
      "canal": "Crochê Vlogs",
      "duracao": "8:04"
     },
     {
      "youtube": "GNHek7huvag",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "11:02"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-tranca",
    "titulo": "Ponto trança",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "hCtBilspqjE",
      "canal": "Patricia Guedert Crochê",
      "duracao": "20:16"
     },
     {
      "youtube": "83iAeCXNMMs",
      "canal": "Adriana Crochê",
      "duracao": "18:33"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-v",
    "titulo": "Ponto V",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "AL5jDAvDTn0",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "11:20"
     },
     {
      "youtube": "c_0GpCbzYEQ",
      "canal": "Raphaely de Melo",
      "duracao": "10:26"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-cruzado",
    "titulo": "Ponto cruzado",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "5XAAmGOZTyY",
      "canal": "Marcelo Nunes Croche",
      "duracao": "18:11"
     },
     {
      "youtube": "uqVinzQdFdY",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "11:03"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-estrela",
    "titulo": "Ponto estrela",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "jmKE_dE8h4c",
      "canal": "Professora Simone Eleotério",
      "duracao": "12:08"
     },
     {
      "youtube": "ycWhlk3nZic",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "13:13"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-grao-de-arroz",
    "titulo": "Ponto grão de arroz",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "8WHUfx_rvLs",
      "canal": "Professora Simone Eleotério",
      "duracao": "4:02"
     },
     {
      "youtube": "i-utVRTv6YU",
      "canal": "Adriana Crochê",
      "duracao": "10:45"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-tunisiano",
    "titulo": "Ponto tunisiano",
    "materiais": "Agulha de crochê tunisiano e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "Nl1CeLZ5UBc",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "10:37"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-margarida",
    "titulo": "Ponto margarida",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "HpE-leCrfUI",
      "canal": "mineirinha do crochê",
      "duracao": "4:25"
     },
     {
      "youtube": "2Ciru-XIN18",
      "canal": "Sandra Brum Crochê",
      "duracao": "8:43"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-concha",
    "titulo": "Ponto concha",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "mI9NJuduw5M",
      "canal": "Crochê da Jú Nóbrega",
      "duracao": "22:03"
     },
     {
      "youtube": "vrQ-dd9mpMY",
      "canal": "Henrique Silva TV",
      "duracao": "9:20"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-bolha",
    "titulo": "Ponto bolha",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "zR5-DirLi5A",
      "canal": "Mayara Prado",
      "duracao": "6:14"
     },
     {
      "youtube": "YtKHZYu2wlM",
      "canal": "Eu Quero Crochê - Adriana Gori",
      "duracao": "1:42"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-abacaxi",
    "titulo": "Ponto abacaxi",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "aJ-lbwqBd1o",
      "canal": "Lovinha Nah Love Croche",
      "duracao": "13:19"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-tijolinho",
    "titulo": "Ponto tijolinho",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "2ZpdsfLF4do",
      "canal": "Mary Souza Mini crochês",
      "duracao": "12:37"
     },
     {
      "youtube": "ZNipUO2j1FE",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "18:20"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-escama-crocodilo",
    "titulo": "Ponto escama (crocodilo)",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "LpPYD7nFnPY",
      "canal": "Ateliê MariaRê",
      "duracao": "18:22"
     },
     {
      "youtube": "Tk33UEWb5ao",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "11:47"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-favo-de-mel",
    "titulo": "Ponto favo de mel",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "k3o5ieLSJkE",
      "canal": "Aprendendo Crochê",
      "duracao": "22:07"
     },
     {
      "youtube": "IupLsFzkycA",
      "canal": "Raphaely de Melo",
      "duracao": "22:37"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-cesta",
    "titulo": "Ponto cesta",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "OSb7_3qplLo",
      "canal": "Luiza de Lugh crochê",
      "duracao": "20:51"
     },
     {
      "youtube": "VA4MJRkz5Vo",
      "canal": "Blog do crochê",
      "duracao": "5:29"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-waffle",
    "titulo": "Ponto waffle",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "ZsXtZyQWYsU",
      "canal": "Marcelo Nunes Croche",
      "duracao": "16:58"
     },
     {
      "youtube": "vXnZaqt2NvE",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "11:39"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-pico",
    "titulo": "Ponto picô",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "V9R8BLqhcow",
      "canal": "Crochê com Solange Lima",
      "duracao": "5:27"
     },
     {
      "youtube": "8bVWzFZqqfk",
      "canal": "Amigurumicom",
      "duracao": "0:43"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-xadrez",
    "titulo": "Ponto xadrez",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "99TRto353-k",
      "canal": "Marcelo Nunes Croche",
      "duracao": "26:31"
     },
     {
      "youtube": "b0o-c65DC18",
      "canal": "Nathália do Vale Crochê",
      "duracao": "18:00"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-onda",
    "titulo": "Ponto onda",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "7X4cthMEC_c",
      "canal": "Marcelo Nunes Croche",
      "duracao": "13:38"
     },
     {
      "youtube": "m7UxUJ0YOuU",
      "canal": "Patricia Guedert Crochê",
      "duracao": "16:15"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-musgo",
    "titulo": "Ponto musgo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "D8jgcv_Wviw",
      "canal": "Aprendendo Crochê",
      "duracao": "8:04"
     },
     {
      "youtube": "-UE54uC9LZE",
      "canal": "Ateliê MariaRê",
      "duracao": "7:51"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-amora",
    "titulo": "Ponto amora",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "3EMkD728dC0",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "23:39"
     },
     {
      "youtube": "dvH2ML5JUig",
      "canal": "Lany Bag Crochê",
      "duracao": "4:15"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-caracol",
    "titulo": "Ponto caracol",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "t-mr5xww_co",
      "canal": "Luana Jaworski",
      "duracao": "16:53"
     },
     {
      "youtube": "LoI8hL1FvkU",
      "canal": "silva artes crochê",
      "duracao": "21:24"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-rede",
    "titulo": "Ponto rede",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "asvYrbsizrs",
      "canal": "Claudineia Antunes",
      "duracao": "5:33"
     },
     {
      "youtube": "5zEf0xbkyO8",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "12:34"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-alpino",
    "titulo": "Ponto alpino",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "7C0ZjCTJ62U",
      "canal": "Croche Bello Estilo Profa Mari",
      "duracao": "24:33"
     },
     {
      "youtube": "_MAzEvebkdc",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "11:16"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-tulipa",
    "titulo": "Flor tulipa",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "1yqVP5zL3EQ",
      "canal": "Artes e Dicas da Claudia",
      "duracao": "5:34"
     },
     {
      "youtube": "5MqQHcpfvSY",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "29:02"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-losango",
    "titulo": "Ponto losango",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "dnECmohql3w",
      "canal": "Adriana Crochê",
      "duracao": "28:27"
     }
    ]
   },
   {
    "id": "pontos-decorativos/girassol-de-croche",
    "titulo": "Girassol de crochê",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "VVsS3vI3CR8",
      "canal": "Square Crochê Arte de Amar",
      "duracao": "13:26"
     },
     {
      "youtube": "LP7kwWgYmSs",
      "canal": "Ronália Crochê",
      "duracao": "23:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-perola",
    "titulo": "Ponto pérola",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "cqcrApT-am8",
      "canal": "Professora Simone Eleotério",
      "duracao": "12:52"
     },
     {
      "youtube": "XL3MUxmVOR4",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "16:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/croche-file",
    "titulo": "Crochê filé",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "ChJrVZsWVAQ",
      "canal": "Camila Souto Crochê",
      "duracao": "10:33"
     },
     {
      "youtube": "c2nvym3bGO0",
      "canal": "Anália Carolina",
      "duracao": "21:50"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-fantasia",
    "titulo": "Ponto fantasia",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "mixAmTPBCM0",
      "canal": "Marcelo Nunes Croche",
      "duracao": "21:21"
     },
     {
      "youtube": "DLHLN397fH4",
      "canal": "Suélia Alves",
      "duracao": "23:14"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-borboleta",
    "titulo": "Ponto borboleta",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "8Kqly7GdLXE",
      "canal": "Professora Simone Eleotério",
      "duracao": "10:48"
     },
     {
      "youtube": "b0uO1pyAd3s",
      "canal": "Mary Souza Mini crochês",
      "duracao": "7:22"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-trigo",
    "titulo": "Ponto trigo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "ha3Ct5-psmA",
      "canal": "Luchoski",
      "duracao": "11:58"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-caranguejo",
    "titulo": "Ponto caranguejo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "lOe1RFJEV8E",
      "canal": "Ateliê MariaRê",
      "duracao": "2:58"
     },
     {
      "youtube": "DLJvpxJfCU0",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "6:05"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-russo",
    "titulo": "Bico russo",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "158mQfsOwsw",
      "canal": "LOREN CROCHÊ",
      "duracao": "12:40"
     },
     {
      "youtube": "TEjeDlIG7-Y",
      "canal": "Everson Marques crochê",
      "duracao": "29:52"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-corrente-dupla",
    "titulo": "Ponto corrente dupla",
    "materiais": "Agulha e linha",
    "peca": false,
    "videos": [
     {
      "youtube": "bI76Hlbw5eA",
      "canal": "Mateus Tramas & Pontos",
      "duracao": "3:27"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-escadinha",
    "titulo": "Ponto escadinha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ApJx5LLx6u8",
      "canal": "Crochê Art Requinte",
      "duracao": "10:48"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-grade",
    "titulo": "Ponto grade",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "iV3ESD8cvD0",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "10:48"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-jasmim",
    "titulo": "Ponto jasmim",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "QdaI4fS4ihc",
      "canal": "Marcelo Nunes Croche",
      "duracao": "23:46"
     },
     {
      "youtube": "cHFLPyAQU68",
      "canal": "@feitoamaoporisa",
      "duracao": "25:25"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-folha",
    "titulo": "Ponto folha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "pgkAljD9CaQ",
      "canal": "Marcelo Nunes Croche",
      "duracao": "19:16"
     },
     {
      "youtube": "P-0EGFudmB4",
      "canal": "Luiza de Lugh crochê (1)",
      "duracao": "8:00"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-trevo",
    "titulo": "Ponto trevo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "fNGZerVkP_Q",
      "canal": "Samila Flores e Squares.",
      "duracao": "21:56"
     },
     {
      "youtube": "jQUuIDZ76HI",
      "canal": "Leves Manualidades",
      "duracao": "15:36"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-pavao",
    "titulo": "Ponto pavão",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "aIF9HjuUR6o",
      "canal": "Claudia Maria - Trico e Croche",
      "duracao": "12:32"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-canelado",
    "titulo": "Ponto canelado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "MqYeap7bhXg",
      "canal": "Bárbara Kramer",
      "duracao": "5:30"
     },
     {
      "youtube": "mxGsJyickUQ",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "6:05"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-piramide",
    "titulo": "Ponto pirâmide",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "5R_UbV9pbhI",
      "canal": "Arte com EuroRoma",
      "duracao": "13:13"
     },
     {
      "youtube": "v61_Yxqav9A",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "26:30"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-entrelacado",
    "titulo": "Ponto entrelaçado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "BBDSbxqNO9E",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "12:37"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-espinha-de-peixe",
    "titulo": "Ponto espinha de peixe",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "IB1pK8MWkzI",
      "canal": "Professor Neddy Ghusmam",
      "duracao": "20:53"
     },
     {
      "youtube": "6qoYvoBdruI",
      "canal": "Lany Artes Crochê",
      "duracao": "28:43"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-bloco",
    "titulo": "Ponto bloco",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "7HN6M2kRSsU",
      "canal": "Ateliê MariaRê",
      "duracao": "9:29"
     },
     {
      "youtube": "EXg3cVuN3VQ",
      "canal": "Aprendiz Do Croche",
      "duracao": "11:40"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-flor-de-lis",
    "titulo": "Ponto flor de lis",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "EkhFKSMHG5w",
      "canal": "Crochê da NANDA",
      "duracao": "27:19"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-renda",
    "titulo": "Ponto renda",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "mh1WhzRq9es",
      "canal": "Jaine Artes em Crochê",
      "duracao": "20:27"
     },
     {
      "youtube": "kR5d41Y4kb0",
      "canal": "Flávia Reinholz Atelier",
      "duracao": "7:32"
     }
    ]
   }
  ]
 },
 {
  "id": "casa",
  "nome": "Casa",
  "aulas": [
   {
    "id": "casa/tapete-retangular",
    "titulo": "Tapete retangular",
    "materiais": "Barbante nº 6 ou 8, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "MiKCwFjQA6E",
      "canal": "Ione Coutinho Croche",
      "duracao": "29:28"
     },
     {
      "youtube": "JiQ-tEhXO6c",
      "canal": "Letícia Garbelini Crochê",
      "duracao": "36:36"
     }
    ]
   },
   {
    "id": "casa/tapete-redondo",
    "titulo": "Tapete redondo",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "rMMkzUGhbzw",
      "canal": "Luiza de Lugh crochê",
      "duracao": "32:29"
     },
     {
      "youtube": "bLzQZoCMD4E",
      "canal": "Artes da Pâh",
      "duracao": "35:45"
     }
    ]
   },
   {
    "id": "casa/jogo-de-banheiro",
    "titulo": "Jogo de banheiro",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "-tQZrsGSG1w",
      "canal": "janine freitas",
      "duracao": "49:58"
     },
     {
      "youtube": "cL3RCYTL1aM",
      "canal": "Crochê da Alessandra",
      "duracao": "54:46"
     }
    ]
   },
   {
    "id": "casa/jogo-de-cozinha",
    "titulo": "Jogo de cozinha",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "axoZq88DOAg",
      "canal": "Crochê da Alessandra",
      "duracao": "48:52"
     },
     {
      "youtube": "o862jKv7BrY",
      "canal": "Mirian Artes em Crochê",
      "duracao": "46:54"
     }
    ]
   },
   {
    "id": "casa/sousplat",
    "titulo": "Sousplat",
    "materiais": "Barbante nº 6 ou 8, agulha 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "tr0jr3eJ6hg",
      "canal": "Crochê da Ari",
      "duracao": "41:41"
     },
     {
      "youtube": "Ye1RrUrAxAA",
      "canal": "Crochê da Alessandra",
      "duracao": "39:54"
     }
    ]
   },
   {
    "id": "casa/trilho-de-mesa",
    "titulo": "Trilho de mesa",
    "materiais": "Barbante ou linha, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "ik1-1ThZmRk",
      "canal": "Crochê da GLAU",
      "duracao": "10:12"
     },
     {
      "youtube": "8yGaly3dJWs",
      "canal": "Marcelo Nunes Croche",
      "duracao": "28:55"
     }
    ]
   },
   {
    "id": "casa/centro-de-mesa",
    "titulo": "Centro de mesa",
    "materiais": "Linha, agulha 2 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "U-NcU77oQBk",
      "canal": "Lucivania Artescrochê",
      "duracao": "58:30"
     },
     {
      "youtube": "e9forx6JWZs",
      "canal": "Ronália Crochê",
      "duracao": "40:36"
     }
    ]
   },
   {
    "id": "casa/cesto-de-fio-de-malha",
    "titulo": "Cesto de fio de malha",
    "materiais": "Fio de malha, agulha 7 a 10 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "rsWwVlMgmcQ",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "34:30"
     },
     {
      "youtube": "_qH8UjHE0Ow",
      "canal": "Edi Art Crochê",
      "duracao": "23:06"
     }
    ]
   },
   {
    "id": "casa/almofada",
    "titulo": "Almofada",
    "materiais": "Fio de algodão, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "i9f8BGNSeSE",
      "canal": "Mary Souza crochê",
      "duracao": "52:04"
     },
     {
      "youtube": "5Imxip439-g",
      "canal": "Carmem Crochê",
      "duracao": "39:22"
     }
    ]
   },
   {
    "id": "casa/pegador-de-panela",
    "titulo": "Pegador de panela",
    "materiais": "Barbante, agulha 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "DbZ3vwejAlY",
      "canal": "Diany Neves Crochê",
      "duracao": "29:57"
     },
     {
      "youtube": "e-E7TB8-WbQ",
      "canal": "Ateliê Samila crochê",
      "duracao": "17:01"
     }
    ]
   },
   {
    "id": "casa/porta-papel-higienico",
    "titulo": "Porta papel higiênico",
    "materiais": "Barbante, agulha 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "fZCRDj60KqQ",
      "canal": "Mary Souza crochê",
      "duracao": "38:10"
     },
     {
      "youtube": "7iSRQR7UlIc",
      "canal": "zhaia croche",
      "duracao": "23:05"
     }
    ]
   },
   {
    "id": "casa/tapete-oval",
    "titulo": "Tapete oval",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "vHMJiT9LX40",
      "canal": "Suelen Moraes Crochê",
      "duracao": "44:34"
     },
     {
      "youtube": "qRMjfKM647o",
      "canal": "Blog do crochê",
      "duracao": "31:18"
     }
    ]
   },
   {
    "id": "casa/tapete-coracao",
    "titulo": "Tapete coração",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "luxVqVDEGBY",
      "canal": "Sara Crochê",
      "duracao": "44:59"
     },
     {
      "youtube": "YGHG7uQ9dJc",
      "canal": "Mary Souza crochê",
      "duracao": "14:58"
     }
    ]
   },
   {
    "id": "casa/tapete-de-urso",
    "titulo": "Tapete de urso",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "XlhVdyQFrkM",
      "canal": "Croche passo a passo jane decoartes",
      "duracao": "36:07"
     },
     {
      "youtube": "V5jf0z9HOLY",
      "canal": "Vem Crochetar",
      "duracao": "42:11"
     }
    ]
   },
   {
    "id": "casa/tapete-mandala",
    "titulo": "Tapete mandala",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "VIXjqaADgWc",
      "canal": "Meu Crochê Contemporâneo",
      "duracao": "54:29"
     },
     {
      "youtube": "k-yJ5b-ODRY",
      "canal": "Fios, fatos & Diversão com Elaine Alves",
      "duracao": "57:25"
     }
    ]
   },
   {
    "id": "casa/tapete-grande-para-sala",
    "titulo": "Tapete grande para sala",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "PbEeRPuobW8",
      "canal": "Ateliê Michelle Matos",
      "duracao": "24:31"
     },
     {
      "youtube": "rWSbG4EBedg",
      "canal": "Samuel Muleke Artesão",
      "duracao": "43:54"
     }
    ]
   },
   {
    "id": "casa/passadeira",
    "titulo": "Passadeira",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Eqb3xONnU0M",
      "canal": "Wanessa artes em crochê",
      "duracao": "37:59"
     },
     {
      "youtube": "3ZSiA8Amwew",
      "canal": "Mary Souza crochê",
      "duracao": "57:53"
     }
    ]
   },
   {
    "id": "casa/jogo-americano",
    "titulo": "Jogo americano",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "oGN9ieUCxcE",
      "canal": "Marcelo Nunes Croche",
      "duracao": "36:42"
     }
    ]
   },
   {
    "id": "casa/porta-talheres",
    "titulo": "Porta-talheres",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "TXl6jN6lPUI",
      "canal": "VAL CROCHÊ COM BARBANTE",
      "duracao": "14:59"
     },
     {
      "youtube": "BaUEqLzdr1k",
      "canal": "silva artes crochê",
      "duracao": "16:09"
     }
    ]
   },
   {
    "id": "casa/porta-guardanapo",
    "titulo": "Porta-guardanapo",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "AObyyVJY0Lc",
      "canal": "silva artes crochê",
      "duracao": "28:17"
     },
     {
      "youtube": "Eu3YvqdtA1I",
      "canal": "Mil fios em crochê por Nathaly Oliva",
      "duracao": "13:28"
     }
    ]
   },
   {
    "id": "casa/capa-de-botijao",
    "titulo": "Capa de botijão",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "b84GOCUqrpw",
      "canal": "Nane Arte Crochê E Cia",
      "duracao": "31:24"
     },
     {
      "youtube": "OW8CyF4kzn4",
      "canal": "Dena Crochê",
      "duracao": "50:43"
     }
    ]
   },
   {
    "id": "casa/puxa-saco",
    "titulo": "Puxa-saco",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "l7SASSE6qLc",
      "canal": "silva artes crochê",
      "duracao": "48:08"
     },
     {
      "youtube": "0nYZW7NfUlo",
      "canal": "Fios Pingouin",
      "duracao": "12:22"
     }
    ]
   },
   {
    "id": "casa/capa-de-liquidificador",
    "titulo": "Capa de liquidificador",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "FBi_eNltwy8",
      "canal": "Domingas Crochê",
      "duracao": "39:18"
     },
     {
      "youtube": "t2QWxB4fZDw",
      "canal": "Giane Amorim Crochê",
      "duracao": "28:00"
     }
    ]
   },
   {
    "id": "casa/cortina",
    "titulo": "Cortina",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "K4iztgt9S7I",
      "canal": "Samuel Muleke Artesão",
      "duracao": "49:03"
     },
     {
      "youtube": "-0qM67N8ok0",
      "canal": "Crochê da Alessandra",
      "duracao": "48:35"
     }
    ]
   },
   {
    "id": "casa/toalhinha-de-bandeja",
    "titulo": "Toalhinha de bandeja",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "hB2yt2T8NKw",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "16:52"
     },
     {
      "youtube": "LqQxfrkLaSs",
      "canal": "Andrea Santos Crochê",
      "duracao": "26:52"
     }
    ]
   },
   {
    "id": "casa/colcha",
    "titulo": "Colcha",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "sa8DU-moLuI",
      "canal": "Tudo em Crochet Kátia Chrispim",
      "duracao": "33:10"
     }
    ]
   },
   {
    "id": "casa/manta-de-sofa",
    "titulo": "Manta de sofá",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "r86eFG5TmmQ",
      "canal": "Marcelo Nunes Croche",
      "duracao": "23:09"
     },
     {
      "youtube": "dAUAaHUWJL4",
      "canal": "Edilene Fitipaldi",
      "duracao": "54:41"
     }
    ]
   },
   {
    "id": "casa/cachepo",
    "titulo": "Cachepô",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "JupG8dfu58o",
      "canal": "Sou Lari Cristina",
      "duracao": "16:31"
     },
     {
      "youtube": "yHFCWddP588",
      "canal": "Lucélia Silva Artes",
      "duracao": "26:22"
     }
    ]
   },
   {
    "id": "casa/cesto-organizador",
    "titulo": "Cesto organizador",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "WB3aOEiE8MA",
      "canal": "Gancho e Trapilho",
      "duracao": "43:21"
     },
     {
      "youtube": "8fkeNE91dzs",
      "canal": "Crochetando Amor",
      "duracao": "41:50"
     }
    ]
   },
   {
    "id": "casa/porta-controle-remoto",
    "titulo": "Porta-controle remoto",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "UX8CPI0GqPc",
      "canal": "Arte com EuroRoma",
      "duracao": "27:08"
     },
     {
      "youtube": "gx59afqxW0Q",
      "canal": "La Kroche",
      "duracao": "17:07"
     }
    ]
   },
   {
    "id": "casa/filtro-dos-sonhos",
    "titulo": "Filtro dos sonhos",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "xi82O4p3USU",
      "canal": "Ana Loureiro",
      "duracao": "7:30"
     },
     {
      "youtube": "xZ7Xfh2woZ0",
      "canal": "Franci Artesanato",
      "duracao": "46:50"
     }
    ]
   },
   {
    "id": "casa/mandala-de-parede",
    "titulo": "Mandala de parede",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "xIYE-0WHdlo",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "19:37"
     },
     {
      "youtube": "NMD0ACviDbo",
      "canal": "Libertà Crochet",
      "duracao": "33:59"
     }
    ]
   },
   {
    "id": "casa/enfeite-de-porta",
    "titulo": "Enfeite de porta",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "wS40YKcYf9k",
      "canal": "silva artes crochê",
      "duracao": "33:49"
     },
     {
      "youtube": "pOrof2gXDgk",
      "canal": "Ateliê jôsantini",
      "duracao": "14:29"
     }
    ]
   },
   {
    "id": "casa/porta-retrato",
    "titulo": "Porta-retrato",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "dqBqUSFNvYM",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "23:04"
     }
    ]
   },
   {
    "id": "casa/cesta-de-pao",
    "titulo": "Cesta de pão",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "GqFOcJTnf80",
      "canal": "Dora Porto - Sou Costureira",
      "duracao": "15:15"
     }
    ]
   },
   {
    "id": "casa/barrado-de-toalha-de-banho",
    "titulo": "Barrado de toalha de banho",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "bi39nOisouk",
      "canal": "Tia Graça - Arte aos 4 Ventos",
      "duracao": "55:16"
     },
     {
      "youtube": "HXBDNs0NkM0",
      "canal": "Vanessa Esteves",
      "duracao": "35:50"
     }
    ]
   },
   {
    "id": "casa/caminha-de-pet",
    "titulo": "Caminha de pet",
    "materiais": "Fio de malha, agulha 7 a 10 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "aeTP2F-uIBM",
      "canal": "Daniel Dann",
      "duracao": "42:37"
     }
    ]
   },
   {
    "id": "casa/almofadas-decorativas",
    "titulo": "Almofadas decorativas",
    "materiais": "Barbante, agulha 3,5 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "2Pcayrd9XOU",
      "canal": "Marcelo Nunes Croche",
      "duracao": "34:18"
     },
     {
      "youtube": "fnwxktCC_1E",
      "canal": "Edinéia Sinatra Artesanatos",
      "duracao": "55:36"
     }
    ]
   },
   {
    "id": "casa/porta-escova-de-dente",
    "titulo": "Porta-escova de dente",
    "materiais": "Barbante, agulha 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "a95VvurKmMo",
      "canal": "Franci Artesanato",
      "duracao": "36:48"
     },
     {
      "youtube": "wsintOKz30A",
      "canal": "atelie crocherinha",
      "duracao": "42:59"
     }
    ]
   },
   {
    "id": "casa/mais-barrados-para-pano-de-prato",
    "titulo": "Mais barrados para pano de prato",
    "materiais": "Pano de prato, linha fina, agulha 1,75 a 2 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "iTeDZ0FRpsg",
      "canal": "Franci Klein Crochê",
      "duracao": "12:13"
     },
     {
      "youtube": "T0KMJGELVkM",
      "canal": "LAR E ARTE",
      "duracao": "14:21"
     }
    ]
   },
   {
    "id": "casa/tapete-hexagonal",
    "titulo": "Tapete hexagonal",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "8ppomVrZPhI",
      "canal": "Kauana Santos crochê 🧶",
      "duracao": "37:25"
     },
     {
      "youtube": "pyO6haSKxgw",
      "canal": "Cleidesouzacroche",
      "duracao": "38:35"
     }
    ]
   },
   {
    "id": "casa/tapete-infantil",
    "titulo": "Tapete infantil",
    "materiais": "Barbante colorido e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DNeoSnRddKM",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "46:07"
     },
     {
      "youtube": "q8i0mStg148",
      "canal": "Suellen Croche",
      "duracao": "27:06"
     }
    ]
   },
   {
    "id": "casa/tapete-com-franja",
    "titulo": "Tapete com franja",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "jpOka1KWwGo",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "24:00"
     }
    ]
   },
   {
    "id": "casa/capa-de-garrafa",
    "titulo": "Capa de garrafa",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mDlsyn783Vg",
      "canal": "Marcelo Nunes Croche",
      "duracao": "35:10"
     },
     {
      "youtube": "oXp3nNHroyA",
      "canal": "Fofuras de Crochê por Léia Ferreira",
      "duracao": "17:50"
     }
    ]
   },
   {
    "id": "casa/luminaria-de-croche",
    "titulo": "Luminária de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Nu9btS87gUI",
      "canal": "Helen MaretH OFICIAL®",
      "duracao": "36:11"
     },
     {
      "youtube": "Qu1wPSLbqkw",
      "canal": "Marcelo Moment!",
      "duracao": "31:02"
     }
    ]
   },
   {
    "id": "casa/toalha-de-mesa",
    "titulo": "Toalha de mesa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-ZxQJQfRQ2Q",
      "canal": "Vanessa Marcondes",
      "duracao": "53:53"
     },
     {
      "youtube": "jJk_rQ7GY2Y",
      "canal": "Um Toque com Crochê",
      "duracao": "31:46"
     }
    ]
   },
   {
    "id": "casa/capa-de-puff",
    "titulo": "Capa de puff",
    "materiais": "Fio de malha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "BD-YxKc_cfk",
      "canal": "Arte & Fios",
      "duracao": "15:56"
     },
     {
      "youtube": "p0Q47s7B1QQ",
      "canal": "JNY Crochê",
      "duracao": "38:27"
     }
    ]
   },
   {
    "id": "casa/porta-papel-toalha",
    "titulo": "Porta-papel-toalha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DquMvrTRu60",
      "canal": "Ivonete croche",
      "duracao": "23:15"
     },
     {
      "youtube": "9z_Qv-xN-pA",
      "canal": "Crochê Sunshine",
      "duracao": "34:01"
     }
    ]
   },
   {
    "id": "casa/almofada-de-croche",
    "titulo": "Almofada de crochê",
    "materiais": "Linhas coloridas e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Mfge94O3G_A",
      "canal": "Marcelo Nunes Croche",
      "duracao": "52:15"
     },
     {
      "youtube": "IRXHLrIlcn8",
      "canal": "Studio Boho Crochê",
      "duracao": "15:36"
     }
    ]
   },
   {
    "id": "casa/porta-objetos",
    "titulo": "Porta-objetos",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "w3fMuDYnS3U",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "32:46"
     },
     {
      "youtube": "wunYheJa7MU",
      "canal": "VZ crochê",
      "duracao": "39:22"
     }
    ]
   }
  ]
 },
 {
  "id": "moda-e-acessorios",
  "nome": "Moda e acessórios",
  "aulas": [
   {
    "id": "moda-e-acessorios/bolsa-para-iniciantes",
    "titulo": "Bolsa para iniciantes",
    "materiais": "Fio de algodão ou barbante, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "rOWhqQD01-Q",
      "canal": "Andressa Rangel",
      "duracao": "4:36"
     },
     {
      "youtube": "r3keI56gL6o",
      "canal": "Suellen Pontes",
      "duracao": "33:21"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-fio-de-malha",
    "titulo": "Bolsa de fio de malha",
    "materiais": "Fio de malha, agulha 7 a 10 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "fH70Ja4yavU",
      "canal": "Lany Artes Crochê",
      "duracao": "25:50"
     },
     {
      "youtube": "EpvPNn-hWjc",
      "canal": "Fios Thata",
      "duracao": "39:13"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-praia",
    "titulo": "Bolsa de praia",
    "materiais": "Fio de ráfia ou barbante, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "zaqyKkuMOnU",
      "canal": "Lany Artes Crochê",
      "duracao": "41:28"
     },
     {
      "youtube": "fDbna2fmIF4",
      "canal": "Dazz Crochê",
      "duracao": "37:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/chapeu-bucket",
    "titulo": "Chapéu bucket",
    "materiais": "Fio de algodão, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "zj-yP_kV6bg",
      "canal": "Ateliê Cris Souza",
      "duracao": "24:31"
     },
     {
      "youtube": "RukOMJoeH3s",
      "canal": "Ateliê Cris Souza",
      "duracao": "18:43"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/chapeu-de-praia-com-aba",
    "titulo": "Chapéu de praia com aba",
    "materiais": "Fio de ráfia, agulha 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "A4uCz6VEEtc",
      "canal": "Diandra Crochê",
      "duracao": "45:23"
     },
     {
      "youtube": "FSkrPJmOpSk",
      "canal": "Cris Teles Crochê",
      "duracao": "47:03"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped",
    "titulo": "Cropped",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "7gbYqyQd83U",
      "canal": "Marcelo Nunes Croche",
      "duracao": "36:29"
     },
     {
      "youtube": "qoLWaW4MKdc",
      "canal": "Iramaira Torres",
      "duracao": "12:56"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/top-e-biquini",
    "titulo": "Top e biquíni",
    "materiais": "Fio de algodão, agulha 2 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "km8-fDbh5vk",
      "canal": "Ateliê da Jô",
      "duracao": "25:19"
     },
     {
      "youtube": "yvYQSe3I3qE",
      "canal": "Lena Marcossi",
      "duracao": "20:58"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saida-de-praia",
    "titulo": "Saída de praia",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "JrBCrBjQ3Dk",
      "canal": "Leticia Berniche - Lê Arts Crochê",
      "duracao": "14:09"
     },
     {
      "youtube": "gTrBQEyJYnk",
      "canal": "Lena Marcossi",
      "duracao": "31:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cachecol",
    "titulo": "Cachecol",
    "materiais": "Lã, agulha 5 a 6 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "1L84KR--QFc",
      "canal": "Claudete Azevedo Crochê",
      "duracao": "22:27"
     },
     {
      "youtube": "ntul112Is6I",
      "canal": "Clari Arte Zan",
      "duracao": "7:21"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gorro-adulto",
    "titulo": "Gorro adulto",
    "materiais": "Lã, agulha 5 a 6 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "4LK08b5HLFU",
      "canal": "Claudete Azevedo Crochê",
      "duracao": "14:03"
     },
     {
      "youtube": "qKeicGQ1zsE",
      "canal": "Ione Coutinho Croche",
      "duracao": "20:26"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/faixa-de-cabelo",
    "titulo": "Faixa de cabelo",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Rjy2rGeoYrI",
      "canal": "Sufy crocheteira",
      "duracao": "5:38"
     },
     {
      "youtube": "yN16EkjYKNw",
      "canal": "Bloom Crochê",
      "duracao": "25:12"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/colar-de-croche",
    "titulo": "Colar de crochê",
    "materiais": "Linha fina, agulha 1,75 a 2 mm, miçangas",
    "peca": true,
    "videos": [
     {
      "youtube": "yArDWqLGOgA",
      "canal": "Camila Passadori handmade",
      "duracao": "11:00"
     },
     {
      "youtube": "qwu33QX70oY",
      "canal": "Arte handmade",
      "duracao": "18:06"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/necessaire",
    "titulo": "Necessaire",
    "materiais": "Barbante, agulha 3,5 a 4 mm, zíper",
    "peca": true,
    "videos": [
     {
      "youtube": "VimVAATKCEw",
      "canal": "Marcelo Nunes Croche",
      "duracao": "37:14"
     },
     {
      "youtube": "c0VkLv_jY8g",
      "canal": "Andressa Rangel",
      "duracao": "8:30"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-tiracolo",
    "titulo": "Bolsa tiracolo",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "7HBVbeCpVeA",
      "canal": "Li crochês e artesanatos",
      "duracao": "40:16"
     },
     {
      "youtube": "90YLcCj11D4",
      "canal": "Feito à mão por Isa",
      "duracao": "52:00"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-saco",
    "titulo": "Bolsa saco",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "wtFNP1j8F_U",
      "canal": "Marcelo Nunes Croche",
      "duracao": "55:41"
     },
     {
      "youtube": "GRVUm-afghI",
      "canal": "Ateliê Dom e Arte",
      "duracao": "21:31"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-clutch",
    "titulo": "Bolsa clutch",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "-tJQjbkuRqM",
      "canal": "Mariana Enacles",
      "duracao": "23:30"
     },
     {
      "youtube": "1983KzxLswg",
      "canal": "Zucri Croche",
      "duracao": "49:05"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-ombro",
    "titulo": "Bolsa de ombro",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "6fZGBk1rN9Y",
      "canal": "Feito à mão por Isa",
      "duracao": "39:00"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/mochila",
    "titulo": "Mochila",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "4LMfyR_abCc",
      "canal": "Dazz Crochê",
      "duracao": "42:35"
     },
     {
      "youtube": "17lRlumB438",
      "canal": "Fios Thata",
      "duracao": "27:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/carteira",
    "titulo": "Carteira",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "DxFV8oGQGeY",
      "canal": "Faz Crochê",
      "duracao": "11:36"
     },
     {
      "youtube": "pTuxSb0I_Co",
      "canal": "Marcelo Nunes Croche",
      "duracao": "45:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-celular",
    "titulo": "Porta-celular",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "9N-1TEDqv0I",
      "canal": "Anne dos santos croche",
      "duracao": "42:31"
     },
     {
      "youtube": "AL8T7F80cgc",
      "canal": "Croche Ponto a Ponto",
      "duracao": "6:28"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-squares",
    "titulo": "Bolsa de squares",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Xyr--GdEkUE",
      "canal": "áurea",
      "duracao": "24:49"
     },
     {
      "youtube": "xALh8tRtM5M",
      "canal": "Julia Rildy Crochê",
      "duracao": "36:36"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-com-alca-de-madeira",
    "titulo": "Bolsa com alça de madeira",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "QxWq_WNANjE",
      "canal": "Lany Artes Crochê",
      "duracao": "40:49"
     },
     {
      "youtube": "gYbflptA7OA",
      "canal": "Danny'S Crochetaria",
      "duracao": "29:21"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/boina",
    "titulo": "Boina",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "2YFBm0rzELs",
      "canal": "Ateliê Cris Souza",
      "duracao": "20:00"
     },
     {
      "youtube": "SrDk86YcGzU",
      "canal": "Professora Simone Eleotério",
      "duracao": "15:49"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/touca-com-pompom",
    "titulo": "Touca com pompom",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "cVYt826nigA",
      "canal": "Vanessa Artes Crochê",
      "duracao": "30:07"
     },
     {
      "youtube": "icmuaIb85e4",
      "canal": "Dôra crochê",
      "duracao": "35:14"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/viseira",
    "titulo": "Viseira",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "tt2t4IxWaCo",
      "canal": "Ateliê Cris Souza",
      "duracao": "29:03"
     },
     {
      "youtube": "b-u9493xiF0",
      "canal": "Rhosângella Arte crochê",
      "duracao": "39:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bandana",
    "titulo": "Bandana",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "bG9KAWxfhhQ",
      "canal": "Marcelo Nunes Croche",
      "duracao": "20:53"
     },
     {
      "youtube": "QtpxVrWTYIk",
      "canal": "Rebeca F. Atelier",
      "duracao": "19:32"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/lenco-de-cabelo",
    "titulo": "Lenço de cabelo",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "WsU6wRXYlQ8",
      "canal": "Camila Passadori handmade",
      "duracao": "42:28"
     },
     {
      "youtube": "hSMywRosHIs",
      "canal": "Rebeca F. Atelier",
      "duracao": "10:17"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/elastico-de-cabelo-scrunchie",
    "titulo": "Elástico de cabelo (scrunchie)",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "WgMoBMPI0EI",
      "canal": "Michelle Duarte Crochê",
      "duracao": "22:12"
     },
     {
      "youtube": "8SBCbgxu0fo",
      "canal": "Anne Galante - Escola de Artes Manuais",
      "duracao": "15:12"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/brinco",
    "titulo": "Brinco",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "_nUThSnJtEw",
      "canal": "Criativa Tube",
      "duracao": "8:30"
     },
     {
      "youtube": "U9cHkVyLWAA",
      "canal": "Michelle Duarte Crochê",
      "duracao": "15:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/pulseira",
    "titulo": "Pulseira",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "m0gS_Dypg38",
      "canal": "Franci Artesanato",
      "duracao": "19:02"
     },
     {
      "youtube": "Qxioo6EL0F8",
      "canal": "Meu crochê ponto a ponto",
      "duracao": "19:30"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cinto",
    "titulo": "Cinto",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "04rWYkIF6Yo",
      "canal": "Isa Lovely Crochet",
      "duracao": "17:43"
     },
     {
      "youtube": "CySL8UlfkcU",
      "canal": "Crochê da Miranda",
      "duracao": "21:47"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa",
    "titulo": "Blusa",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "JACdWNsnCDo",
      "canal": "Crochê e dicas da Katia",
      "duracao": "45:54"
     },
     {
      "youtube": "yUEIxddvqLc",
      "canal": "Iracy Santos Crochê",
      "duracao": "49:50"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cardigan",
    "titulo": "Cardigan",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "-NQ7pMJOOOo",
      "canal": "Anne Galante - Escola de Artes Manuais",
      "duracao": "19:55"
     },
     {
      "youtube": "wkVZUqqZn4s",
      "canal": "Mari Ribeiro",
      "duracao": "23:24"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/colete",
    "titulo": "Colete",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "osO0rPp4ArY",
      "canal": "ponto a ponto",
      "duracao": "47:05"
     },
     {
      "youtube": "jZxEERCC6CA",
      "canal": "Isa Lovely Crochet",
      "duracao": "44:48"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/poncho",
    "titulo": "Poncho",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "VdNvnzWthrs",
      "canal": "Lorena",
      "duracao": "8:12"
     },
     {
      "youtube": "1n1pfynfH9U",
      "canal": "Fio e Arte",
      "duracao": "18:54"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saia",
    "titulo": "Saia",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "ysdeSOICz20",
      "canal": "Lu Alves",
      "duracao": "31:24"
     },
     {
      "youtube": "rCosTIdGMEw",
      "canal": "gabi",
      "duracao": "12:20"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-adulto",
    "titulo": "Vestido adulto",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "aGEUKzd6vDM",
      "canal": "O Mundo das Arteiras",
      "duracao": "8:09"
     },
     {
      "youtube": "mniJmXt9p78",
      "canal": "Débora Vilarins",
      "duracao": "24:56"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/short",
    "titulo": "Short",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "0JNOmGJ4EwM",
      "canal": "Marcelo Nunes Croche",
      "duracao": "44:44"
     },
     {
      "youtube": "wdKzp-axnbM",
      "canal": "ponto a ponto",
      "duracao": "49:54"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/kimono",
    "titulo": "Kimono",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Xs1M7KiwKWI",
      "canal": "Marcelo Nunes Croche",
      "duracao": "57:09"
     },
     {
      "youtube": "WK9rm76cv18",
      "canal": "Mari Ribeiro",
      "duracao": "9:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/meias",
    "titulo": "Meias",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "uP2jtX7VwKY",
      "canal": "Vanessa Artes Crochê",
      "duracao": "34:48"
     },
     {
      "youtube": "jBFVyyM0BLA",
      "canal": "Cintia Nicolau",
      "duracao": "19:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/luvas-sem-dedos",
    "titulo": "Luvas sem dedos",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "mQS9jwoMbKg",
      "canal": "lilthings",
      "duracao": "55:52"
     },
     {
      "youtube": "4BVQu_BnNGg",
      "canal": "Nanda Crochês",
      "duracao": "23:23"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/xale",
    "titulo": "Xale",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "x1N5feYKBiU",
      "canal": "Marcelo Nunes Croche",
      "duracao": "43:09"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gola",
    "titulo": "Gola",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "tUkCFp0ngVU",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "12:59"
     },
     {
      "youtube": "EE7Ayb4o82A",
      "canal": "Professora Simone Eleotério",
      "duracao": "11:44"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/pantufa",
    "titulo": "Pantufa",
    "materiais": "Lã ou barbante, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "_3h7pvLiPMA",
      "canal": "Mara Crochê",
      "duracao": "26:08"
     },
     {
      "youtube": "Xxd6YTaPiEU",
      "canal": "Trabalhos Manuais da Di",
      "duracao": "8:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/chinelo-customizado",
    "titulo": "Chinelo customizado",
    "materiais": "Chinelo, linha, agulha 2 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "FrAx2dUBc3M",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "10:03"
     },
     {
      "youtube": "WR9D-we8GDQ",
      "canal": "Michelle Duarte Crochê",
      "duracao": "36:10"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/tiara-turbante",
    "titulo": "Tiara turbante",
    "materiais": "Fio de algodão, agulha 3 a 4 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "SYEMRMKTP2U",
      "canal": "Camila Passadori handmade",
      "duracao": "29:58"
     },
     {
      "youtube": "-jZwIg4ui7w",
      "canal": "Ateliê Cris Souza",
      "duracao": "12:03"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-redonda",
    "titulo": "Bolsa redonda",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "foHPgleytyc",
      "canal": "Fios Thata",
      "duracao": "29:18"
     },
     {
      "youtube": "uLMogHiPPXk",
      "canal": "Well Croche",
      "duracao": "36:50"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-tote-sacola",
    "titulo": "Bolsa tote (sacola)",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "F33wxUdyrgA",
      "canal": "Biruta Crochê",
      "duracao": "33:52"
     },
     {
      "youtube": "m6rmAy6e8wI",
      "canal": "Suellen Pontes",
      "duracao": "23:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-moedas",
    "titulo": "Porta-moedas",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "leIS0Zqcrno",
      "canal": "Tata Gardini - Crochê",
      "duracao": "28:21"
     },
     {
      "youtube": "bWrybSaLOTg",
      "canal": "VZ crochê",
      "duracao": "17:58"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/regata",
    "titulo": "Regata",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xo6jyhNoyTU",
      "canal": "Crochê e dicas da Katia",
      "duracao": "9:42"
     },
     {
      "youtube": "J5t-R_4QqFI",
      "canal": "Well Croche",
      "duracao": "35:56"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/sueter-de-croche",
    "titulo": "Suéter de crochê",
    "materiais": "Lã e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4W_a2RWQ_j0",
      "canal": "Vanessa Artes Crochê",
      "duracao": "57:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/top-de-alcinha",
    "titulo": "Top de alcinha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "bfkKtTda6ng",
      "canal": "áurea",
      "duracao": "34:40"
     },
     {
      "youtube": "gmXoSd2WQHA",
      "canal": "Crochê Moda Praia - Jéssica Pinheiro",
      "duracao": "45:46"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/conjunto-de-praia",
    "titulo": "Conjunto de praia",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "OLT0nBS_KJs",
      "canal": "Leticia Berniche - Lê Arts Crochê",
      "duracao": "29:20"
     },
     {
      "youtube": "2yeSESGiLrc",
      "canal": "Aprenda Nó de Crochê",
      "duracao": "32:58"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/laco-de-cabelo",
    "titulo": "Laço de cabelo",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4ZOns8bFSNU",
      "canal": "Tata Gardini - Crochê",
      "duracao": "22:27"
     },
     {
      "youtube": "FDSGitSUtvc",
      "canal": "JNY Crochê",
      "duracao": "12:44"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/presilha-e-piranha-enfeitada",
    "titulo": "Presilha e piranha enfeitada",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "wGQ97UfvUDk",
      "canal": "Rose Castilho Crochê",
      "duracao": "14:31"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/choker",
    "titulo": "Choker",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "K8eGi2oP42Q",
      "canal": "Gabi Rubi",
      "duracao": "16:03"
     },
     {
      "youtube": "On1ikBXPQ8Q",
      "canal": "Croche Ponto a Ponto",
      "duracao": "8:43"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/estojo-escolar",
    "titulo": "Estojo escolar",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "60zuumwgEOE",
      "canal": "Jennyfer Artes Crochê",
      "duracao": "32:07"
     },
     {
      "youtube": "_US9XnblpeI",
      "canal": "Rosalha Xavier",
      "duracao": "21:56"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/polaina-adulto",
    "titulo": "Polaina adulto",
    "materiais": "Lã e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "irYSLDwr-Yg",
      "canal": "Neia Oliveira Crochê",
      "duracao": "13:18"
     },
     {
      "youtube": "vXHwoebmGlE",
      "canal": "Ateliê Cris Souza - Artes em Crochê",
      "duracao": "13:51"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-ombro-tipo-baguete",
    "titulo": "Bolsa de ombro tipo baguete",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "w5PaD-LdHn8",
      "canal": "@feitoamaoporisa",
      "duracao": "50:40"
     },
     {
      "youtube": "pwyk0q6pV6o",
      "canal": "Faz Crochê",
      "duracao": "39:05"
     }
    ]
   }
  ]
 },
 {
  "id": "bebe-e-infantil",
  "nome": "Bebê e infantil",
  "aulas": [
   {
    "id": "bebe-e-infantil/sapatinho-de-bebe",
    "titulo": "Sapatinho de bebê",
    "materiais": "Linha de bebê, agulha 2,5 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "VbMlr0LBUJA",
      "canal": "Croche Bello Estilo Profa Mari",
      "duracao": "16:15"
     },
     {
      "youtube": "p9ikDHdzt58",
      "canal": "Crochê Arte de Amar",
      "duracao": "11:48"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-bebe",
    "titulo": "Touca de bebê",
    "materiais": "Linha de bebê, agulha 3 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Nh3nbA0pxsA",
      "canal": "Nanda Crochês",
      "duracao": "16:54"
     },
     {
      "youtube": "IMAIYevjvZQ",
      "canal": "Lily baby sapatinhos",
      "duracao": "27:22"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/manta-de-bebe",
    "titulo": "Manta de bebê",
    "materiais": "Linha de bebê, agulha 4 a 5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "_OQFcZgntvs",
      "canal": "Nanda Crochês",
      "duracao": "30:46"
     },
     {
      "youtube": "1ZrH1KGjKKI",
      "canal": "Croche Bello Estilo Profa Mari",
      "duracao": "16:56"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/casaquinho-de-bebe",
    "titulo": "Casaquinho de bebê",
    "materiais": "Linha de bebê, agulha 3 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "nMBjHKxNdyQ",
      "canal": "Jackie Fonseca Croche",
      "duracao": "36:51"
     },
     {
      "youtube": "9jtEHEVWh08",
      "canal": "Laura Rosa Crochê e Tricô",
      "duracao": "33:32"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/vestidinho-infantil",
    "titulo": "Vestidinho infantil",
    "materiais": "Linha de algodão, agulha 2,5 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "mrncZFKciLA",
      "canal": "Fio a Fio Crochê",
      "duracao": "57:02"
     },
     {
      "youtube": "ui8R0BUspqg",
      "canal": "JNY Crochê",
      "duracao": "46:57"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/naninha",
    "titulo": "Naninha",
    "materiais": "Linha de algodão, agulha 2 a 3 mm, enchimento",
    "peca": true,
    "videos": [
     {
      "youtube": "HqImMWrH4HE",
      "canal": "Ternurarte Amigurumi",
      "duracao": "37:38"
     },
     {
      "youtube": "Vfp9SCgKaGk",
      "canal": "Círculo Ltda",
      "duracao": "20:38"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/porta-maternidade",
    "titulo": "Porta-maternidade",
    "materiais": "Linha, agulha, letras ou gráfico",
    "peca": true,
    "videos": [
     {
      "youtube": "-KB9cXs5UGA",
      "canal": "Artbelycroche",
      "duracao": "2:39"
     },
     {
      "youtube": "X1O4ligI8CE",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "28:52"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-tenis",
    "titulo": "Sapatinho tênis",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "nYvD1bbZk6k",
      "canal": "Lily baby sapatinhos",
      "duracao": "59:45"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-boneca",
    "titulo": "Sapatinho boneca",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "exZx4b1WJEU",
      "canal": "Cleide Amaral amigurumi",
      "duracao": "11:15"
     },
     {
      "youtube": "PwFTWWp6aQU",
      "canal": "Lily baby sapatinhos",
      "duracao": "38:37"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/macacao-de-bebe",
    "titulo": "Macacão de bebê",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "rFMucMV1wzU",
      "canal": "DENIZE BALUSHA",
      "duracao": "36:49"
     },
     {
      "youtube": "gdb7eg4UWnU",
      "canal": "Professora Simone Eleotério",
      "duracao": "42:41"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/saida-de-maternidade",
    "titulo": "Saída de maternidade",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "cf12xLbQcNo",
      "canal": "Well Croche",
      "duracao": "57:45"
     },
     {
      "youtube": "84C-Y6Vhvcc",
      "canal": "Fios e Agulhas",
      "duracao": "6:30"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/babador",
    "titulo": "Babador",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "ZguI9J28S5Q",
      "canal": "Claudetta Crochet",
      "duracao": "23:23"
     },
     {
      "youtube": "hK_3vL6I6QU",
      "canal": "Suellen Pontes",
      "duracao": "12:02"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/faixa-de-bebe",
    "titulo": "Faixa de bebê",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "qYmJqJxQCxM",
      "canal": "Ateliê Corujices da Fê",
      "duracao": "32:07"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/polaina-de-bebe",
    "titulo": "Polaina de bebê",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Vn-NmLMsz3g",
      "canal": "Priscilla Berghauser Crochê",
      "duracao": "30:44"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/luvinha-de-bebe",
    "titulo": "Luvinha de bebê",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "PmjO9pZxox0",
      "canal": "Nanda Crochês",
      "duracao": "13:46"
     },
     {
      "youtube": "jcRRbatWE4U",
      "canal": "Lily baby sapatinhos",
      "duracao": "21:04"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/mordedor",
    "titulo": "Mordedor",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "SZrWd9bT-FE",
      "canal": "Mih crochet",
      "duracao": "12:27"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/chocalho",
    "titulo": "Chocalho",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "zZPi_mjMnzg",
      "canal": "Ateliê Shirley Borges",
      "duracao": "46:14"
     },
     {
      "youtube": "iv-k28AGuCQ",
      "canal": "Jessica Santos - Mundo do amigurumi",
      "duracao": "38:16"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/mobile",
    "titulo": "Móbile",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "mBEh-RFaJY4",
      "canal": "Círculo Ltda",
      "duracao": "52:18"
     },
     {
      "youtube": "8VZg7x9Ds-I",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "17:03"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/porta-fraldas",
    "titulo": "Porta-fraldas",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "Q3HILx8_S04",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "44:04"
     },
     {
      "youtube": "-TbSslt0a9Q",
      "canal": "Ateliê Talita Shimizu",
      "duracao": "43:04"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/vestido-de-festa-infantil",
    "titulo": "Vestido de festa infantil",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "8xKGVI5Zh28",
      "canal": "Professora Simone Eleotério",
      "duracao": "27:36"
     },
     {
      "youtube": "kUZsnIohvqo",
      "canal": "ANAH KEILA",
      "duracao": "33:28"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/biquini-infantil",
    "titulo": "Biquíni infantil",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "p_nOVLT4NZw",
      "canal": "Crochê amorart - Eleusa",
      "duracao": "23:24"
     },
     {
      "youtube": "KH3M1blNHns",
      "canal": "Diandra Crochê",
      "duracao": "28:35"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/chapeu-infantil",
    "titulo": "Chapéu infantil",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "hzWftcr-Wcw",
      "canal": "Ateliê Cris Souza",
      "duracao": "27:21"
     },
     {
      "youtube": "DJYMsUVTjoM",
      "canal": "Fio e Arte",
      "duracao": "25:01"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/saia-infantil",
    "titulo": "Saia infantil",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "pWwCphRi7Lk",
      "canal": "Cantinho do croché laura",
      "duracao": "19:36"
     },
     {
      "youtube": "DlwEUQDro38",
      "canal": "raquel croche 01",
      "duracao": "23:10"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/colete-infantil",
    "titulo": "Colete infantil",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "zI2RVQasJm0",
      "canal": "Professora Simone Eleotério",
      "duracao": "37:31"
     },
     {
      "youtube": "UUPt05m_7F4",
      "canal": "Handmade by Mih",
      "duracao": "22:00"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/roupa-de-boneca",
    "titulo": "Roupa de boneca",
    "materiais": "Linha de bebê, agulha 2,5 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "8zTu4ggqPiM",
      "canal": "Pink Crochê",
      "duracao": "55:11"
     },
     {
      "youtube": "pc15-vymRF4",
      "canal": "Dona Boneca Crochet",
      "duracao": "29:00"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-bota",
    "titulo": "Sapatinho bota",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "bxuPOLbXGW0",
      "canal": "Crochê Arte de Amar e mais 3",
      "duracao": "13:43"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/prendedor-de-chupeta",
    "titulo": "Prendedor de chupeta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "UWQz62tfIVo",
      "canal": "Jessica Santos - Mundo do amigurumi",
      "duracao": "21:13"
     },
     {
      "youtube": "azyYdYYpk1c",
      "canal": "Ateliê da Jô",
      "duracao": "10:10"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/vestido-de-batizado",
    "titulo": "Vestido de batizado",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ZfL6zH7SFSU",
      "canal": "Dira crochê",
      "duracao": "43:59"
     },
     {
      "youtube": "Y-w4VXgIpaU",
      "canal": "Dayse Arte em crochê",
      "duracao": "1:12:09"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/shortinho-de-bebe",
    "titulo": "Shortinho de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "1kaCExjfqmM",
      "canal": "Croche Bello Estilo Profa Mari",
      "duracao": "13:53"
     },
     {
      "youtube": "btuUC_bwVRc",
      "canal": "Nathália do Vale Crochê",
      "duracao": "35:00"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-ursinho",
    "titulo": "Touca de ursinho",
    "materiais": "Lã e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mPiQO2vekEE",
      "canal": "Mari Oliveira Ateliê",
      "duracao": "5:58"
     },
     {
      "youtube": "pq2mP1s9-Ck",
      "canal": "Rosiani Assis - Croche e Amigurumi",
      "duracao": "36:32"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/manta-de-bebe-de-quadradinhos",
    "titulo": "Manta de bebê de quadradinhos",
    "materiais": "Linhas e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "hGbRaWm_7kQ",
      "canal": "Nanda Crochês",
      "duracao": "56:57"
     },
     {
      "youtube": "tkMOcd5sPoo",
      "canal": "Lillian Crochê & Cursos com Amor",
      "duracao": "40:22"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/fantasia-de-bebe",
    "titulo": "Fantasia de bebê",
    "materiais": "Lã e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "WXXbU4dzWJ4",
      "canal": "Fofuras de Crochê por Léia Ferreira",
      "duracao": "52:18"
     }
    ]
   }
  ]
 },
 {
  "id": "amigurumi",
  "nome": "Amigurumi",
  "aulas": [
   {
    "id": "amigurumi/primeira-bolinha-de-amigurumi",
    "titulo": "Primeira bolinha de amigurumi",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento",
    "peca": false,
    "videos": [
     {
      "youtube": "xzcFsGBRfYI",
      "canal": "Two Bee - Bia Moraes",
      "duracao": "30:07"
     },
     {
      "youtube": "ciiyZVUF38c",
      "canal": "Dona Maria Crocheteira",
      "duracao": "22:24"
     }
    ]
   },
   {
    "id": "amigurumi/colocar-olhos-de-seguranca",
    "titulo": "Colocar olhos de segurança",
    "materiais": "Olhos de segurança",
    "peca": false,
    "videos": [
     {
      "youtube": "SV1TNa4lmt4",
      "canal": "Ateliê MariaRê",
      "duracao": "2:29"
     },
     {
      "youtube": "vtADOj7o0r4",
      "canal": "Crochetando com a Mi",
      "duracao": "5:45"
     }
    ]
   },
   {
    "id": "amigurumi/costurar-as-partes",
    "titulo": "Costurar as partes",
    "materiais": "Agulha de tapeçaria",
    "peca": false,
    "videos": [
     {
      "youtube": "nJID7p5tHVk",
      "canal": "Deisi Cardoso",
      "duracao": "12:33"
     },
     {
      "youtube": "kwNU3tyg5-8",
      "canal": "Lamuca Ateliê",
      "duracao": "14:13"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-amigurumi",
    "titulo": "Chaveiro de amigurumi",
    "materiais": "Linha de amigurumi, argola de chaveiro",
    "peca": true,
    "videos": [
     {
      "youtube": "Kp3M-ORBpZU",
      "canal": "Meu crochê ponto a ponto",
      "duracao": "16:03"
     },
     {
      "youtube": "ZaZ2OCyjYKI",
      "canal": "Ateliê Flávia Alessandra",
      "duracao": "18:04"
     }
    ]
   },
   {
    "id": "amigurumi/ursinho",
    "titulo": "Ursinho",
    "materiais": "Linha de amigurumi, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "WJRY-ybj3k0",
      "canal": "Ternurarte Amigurumi",
      "duracao": "53:57"
     },
     {
      "youtube": "dNa3hHf-xYw",
      "canal": "Amigurumi - Fernanda tutubi",
      "duracao": "35:40"
     }
    ]
   },
   {
    "id": "amigurumi/coelhinho",
    "titulo": "Coelhinho",
    "materiais": "Linha de amigurumi, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UMvPKQH97aU",
      "canal": "Cláudia Stolf",
      "duracao": "57:48"
     },
     {
      "youtube": "deaNrKkGFyI",
      "canal": "Ma crochês",
      "duracao": "52:51"
     }
    ]
   },
   {
    "id": "amigurumi/polvo",
    "titulo": "Polvo",
    "materiais": "Linha de amigurumi, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "5YCIXt8LJbg",
      "canal": "Rosiani Assis - Croche e Amigurumi",
      "duracao": "37:59"
     },
     {
      "youtube": "8FYcwUjNO4U",
      "canal": "Lamuca Ateliê",
      "duracao": "24:49"
     }
    ]
   },
   {
    "id": "amigurumi/boneca",
    "titulo": "Boneca",
    "materiais": "Linha de amigurumi, enchimento",
    "peca": true,
    "videos": [
     {
      "youtube": "wWdpH_J2DuM",
      "canal": "Crochetando com a Mi",
      "duracao": "55:06"
     },
     {
      "youtube": "tnbTH57TgaI",
      "canal": "Feito a Mão Por Mari Trevisan",
      "duracao": "45:44"
     }
    ]
   },
   {
    "id": "amigurumi/gatinho",
    "titulo": "Gatinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "2pvMReuPgOc",
      "canal": "silva artes crochê",
      "duracao": "14:10"
     },
     {
      "youtube": "8A1ew2iEGU8",
      "canal": "VAL CROCHÊ COM BARBANTE",
      "duracao": "8:54"
     }
    ]
   },
   {
    "id": "amigurumi/cachorrinho",
    "titulo": "Cachorrinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UJgZHi2sKMk",
      "canal": "Glê Negri",
      "duracao": "33:07"
     },
     {
      "youtube": "CXxSyGY9ArI",
      "canal": "CROCHÊ G.M",
      "duracao": "25:51"
     }
    ]
   },
   {
    "id": "amigurumi/unicornio",
    "titulo": "Unicórnio",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "MupY-sXhv_I",
      "canal": "Raquel Ramos",
      "duracao": "44:30"
     },
     {
      "youtube": "3ymPHWK3b1A",
      "canal": "Tiago Amigurumi",
      "duracao": "46:24"
     }
    ]
   },
   {
    "id": "amigurumi/elefante",
    "titulo": "Elefante",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_TEw35T8msY",
      "canal": "CANAL CROCHET",
      "duracao": "33:10"
     },
     {
      "youtube": "30Sc14Eb-5Y",
      "canal": "Glê Negri",
      "duracao": "49:38"
     }
    ]
   },
   {
    "id": "amigurumi/girafa",
    "titulo": "Girafa",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "zfPSb0qzxE4",
      "canal": "Anny Servelin",
      "duracao": "17:20"
     },
     {
      "youtube": "rG-U7X6x8v0",
      "canal": "CROCHÊ G.M",
      "duracao": "37:25"
     }
    ]
   },
   {
    "id": "amigurumi/leao",
    "titulo": "Leão",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "57xapX7i1NQ",
      "canal": "Tiago Amigurumi",
      "duracao": "51:34"
     },
     {
      "youtube": "GWNHpx86lew",
      "canal": "Ateliê Shirley Borges",
      "duracao": "58:32"
     }
    ]
   },
   {
    "id": "amigurumi/pinguim",
    "titulo": "Pinguim",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "OEaKSTu_mu8",
      "canal": "CROCHÊ G.M",
      "duracao": "19:09"
     }
    ]
   },
   {
    "id": "amigurumi/coruja",
    "titulo": "Coruja",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "VdbBRb_z5TY",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "43:26"
     },
     {
      "youtube": "wZ1aI-ASK90",
      "canal": "Roger Crochê 2",
      "duracao": "50:15"
     }
    ]
   },
   {
    "id": "amigurumi/baleia",
    "titulo": "Baleia",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "eiGeUZyF4sY",
      "canal": "Lilian Mantovani - Criative-se!",
      "duracao": "26:10"
     }
    ]
   },
   {
    "id": "amigurumi/abelha",
    "titulo": "Abelha",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "y5gWbPPnwJM",
      "canal": "ART DA THA",
      "duracao": "42:40"
     }
    ]
   },
   {
    "id": "amigurumi/joaninha",
    "titulo": "Joaninha",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "wbRsnheNVJc",
      "canal": "Lamuca Ateliê",
      "duracao": "22:50"
     }
    ]
   },
   {
    "id": "amigurumi/peixinho",
    "titulo": "Peixinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "p1uBW472Igc",
      "canal": "mineirinha do crochê",
      "duracao": "18:39"
     },
     {
      "youtube": "FTT3hfnTfKw",
      "canal": "Marileni Crochê e Manualidades",
      "duracao": "10:47"
     }
    ]
   },
   {
    "id": "amigurumi/sapo",
    "titulo": "Sapo",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "zW1YKcLGPVM",
      "canal": "Diva Crochetaria",
      "duracao": "18:23"
     },
     {
      "youtube": "AQ8NR6rJ7xY",
      "canal": "valdenete crochê artes e reciclagem",
      "duracao": "20:36"
     }
    ]
   },
   {
    "id": "amigurumi/raposa",
    "titulo": "Raposa",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UbEVHcMG5Gc",
      "canal": "Tiago Amigurumi",
      "duracao": "56:12"
     },
     {
      "youtube": "y2m5UDrWBWI",
      "canal": "Priti Crochê",
      "duracao": "40:15"
     }
    ]
   },
   {
    "id": "amigurumi/macaco",
    "titulo": "Macaco",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "qowg1rUUZLE",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "37:12"
     },
     {
      "youtube": "DWqCWALOgMk",
      "canal": "CROCHÊ G.M",
      "duracao": "30:41"
     }
    ]
   },
   {
    "id": "amigurumi/ovelha",
    "titulo": "Ovelha",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "qh7RR3DZC-E",
      "canal": "Well Croche",
      "duracao": "57:52"
     },
     {
      "youtube": "F29s0bZybnQ",
      "canal": "Glê Negri",
      "duracao": "31:44"
     }
    ]
   },
   {
    "id": "amigurumi/porquinho",
    "titulo": "Porquinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "VzvmJi2h4mE",
      "canal": "Luaji Crochê",
      "duracao": "21:21"
     }
    ]
   },
   {
    "id": "amigurumi/vaquinha",
    "titulo": "Vaquinha",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "vxKpZx0VrCc",
      "canal": "Luaji Crochê",
      "duracao": "26:06"
     }
    ]
   },
   {
    "id": "amigurumi/galinha",
    "titulo": "Galinha",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "XHHEaMOsDWU",
      "canal": "Ateliê Alcicleide crochê",
      "duracao": "36:52"
     },
     {
      "youtube": "frsFeyIJxEo",
      "canal": "silva artes crochê",
      "duracao": "42:48"
     }
    ]
   },
   {
    "id": "amigurumi/pintinho",
    "titulo": "Pintinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "EuOtPEUjEzY",
      "canal": "Diva Crochetaria",
      "duracao": "33:39"
     },
     {
      "youtube": "4h18v5s3tCU",
      "canal": "Ma crochês",
      "duracao": "34:51"
     }
    ]
   },
   {
    "id": "amigurumi/frutinhas",
    "titulo": "Frutinhas",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "9I_k3pSiT-8",
      "canal": "Crochê e Amigurumi - Aline Martins",
      "duracao": "22:00"
     },
     {
      "youtube": "0jXO4_pQ70A",
      "canal": "Amanita crochet",
      "duracao": "13:27"
     }
    ]
   },
   {
    "id": "amigurumi/cacto",
    "titulo": "Cacto",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "hJETSaIVhUY",
      "canal": "Eduarda Brelaz",
      "duracao": "23:55"
     },
     {
      "youtube": "3d0EfsRE6Xs",
      "canal": "Dona Maria Crocheteira",
      "duracao": "51:51"
     }
    ]
   },
   {
    "id": "amigurumi/comidinhas",
    "titulo": "Comidinhas",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ZQXxcMelZhw",
      "canal": "Patricia Fatureto",
      "duracao": "25:12"
     }
    ]
   },
   {
    "id": "amigurumi/boneco-de-neve",
    "titulo": "Boneco de neve",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "SPqFDztLUZ8",
      "canal": "Fava de Baunilha",
      "duracao": "36:26"
     },
     {
      "youtube": "p7IjDU7cl8k",
      "canal": "Amor em Crochê by Deb",
      "duracao": "36:26"
     }
    ]
   },
   {
    "id": "amigurumi/papai-noel",
    "titulo": "Papai Noel",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "LsAfBOv2Ics",
      "canal": "Rosalha Xavier",
      "duracao": "16:26"
     },
     {
      "youtube": "2Ltt3G_e5Qs",
      "canal": "kelly croche",
      "duracao": "24:01"
     }
    ]
   },
   {
    "id": "amigurumi/anjinho",
    "titulo": "Anjinho",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "znU3j5TyyZc",
      "canal": "ART DA THA",
      "duracao": "23:57"
     },
     {
      "youtube": "r8pSPUepJis",
      "canal": "Deisi Cardoso",
      "duracao": "35:03"
     }
    ]
   },
   {
    "id": "amigurumi/presepio",
    "titulo": "Presépio",
    "materiais": "Linha de amigurumi, agulha 2 a 2,5 mm, enchimento, olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "FYIDjayUAzw",
      "canal": "Tiago Amigurumi",
      "duracao": "38:12"
     },
     {
      "youtube": "PWkNB98YRq8",
      "canal": "Ariela Mais Crochê",
      "duracao": "50:06"
     }
    ]
   },
   {
    "id": "amigurumi/golfinho",
    "titulo": "Golfinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "g3NyVSgaWVA",
      "canal": "Bruna Yamagami",
      "duracao": "32:15"
     },
     {
      "youtube": "1crnG0raNPI",
      "canal": "Ateliê Roberta Artes",
      "duracao": "29:59"
     }
    ]
   },
   {
    "id": "amigurumi/tubarao",
    "titulo": "Tubarão",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_l4efqy2Lu4",
      "canal": "ART DA THA",
      "duracao": "26:12"
     },
     {
      "youtube": "DDslKWKCIM0",
      "canal": "Crochê da Nilva",
      "duracao": "27:37"
     }
    ]
   },
   {
    "id": "amigurumi/cavalo",
    "titulo": "Cavalo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "HTbmocQMrAM",
      "canal": "Carli'art Crochê 🧶",
      "duracao": "36:42"
     },
     {
      "youtube": "48pXcXyb_P4",
      "canal": "anapinheiro.croche",
      "duracao": "1:08:09"
     }
    ]
   },
   {
    "id": "amigurumi/tigre",
    "titulo": "Tigre",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "j_bV-Cw_RBk",
      "canal": "Tiago Amigurumi",
      "duracao": "57:44"
     }
    ]
   },
   {
    "id": "amigurumi/coala",
    "titulo": "Coala",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "IF1b3Fv5Ju8",
      "canal": "Two Bee - Bia Moraes",
      "duracao": "37:23"
     },
     {
      "youtube": "J210zQnUbF8",
      "canal": "Tia Beth Crochês",
      "duracao": "1:04:33"
     }
    ]
   },
   {
    "id": "amigurumi/bicho-preguica",
    "titulo": "Bicho-preguiça",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "5_9pnG1FqfE",
      "canal": "zhaia croche",
      "duracao": "25:02"
     },
     {
      "youtube": "I0aBLdXSM_o",
      "canal": "Lamuca Ateliê",
      "duracao": "25:51"
     }
    ]
   },
   {
    "id": "amigurumi/ourico",
    "titulo": "Ouriço",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "jN84kNdvnWU",
      "canal": "ART DA THA",
      "duracao": "20:56"
     }
    ]
   },
   {
    "id": "amigurumi/borboleta",
    "titulo": "Borboleta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "PVn2LZNX_lA",
      "canal": "Vanessa Marcondes",
      "duracao": "18:34"
     },
     {
      "youtube": "Y5dRvE1IcCY",
      "canal": "mineirinha do crochê",
      "duracao": "12:48"
     }
    ]
   },
   {
    "id": "amigurumi/flamingo",
    "titulo": "Flamingo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "Bg2udlRkYL8",
      "canal": "Ateliê da Vik",
      "duracao": "25:01"
     }
    ]
   },
   {
    "id": "amigurumi/tartaruga",
    "titulo": "Tartaruga",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "b4gFyKlAzcU",
      "canal": "Meg crochê",
      "duracao": "46:23"
     },
     {
      "youtube": "6LgiUJY83m4",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "37:39"
     }
    ]
   },
   {
    "id": "amigurumi/cobrinha",
    "titulo": "Cobrinha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "0MbNdbCWUGA",
      "canal": "PETS REALISTAS DA JU",
      "duracao": "22:49"
     }
    ]
   },
   {
    "id": "amigurumi/sereia",
    "titulo": "Sereia",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "t7gZctQv2B0",
      "canal": "Feito a Mão Por Mari Trevisan",
      "duracao": "34:08"
     },
     {
      "youtube": "XKqXC-N5HB0",
      "canal": "FofurAmi's",
      "duracao": "48:04"
     }
    ]
   },
   {
    "id": "amigurumi/arco-iris",
    "titulo": "Arco-íris",
    "materiais": "Linhas coloridas, agulha e enchimento",
    "peca": true,
    "videos": [
     {
      "youtube": "NHmR2P1jg84",
      "canal": "Dazz Crochê",
      "duracao": "20:36"
     },
     {
      "youtube": "adU7BznFzOM",
      "canal": "Isa Cria",
      "duracao": "22:23"
     }
    ]
   },
   {
    "id": "amigurumi/nuvem",
    "titulo": "Nuvem",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_KCFKQAdAW8",
      "canal": "Dona Maria Crocheteira",
      "duracao": "38:02"
     },
     {
      "youtube": "tCUcnD-Htz0",
      "canal": "Preta Lotti",
      "duracao": "28:13"
     }
    ]
   },
   {
    "id": "amigurumi/abacate",
    "titulo": "Abacate",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UbkhgzStGvA",
      "canal": "Linha Moderna",
      "duracao": "34:34"
     }
    ]
   },
   {
    "id": "amigurumi/cogumelo",
    "titulo": "Cogumelo",
    "materiais": "Linha, agulha e enchimento",
    "peca": true,
    "videos": [
     {
      "youtube": "KkhLEDYBhd8",
      "canal": "Lilian Mantovani - Criative-se!",
      "duracao": "21:24"
     },
     {
      "youtube": "P8d2ZiF6dds",
      "canal": "Arte Anna",
      "duracao": "19:51"
     }
    ]
   },
   {
    "id": "amigurumi/dinossauro",
    "titulo": "Dinossauro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "o3XE7Lg_zys",
      "canal": "Tiago Amigurumi",
      "duracao": "1:03:48"
     }
    ]
   },
   {
    "id": "amigurumi/panda",
    "titulo": "Panda",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ANEzRYPaNUU",
      "canal": "Pamela Barbosa Amigurumi",
      "duracao": "42:33"
     }
    ]
   },
   {
    "id": "amigurumi/rato",
    "titulo": "Rato",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "5eg_oSaDnE4",
      "canal": "Diva Crochetaria",
      "duracao": "25:38"
     },
     {
      "youtube": "G2gRChjAPd0",
      "canal": "Márcia Souza Crochê",
      "duracao": "42:17"
     }
    ]
   },
   {
    "id": "amigurumi/hipopotamo",
    "titulo": "Hipopótamo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "MXyRwf5Ue7o",
      "canal": "Tiago Amigurumi",
      "duracao": "40:14"
     },
     {
      "youtube": "OO3clLPaFOI",
      "canal": "Rozangela Mendes Crochê",
      "duracao": "46:11"
     }
    ]
   }
  ]
 },
 {
  "id": "datas-especiais",
  "nome": "Datas especiais",
  "aulas": [
   {
    "id": "datas-especiais/arvore-de-natal",
    "titulo": "Árvore de Natal",
    "materiais": "Linha verde, agulha 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "SVd98PFs9_c",
      "canal": "Ateliê Samila crochê",
      "duracao": "24:56"
     },
     {
      "youtube": "3md6HLFf6Lg",
      "canal": "Encantada Crochetaria",
      "duracao": "21:21"
     }
    ]
   },
   {
    "id": "datas-especiais/guirlanda-de-natal",
    "titulo": "Guirlanda de Natal",
    "materiais": "Linha, agulha, aro",
    "peca": true,
    "videos": [
     {
      "youtube": "KFjImQK0_d8",
      "canal": "Valdenete crochê artes e reciclagem",
      "duracao": "13:11"
     },
     {
      "youtube": "EMofOXVnufY",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "40:13"
     }
    ]
   },
   {
    "id": "datas-especiais/enfeites-de-natal",
    "titulo": "Enfeites de Natal",
    "materiais": "Linhas coloridas, agulha 2 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "5yT2dzLl9n8",
      "canal": "Francinilda Crochê",
      "duracao": "15:26"
     },
     {
      "youtube": "FOKLmqFyYp8",
      "canal": "Glória Ferreira",
      "duracao": "17:54"
     }
    ]
   },
   {
    "id": "datas-especiais/cesta-de-pascoa",
    "titulo": "Cesta de Páscoa",
    "materiais": "Barbante, agulha 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "BCMewkw81RM",
      "canal": "Lany Artes Crochê",
      "duracao": "28:45"
     },
     {
      "youtube": "ZPLwUZiXokE",
      "canal": "Ju quem fez",
      "duracao": "45:06"
     }
    ]
   },
   {
    "id": "datas-especiais/flor-de-croche",
    "titulo": "Flor de crochê",
    "materiais": "Linha, agulha 2 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "73Hb9USsJfI",
      "canal": "Crochê da NANDA",
      "duracao": "6:54"
     },
     {
      "youtube": "zr03XWmcvqs",
      "canal": "Franci Klein Crochê",
      "duracao": "6:59"
     }
    ]
   },
   {
    "id": "datas-especiais/coracao-de-croche",
    "titulo": "Coração de crochê",
    "materiais": "Linha, agulha 2 a 3 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "6-KwslebYIU",
      "canal": "Naty Neves Ateliê - Crochê",
      "duracao": "14:49"
     },
     {
      "youtube": "qS0fEv2LfYc",
      "canal": "mineirinha do crochê",
      "duracao": "8:43"
     }
    ]
   },
   {
    "id": "datas-especiais/estrela-de-natal",
    "titulo": "Estrela de Natal",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "KnT0JU5gLT4",
      "canal": "Rosalha Xavier",
      "duracao": "11:11"
     },
     {
      "youtube": "vQCB4rNMgAY",
      "canal": "Luciane Mareth",
      "duracao": "15:03"
     }
    ]
   },
   {
    "id": "datas-especiais/sousplat-de-natal",
    "titulo": "Sousplat de Natal",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "npzpFf99QjU",
      "canal": "Crochê da Alessandra",
      "duracao": "41:18"
     },
     {
      "youtube": "hTjwKsc2qLs",
      "canal": "Nortere Artesanato",
      "duracao": "42:22"
     }
    ]
   },
   {
    "id": "datas-especiais/rena",
    "titulo": "Rena",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "_5fiQuE6_Ag",
      "canal": "Tiago Amigurumi",
      "duracao": "35:36"
     },
     {
      "youtube": "9CLxjekiVm4",
      "canal": "Roh Artesanatos",
      "duracao": "35:27"
     }
    ]
   },
   {
    "id": "datas-especiais/anjo-de-natal",
    "titulo": "Anjo de Natal",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "mUBxzcPGvfk",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "33:00"
     }
    ]
   },
   {
    "id": "datas-especiais/ovo-de-pascoa",
    "titulo": "Ovo de Páscoa",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "SZUEp7TWjCQ",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "31:06"
     },
     {
      "youtube": "VLUb1kiH23g",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "36:12"
     }
    ]
   },
   {
    "id": "datas-especiais/coelho-porta-bombom",
    "titulo": "Coelho porta-bombom",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "HRBXs9a81TU",
      "canal": "Marciana Arteira",
      "duracao": "19:02"
     },
     {
      "youtube": "2bXb_fx6fx8",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "21:08"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-dia-das-maes",
    "titulo": "Lembrancinha Dia das Mães",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "4-l2SghYDTo",
      "canal": "silva artes crochê",
      "duracao": "30:50"
     },
     {
      "youtube": "tNertRECHNo",
      "canal": "Feito a mão por Dai",
      "duracao": "25:42"
     }
    ]
   },
   {
    "id": "datas-especiais/dia-dos-namorados",
    "titulo": "Dia dos Namorados",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "wasZKyrhxes",
      "canal": "PitchulaCroche",
      "duracao": "44:18"
     },
     {
      "youtube": "6v_wd0mThvI",
      "canal": "Crochê da GLAU",
      "duracao": "29:15"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-maternidade",
    "titulo": "Lembrancinha de maternidade",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "ahIjna9IXWU",
      "canal": "Well Croche",
      "duracao": "15:25"
     },
     {
      "youtube": "Gi9qL_uU5VI",
      "canal": "Professor Neddy Ghusmam",
      "duracao": "20:41"
     }
    ]
   },
   {
    "id": "datas-especiais/festa-junina",
    "titulo": "Festa junina",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "FjeO27zNq5w",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "8:46"
     },
     {
      "youtube": "OimaxCcGlVk",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "11:19"
     }
    ]
   },
   {
    "id": "datas-especiais/abobora-de-halloween",
    "titulo": "Abóbora de Halloween",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "QY-8jFPWcXk",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "28:24"
     },
     {
      "youtube": "7iTQGXMa9Mk",
      "canal": "Divine Crochets",
      "duracao": "39:57"
     }
    ]
   },
   {
    "id": "datas-especiais/marcador-de-pagina",
    "titulo": "Marcador de página",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "WgWZsWp7lZ0",
      "canal": "Edinéia Sinatra Artesanatos",
      "duracao": "20:57"
     },
     {
      "youtube": "JgV9vwishog",
      "canal": "Bruna Gentile",
      "duracao": "22:45"
     }
    ]
   },
   {
    "id": "datas-especiais/chaveiro-lembrancinha",
    "titulo": "Chaveiro lembrancinha",
    "materiais": "Linhas coloridas, agulha 2 a 3,5 mm",
    "peca": true,
    "videos": [
     {
      "youtube": "LqZmutJ8w10",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "16:48"
     },
     {
      "youtube": "zciRwOzqcCM",
      "canal": "Renata Chaves Artes",
      "duracao": "36:59"
     }
    ]
   },
   {
    "id": "datas-especiais/gorro-de-papai-noel",
    "titulo": "Gorro de Papai Noel",
    "materiais": "Linha vermelha e branca, agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "fjwn2wLSCm8",
      "canal": "Suellen Pontes",
      "duracao": "34:40"
     },
     {
      "youtube": "GcFkkDJt0g8",
      "canal": "Laura Gonçalves | Crochê",
      "duracao": "34:20"
     }
    ]
   },
   {
    "id": "datas-especiais/porta-talher-natalino",
    "titulo": "Porta-talher natalino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Hp0perWhX2Y",
      "canal": "Nanda Crochês",
      "duracao": "25:11"
     },
     {
      "youtube": "XcTpvDd8lRE",
      "canal": "Amor em Crochê",
      "duracao": "23:27"
     }
    ]
   },
   {
    "id": "datas-especiais/cenoura-de-pascoa",
    "titulo": "Cenoura de Páscoa",
    "materiais": "Linha laranja e verde, agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "a9Txq8bRtEw",
      "canal": "Arte Anna",
      "duracao": "14:55"
     },
     {
      "youtube": "VFncUyPXaU4",
      "canal": "Franci Klein Crochê",
      "duracao": "5:44"
     }
    ]
   },
   {
    "id": "datas-especiais/laco-outubro-rosa",
    "titulo": "Laço Outubro Rosa",
    "materiais": "Linha rosa e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uTsP_nmqwUI",
      "canal": "Agnes Lakkas",
      "duracao": "7:46"
     },
     {
      "youtube": "fzFHIKK3qKM",
      "canal": "Novelo Rosa",
      "duracao": "8:33"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-dia-dos-pais",
    "titulo": "Lembrancinha de Dia dos Pais",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "XUMJjluaafo",
      "canal": "Pittys Arts",
      "duracao": "18:28"
     },
     {
      "youtube": "xkiN8kujDSs",
      "canal": "Andreia Paula Crochê",
      "duracao": "24:17"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-aniversario",
    "titulo": "Lembrancinha de aniversário",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_swKk7vGXb0",
      "canal": "Bem Tramado",
      "duracao": "29:18"
     },
     {
      "youtube": "WUVZRuI-SMc",
      "canal": "Deisi Cardoso",
      "duracao": "20:34"
     }
    ]
   },
   {
    "id": "datas-especiais/bota-de-natal",
    "titulo": "Bota de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "rpu3PhX13kI",
      "canal": "Nanda Crochês",
      "duracao": "33:07"
     },
     {
      "youtube": "XdsElyYTCE4",
      "canal": "Edi Art Crochê",
      "duracao": "40:42"
     }
    ]
   },
   {
    "id": "datas-especiais/bola-de-natal",
    "titulo": "Bola de Natal",
    "materiais": "Linha, agulha e bola",
    "peca": true,
    "videos": [
     {
      "youtube": "f5ytXlLO_AU",
      "canal": "Camila Passadori handmade",
      "duracao": "38:44"
     },
     {
      "youtube": "AJnFjGZOB_o",
      "canal": "Tia Graça - Arte aos 4 Ventos",
      "duracao": "25:15"
     }
    ]
   },
   {
    "id": "datas-especiais/caixinha-de-pascoa",
    "titulo": "Caixinha de Páscoa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "diJp9R1lmio",
      "canal": "Mimos da Jô Ateliê",
      "duracao": "24:35"
     },
     {
      "youtube": "L8iurk521F8",
      "canal": "Siane Arte em crochê",
      "duracao": "26:04"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-batizado",
    "titulo": "Lembrancinha de batizado",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mlC15G6BNMc",
      "canal": "Naty Neves Ateliê - Crochê",
      "duracao": "23:33"
     },
     {
      "youtube": "JAdQc4WpRM8",
      "canal": "A Crocheterapia - Angela Biazim",
      "duracao": "9:21"
     }
    ]
   }
  ]
 },
 {
  "id": "transformar-em-renda",
  "nome": "Transformar em renda",
  "aulas": [
   {
    "id": "transformar-em-renda/fotografar-as-pecas-com-o-celular",
    "titulo": "Fotografar as peças com o celular",
    "materiais": "Celular, luz da janela",
    "peca": false,
    "videos": [
     {
      "youtube": "zwwM3IT9Ekw",
      "canal": "Kauana Santos crochê",
      "duracao": "24:25"
     },
     {
      "youtube": "pyW-ns-Rp7E",
      "canal": "Letícia Garbelini Crochê",
      "duracao": "16:34"
     }
    ]
   },
   {
    "id": "transformar-em-renda/quanto-cobrar",
    "titulo": "Quanto cobrar",
    "materiais": "Papel e caneta",
    "peca": false,
    "videos": [
     {
      "youtube": "I7CJriiiA3o",
      "canal": "Blessing Crochês",
      "duracao": "10:19"
     },
     {
      "youtube": "2xHmfQubzkw",
      "canal": "Fio Moderno Crochê",
      "duracao": "10:12"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-no-instagram",
    "titulo": "Vender no Instagram",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "beXqonru-8I",
      "canal": "Lucélia Silva Artes",
      "duracao": "22:24"
     },
     {
      "youtube": "VAaA4745mnY",
      "canal": "Sonia Dalva Art's",
      "duracao": "8:55"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-no-whatsapp",
    "titulo": "Vender no WhatsApp",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "FEl2zlFYr0o",
      "canal": "Sonia Dalva Art's",
      "duracao": "8:58"
     },
     {
      "youtube": "qTerYkrH7C4",
      "canal": "Artes da Isa Crochê",
      "duracao": "4:39"
     }
    ]
   },
   {
    "id": "transformar-em-renda/embalagem-bonita",
    "titulo": "Embalagem bonita",
    "materiais": "Papel, fita, etiquetas",
    "peca": false,
    "videos": [
     {
      "youtube": "sDMHdd3cASI",
      "canal": "Kauana Santos crochê",
      "duracao": "28:49"
     },
     {
      "youtube": "-gR04ORgo0Q",
      "canal": "Suellen Pontes",
      "duracao": "13:31"
     }
    ]
   },
   {
    "id": "transformar-em-renda/pecas-que-mais-vendem",
    "titulo": "Peças que mais vendem",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "V_INdTlRMoY",
      "canal": "Criativizei",
      "duracao": "6:02"
     },
     {
      "youtube": "hC9eFDx1B40",
      "canal": "by Sah Gomez",
      "duracao": "23:28"
     }
    ]
   },
   {
    "id": "transformar-em-renda/cuidar-e-lavar-as-pecas",
    "titulo": "Cuidar e lavar as peças",
    "materiais": "Sabão neutro, toalha",
    "peca": false,
    "videos": [
     {
      "youtube": "lsMzVTs8zxA",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "4:59"
     },
     {
      "youtube": "1x2weANKCKs",
      "canal": "Ateliê crochê Juliana",
      "duracao": "5:11"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-em-feiras",
    "titulo": "Vender em feiras",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "2awpRgKwbXs",
      "canal": "Ju quem fez",
      "duracao": "19:15"
     },
     {
      "youtube": "DV-jb_7Is_0",
      "canal": "Gabi Ateliê Handmade",
      "duracao": "28:22"
     }
    ]
   },
   {
    "id": "transformar-em-renda/receber-encomendas",
    "titulo": "Receber encomendas",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "yvY6g4oEB28",
      "canal": "Sara Crochê",
      "duracao": "27:33"
     },
     {
      "youtube": "3g_P2bwSPDw",
      "canal": "Vireicrocheteira - Vivian",
      "duracao": "7:57"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-na-shopee-e-elo7",
    "titulo": "Vender na Shopee e Elo7",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "j2JLRG3WofI",
      "canal": "Lucélia Silva Artes",
      "duracao": "19:55"
     },
     {
      "youtube": "qkND3cqq_-s",
      "canal": "Sara Crochê",
      "duracao": "19:22"
     }
    ]
   },
   {
    "id": "transformar-em-renda/montar-catalogo",
    "titulo": "Montar catálogo",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "3WOJ365qC-E",
      "canal": "Vitoria Arduin",
      "duracao": "18:25"
     },
     {
      "youtube": "J-E2Arkv-Wg",
      "canal": "Jennyfer Artes Crochê",
      "duracao": "21:30"
     }
    ]
   },
   {
    "id": "transformar-em-renda/fundo-para-foto-do-produto",
    "titulo": "Fundo para foto do produto",
    "materiais": "Celular, papel ou tecido de fundo",
    "peca": false,
    "videos": [
     {
      "youtube": "kJHcxapnCKM",
      "canal": "Amis Crochê",
      "duracao": "6:23"
     },
     {
      "youtube": "SZvpV_91zDA",
      "canal": "Tramê Crochê Moderno",
      "duracao": "23:27"
     }
    ]
   },
   {
    "id": "transformar-em-renda/organizar-o-atelie",
    "titulo": "Organizar o ateliê",
    "materiais": "Caixas e etiquetas",
    "peca": false,
    "videos": [
     {
      "youtube": "eG5xsbrIGAE",
      "canal": "Ateliê Bia Crochê",
      "duracao": "18:58"
     },
     {
      "youtube": "GjgShpz4STE",
      "canal": "Arte da Bê Ateliê",
      "duracao": "10:23"
     }
    ]
   },
   {
    "id": "transformar-em-renda/kit-de-lembrancinhas-para-vender",
    "titulo": "Kit de lembrancinhas para vender",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "lz3XnjhkkRk",
      "canal": "Dea crochês",
      "duracao": "14:56"
     },
     {
      "youtube": "PfxxT6LF90I",
      "canal": "Everson Marques crochê",
      "duracao": "23:06"
     }
    ]
   },
   {
    "id": "transformar-em-renda/quanto-ganha-uma-crocheteira",
    "titulo": "Quanto ganha uma crocheteira",
    "materiais": "Celular",
    "peca": false,
    "videos": [
     {
      "youtube": "Q_SlUSEBCT0",
      "canal": "by Sah Gomez",
      "duracao": "17:05"
     },
     {
      "youtube": "v8XUFGuD1Os",
      "canal": "Vanessa Artes Crochê",
      "duracao": "25:17"
     }
    ]
   },
   {
    "id": "transformar-em-renda/etiqueta-e-tag-da-marca",
    "titulo": "Etiqueta e tag da marca",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "tW1deR1B13M",
      "canal": "Alê Amaral",
      "duracao": "12:28"
     },
     {
      "youtube": "sD4DF-rJfg0",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "6:27"
     }
    ]
   },
   {
    "id": "transformar-em-renda/calcular-gasto-de-linha",
    "titulo": "Calcular gasto de linha",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "A_PhOIcJO-k",
      "canal": "Juliana Lepinsk Consultoria de Fios",
      "duracao": "14:15"
     },
     {
      "youtube": "QYhVK8T0GkA",
      "canal": "Vana Crochet",
      "duracao": "2:04"
     }
    ]
   },
   {
    "id": "transformar-em-renda/enviar-pelos-correios",
    "titulo": "Enviar pelos Correios",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "tBhjA2vZVTA",
      "canal": "Jennyfer Artes Crochê",
      "duracao": "21:08"
     },
     {
      "youtube": "Xuvzc0HkJmo",
      "canal": "Sara Crochê",
      "duracao": "21:56"
     }
    ]
   },
   {
    "id": "transformar-em-renda/produzir-mais-rapido",
    "titulo": "Produzir mais rápido",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ZOnu2ahVz_k",
      "canal": "NaMaria Ferreira",
      "duracao": "7:38"
     },
     {
      "youtube": "sWu-khQM0uo",
      "canal": "Anne Galante - Escola de Artes Manuais",
      "duracao": "9:34"
     }
    ]
   },
   {
    "id": "transformar-em-renda/pecas-para-vender-no-verao",
    "titulo": "Peças para vender no verão",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "T9sVFc6BRjg",
      "canal": "by Sah Gomez",
      "duracao": "11:07"
     },
     {
      "youtube": "la5BjyWUPdg",
      "canal": "Sou Lari Cristina",
      "duracao": "17:46"
     }
    ]
   },
   {
    "id": "transformar-em-renda/abrir-sua-loja-de-croche",
    "titulo": "Abrir sua loja de crochê",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "vN6Fv0O5xis",
      "canal": "Grazielle Pereira - Renda digital",
      "duracao": "22:00"
     },
     {
      "youtube": "4g769hYzj8Y",
      "canal": "by Sah Gomez",
      "duracao": "16:13"
     }
    ]
   },
   {
    "id": "transformar-em-renda/montar-kit-para-presente",
    "titulo": "Montar kit para presente",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "PjmfCSAD_7Q",
      "canal": "Cleidesouzacroche",
      "duracao": "18:08"
     },
     {
      "youtube": "VeYpqKQuqXk",
      "canal": "Camila Campos Crochê",
      "duracao": "16:00"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-croche-pela-internet",
    "titulo": "Vender crochê pela internet",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "wcLGCEC2AS4",
      "canal": "Sara Crochê",
      "duracao": "22:03"
     },
     {
      "youtube": "EvL5UdU3rsE",
      "canal": "Jhennifer | Comfy Crochê",
      "duracao": "22:45"
     }
    ]
   }
  ]
 }
];
