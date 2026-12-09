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
   },
   {
    "id": "primeiros-passos/croche-para-canhotos",
    "titulo": "Crochê para canhotos",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "MGQu0gsU-5Y",
      "canal": "Wagner Reis",
      "duracao": "7:51"
     },
     {
      "youtube": "FWIbBGZpV60",
      "canal": "Crochetizando com Amor",
      "duracao": "11:38"
     }
    ]
   },
   {
    "id": "primeiros-passos/diferenca-entre-croche-e-trico",
    "titulo": "Diferença entre crochê e tricô",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "5Cca_tJ4s_w",
      "canal": "Tricô e Tal por Rosiene",
      "duracao": "3:55"
     },
     {
      "youtube": "Yt2ktAnOw6I",
      "canal": "Com a Mô",
      "duracao": "5:38"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-tapete-simples",
    "titulo": "Primeira peça: tapete simples",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "niQiFbTQAFY",
      "canal": "Crochê Arte de Amar e mais 3",
      "duracao": "18:05"
     },
     {
      "youtube": "2lNVyCDeM40",
      "canal": "JNY Crochê",
      "duracao": "14:30"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-chaveiro",
    "titulo": "Primeira peça: chaveiro",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "qRMFtBJqKk4",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "13:09"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-toalhinha",
    "titulo": "Primeira peça: toalhinha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "kxBQb37fEeE",
      "canal": "CROCHÊ LÚ",
      "duracao": "19:32"
     }
    ]
   },
   {
    "id": "primeiros-passos/agulha-ergonomica",
    "titulo": "Agulha ergonômica",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "t2jVFBiv68U",
      "canal": "Ju quem fez",
      "duracao": "15:00"
     }
    ]
   },
   {
    "id": "primeiros-passos/postura-para-crochetar",
    "titulo": "Postura para crochetar",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "AyAfew69BDo",
      "canal": "Dicas da Gil",
      "duracao": "2:19"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-porta-celular",
    "titulo": "Primeira peça: porta-celular",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "-2R5C1VXN0E",
      "canal": "Lany Artes Crochê",
      "duracao": "21:36"
     },
     {
      "youtube": "8s650Sj2hOk",
      "canal": "Vanessa Artes Crochê",
      "duracao": "4:56"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-faixa-de-cabelo",
    "titulo": "Primeira peça: faixa de cabelo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "vme1RW0RTRo",
      "canal": "Marcelo Nunes Croche",
      "duracao": "25:34"
     }
    ]
   },
   {
    "id": "primeiros-passos/primeira-peca-necessaire",
    "titulo": "Primeira peça: necessaire",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "OLC47zEndP8",
      "canal": "Atelie Croche da Rozangela",
      "duracao": "27:24"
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
   },
   {
    "id": "tecnicas/costura-invisivel-entre-partes",
    "titulo": "Costura invisível entre partes",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "DdY53eZzdws",
      "canal": "Blog do crochê",
      "duracao": "38:42"
     }
    ]
   },
   {
    "id": "tecnicas/uniao-de-squares-em-zigue-zague",
    "titulo": "União de squares em zigue-zague",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "W8T8VvSxhvY",
      "canal": "Meu Crochê Contemporâneo",
      "duracao": "10:13"
     },
     {
      "youtube": "kV1eP88kdSw",
      "canal": "Isabella Chaaves Professora e Designer em Crochê",
      "duracao": "3:36"
     }
    ]
   },
   {
    "id": "tecnicas/fazer-bolso-na-peca",
    "titulo": "Fazer bolso na peça",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "rVgxN__ww1Y",
      "canal": "Faz Crochê",
      "duracao": "24:17"
     }
    ]
   },
   {
    "id": "tecnicas/fazer-manga-de-blusa",
    "titulo": "Fazer manga de blusa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "9UrxF0I94fQ",
      "canal": "Ateliê crochê Juliana",
      "duracao": "38:00"
     },
     {
      "youtube": "q_slLGpC5I0",
      "canal": "Iraci Tereza - Ateliê",
      "duracao": "21:52"
     }
    ]
   },
   {
    "id": "tecnicas/fazer-decote",
    "titulo": "Fazer decote",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "nDA8tqWeixc",
      "canal": "Lovinha Nah Love Croche",
      "duracao": "10:12"
     }
    ]
   },
   {
    "id": "tecnicas/fazer-pala-de-blusa",
    "titulo": "Fazer pala de blusa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "R7vG75CNG2c",
      "canal": "Claudete Azevedo Crochê",
      "duracao": "18:23"
     },
     {
      "youtube": "syhKe9olSJw",
      "canal": "Iraci Tereza - Ateliê",
      "duracao": "30:17"
     }
    ]
   },
   {
    "id": "tecnicas/fazer-o-fio-de-malha-com-camiseta",
    "titulo": "Fazer o fio de malha com camiseta",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "lEIF4JWenyE",
      "canal": "Madu Cabral",
      "duracao": "2:36"
     },
     {
      "youtube": "GeMiy1ljL4o",
      "canal": "Rose Castilho Crochê",
      "duracao": "3:38"
     }
    ]
   },
   {
    "id": "tecnicas/tingir-linha-em-casa",
    "titulo": "Tingir linha em casa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "nCxyksxWIy4",
      "canal": "Azenath Galdino",
      "duracao": "6:47"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-elastico",
    "titulo": "Crochê com elástico",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "B8ld3PJktu0",
      "canal": "Dicas e tutoriais de crochê",
      "duracao": "14:01"
     },
     {
      "youtube": "yDFP7YJbu3g",
      "canal": "Deivedy Oaques",
      "duracao": "3:22"
     }
    ]
   },
   {
    "id": "tecnicas/croche-dupla-face",
    "titulo": "Crochê dupla face",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "e2nMGION7l4",
      "canal": "Marcelo Nunes Croche",
      "duracao": "37:12"
     },
     {
      "youtube": "FT6GJcb0lr0",
      "canal": "Crochê Vlogs",
      "duracao": "18:46"
     }
    ]
   },
   {
    "id": "tecnicas/croche-de-bruges",
    "titulo": "Crochê de Bruges",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "r1d87ayGzig",
      "canal": "Bruna Puchalski",
      "duracao": "14:22"
     },
     {
      "youtube": "FEEX1Iv9r4o",
      "canal": "Mariza Miziara",
      "duracao": "32:12"
     }
    ]
   },
   {
    "id": "tecnicas/cordao-romeno",
    "titulo": "Cordão romeno",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "qJWPPBS7KwE",
      "canal": "Luciane Mareth",
      "duracao": "25:16"
     },
     {
      "youtube": "p-bi7C6aIX4",
      "canal": "Mrs. Crochê",
      "duracao": "3:52"
     }
    ]
   },
   {
    "id": "tecnicas/croche-freeform",
    "titulo": "Crochê freeform",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "YKG25EPvfs0",
      "canal": "Suélia Alves | Crochê e Artes Manuais",
      "duracao": "21:41"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-fio-de-algodao",
    "titulo": "Crochê com fio de algodão",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "knSuk49YOM4",
      "canal": "Crochê da Amanda",
      "duracao": "9:50"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-fio-nautico",
    "titulo": "Crochê com fio náutico",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "-IrrRX1vr-k",
      "canal": "Dazz Crochê",
      "duracao": "36:36"
     },
     {
      "youtube": "jK69e0kOC1U",
      "canal": "Lany Artes Crochê",
      "duracao": "39:00"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-sacola-plastica",
    "titulo": "Crochê com sacola plástica",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "IfK6-gIEtCU",
      "canal": "Arte & Mente com Sil Talagarça",
      "duracao": "19:56"
     },
     {
      "youtube": "i-esgvO9ew8",
      "canal": "Mari Dominguez",
      "duracao": "4:22"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-fio-de-juta-e-sisal",
    "titulo": "Crochê com fio de juta e sisal",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "XxbdmQCscQk",
      "canal": "Arte com EuroRoma",
      "duracao": "24:36"
     },
     {
      "youtube": "4DsuYo87oSk",
      "canal": "Crochê Paloma",
      "duracao": "26:16"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-fio-chenille",
    "titulo": "Crochê com fio chenille",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "WMSh9kMgahY",
      "canal": "Estúdio Da Mia",
      "duracao": "15:40"
     }
    ]
   },
   {
    "id": "tecnicas/corrigir-peca-que-entortou",
    "titulo": "Corrigir peça que entortou",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "YbEKoz55qHs",
      "canal": "Blog do crochê",
      "duracao": "9:39"
     }
    ]
   },
   {
    "id": "tecnicas/alca-tubular",
    "titulo": "Alça tubular",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "OdLlYuS22do",
      "canal": "Ana Alves",
      "duracao": "6:31"
     },
     {
      "youtube": "t-xGDtTSS8I",
      "canal": "Danny'S Crochetaria",
      "duracao": "13:24"
     }
    ]
   },
   {
    "id": "tecnicas/croche-em-tela-de-plastico",
    "titulo": "Crochê em tela de plástico",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "tqtzEXD506M",
      "canal": "Loja Pavani",
      "duracao": "20:31"
     },
     {
      "youtube": "-rX5-pqsGnc",
      "canal": "Arte na Tela Plástica por Joana Fernandes",
      "duracao": "35:48"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-linha-mesclada",
    "titulo": "Crochê com linha mesclada",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "fd8F7lujex4",
      "canal": "Criativa Tube",
      "duracao": "10:24"
     }
    ]
   },
   {
    "id": "tecnicas/croche-com-perolas-e-pedrarias",
    "titulo": "Crochê com pérolas e pedrarias",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "YbUrPTPIWi8",
      "canal": "Ateliê crochê Juliana",
      "duracao": "9:49"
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
   },
   {
    "id": "ler-receitas-e-graficos/montar-seu-proprio-grafico",
    "titulo": "Montar seu próprio gráfico",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "63nsLPa_N8o",
      "canal": "Crochê Mano Ren",
      "duracao": "6:26"
     },
     {
      "youtube": "9jobzl5Vc_w",
      "canal": "Crochet da Marina",
      "duracao": "15:58"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/grafico-de-letras",
    "titulo": "Gráfico de letras",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "nPPvVeQaFYw",
      "canal": "Crochê Mano Ren",
      "duracao": "3:21"
     },
     {
      "youtube": "9nLbP3od3Pc",
      "canal": "Adri artes em crochê",
      "duracao": "0:53"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/ler-grafico-de-toalha",
    "titulo": "Ler gráfico de toalha",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "W0Susyr9EHw",
      "canal": "Yvete Queiroz",
      "duracao": "11:14"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/criar-sua-propria-receita",
    "titulo": "Criar sua própria receita",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "SodSX96kCww",
      "canal": "Crochê de A a Z",
      "duracao": "12:18"
     },
     {
      "youtube": "yu28knQu0aY",
      "canal": "by Sah Gomez",
      "duracao": "21:09"
     }
    ]
   },
   {
    "id": "ler-receitas-e-graficos/simbolos-dos-pontos",
    "titulo": "Símbolos dos pontos",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "aZQvukD38mQ",
      "canal": "Nica Pascuet - Filat Crochet",
      "duracao": "7:00"
     },
     {
      "youtube": "qLX-8sNCzRg",
      "canal": "Farol by Grazielle",
      "duracao": "2:14"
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
   },
   {
    "id": "pontos-decorativos/ponto-coracao",
    "titulo": "Ponto coração",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "loZgkUMM_RM",
      "canal": "Jaine Artes em Crochê",
      "duracao": "17:33"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-colmeia",
    "titulo": "Ponto colmeia",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "Gfh4gi4CBOo",
      "canal": "Arte com EuroRoma",
      "duracao": "10:41"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-sanfona",
    "titulo": "Ponto sanfona",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "KhypFqnGAX8",
      "canal": "Blog do crochê",
      "duracao": "16:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-zigue-zague",
    "titulo": "Ponto zigue-zague",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "MgL4weFGrTQ",
      "canal": "Blog do crochê",
      "duracao": "23:50"
     },
     {
      "youtube": "ajIOL7a8t_I",
      "canal": "Pontos Crochê Arte de Amar e mais 3",
      "duracao": "18:10"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-que-imita-trico",
    "titulo": "Ponto que imita tricô",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "52MJqo_MPlM",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "9:24"
     },
     {
      "youtube": "UxaYrljAevU",
      "canal": "Oeste Bráz Aviamentos",
      "duracao": "20:45"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-vazado",
    "titulo": "Ponto vazado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "_OV7RVyFrRg",
      "canal": "Vem Crochetar",
      "duracao": "9:09"
     },
     {
      "youtube": "P_JoWkpnF8w",
      "canal": "Luciana Fressato",
      "duracao": "8:31"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-arco",
    "titulo": "Ponto arco",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "bn8t5NvJzog",
      "canal": "Marcelo Nunes Croche",
      "duracao": "16:27"
     },
     {
      "youtube": "0EybEtti1CE",
      "canal": "Léa Crochê",
      "duracao": "17:22"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-petala",
    "titulo": "Ponto pétala",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "wqAoEVEHR7M",
      "canal": "Adriana Crochê",
      "duracao": "22:24"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-cruz-no-croche",
    "titulo": "Ponto cruz no crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "VFVjuLBHx5M",
      "canal": "Ponto Cruz Ana Santos",
      "duracao": "23:58"
     },
     {
      "youtube": "PjvmMD2cE5s",
      "canal": "Bruna Puchalski",
      "duracao": "10:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-tela",
    "titulo": "Ponto tela",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "egyRYS3b0Ns",
      "canal": "Pontos Crochê Arte de Amar",
      "duracao": "12:58"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-diamante",
    "titulo": "Ponto diamante",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "eSRJSzPqr_c",
      "canal": "Lany Bag Crochê",
      "duracao": "8:05"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-espiga",
    "titulo": "Ponto espiga",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "UBy3Z-IVi8c",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "5:16"
     },
     {
      "youtube": "c7epXJHnEM0",
      "canal": "Adriana Crochê",
      "duracao": "13:45"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-gota",
    "titulo": "Ponto gota",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "Yv3-Nt7TONM",
      "canal": "Ateliê Corujices da Fê / Fernanda Fernandes",
      "duracao": "22:06"
     },
     {
      "youtube": "ajt7IXYaugQ",
      "canal": "Mrs. Crochê",
      "duracao": "9:16"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-sementinha",
    "titulo": "Ponto sementinha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "AjoeMMBI1gE",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "7:38"
     },
     {
      "youtube": "ALttw8VyokA",
      "canal": "Damasi Crochê",
      "duracao": "3:49"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-aranha",
    "titulo": "Ponto aranha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "badaQPGBzN8",
      "canal": "Sheila Croché",
      "duracao": "25:49"
     },
     {
      "youtube": "G_idrYCnnRI",
      "canal": "Bruna Puchalski",
      "duracao": "28:26"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-laco",
    "titulo": "Ponto laço",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "KVZm_AnP8vY",
      "canal": "Marcelo Nunes Croche",
      "duracao": "22:37"
     },
     {
      "youtube": "pOxiAXnECqs",
      "canal": "Eu Artes Crochê",
      "duracao": "5:56"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-bambu",
    "titulo": "Ponto bambu",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "yPRKYuYyobU",
      "canal": "Atelie Livia Arantes",
      "duracao": "4:04"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-argola",
    "titulo": "Ponto argola",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "pqHN8Gddu5w",
      "canal": "Aprendendo Crochê",
      "duracao": "24:57"
     },
     {
      "youtube": "Lfz6lQVTjPI",
      "canal": "Marcelo Nunes Croche",
      "duracao": "12:15"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-almofadado",
    "titulo": "Ponto almofadado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "QyGCS4dnddw",
      "canal": "Michele Medeiros Crochê",
      "duracao": "24:49"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-chevron",
    "titulo": "Ponto chevron",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "-YfZ4K3iFUM",
      "canal": "Suellen Pontes",
      "duracao": "28:52"
     },
     {
      "youtube": "-VpjbW1ej-M",
      "canal": "Bia Fér Crochê",
      "duracao": "13:21"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-alto-triplo",
    "titulo": "Ponto alto triplo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "MTH797bPFqc",
      "canal": "Linda Arteira - Crochê&Customização",
      "duracao": "8:01"
     },
     {
      "youtube": "ELGobZW97Ek",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "13:57"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-alto-cruzado",
    "titulo": "Ponto alto cruzado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "4xTH6aGR3f4",
      "canal": "Aprendendo Crochê",
      "duracao": "4:43"
     },
     {
      "youtube": "kFlW7jB51IM",
      "canal": "Helena I Criativa I Crochet",
      "duracao": "4:16"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-baixo-cruzado",
    "titulo": "Ponto baixo cruzado",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "UzmlLrubpfw",
      "canal": "Marcelo Nunes Croche",
      "duracao": "27:48"
     },
     {
      "youtube": "rc_GwhjMAXk",
      "canal": "Aprendendo Crochê",
      "duracao": "5:30"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-alto-em-v-duplo",
    "titulo": "Ponto alto em V duplo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "-A4idqFbhxc",
      "canal": "Martica Atelie Designer",
      "duracao": "10:16"
     },
     {
      "youtube": "x0FD8QtMLm4",
      "canal": "Adriana Crochê",
      "duracao": "12:50"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-corrente-em-relevo",
    "titulo": "Ponto corrente em relevo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "I9CZg_RZJXY",
      "canal": "Transbordando",
      "duracao": "20:11"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-cascata",
    "titulo": "Ponto cascata",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "RF4D7JYO2s0",
      "canal": "Aprendendo Crochê",
      "duracao": "15:02"
     },
     {
      "youtube": "FwsCWpEmOsA",
      "canal": "Arte handmade",
      "duracao": "25:04"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-chuva",
    "titulo": "Ponto chuva",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "HHb58k64OQ0",
      "canal": "Maria da Graça Azeredo",
      "duracao": "18:34"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-amendoa",
    "titulo": "Ponto amêndoa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "yG9pQXkP1gY",
      "canal": "Adriana Crochê",
      "duracao": "14:34"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-oito",
    "titulo": "Ponto oito",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "5gdYlqlOBlQ",
      "canal": "Claudia Maria - Trico e Croche",
      "duracao": "9:13"
     }
    ]
   },
   {
    "id": "pontos-decorativos/ponto-ilhos",
    "titulo": "Ponto ilhós",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "w0Vqyy95Nzw",
      "canal": "Linhas de amor",
      "duracao": "27:39"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-simples",
    "titulo": "Bico simples",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "hrMk61U79GU",
      "canal": "Crochê Vlogs",
      "duracao": "3:16"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-flor",
    "titulo": "Bico de flor",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "lVZS4ETyCTM",
      "canal": "Square Crochê Arte de Amar e mais 3",
      "duracao": "15:41"
     },
     {
      "youtube": "W95wcD1oo_g",
      "canal": "Franci Klein Crochê",
      "duracao": "29:14"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-coracao",
    "titulo": "Bico de coração",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ZPKDrNBEpTY",
      "canal": "Damiana Silva",
      "duracao": "28:10"
     },
     {
      "youtube": "rOCTQlnHWBc",
      "canal": "Rebeca Tereza- Crochê",
      "duracao": "10:12"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-duplo",
    "titulo": "Bico duplo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "vp5CuoU-ceE",
      "canal": "Márcia Souza Crochê",
      "duracao": "29:44"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-abacaxi",
    "titulo": "Bico de abacaxi",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "YMDekJRF5qM",
      "canal": "Crochê Terapia",
      "duracao": "21:36"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-borboleta",
    "titulo": "Bico de borboleta",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "WU_-AsLwQ80",
      "canal": "Franci Klein Crochê",
      "duracao": "24:43"
     },
     {
      "youtube": "QTMOhpoRHbs",
      "canal": "CRIS CROCHÊS",
      "duracao": "29:40"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-estrela",
    "titulo": "Bico de estrela",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ddYwFO5x9Bs",
      "canal": "Franci Klein Crochê",
      "duracao": "10:13"
     },
     {
      "youtube": "IvyJoq43Q1Y",
      "canal": "Vana Crochet Vlogs",
      "duracao": "25:16"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-margarida",
    "titulo": "Bico de margarida",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "o-WwmaHgwI0",
      "canal": "Franci Klein Crochê",
      "duracao": "14:24"
     },
     {
      "youtube": "5zipuTVLWmU",
      "canal": "Silvana Arte em Crochê",
      "duracao": "20:20"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-tulipa",
    "titulo": "Bico de tulipa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "lSPQ4GTWVe0",
      "canal": "Franci Klein Crochê",
      "duracao": "9:14"
     },
     {
      "youtube": "eAzj9A-ZG4I",
      "canal": "raquel croche 01",
      "duracao": "16:58"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-de-cachos",
    "titulo": "Bico de cachos",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "HMBKnB60mlM",
      "canal": "Franci Klein Crochê",
      "duracao": "27:52"
     },
     {
      "youtube": "Cw7dl3z2qBo",
      "canal": "LENINHA CROCHÊ",
      "duracao": "15:42"
     }
    ]
   },
   {
    "id": "pontos-decorativos/bico-natalino",
    "titulo": "Bico natalino",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "GZMfD7fDgTo",
      "canal": "Franci Klein Crochê",
      "duracao": "14:00"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-flor",
    "titulo": "Square flor",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "YQQpcWv_NWU",
      "canal": "Anielle Mania de Crochê",
      "duracao": "28:37"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-girassol",
    "titulo": "Square girassol",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "BgEHz_cO90g",
      "canal": "Lucivania Artescrochê",
      "duracao": "27:56"
     },
     {
      "youtube": "B9uZUKoGjlg",
      "canal": "VLOG DO CROCHÊ",
      "duracao": "19:30"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-margarida",
    "titulo": "Square margarida",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "H16JsASTnlw",
      "canal": "Vanessa Marcondes",
      "duracao": "17:38"
     },
     {
      "youtube": "4aYdC8cQmY0",
      "canal": "Kellen Amado",
      "duracao": "24:23"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-coracao",
    "titulo": "Square coração",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "gCFix9Dg9gE",
      "canal": "Mary Souza crochê",
      "duracao": "21:55"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-estrela",
    "titulo": "Square estrela",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "PwLg5vy5Z_o",
      "canal": "Sou Lari Cristina",
      "duracao": "23:37"
     },
     {
      "youtube": "orHZbDcw45g",
      "canal": "Biruta Crochê",
      "duracao": "27:50"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-africana",
    "titulo": "Flor africana",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "_Dk8wNJrNmY",
      "canal": "Artesanatos Da Titia",
      "duracao": "16:42"
     },
     {
      "youtube": "_D5fW0LGy34",
      "canal": "Andreza Crochê",
      "duracao": "13:20"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-em-relevo",
    "titulo": "Square em relevo",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ZPB5B2kXBNI",
      "canal": "SilArtCroche",
      "duracao": "21:42"
     },
     {
      "youtube": "61SyqKsBlus",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "11:57"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-mandala",
    "titulo": "Square mandala",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "jbg6hI4O9_g",
      "canal": "Equillíbrium crochê",
      "duracao": "25:54"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-de-rosa",
    "titulo": "Square de rosa",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "HteDmg7VV5o",
      "canal": "Square de crochê da Mila e Camila Passadori handmade",
      "duracao": "28:14"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-de-folha",
    "titulo": "Square de folha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "O5B4dT7ZLK8",
      "canal": "Crochetar Profa Maria Rita",
      "duracao": "20:36"
     },
     {
      "youtube": "voRtlf0MSKo",
      "canal": "Meu mágico mundo",
      "duracao": "24:23"
     }
    ]
   },
   {
    "id": "pontos-decorativos/square-pipoca",
    "titulo": "Square pipoca",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "b3eNZsG3pE8",
      "canal": "Jackie Fonseca Croche",
      "duracao": "28:35"
     },
     {
      "youtube": "XjYqmPkkg5Y",
      "canal": "Desalinha Crochê | Aline Esqueda",
      "duracao": "5:01"
     }
    ]
   },
   {
    "id": "pontos-decorativos/hexagono-de-flor",
    "titulo": "Hexágono de flor",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "goR9xgMDl-k",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "26:17"
     },
     {
      "youtube": "LMQwXUYKw1w",
      "canal": "Square de crochê da Mila",
      "duracao": "18:32"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-simples",
    "titulo": "Flor simples",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "nu4fUJE9RDk",
      "canal": "Square Crochê Arte de Amar e mais 3",
      "duracao": "12:53"
     }
    ]
   },
   {
    "id": "pontos-decorativos/rosa-de-croche",
    "titulo": "Rosa de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "XbaZjZKtEZU",
      "canal": "JNY Crochê",
      "duracao": "9:24"
     },
     {
      "youtube": "bri88PxwbVU",
      "canal": "silva artes crochê",
      "duracao": "27:43"
     }
    ]
   },
   {
    "id": "pontos-decorativos/margarida-de-croche",
    "titulo": "Margarida de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "2Cwt53R7f88",
      "canal": "Beca Crochê Ateliê",
      "duracao": "18:47"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-de-cerejeira",
    "titulo": "Flor de cerejeira",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "_ba3jNpit88",
      "canal": "JNY Crochê",
      "duracao": "16:19"
     },
     {
      "youtube": "71THFfp1XEg",
      "canal": "Artesanatos Da Titia",
      "duracao": "11:46"
     }
    ]
   },
   {
    "id": "pontos-decorativos/lirio-de-croche",
    "titulo": "Lírio de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "XxtM1suuMAY",
      "canal": "amigaday",
      "duracao": "14:48"
     },
     {
      "youtube": "h5d59bfoTqQ",
      "canal": "VANESSA OLIVEIRA CROCHÊ 🧶",
      "duracao": "28:48"
     }
    ]
   },
   {
    "id": "pontos-decorativos/orquidea-de-croche",
    "titulo": "Orquídea de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "ieHJTLzntGw",
      "canal": "Natália Macêdo Crochê",
      "duracao": "24:27"
     },
     {
      "youtube": "TPbxjlRjeJ4",
      "canal": "Indy Ateliê",
      "duracao": "17:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/lavanda-de-croche",
    "titulo": "Lavanda de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "NrlxoX5L5Y8",
      "canal": "Kellen Amado",
      "duracao": "26:59"
     },
     {
      "youtube": "FInicT_-K70",
      "canal": "Fran Aluap - Mimo Mimarr",
      "duracao": "13:31"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-de-cinco-petalas",
    "titulo": "Flor de cinco pétalas",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "PCwPq3EjI7Y",
      "canal": "Canal Flor de Crochê",
      "duracao": "15:52"
     },
     {
      "youtube": "A_cNaBcBbQA",
      "canal": "Suélia Alves | Crochê e Artes Manuais",
      "duracao": "7:13"
     }
    ]
   },
   {
    "id": "pontos-decorativos/hortensia-de-croche",
    "titulo": "Hortênsia de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "8bgGw6ZrBwU",
      "canal": "Lucimar Bau Crocheteria",
      "duracao": "22:25"
     }
    ]
   },
   {
    "id": "pontos-decorativos/copo-de-leite",
    "titulo": "Copo-de-leite",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "dPrI18piR6c",
      "canal": "Roh Artesanatos",
      "duracao": "27:04"
     },
     {
      "youtube": "6sxuv20If2w",
      "canal": "Wilma Crochê",
      "duracao": "22:20"
     }
    ]
   },
   {
    "id": "pontos-decorativos/camelia-de-croche",
    "titulo": "Camélia de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "lyd1WP9HwWc",
      "canal": "Adriana Da Silva Jls Croche",
      "duracao": "19:05"
     },
     {
      "youtube": "mF_mLpG2XAM",
      "canal": "valdenete crochê artes e reciclagem",
      "duracao": "16:08"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-de-maracuja",
    "titulo": "Flor de maracujá",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "-8OoHlaA2eQ",
      "canal": "NANA CROCHÊ",
      "duracao": "28:17"
     },
     {
      "youtube": "9RcdkR8tR-o",
      "canal": "Soll Mendes Jogos em Barbante",
      "duracao": "1:24"
     }
    ]
   },
   {
    "id": "pontos-decorativos/flor-de-ipe",
    "titulo": "Flor de ipê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "1CwPg8Zi8bU",
      "canal": "Crochê da NANDA",
      "duracao": "20:33"
     },
     {
      "youtube": "uOy_ZiG3DEA",
      "canal": "Universoboquenilce",
      "duracao": "21:04"
     }
    ]
   },
   {
    "id": "pontos-decorativos/estrela-de-croche",
    "titulo": "Estrela de crochê",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "Y7Uv2BZJd_M",
      "canal": "Vânia Carvalho Crochê",
      "duracao": "5:51"
     },
     {
      "youtube": "hMCWT-AIxig",
      "canal": "Espaco Chelmi",
      "duracao": "12:17"
     }
    ]
   },
   {
    "id": "pontos-decorativos/aplique-de-folha",
    "titulo": "Aplique de folha",
    "materiais": "Linha e agulha",
    "peca": false,
    "videos": [
     {
      "youtube": "rsSmqnd4a3U",
      "canal": "kelly croche",
      "duracao": "4:23"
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
   },
   {
    "id": "casa/tapete-flor",
    "titulo": "Tapete flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CqGaPuPxVxc",
      "canal": "Mary Souza crochê",
      "duracao": "50:43"
     },
     {
      "youtube": "8LMxa5_JEy0",
      "canal": "Vem Crochetar",
      "duracao": "15:34"
     }
    ]
   },
   {
    "id": "casa/tapete-girassol",
    "titulo": "Tapete girassol",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "dUvhq_i-KvA",
      "canal": "samila crochê",
      "duracao": "1:06:34"
     },
     {
      "youtube": "9OTStODwgjw",
      "canal": "Ateliê_liliafabia",
      "duracao": "21:25"
     }
    ]
   },
   {
    "id": "casa/tapete-coruja",
    "titulo": "Tapete coruja",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "H6JBT3Zqyro",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "53:16"
     },
     {
      "youtube": "N9nBA0pqF74",
      "canal": "Roger Crochê 2",
      "duracao": "59:36"
     }
    ]
   },
   {
    "id": "casa/tapete-gato",
    "titulo": "Tapete gato",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "PeV_3wkJ8MI",
      "canal": "Mary Souza crochê",
      "duracao": "59:59"
     },
     {
      "youtube": "4heEpMZnrcI",
      "canal": "lanecroche_oficial",
      "duracao": "29:57"
     }
    ]
   },
   {
    "id": "casa/tapete-borboleta",
    "titulo": "Tapete borboleta",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "JESVZWwqDqo",
      "canal": "Mary Souza crochê",
      "duracao": "1:07:04"
     },
     {
      "youtube": "TmxkvBym3RY",
      "canal": "Vem Crochetar",
      "duracao": "31:24"
     }
    ]
   },
   {
    "id": "casa/tapete-estrela",
    "titulo": "Tapete estrela",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-D_hxFZzx9o",
      "canal": "Crochê da Camila",
      "duracao": "29:33"
     },
     {
      "youtube": "FHbJ_QOIzhs",
      "canal": "Magia Em Croche",
      "duracao": "51:16"
     }
    ]
   },
   {
    "id": "casa/tapete-barroco",
    "titulo": "Tapete barroco",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cpyfLzBXIkY",
      "canal": "Crochê da NANDA",
      "duracao": "38:23"
     },
     {
      "youtube": "86w3a1FWV1w",
      "canal": "Círculo Ltda e Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "29:38"
     }
    ]
   },
   {
    "id": "casa/tapete-russo",
    "titulo": "Tapete russo",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DzkHaCN5p2s",
      "canal": "Samuel | Muleke Artesão",
      "duracao": "48:55"
     },
     {
      "youtube": "qlQnmNQnGNk",
      "canal": "Vanessa Marcondes",
      "duracao": "35:34"
     }
    ]
   },
   {
    "id": "casa/tapete-de-pia",
    "titulo": "Tapete de pia",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "QFStZgknquk",
      "canal": "adryana Arte croche",
      "duracao": "42:28"
     }
    ]
   },
   {
    "id": "casa/tapete-degrade",
    "titulo": "Tapete degradê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ylzjJPiQNZQ",
      "canal": "Edlene Maria",
      "duracao": "54:15"
     },
     {
      "youtube": "_uBbiFYeuzI",
      "canal": "Carla Cristina & Crochet",
      "duracao": "1:07:06"
     }
    ]
   },
   {
    "id": "casa/tapete-margarida",
    "titulo": "Tapete margarida",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "D4qdzEY6du4",
      "canal": "Vanessa Marcondes",
      "duracao": "50:00"
     },
     {
      "youtube": "8gGjfR7jFfc",
      "canal": "Stefania Borges Rabelo",
      "duracao": "35:01"
     }
    ]
   },
   {
    "id": "casa/tapete-abacaxi",
    "titulo": "Tapete abacaxi",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "LoILWjt1JmQ",
      "canal": "Ateliê Vicky",
      "duracao": "36:27"
     },
     {
      "youtube": "L9nL-oaHcn4",
      "canal": "Val Torres crochê",
      "duracao": "44:42"
     }
    ]
   },
   {
    "id": "casa/tapete-melancia",
    "titulo": "Tapete melancia",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NyFrCHfz6nI",
      "canal": "Ketlyn Tapetes Banheiro",
      "duracao": "40:46"
     },
     {
      "youtube": "hT8nENwVfPU",
      "canal": "Jéssica crochê",
      "duracao": "58:25"
     }
    ]
   },
   {
    "id": "casa/tapete-cacto",
    "titulo": "Tapete cacto",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "9yvjHeSeMKg",
      "canal": "Blog do crochê",
      "duracao": "44:07"
     }
    ]
   },
   {
    "id": "casa/tapete-morango",
    "titulo": "Tapete morango",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "9bljc0o6Uq4",
      "canal": "Crochê no ponto",
      "duracao": "55:25"
     },
     {
      "youtube": "whAa7yBSJ10",
      "canal": "Luciana Erlich Croche🌶",
      "duracao": "17:35"
     }
    ]
   },
   {
    "id": "casa/tapete-tartaruga",
    "titulo": "Tapete tartaruga",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "2CAGqzm8TGY",
      "canal": "Mércia Crochê",
      "duracao": "48:10"
     }
    ]
   },
   {
    "id": "casa/tapete-de-fio-de-malha",
    "titulo": "Tapete de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "0tu7EVWNnQ0",
      "canal": "Artes com Leh Lopes",
      "duracao": "9:55"
     },
     {
      "youtube": "qG_3SuQvfBc",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "21:22"
     }
    ]
   },
   {
    "id": "casa/tapete-pipoca",
    "titulo": "Tapete pipoca",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GRWPTRJKjc8",
      "canal": "Blog do crochê",
      "duracao": "33:16"
     },
     {
      "youtube": "gYIxOsdt-fQ",
      "canal": "Crochê Passo a Passo",
      "duracao": "48:29"
     }
    ]
   },
   {
    "id": "casa/tapete-de-squares",
    "titulo": "Tapete de squares",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "UXyx9Tk9YT0",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "46:23"
     }
    ]
   },
   {
    "id": "casa/tapete-com-flores-aplicadas",
    "titulo": "Tapete com flores aplicadas",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ebzkHY2PDdI",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "53:07"
     },
     {
      "youtube": "wGhDeSv186o",
      "canal": "Vanessa Artes Crochê",
      "duracao": "26:37"
     }
    ]
   },
   {
    "id": "casa/tapete-de-barbante-colorido",
    "titulo": "Tapete de barbante colorido",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "9nQxl1_ZM0o",
      "canal": "CIRLEI CROCHÊ",
      "duracao": "29:25"
     }
    ]
   },
   {
    "id": "casa/tapete-arco-iris",
    "titulo": "Tapete arco-íris",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "m7zj-MqJR3s",
      "canal": "Video aulas variadas",
      "duracao": "54:57"
     },
     {
      "youtube": "l6Speol0Nd4",
      "canal": "Crochê da Alessandra",
      "duracao": "38:40"
     }
    ]
   },
   {
    "id": "casa/tapete-nuvem",
    "titulo": "Tapete nuvem",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "JsoD5U598vA",
      "canal": "Artêdalêcrochê",
      "duracao": "1:09:37"
     },
     {
      "youtube": "eXdQPw22pGk",
      "canal": "Crochê da Layd",
      "duracao": "8:07"
     }
    ]
   },
   {
    "id": "casa/tapete-coelho",
    "titulo": "Tapete coelho",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "LMNChSKiFYQ",
      "canal": "Crochê da Alessandra",
      "duracao": "51:03"
     },
     {
      "youtube": "hIXVSjBq7UQ",
      "canal": "Vem Crochetar",
      "duracao": "32:43"
     }
    ]
   },
   {
    "id": "casa/tapete-lua",
    "titulo": "Tapete lua",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cOV0w4rcNNE",
      "canal": "Marcelo Nunes Croche",
      "duracao": "40:06"
     },
     {
      "youtube": "kOkjrNXvq8Q",
      "canal": "PitchulaCroche",
      "duracao": "1:08:49"
     }
    ]
   },
   {
    "id": "casa/tapete-sol",
    "titulo": "Tapete sol",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xaaili7TfuQ",
      "canal": "adryana Arte croche",
      "duracao": "1:03:51"
     },
     {
      "youtube": "DdJY-MrFx4w",
      "canal": "Josy crochê",
      "duracao": "49:50"
     }
    ]
   },
   {
    "id": "casa/tapete-para-banheiro-peca-unica",
    "titulo": "Tapete para banheiro (peça única)",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CzNiOlvI3W8",
      "canal": "JNY Crochê",
      "duracao": "32:02"
     },
     {
      "youtube": "3ILwD0C6OBs",
      "canal": "Ione Coutinho Croche",
      "duracao": "57:30"
     }
    ]
   },
   {
    "id": "casa/tapete-de-cozinha",
    "titulo": "Tapete de cozinha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NBRwBOH0_m4",
      "canal": "janine freitas",
      "duracao": "1:01:05"
     }
    ]
   },
   {
    "id": "casa/tapete-passadeira-de-cozinha",
    "titulo": "Tapete passadeira de cozinha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "r1MX3-qHMP0",
      "canal": "janine freitas",
      "duracao": "56:42"
     },
     {
      "youtube": "4BpAj-uRpT4",
      "canal": "Crochê da Alessandra",
      "duracao": "51:53"
     }
    ]
   },
   {
    "id": "casa/capa-de-banqueta",
    "titulo": "Capa de banqueta",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "XBIc2ZLIn1w",
      "canal": "Samuel | Muleke Artesão",
      "duracao": "29:50"
     },
     {
      "youtube": "PiryESTohCw",
      "canal": "Luciana Ponzo",
      "duracao": "16:01"
     }
    ]
   },
   {
    "id": "casa/capa-de-cadeira",
    "titulo": "Capa de cadeira",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "d9FdXRrt0NQ",
      "canal": "Ponto Mágico",
      "duracao": "37:12"
     },
     {
      "youtube": "3B5t8fLwY3Y",
      "canal": "Marlene Dias /Luxinhos Crochê",
      "duracao": "44:27"
     }
    ]
   },
   {
    "id": "casa/capa-de-pote",
    "titulo": "Capa de pote",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "fOeFNgyXNjY",
      "canal": "Crochê e Um Pouco de Tudo - Suely Millk",
      "duracao": "26:28"
     },
     {
      "youtube": "bM7sHhJP7A4",
      "canal": "valdenete crochê artes e reciclagem",
      "duracao": "14:41"
     }
    ]
   },
   {
    "id": "casa/capa-de-vaso",
    "titulo": "Capa de vaso",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "sHNuNFathCs",
      "canal": "Vanessa Artes Crochê",
      "duracao": "49:05"
     },
     {
      "youtube": "1A7oHeeHJZI",
      "canal": "Carla Cristina & Crochet",
      "duracao": "1:09:46"
     }
    ]
   },
   {
    "id": "casa/toalha-de-lavabo",
    "titulo": "Toalha de lavabo",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ITNNuE3vQ-E",
      "canal": "Efraim Artesanato 🧶",
      "duracao": "4:13"
     }
    ]
   },
   {
    "id": "casa/kit-lavabo",
    "titulo": "Kit lavabo",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "d3UD8comd2g",
      "canal": "Ateliê Lúh Crochês",
      "duracao": "7:25"
     },
     {
      "youtube": "iMNX4aPkbuA",
      "canal": "Atelier Esmeralda crochê",
      "duracao": "15:14"
     }
    ]
   },
   {
    "id": "casa/cesto-de-barbante",
    "titulo": "Cesto de barbante",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GWthhRxLtJk",
      "canal": "Crochê Sunshine",
      "duracao": "46:16"
     }
    ]
   },
   {
    "id": "casa/cesto-quadrado",
    "titulo": "Cesto quadrado",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-cROVRjoZOg",
      "canal": "Naty Neves Ateliê - Crochê",
      "duracao": "12:27"
     }
    ]
   },
   {
    "id": "casa/organizador-de-banheiro",
    "titulo": "Organizador de banheiro",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-Pmsn8G85ZE",
      "canal": "La Kroche",
      "duracao": "26:43"
     }
    ]
   },
   {
    "id": "casa/porta-algodao",
    "titulo": "Porta-algodão",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NiH9LFmHqQc",
      "canal": "Ateliê Encanto Crochê",
      "duracao": "37:42"
     },
     {
      "youtube": "iMfYi2XD3jE",
      "canal": "Cantinho do croché laura",
      "duracao": "24:14"
     }
    ]
   },
   {
    "id": "casa/porta-sabonete",
    "titulo": "Porta-sabonete",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "2XnUZyU2Vrc",
      "canal": "silva artes crochê",
      "duracao": "29:21"
     },
     {
      "youtube": "aunnksh-PkQ",
      "canal": "Square Crochê Arte de Amar e mais 3",
      "duracao": "20:58"
     }
    ]
   },
   {
    "id": "casa/peso-de-porta",
    "titulo": "Peso de porta",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "vs3p6QHDMUg",
      "canal": "Márcia Souza Crochê",
      "duracao": "32:50"
     }
    ]
   },
   {
    "id": "casa/prendedor-de-cortina",
    "titulo": "Prendedor de cortina",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_bUuZ8jH5oY",
      "canal": "Marcelo Nunes Croche",
      "duracao": "37:51"
     },
     {
      "youtube": "z7gJj3G9Crk",
      "canal": "Ateliê Florisbela crochê",
      "duracao": "1:01:59"
     }
    ]
   },
   {
    "id": "casa/cortina-de-cozinha",
    "titulo": "Cortina de cozinha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "sBl0zuoeL6o",
      "canal": "Artes e crochê",
      "duracao": "8:57"
     }
    ]
   },
   {
    "id": "casa/capa-de-galao-de-agua",
    "titulo": "Capa de galão de água",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Q4vYQ5WYEvo",
      "canal": "Márcia Souza Crochê",
      "duracao": "48:38"
     },
     {
      "youtube": "62lTrLEU3qM",
      "canal": "Fabiana Terrossi",
      "duracao": "48:21"
     }
    ]
   },
   {
    "id": "casa/capa-de-filtro",
    "titulo": "Capa de filtro",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CBtaFEpQYWk",
      "canal": "Alana Cardoso Artes crochê",
      "duracao": "36:07"
     },
     {
      "youtube": "FIIhS7fmqgo",
      "canal": "Cro'shel",
      "duracao": "33:56"
     }
    ]
   },
   {
    "id": "casa/capa-de-micro-ondas",
    "titulo": "Capa de micro-ondas",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "PsCwuVP4Vd4",
      "canal": "Hailie Crochês",
      "duracao": "1:06:04"
     },
     {
      "youtube": "SUzuuxwqbWI",
      "canal": "Marinarttes Vídeos",
      "duracao": "30:38"
     }
    ]
   },
   {
    "id": "casa/capa-de-batedeira",
    "titulo": "Capa de batedeira",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "n2qGh2IkWU0",
      "canal": "janine freitas",
      "duracao": "41:12"
     },
     {
      "youtube": "he9VV4XAK0s",
      "canal": "Cantinho Do Croche",
      "duracao": "1:01:54"
     }
    ]
   },
   {
    "id": "casa/capa-de-fogao",
    "titulo": "Capa de fogão",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "0UtGPB_Cbb4",
      "canal": "Crochê da NANDA",
      "duracao": "49:49"
     },
     {
      "youtube": "ylSYhDmMabk",
      "canal": "Domingas Crochê",
      "duracao": "48:11"
     }
    ]
   },
   {
    "id": "casa/capa-de-maquina-de-lavar",
    "titulo": "Capa de máquina de lavar",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "kbBUaHDfDNk",
      "canal": "JuArtes Moment!",
      "duracao": "32:16"
     }
    ]
   },
   {
    "id": "casa/descanso-de-panela",
    "titulo": "Descanso de panela",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Krqu0coqXdQ",
      "canal": "crochê casa e jardim",
      "duracao": "25:41"
     },
     {
      "youtube": "NLZyiHJqPvU",
      "canal": "Studio Boho Crochê",
      "duracao": "14:19"
     }
    ]
   },
   {
    "id": "casa/saco-de-pao",
    "titulo": "Saco de pão",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "fnTe2G0eseI",
      "canal": "Passo a Passo da Criart",
      "duracao": "25:59"
     },
     {
      "youtube": "feB-m1IW6TQ",
      "canal": "Andreia Moraes Crochet",
      "duracao": "3:09"
     }
    ]
   },
   {
    "id": "casa/porta-ovos",
    "titulo": "Porta-ovos",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mg0H-8nSQxo",
      "canal": "Midala Armarinho",
      "duracao": "13:25"
     },
     {
      "youtube": "yA8C4oXKczk",
      "canal": "Francinilda Crochê",
      "duracao": "56:03"
     }
    ]
   },
   {
    "id": "casa/almofada-redonda",
    "titulo": "Almofada redonda",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ddOO4PQ_ILM",
      "canal": "Ju quem fez",
      "duracao": "38:17"
     },
     {
      "youtube": "RP4HNigh3EU",
      "canal": "Studio Boho Crochê",
      "duracao": "19:39"
     }
    ]
   },
   {
    "id": "casa/almofada-de-fio-de-malha",
    "titulo": "Almofada de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "EYJlQ7VGhdA",
      "canal": "La Kroche",
      "duracao": "13:12"
     },
     {
      "youtube": "omgIRvxUoW4",
      "canal": "Tramas à La Ge",
      "duracao": "19:56"
     }
    ]
   },
   {
    "id": "casa/almofada-de-flor",
    "titulo": "Almofada de flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "54COsjm8KLw",
      "canal": "Alexsandra Medeiros - Ami decor",
      "duracao": "41:46"
     }
    ]
   },
   {
    "id": "casa/colcha-de-squares",
    "titulo": "Colcha de squares",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "WIUAWgJ4jEQ",
      "canal": "zhaia croche",
      "duracao": "38:26"
     }
    ]
   },
   {
    "id": "casa/peseira",
    "titulo": "Peseira",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "P4PGJx7zQCU",
      "canal": "Marcelo Nunes Croche",
      "duracao": "25:59"
     },
     {
      "youtube": "_Q1HekUqd-Q",
      "canal": "Supremo Fios",
      "duracao": "24:36"
     }
    ]
   },
   {
    "id": "casa/ima-de-geladeira",
    "titulo": "Ímã de geladeira",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "10dQivAvfOs",
      "canal": "mineirinha do crochê",
      "duracao": "15:16"
     },
     {
      "youtube": "vfv_9U4Qhcs",
      "canal": "Marciana Arteira",
      "duracao": "14:02"
     }
    ]
   },
   {
    "id": "casa/arranjo-de-flores-de-croche",
    "titulo": "Arranjo de flores de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "wqf3lqFG-UA",
      "canal": "Dayse Arte em crochê",
      "duracao": "37:24"
     }
    ]
   },
   {
    "id": "casa/buque-de-croche",
    "titulo": "Buquê de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "QqShgU8vROs",
      "canal": "Luana Telles Bubalu Crochê",
      "duracao": "13:05"
     }
    ]
   },
   {
    "id": "casa/suculenta-de-croche",
    "titulo": "Suculenta de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "7yFMmoHDdpY",
      "canal": "Lannys Crochet",
      "duracao": "30:21"
     },
     {
      "youtube": "dQUsuk8L1wk",
      "canal": "Mi Cristine - Manualidades, Design",
      "duracao": "9:09"
     }
    ]
   },
   {
    "id": "casa/plantinha-no-vaso",
    "titulo": "Plantinha no vaso",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "vWzj1C37ugo",
      "canal": "Crochê da Rithy",
      "duracao": "42:25"
     }
    ]
   },
   {
    "id": "casa/guirlanda-de-flores",
    "titulo": "Guirlanda de flores",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DyfwmNwd-YY",
      "canal": "Gorete Barbosa crochê",
      "duracao": "24:28"
     },
     {
      "youtube": "63uE5wPXxoc",
      "canal": "Nortere Artesanato",
      "duracao": "16:02"
     }
    ]
   },
   {
    "id": "casa/pano-de-prato-com-bico-de-croche",
    "titulo": "Pano de prato com bico de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NWAYLAYOjiI",
      "canal": "raquel croche 01",
      "duracao": "17:11"
     },
     {
      "youtube": "9DcdyvE4yJo",
      "canal": "Vanessa Marcondes",
      "duracao": "31:22"
     }
    ]
   },
   {
    "id": "casa/capa-de-almofada-de-trico-no-croche",
    "titulo": "Capa de almofada de tricô no crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iQybJtJTeUc",
      "canal": "Professor Neddy Ghusmam",
      "duracao": "50:17"
     },
     {
      "youtube": "EKwSNUAzUfE",
      "canal": "Camila Passadori handmade",
      "duracao": "1:06:39"
     }
    ]
   },
   {
    "id": "casa/toalhinha-redonda",
    "titulo": "Toalhinha redonda",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NYigIwoDZYE",
      "canal": "CROCHÊ LÚ",
      "duracao": "50:30"
     }
    ]
   },
   {
    "id": "casa/trilho-de-mesa-moderno",
    "titulo": "Trilho de mesa moderno",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-g6XbJ5KJTo",
      "canal": "Crochê da Alessandra",
      "duracao": "40:47"
     }
    ]
   },
   {
    "id": "casa/porta-copos-de-flor",
    "titulo": "Porta-copos de flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "6VzDBD1ytEk",
      "canal": "Ma crochês",
      "duracao": "22:48"
     },
     {
      "youtube": "EdGmIGqHlK4",
      "canal": "Camila Campos Crochê",
      "duracao": "25:11"
     }
    ]
   },
   {
    "id": "casa/roupa-de-cachorro",
    "titulo": "Roupa de cachorro",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "h3NGQ2lDJLM",
      "canal": "Lídia Crochê",
      "duracao": "31:25"
     },
     {
      "youtube": "ht1r_z_xs1I",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "30:05"
     }
    ]
   },
   {
    "id": "casa/roupa-de-gato",
    "titulo": "Roupa de gato",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3CQjbRBa9u8",
      "canal": "Ellyn Crochê",
      "duracao": "17:23"
     }
    ]
   },
   {
    "id": "casa/coleira-de-croche",
    "titulo": "Coleira de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "rt2jtYSOJpk",
      "canal": "Fatinha Artesã",
      "duracao": "39:28"
     },
     {
      "youtube": "Hrba3KcYXyY",
      "canal": "Arte & Mente com Sil Talagarça",
      "duracao": "16:07"
     }
    ]
   },
   {
    "id": "casa/brinquedo-para-gato",
    "titulo": "Brinquedo para gato",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "wlduU5QmY0k",
      "canal": "Ana Ferreira - Dicas, Receitas e Vlogs.",
      "duracao": "7:20"
     }
    ]
   },
   {
    "id": "casa/bandana-para-pet",
    "titulo": "Bandana para pet",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "VkyrWsO5Cdc",
      "canal": "Marcelo Nunes Croche",
      "duracao": "18:38"
     },
     {
      "youtube": "3_ZgpZa54wM",
      "canal": "Neia Oliveira Crochê",
      "duracao": "29:40"
     }
    ]
   },
   {
    "id": "casa/tapete-para-pet",
    "titulo": "Tapete para pet",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "BpJiy4eEFbc",
      "canal": "Universo dos Crochês",
      "duracao": "0:50"
     },
     {
      "youtube": "5Se5D3HyUz8",
      "canal": "Vem Crochetar",
      "duracao": "19:37"
     }
    ]
   },
   {
    "id": "casa/porta-oculos-de-mesa",
    "titulo": "Porta-óculos de mesa",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "V7nMQOUMTjQ",
      "canal": "Studio Boho Crochê",
      "duracao": "20:09"
     },
     {
      "youtube": "pNlKNPU2mgo",
      "canal": "Leticia Berniche - Lê Arts Crochê",
      "duracao": "25:51"
     }
    ]
   },
   {
    "id": "casa/capa-de-livro",
    "titulo": "Capa de livro",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "n7NgYLz5TrQ",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "14:05"
     },
     {
      "youtube": "YibCjV8-svM",
      "canal": "Lya Bags Jardim",
      "duracao": "36:21"
     }
    ]
   },
   {
    "id": "casa/cesto-para-brinquedos",
    "titulo": "Cesto para brinquedos",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mYutZXJLUc4",
      "canal": "Cássia Crochet",
      "duracao": "33:19"
     }
    ]
   },
   {
    "id": "casa/jogo-de-banheiro-rosa",
    "titulo": "Jogo de banheiro rosa",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "VnRCGT14fQg",
      "canal": "Lucivania Artescrochê",
      "duracao": "1:03:32"
     },
     {
      "youtube": "22PF391M8lc",
      "canal": "Vanessa Marcondes",
      "duracao": "38:12"
     }
    ]
   },
   {
    "id": "casa/jogo-de-banheiro-3-pecas",
    "titulo": "Jogo de banheiro 3 peças",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "rBGcWPr9onw",
      "canal": "Roger Crochê 2",
      "duracao": "12:20"
     }
    ]
   },
   {
    "id": "casa/jogo-de-cozinha-girassol",
    "titulo": "Jogo de cozinha girassol",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xb_das4qCrQ",
      "canal": "Mirielly Arte em Crochê",
      "duracao": "11:36"
     },
     {
      "youtube": "fcshw8_aa2E",
      "canal": "ANASSU CROCHET",
      "duracao": "2:10"
     }
    ]
   },
   {
    "id": "casa/jogo-de-cozinha-coruja",
    "titulo": "Jogo de cozinha coruja",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "5R_z-aGqX1g",
      "canal": "CROCHÊ EM FIOS INSPIRAÇÃO",
      "duracao": "3:38"
     },
     {
      "youtube": "sfwHbjyFezA",
      "canal": "crochê kilza Santos",
      "duracao": "20:13"
     }
    ]
   },
   {
    "id": "casa/jogo-americano-retangular",
    "titulo": "Jogo americano retangular",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3i81bG5vQ5U",
      "canal": "Artes da Brenda",
      "duracao": "24:26"
     }
    ]
   },
   {
    "id": "casa/sousplat-de-flor",
    "titulo": "Sousplat de flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_B5PJ1SMFFE",
      "canal": "Jessica Soares Atelier",
      "duracao": "20:26"
     },
     {
      "youtube": "yF-BS65DUE4",
      "canal": "Ateliê Jozy Crochê",
      "duracao": "19:24"
     }
    ]
   },
   {
    "id": "casa/sousplat-girassol",
    "titulo": "Sousplat girassol",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iQwNjd1FurA",
      "canal": "Dôra crochê",
      "duracao": "59:28"
     },
     {
      "youtube": "GyFRL7Rav04",
      "canal": "samila crochê",
      "duracao": "29:21"
     }
    ]
   },
   {
    "id": "casa/sousplat-de-fio-de-malha",
    "titulo": "Sousplat de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3dVDAmt98YM",
      "canal": "Midala Armarinho",
      "duracao": "6:51"
     },
     {
      "youtube": "t-0ShP1CEkk",
      "canal": "A Crocheterapia - Angela Biazim",
      "duracao": "18:09"
     }
    ]
   },
   {
    "id": "casa/porta-guardanapo-de-flor",
    "titulo": "Porta-guardanapo de flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Xif5Jvexdss",
      "canal": "Ateliê Maiana Rodrigues",
      "duracao": "21:24"
     },
     {
      "youtube": "ruYhXKUpz68",
      "canal": "Jackie Fonseca Croche",
      "duracao": "25:16"
     }
    ]
   },
   {
    "id": "casa/almofada-mandala",
    "titulo": "Almofada mandala",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "N567SKU7TTc",
      "canal": "Maria José da Silva Alves",
      "duracao": "42:40"
     }
    ]
   },
   {
    "id": "casa/cesto-oval-de-fio-de-malha",
    "titulo": "Cesto oval de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ySzonNiu3hA",
      "canal": "Tece Trama",
      "duracao": "18:58"
     }
    ]
   },
   {
    "id": "casa/cesto-quadrado-de-fio-de-malha",
    "titulo": "Cesto quadrado de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "WRJ57wGFkPw",
      "canal": "Ju quem fez",
      "duracao": "26:16"
     },
     {
      "youtube": "aevHxwMvXiE",
      "canal": "Midala Armarinho",
      "duracao": "23:31"
     }
    ]
   },
   {
    "id": "casa/cachepo-de-barbante",
    "titulo": "Cachepô de barbante",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "R_VcsxUYad4",
      "canal": "Claudinha Crochet",
      "duracao": "17:21"
     }
    ]
   },
   {
    "id": "casa/cachepo-de-fio-de-malha",
    "titulo": "Cachepô de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "8KL7cI91m0I",
      "canal": "VZ crochê",
      "duracao": "43:52"
     }
    ]
   },
   {
    "id": "casa/porta-talher-de-mesa",
    "titulo": "Porta-talher de mesa",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "773CB6Kl-pY",
      "canal": "silva artes crochê",
      "duracao": "25:19"
     }
    ]
   },
   {
    "id": "casa/luva-de-cozinha",
    "titulo": "Luva de cozinha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "mJoLtVAq6Xg",
      "canal": "Marcelo Nunes Croche",
      "duracao": "48:13"
     },
     {
      "youtube": "vgmbKyNkMsA",
      "canal": "Marlene Gonçalves",
      "duracao": "19:00"
     }
    ]
   },
   {
    "id": "casa/avental-de-croche",
    "titulo": "Avental de crochê",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Cg3EDqfQlfc",
      "canal": "Pittys Arts",
      "duracao": "43:55"
     },
     {
      "youtube": "AUUL_gRiWBs",
      "canal": "Márcia Souza Crochê",
      "duracao": "34:21"
     }
    ]
   },
   {
    "id": "casa/toalha-de-mesa-quadrada",
    "titulo": "Toalha de mesa quadrada",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xEzkCsXvwZI",
      "canal": "Sheila Croché",
      "duracao": "54:22"
     },
     {
      "youtube": "O_pperA3V24",
      "canal": "Ione Coutinho Croche",
      "duracao": "37:05"
     }
    ]
   },
   {
    "id": "casa/pano-de-prato-com-barrado-de-flor",
    "titulo": "Pano de prato com barrado de flor",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "QQoZkUCVp3I",
      "canal": "Franci Klein Crochê",
      "duracao": "9:57"
     },
     {
      "youtube": "VC8YNnoRcFY",
      "canal": "Silvana Arte em Crochê",
      "duracao": "27:52"
     }
    ]
   },
   {
    "id": "casa/capa-de-sofa",
    "titulo": "Capa de sofá",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "w8oQaN8XnS0",
      "canal": "Artes e crochê",
      "duracao": "8:16"
     }
    ]
   },
   {
    "id": "casa/manta-de-sofa-de-squares",
    "titulo": "Manta de sofá de squares",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "aPs1DaLm9cs",
      "canal": "Clau Moment!",
      "duracao": "33:43"
     }
    ]
   },
   {
    "id": "casa/puff-de-fio-de-malha",
    "titulo": "Puff de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "C-GaHczYSdQ",
      "canal": "Lany Artes Crochê",
      "duracao": "43:31"
     }
    ]
   },
   {
    "id": "casa/tapete-oval-para-cozinha",
    "titulo": "Tapete oval para cozinha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "9ML3vztzHQA",
      "canal": "Crochê da Alessandra",
      "duracao": "56:14"
     }
    ]
   },
   {
    "id": "casa/tapete-redondo-de-fio-de-malha",
    "titulo": "Tapete redondo de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cSOa6J60ty0",
      "canal": "Midala Armarinho",
      "duracao": "44:20"
     },
     {
      "youtube": "pxAYisUoYRc",
      "canal": "Juliane Tassi Atelier",
      "duracao": "41:38"
     }
    ]
   },
   {
    "id": "casa/mandala-de-fio-de-malha",
    "titulo": "Mandala de fio de malha",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "rOz99cFc28A",
      "canal": "A Crocheterapia - Angela Biazim",
      "duracao": "21:49"
     }
    ]
   },
   {
    "id": "casa/lixeira-de-carro",
    "titulo": "Lixeira de carro",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "wIv5dZ0dqdw",
      "canal": "Leila Rangel Crochê",
      "duracao": "55:41"
     },
     {
      "youtube": "rGzMr65qu8o",
      "canal": "crochês Ivanilda da silva",
      "duracao": "29:42"
     }
    ]
   },
   {
    "id": "casa/capa-de-volante",
    "titulo": "Capa de volante",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "e3gGAzhNU04",
      "canal": "Meiry Oliveira Croche",
      "duracao": "9:46"
     },
     {
      "youtube": "RynObBTXB80",
      "canal": "zorinha de Araújo",
      "duracao": "2:15"
     }
    ]
   },
   {
    "id": "casa/porta-papel-higienico-de-boneca",
    "titulo": "Porta-papel higiênico de boneca",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ptOhwr8fhs0",
      "canal": "zhaia croche",
      "duracao": "24:02"
     },
     {
      "youtube": "N8CiJddckmk",
      "canal": "Djanilda Ferreira",
      "duracao": "49:07"
     }
    ]
   },
   {
    "id": "casa/capa-de-garrafa-termica",
    "titulo": "Capa de garrafa térmica",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "fS3wUahJwvA",
      "canal": "Mara Crochê",
      "duracao": "31:41"
     },
     {
      "youtube": "_E51RvSyFQc",
      "canal": "Crochê da Medline",
      "duracao": "18:46"
     }
    ]
   },
   {
    "id": "casa/porta-pano-de-prato",
    "titulo": "Porta-pano de prato",
    "materiais": "Barbante e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "vVtV4gmwJ5I",
      "canal": "Vanessa Marcondes",
      "duracao": "31:13"
     },
     {
      "youtube": "zca8L9yi8yQ",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "1:00:18"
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
   },
   {
    "id": "moda-e-acessorios/bolsa-transversal",
    "titulo": "Bolsa transversal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "dormEp86_ak",
      "canal": "Angelica Martins Crochê",
      "duracao": "42:39"
     },
     {
      "youtube": "DD_bLYda7Os",
      "canal": "Angelica Martins Crochê e Angelica Martins",
      "duracao": "49:23"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-mao",
    "titulo": "Bolsa de mão",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "7-UosTIjxRw",
      "canal": "@feitoamaoporisa",
      "duracao": "52:45"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-tela",
    "titulo": "Bolsa de tela",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "lG8BCrIqjVI",
      "canal": "Gleizi Crochê",
      "duracao": "59:04"
     },
     {
      "youtube": "9_JvJsfXzSE",
      "canal": "Ateliê Joana Fernandes Crochê Moderno",
      "duracao": "24:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-com-flores",
    "titulo": "Bolsa com flores",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GRfGCQJWKag",
      "canal": "Lany Artes Crochê",
      "duracao": "32:57"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-corrente",
    "titulo": "Bolsa de corrente",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cHQJNT8cNMI",
      "canal": "@marciamagalhaesbags",
      "duracao": "38:55"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-infantil",
    "titulo": "Bolsa infantil",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iO6Rk5pn1HU",
      "canal": "Mimos da Gabi",
      "duracao": "43:50"
     },
     {
      "youtube": "TNGknZ5ZYnU",
      "canal": "zanza moment",
      "duracao": "49:45"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-fio-nautico",
    "titulo": "Bolsa de fio náutico",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "k_q9nUgeDyc",
      "canal": "Camila Passadori handmade",
      "duracao": "45:55"
     },
     {
      "youtube": "X2PijmyYJJs",
      "canal": "Danny crochet",
      "duracao": "56:55"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-barbante",
    "titulo": "Bolsa de barbante",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "w_nIFy7ADc4",
      "canal": "Dazz Crochê",
      "duracao": "37:32"
     },
     {
      "youtube": "emp7_v2tGDs",
      "canal": "Li crochês e artesanatos",
      "duracao": "1:11:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-boho",
    "titulo": "Bolsa boho",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "qJ7cKc4H7yg",
      "canal": "Lany Artes Crochê",
      "duracao": "38:16"
     },
     {
      "youtube": "-5mUDrSt-ZI",
      "canal": "Dazz Crochê",
      "duracao": "32:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/pochete",
    "titulo": "Pochete",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "q7L1uwwUuXc",
      "canal": "Tutorial crochê por Adri",
      "duracao": "39:51"
     },
     {
      "youtube": "01C49JsnsTw",
      "canal": "Mariana Enacles",
      "duracao": "21:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/capa-de-notebook",
    "titulo": "Capa de notebook",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "K42UchYklPo",
      "canal": "Kauana Santos crochê 🧶",
      "duracao": "24:51"
     },
     {
      "youtube": "pCoBhZQLuR0",
      "canal": "Kedyma Aquino | Pitica Ateliê",
      "duracao": "38:48"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/capa-de-tablet",
    "titulo": "Capa de tablet",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xk3raP17W58",
      "canal": "Ateliê Joana Fernandes Crochê Moderno",
      "duracao": "17:26"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-documentos",
    "titulo": "Porta-documentos",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_N0_8ITbsVc",
      "canal": "Danny'S Crochetaria",
      "duracao": "18:31"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-cartao",
    "titulo": "Porta-cartão",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uo4DupcrQtI",
      "canal": "Pittys Arts",
      "duracao": "16:17"
     },
     {
      "youtube": "pLMyEhmT-vw",
      "canal": "VZ crochê",
      "duracao": "23:05"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-bucket",
    "titulo": "Bolsa bucket",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GZPUpYiu3_Q",
      "canal": "Ateliê da Jô",
      "duracao": "31:44"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-estrela",
    "titulo": "Bolsa estrela",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uJp52_UveqY",
      "canal": "Marcelo Nunes Croche",
      "duracao": "40:03"
     },
     {
      "youtube": "2pv8dHk2kkY",
      "canal": "Raquel Dayo",
      "duracao": "29:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-coracao",
    "titulo": "Bolsa coração",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "UN2-_uNhBCw",
      "canal": "Danny crochet",
      "duracao": "44:00"
     },
     {
      "youtube": "ExRyvMkldQ4",
      "canal": "Tutorial crochê por Adri",
      "duracao": "42:44"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-rafia",
    "titulo": "Bolsa de ráfia",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-oNkkB9L2N8",
      "canal": "Danny'S Crochetaria",
      "duracao": "51:22"
     },
     {
      "youtube": "_DwYA3zYB-g",
      "canal": "Le Mon Crochet",
      "duracao": "1:05:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-grande",
    "titulo": "Bolsa grande",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "46VaROuf9qo",
      "canal": "Dazz Crochê",
      "duracao": "31:30"
     },
     {
      "youtube": "GGBwi-eeYF8",
      "canal": "Danny crochet",
      "duracao": "1:16:13"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-de-manga-longa",
    "titulo": "Blusa de manga longa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "COfl3Abw3B0",
      "canal": "gabi",
      "duracao": "28:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-de-inverno",
    "titulo": "Blusa de inverno",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "KnxUfa0icRo",
      "canal": "Aline Silva Crochê",
      "duracao": "18:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-ombro-a-ombro",
    "titulo": "Blusa ombro a ombro",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "udd-nzMotfo",
      "canal": "Crochê da Jú Nóbrega",
      "duracao": "17:11"
     },
     {
      "youtube": "tiVbvUXp818",
      "canal": "Ateliê Mari Linhas",
      "duracao": "43:09"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-ciganinha",
    "titulo": "Blusa ciganinha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CVYI-jjVOPM",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "24:05"
     },
     {
      "youtube": "F6Q5hUm03fg",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "24:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-de-squares",
    "titulo": "Cropped de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "lJLIRudEEBQ",
      "canal": "Vane Kosta Crochetaria",
      "duracao": "44:08"
     },
     {
      "youtube": "j8upHo9whHs",
      "canal": "Julia Rildy Crochê",
      "duracao": "21:31"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-de-manga",
    "titulo": "Cropped de manga",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uxiQLVzi7HY",
      "canal": "L a n g e | Crochê & Inspiração",
      "duracao": "28:49"
     },
     {
      "youtube": "DqFKimiJe2E",
      "canal": "Carolina Suhett",
      "duracao": "16:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bata-de-croche",
    "titulo": "Bata de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "eP6NZSzM5II",
      "canal": "Marie Castro",
      "duracao": "3:58"
     },
     {
      "youtube": "aonOCqWXnBc",
      "canal": "Gabriella Rhayssa",
      "duracao": "5:49"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/tunica-de-croche",
    "titulo": "Túnica de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "23MTVXRq7Rw",
      "canal": "Well Croche",
      "duracao": "35:44"
     },
     {
      "youtube": "j28UcxR5-1g",
      "canal": "D3 Crochet",
      "duracao": "29:25"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-longo",
    "titulo": "Vestido longo",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "0zJGUkZ4xeE",
      "canal": "Edna á Fadinha",
      "duracao": "27:47"
     },
     {
      "youtube": "Ja0iwA4x4nQ",
      "canal": "ponto a ponto",
      "duracao": "1:00:42"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-de-praia",
    "titulo": "Vestido de praia",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "1N_74lkGwhw",
      "canal": "NJ CROCHÊ 🧶",
      "duracao": "36:35"
     },
     {
      "youtube": "d3urXt6e08c",
      "canal": "Glaucia Tamiossi Artes em Crochê",
      "duracao": "54:49"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/macacao-adulto",
    "titulo": "Macacão adulto",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xotCu1YeGzA",
      "canal": "Flávia Frota crochê",
      "duracao": "10:57"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/calca-de-croche",
    "titulo": "Calça de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "9TBJYmpg13w",
      "canal": "O Mundo das Arteiras | Arte, crochê e rotina",
      "duracao": "42:55"
     },
     {
      "youtube": "zQtMV7l8Jn8",
      "canal": "ponto a ponto",
      "duracao": "38:30"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saia-longa",
    "titulo": "Saia longa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "J7Y_7mZ3voI",
      "canal": "ponto a ponto",
      "duracao": "25:28"
     },
     {
      "youtube": "I0L69RsDqu0",
      "canal": "Rosa Artes crochê",
      "duracao": "34:25"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saia-midi",
    "titulo": "Saia midi",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zbu5ndD0-NM",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "38:58"
     },
     {
      "youtube": "cbxM2fw-TC0",
      "canal": "FRAN FIOS E PONTOS",
      "duracao": "34:08"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/maio-de-croche",
    "titulo": "Maiô de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cwkRvnT-axw",
      "canal": "@CrisTelesCrochê",
      "duracao": "56:09"
     },
     {
      "youtube": "UG_hvvBydaY",
      "canal": "Vanessa Artes Crochê",
      "duracao": "45:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/jaqueta-de-croche",
    "titulo": "Jaqueta de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iaV7N-IHYeQ",
      "canal": "Juliana Faz Crochê 🧶",
      "duracao": "29:50"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/casaco-de-croche",
    "titulo": "Casaco de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cvQtaaYcfFw",
      "canal": "Caroline Andrea - Linhas e Fios",
      "duracao": "16:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolero-de-croche",
    "titulo": "Bolero de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3-zOgsvIXEA",
      "canal": "lunati crochet",
      "duracao": "25:26"
     },
     {
      "youtube": "UogV9nxlx5Q",
      "canal": "Matre Crochê",
      "duracao": "24:40"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/xale-triangular",
    "titulo": "Xale triangular",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GlsxSeVT3oE",
      "canal": "Procurando Ideias com Penha",
      "duracao": "31:22"
     },
     {
      "youtube": "5i8CVwAXkFY",
      "canal": "Cami Winkler",
      "duracao": "30:22"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/estola-de-croche",
    "titulo": "Estola de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "GHpUSvU_d9o",
      "canal": "Ana Cida",
      "duracao": "12:32"
     },
     {
      "youtube": "H7Gd_nhig6c",
      "canal": "Jane Vallim Croché",
      "duracao": "22:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cachecol-infinito",
    "titulo": "Cachecol infinito",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-9D8Hgrp890",
      "canal": "Crochê com Carol Macieira",
      "duracao": "10:27"
     },
     {
      "youtube": "lvBuOH1POo4",
      "canal": "Procurando Ideias com Penha",
      "duracao": "21:47"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gorro-masculino",
    "titulo": "Gorro masculino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "PLsQwUgQOvY",
      "canal": "JNY Crochê",
      "duracao": "20:25"
     },
     {
      "youtube": "VnxSPW9bo6Q",
      "canal": "Suellen Pontes",
      "duracao": "20:41"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bone-de-croche",
    "titulo": "Boné de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "sbe4rR0YIWg",
      "canal": "Ateliê Cris Souza - Artes em Crochê e Pontos de Crochê - Cris Souza Amor pela arte",
      "duracao": "27:57"
     },
     {
      "youtube": "LsoCZS1olZQ",
      "canal": "Pontinho do crochê",
      "duracao": "43:39"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/chapeu-panama",
    "titulo": "Chapéu panamá",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DrkgvH0mmNk",
      "canal": "Marcia Lobo Crochê",
      "duracao": "32:25"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/tiara-de-flores",
    "titulo": "Tiara de flores",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "94_ZDbXnffI",
      "canal": "Marinarttes Vídeos",
      "duracao": "12:57"
     },
     {
      "youtube": "YQJ5UPWKsi8",
      "canal": "Gleici'sCrochet",
      "duracao": "13:59"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/rede-de-cabelo",
    "titulo": "Rede de cabelo",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "MjoThnXb5iw",
      "canal": "Rose Castilho Crochê",
      "duracao": "15:44"
     },
     {
      "youtube": "vQ4trbPjHtg",
      "canal": "zhaia croche",
      "duracao": "28:28"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/brinco-de-argola",
    "titulo": "Brinco de argola",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ylmBXjJrabk",
      "canal": "Marcia Lobo Crochê",
      "duracao": "11:10"
     },
     {
      "youtube": "J49uUOdlmEY",
      "canal": "AteLilier",
      "duracao": "11:39"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/brinco-de-flor",
    "titulo": "Brinco de flor",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "SYXHFMQYcLk",
      "canal": "Criativa Tube",
      "duracao": "7:11"
     },
     {
      "youtube": "9cYsraE9YRs",
      "canal": "Deisi Cardoso",
      "duracao": "9:08"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/maxi-brinco",
    "titulo": "Maxi brinco",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iexU-u6kLl4",
      "canal": "Mary.crochê",
      "duracao": "26:02"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/brinco-de-franja",
    "titulo": "Brinco de franja",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "oOer0rfr1ek",
      "canal": "Arte handmade",
      "duracao": "30:05"
     },
     {
      "youtube": "lNlb-YFoAPo",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "12:09"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/tornozeleira",
    "titulo": "Tornozeleira",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uV_ksGQzFE8",
      "canal": "Arte handmade",
      "duracao": "17:17"
     },
     {
      "youtube": "J2pJ3wiGbw8",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "9:31"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/broche-de-croche",
    "titulo": "Broche de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "kyRiXtJMwWY",
      "canal": "zhaia croche",
      "duracao": "13:55"
     },
     {
      "youtube": "Pue_e0Svdwg",
      "canal": "Crochetaria Fio de Malha",
      "duracao": "16:21"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gravata-de-croche",
    "titulo": "Gravata de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_W0t-K8RHRQ",
      "canal": "Keyla Arte em Crochê",
      "duracao": "29:30"
     },
     {
      "youtube": "KCowVPBRX88",
      "canal": "Renata Amigurumis",
      "duracao": "25:06"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gravata-borboleta",
    "titulo": "Gravata borboleta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "FbA18qbhegM",
      "canal": "Fatinha Artesã",
      "duracao": "44:46"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/alca-de-celular",
    "titulo": "Alça de celular",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "W8oVfvDE_EE",
      "canal": "Ju quem fez",
      "duracao": "9:08"
     },
     {
      "youtube": "lNEm_zUCWm4",
      "canal": "Leila Nunes designer crochê",
      "duracao": "8:52"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cordao-de-oculos",
    "titulo": "Cordão de óculos",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "wjrh4wJ8ssk",
      "canal": "Lillian Crochê & Cursos com Amor",
      "duracao": "36:54"
     },
     {
      "youtube": "0vvJHBP_XQc",
      "canal": "Meu crochê ponto a ponto",
      "duracao": "17:17"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/capa-de-caderno",
    "titulo": "Capa de caderno",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3vtLuuPMJos",
      "canal": "Crochê Descomplicado",
      "duracao": "54:39"
     },
     {
      "youtube": "qjgzSw1tpbw",
      "canal": "Círculo Ltda",
      "duracao": "12:58"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-batom",
    "titulo": "Porta-batom",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Rs-8nAo0_II",
      "canal": "Anne Galante - Escola de Artes Manuais",
      "duracao": "11:07"
     },
     {
      "youtube": "eckdoM0Zkps",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "20:38"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/porta-joias",
    "titulo": "Porta-joias",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "lQDJEEO1LGg",
      "canal": "Ma crochês",
      "duracao": "21:54"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/sandalia-de-croche",
    "titulo": "Sandália de crochê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "cf0Jvb_Mlgo",
      "canal": "Tiny Tots Pezinhos",
      "duracao": "36:12"
     },
     {
      "youtube": "0qFHr7ovLXY",
      "canal": "Lily baby sapatinhos",
      "duracao": "32:39"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/rasteirinha",
    "titulo": "Rasteirinha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "BoJv6iQhKUw",
      "canal": "Tiny Tots Pezinhos",
      "duracao": "30:35"
     },
     {
      "youtube": "uUdGIIUvySo",
      "canal": "Rose Sabino Crochê",
      "duracao": "25:48"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/sapatilha-adulto",
    "titulo": "Sapatilha adulto",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "FaAL3j6s-RQ",
      "canal": "Ateliê Cris Souza - Artes em Crochê",
      "duracao": "25:19"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/colete-masculino",
    "titulo": "Colete masculino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "AdIuQvXtksc",
      "canal": "Jackie Fonseca Croche",
      "duracao": "39:38"
     },
     {
      "youtube": "IMBQrGPi3ME",
      "canal": "Círculo Ltda",
      "duracao": "1:17:21"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/camisa-masculina",
    "titulo": "Camisa masculina",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "lFG5ovW5ikI",
      "canal": "Pablo Crochê",
      "duracao": "19:59"
     },
     {
      "youtube": "HlnPNDOxvck",
      "canal": "Arte Paty",
      "duracao": "45:14"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-masculina",
    "titulo": "Blusa masculina",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "lxQctT1d2bg",
      "canal": "Vanessa Artes Crochê",
      "duracao": "56:05"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/biquini-cortininha",
    "titulo": "Biquíni cortininha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ABerNOLKddg",
      "canal": "Meu mágico mundo",
      "duracao": "33:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saida-de-praia-longa",
    "titulo": "Saída de praia longa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "D-G6dmBxq34",
      "canal": "Well Croche",
      "duracao": "50:38"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-de-festa",
    "titulo": "Vestido de festa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "1JUS69-yWps",
      "canal": "Gabyy Crochê's",
      "duracao": "41:10"
     },
     {
      "youtube": "l1t2tFpXUus",
      "canal": "Aracelly Costa Atelie Croche",
      "duracao": "1:04:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cachecol-masculino",
    "titulo": "Cachecol masculino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "alYGGCtKD8o",
      "canal": "Professor Neddy Ghusmam",
      "duracao": "12:41"
     },
     {
      "youtube": "u0RuYvIpyIA",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "9:55"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/touca-de-la",
    "titulo": "Touca de lã",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "LDo9JXXYDyI",
      "canal": "Ateliê Simone Eleoterio",
      "duracao": "23:18"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-festa",
    "titulo": "Bolsa de festa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "FhKmz1v8yeY",
      "canal": "Nilze Abreu",
      "duracao": "24:52"
     },
     {
      "youtube": "ibqZgAwptUw",
      "canal": "Luciana Fressato",
      "duracao": "31:48"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-saco-de-fio-de-malha",
    "titulo": "Bolsa saco de fio de malha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "FK2IEZA4Q5I",
      "canal": "Priscila Martins",
      "duracao": "41:14"
     },
     {
      "youtube": "1qbjCZk6oyE",
      "canal": "@feitoamaoporisa",
      "duracao": "31:15"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-ombro-de-fio-de-malha",
    "titulo": "Bolsa de ombro de fio de malha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "YQiCMBYtY_4",
      "canal": "@feitoamaoporisa",
      "duracao": "41:28"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-com-alca-de-bambu",
    "titulo": "Bolsa com alça de bambu",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "oA34-bL1moc",
      "canal": "Caroline Andrea - Linhas e Fios",
      "duracao": "46:49"
     },
     {
      "youtube": "LPx5MM_t9q0",
      "canal": "MÔNICA ALMEIDA - PONTO DO CROCHÊ",
      "duracao": "21:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-com-argola",
    "titulo": "Bolsa com argola",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "0xPYyKqJRj4",
      "canal": "Ateliê da Jô",
      "duracao": "28:46"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-hexagonal",
    "titulo": "Bolsa hexagonal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "VpCPHXYkgaU",
      "canal": "Crochê by Adriana Nogueira",
      "duracao": "37:17"
     },
     {
      "youtube": "REU9Zb39Biw",
      "canal": "Camila Passadori handmade",
      "duracao": "1:12:59"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-pipoca",
    "titulo": "Bolsa ponto pipoca",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "SDdHUJ66tg8",
      "canal": "Lany Artes Crochê",
      "duracao": "38:23"
     },
     {
      "youtube": "EhiG3rPqiC8",
      "canal": "alicecrochetbags",
      "duracao": "41:54"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-puff",
    "titulo": "Bolsa ponto puff",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "2vhfFoI9mTQ",
      "canal": "Lany Artes Crochê",
      "duracao": "37:52"
     },
     {
      "youtube": "_F0wbwmekdE",
      "canal": "Lua e Luc Crochê",
      "duracao": "27:55"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-escama",
    "titulo": "Bolsa ponto escama",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "IQb_weS5Gag",
      "canal": "@feitoamaoporisa",
      "duracao": "42:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-tranca",
    "titulo": "Bolsa ponto trança",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4PP9UbB-B5k",
      "canal": "Lany Artes Crochê",
      "duracao": "52:17"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-concha",
    "titulo": "Bolsa ponto concha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "MDhdzQdGzaY",
      "canal": "Aquele Crochet",
      "duracao": "14:06"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-estrela",
    "titulo": "Bolsa ponto estrela",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "TFSSv6kUo2M",
      "canal": "Lany Artes Crochê",
      "duracao": "35:09"
     },
     {
      "youtube": "PIFnemlAAVk",
      "canal": "Li crochês e artesanatos",
      "duracao": "58:07"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-ponto-cesta",
    "titulo": "Bolsa ponto cesta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "jOhFogAiHRo",
      "canal": "Handmade by Mih",
      "duracao": "42:03"
     },
     {
      "youtube": "lZAEq9mH8v0",
      "canal": "Mary Crochê",
      "duracao": "56:38"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/bolsa-de-franja",
    "titulo": "Bolsa de franja",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "oqnn8TFunfg",
      "canal": "Tutorial crochê por Adri",
      "duracao": "30:05"
     },
     {
      "youtube": "30W9fYyr6iw",
      "canal": "Danny crochet",
      "duracao": "28:42"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-ponto-pipoca",
    "titulo": "Cropped ponto pipoca",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ozSflE9ErbY",
      "canal": "Crochêtando Arte",
      "duracao": "1:02:01"
     },
     {
      "youtube": "Ti14bQhnyvw",
      "canal": "Fio e Arte",
      "duracao": "21:24"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-frente-unica",
    "titulo": "Cropped frente única",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-wb9ETbslC4",
      "canal": "Ateliê da Jô",
      "duracao": "26:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-tomara-que-caia",
    "titulo": "Cropped tomara que caia",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "X7pOd9Bn-fk",
      "canal": "Vanessa Artes Crochê",
      "duracao": "23:11"
     },
     {
      "youtube": "Ung0-l9LL3c",
      "canal": "Juliana Abreu",
      "duracao": "16:02"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-de-manga-bufante",
    "titulo": "Cropped de manga bufante",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "o_H57PqxqZA",
      "canal": "Bruna Rocha Crochê",
      "duracao": "37:05"
     },
     {
      "youtube": "vw5vFQjbkcw",
      "canal": "Crochêtando Arte",
      "duracao": "45:56"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cropped-de-flor",
    "titulo": "Cropped de flor",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "iZh7SUOeN1M",
      "canal": "Rosa Artes crochê",
      "duracao": "26:25"
     },
     {
      "youtube": "M_IHJUKlVOI",
      "canal": "L a n g e | Crochê & Inspiração",
      "duracao": "18:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-ponto-abacaxi",
    "titulo": "Blusa ponto abacaxi",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "WUDHFAjpumE",
      "canal": "Crochê da Lu",
      "duracao": "47:36"
     },
     {
      "youtube": "w83gVpsiv4k",
      "canal": "Jane Vallim Croché",
      "duracao": "44:16"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-ponto-concha",
    "titulo": "Blusa ponto concha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "me86hf0qvgM",
      "canal": "Lia Mercês Crochê",
      "duracao": "48:16"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-de-squares",
    "titulo": "Blusa de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ECzlRVQnNBs",
      "canal": "zhaia croche",
      "duracao": "26:29"
     },
     {
      "youtube": "CqXGOJy4K7c",
      "canal": "O Mundo das Arteiras | Arte, crochê e rotina",
      "duracao": "52:35"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-gola-alta",
    "titulo": "Blusa gola alta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "15e3RCy1BwE",
      "canal": "Crochê da Jú Nóbrega",
      "duracao": "41:42"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/blusa-decote-v",
    "titulo": "Blusa decote V",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "len_yY3Za5Y",
      "canal": "ponto a ponto",
      "duracao": "50:14"
     },
     {
      "youtube": "LGeCWb18A7Y",
      "canal": "Artemize • por Joi",
      "duracao": "36:37"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-de-squares",
    "titulo": "Vestido de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Pt1EsnK5VPY",
      "canal": "Camila Giulia, Entre linhas e tons",
      "duracao": "13:16"
     },
     {
      "youtube": "RTI3wu4xUzU",
      "canal": "KHALLY | por Karina Firmino",
      "duracao": "39:34"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-ponto-abacaxi",
    "titulo": "Vestido ponto abacaxi",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "D-1cSjOo-mk",
      "canal": "Rosa Artes crochê",
      "duracao": "40:18"
     },
     {
      "youtube": "4EZUQ8HIzb4",
      "canal": "Elisângela artes",
      "duracao": "56:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-ciganinha",
    "titulo": "Vestido ciganinha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "V053W4dw76E",
      "canal": "Gabyy Crochê's",
      "duracao": "1:13:14"
     },
     {
      "youtube": "Guw8fzAOMqA",
      "canal": "Samya croche",
      "duracao": "13:39"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/vestido-curto",
    "titulo": "Vestido curto",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xcF625qeNeo",
      "canal": "Lu Alves",
      "duracao": "27:33"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saia-ponto-leque",
    "titulo": "Saia ponto leque",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "2KxR_M2qU9Q",
      "canal": "Rhosângella Arte Crochê",
      "duracao": "1:10:14"
     },
     {
      "youtube": "ZgqR3PJADBM",
      "canal": "ponto a ponto",
      "duracao": "13:30"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saia-de-squares",
    "titulo": "Saia de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "yE0J9PXEFjs",
      "canal": "Nathália do Vale Crochê",
      "duracao": "23:00"
     },
     {
      "youtube": "bVMiv1PWKvc",
      "canal": "Crochê da Soraia Otoni",
      "duracao": "38:08"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/top-de-squares",
    "titulo": "Top de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "7xL0_pnKWgk",
      "canal": "Sophia Maria",
      "duracao": "21:50"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/top-de-flor",
    "titulo": "Top de flor",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "qBVSFUg4Ctc",
      "canal": "áurea",
      "duracao": "1:01:28"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/biquini-de-flor",
    "titulo": "Biquíni de flor",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "qD0RJZ5zBDI",
      "canal": "Fio e Arte",
      "duracao": "32:33"
     },
     {
      "youtube": "yNFooFtjyYQ",
      "canal": "Crochê da Lu",
      "duracao": "1:07:09"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/saida-de-praia-de-squares",
    "titulo": "Saída de praia de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xinN0Petb0I",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "24:19"
     },
     {
      "youtube": "_RrRy0_r8-Y",
      "canal": "Crochê da Jú Nóbrega",
      "duracao": "15:45"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cardigan-ponto-puff",
    "titulo": "Cardigan ponto puff",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "hmFaESseL7E",
      "canal": "Fio e Arte",
      "duracao": "27:05"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cardigan-longo",
    "titulo": "Cardigan longo",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "6FQaVZCYe7s",
      "canal": "@CrisTelesCrochê",
      "duracao": "1:09:35"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/colete-de-squares",
    "titulo": "Colete de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "gk2AZA8ubc8",
      "canal": "Nathália do Vale Crochê",
      "duracao": "27:00"
     },
     {
      "youtube": "64HFPCUHrWM",
      "canal": "O Mundo das Arteiras | Arte, crochê e rotina",
      "duracao": "27:49"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/colete-ponto-pipoca",
    "titulo": "Colete ponto pipoca",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_aANuak8C9k",
      "canal": "Katia Missau",
      "duracao": "31:12"
     },
     {
      "youtube": "jviLYuUdF_s",
      "canal": "Professora Elidiane Madeira",
      "duracao": "41:53"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gorro-ponto-pipoca",
    "titulo": "Gorro ponto pipoca",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uFj8SsV9Az8",
      "canal": "Ateliê Cris Souza - Artes em Crochê",
      "duracao": "36:01"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/gorro-canelado",
    "titulo": "Gorro canelado",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "a5L0PQyCp0Y",
      "canal": "Diandra Crochê",
      "duracao": "5:18"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/boina-de-la",
    "titulo": "Boina de lã",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Q-w9NM3Gm0o",
      "canal": "Rubi Crafts Artesanato",
      "duracao": "34:35"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/touca-balaclava",
    "titulo": "Touca balaclava",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "NYYw4c8QPeM",
      "canal": "Aprendendo Crochê",
      "duracao": "18:47"
     },
     {
      "youtube": "8owPspyYZ1c",
      "canal": "Debora Arte em Crochê",
      "duracao": "25:28"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cachecol-ponto-pipoca",
    "titulo": "Cachecol ponto pipoca",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ZWACMhaYKhw",
      "canal": "Lany Artes Crochê",
      "duracao": "24:23"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/cachecol-com-franjas",
    "titulo": "Cachecol com franjas",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "F4zgrxDgz_A",
      "canal": "Crochê Arte em Casa",
      "duracao": "26:35"
     },
     {
      "youtube": "nru-Oreq51k",
      "canal": "ponto a ponto",
      "duracao": "10:24"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/xale-de-squares",
    "titulo": "Xale de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "RMi3Rt3vkRM",
      "canal": "Marie Castro",
      "duracao": "10:37"
     },
     {
      "youtube": "0y-nDy7UR-o",
      "canal": "Rozi Artesanato",
      "duracao": "46:25"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/poncho-de-squares",
    "titulo": "Poncho de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "HMTenZCjnf4",
      "canal": "Bianca Schultz - tricô e crochê",
      "duracao": "26:11"
     }
    ]
   },
   {
    "id": "moda-e-acessorios/chapeu-bucket-de-squares",
    "titulo": "Chapéu bucket de squares",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "eKbaVqke-5Q",
      "canal": "Armarinho São José",
      "duracao": "31:44"
     },
     {
      "youtube": "zJikAsOvTT4",
      "canal": "Jana Crochê Criativo",
      "duracao": "24:57"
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
   },
   {
    "id": "bebe-e-infantil/kit-maternidade",
    "titulo": "Kit maternidade",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "04aierfMe4k",
      "canal": "Amor Perfeito crochê e tricô",
      "duracao": "52:25"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-mocassim",
    "titulo": "Sapatinho mocassim",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "l5MSCEz-Y3c",
      "canal": "Crochê da Amanda",
      "duracao": "39:17"
     },
     {
      "youtube": "qc6tJ7NrV2c",
      "canal": "Criando Sonhos Baby 👣",
      "duracao": "1:00:55"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-sandalia",
    "titulo": "Sapatinho sandália",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Oz5lqH7Chcs",
      "canal": "Fio a Fio Crochê",
      "duracao": "49:23"
     },
     {
      "youtube": "CgiPbBov7T8",
      "canal": "Andressa Crochê",
      "duracao": "43:17"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-com-laco",
    "titulo": "Sapatinho com laço",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "TcFc9dGoCzA",
      "canal": "Camila Passadori handmade",
      "duracao": "35:27"
     },
     {
      "youtube": "xbRAApbJW1g",
      "canal": "Crochê da Alê 🧶",
      "duracao": "10:01"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-aviador",
    "titulo": "Touca aviador",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "eToFlNhmYFY",
      "canal": "Deh Correia",
      "duracao": "34:02"
     },
     {
      "youtube": "b_BxJBl0NRw",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "52:08"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/casaquinho-de-menino",
    "titulo": "Casaquinho de menino",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "SxhMYcTonwU",
      "canal": "Engel Crochê Belos Pontos",
      "duracao": "1:07:08"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/cardiga-de-bebe",
    "titulo": "Cardigã de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "onQv9ybMsVM",
      "canal": "Engel Crochê Belos Pontos",
      "duracao": "49:02"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/jardineira-de-bebe",
    "titulo": "Jardineira de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "tPvWNSPLPJY",
      "canal": "Well Croche",
      "duracao": "39:27"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/conjunto-de-bebe",
    "titulo": "Conjunto de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zNWQcgqK15s",
      "canal": "lar da vana",
      "duracao": "1:04:18"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/calca-de-bebe",
    "titulo": "Calça de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "bpTg5THDRME",
      "canal": "Jackie Fonseca Croche",
      "duracao": "26:01"
     },
     {
      "youtube": "tTG32fjY5Lc",
      "canal": "Engel Crochê para Bebê",
      "duracao": "32:15"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/salopete-de-bebe",
    "titulo": "Salopete de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "8CfwBCfkjDU",
      "canal": "Well Croche",
      "duracao": "33:15"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/capa-de-bebe",
    "titulo": "Capa de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CHlvCtwfcFc",
      "canal": "Jackie Fonseca Croche",
      "duracao": "24:56"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/polvo-para-prematuros",
    "titulo": "Polvo para prematuros",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "EWTRmPryAZo",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "43:35"
     },
     {
      "youtube": "xV6u7jr3UiM",
      "canal": "Raquel Veloso",
      "duracao": "41:25"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/tiara-de-bebe",
    "titulo": "Tiara de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "UkgEi20Cjqs",
      "canal": "Ateliê Art & Crochê",
      "duracao": "13:09"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/laco-de-bebe",
    "titulo": "Laço de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DKcaaGSmbIs",
      "canal": "Dinda Baby Store by Nara Nubia",
      "duracao": "23:33"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/bola-sensorial",
    "titulo": "Bola sensorial",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "O8g9BMevNSY",
      "canal": "Indy Ateliê",
      "duracao": "31:13"
     },
     {
      "youtube": "ZHY52sHtaL8",
      "canal": "Mania de artesã",
      "duracao": "19:57"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/blusa-infantil",
    "titulo": "Blusa infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "bYSewXUa91c",
      "canal": "Fio e Arte",
      "duracao": "16:38"
     },
     {
      "youtube": "bL5AvKKTudo",
      "canal": "JNY Crochê",
      "duracao": "45:24"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/cropped-infantil",
    "titulo": "Cropped infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "TJH3Wi_4vR0",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "18:30"
     },
     {
      "youtube": "WFNqDHClvsc",
      "canal": "Croche Bello Estilo Profa Mari",
      "duracao": "18:45"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/saia-tutu",
    "titulo": "Saia tutu",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "QjTj4GbIOs8",
      "canal": "Mundo do Tutu",
      "duracao": "7:10"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/bolsinha-infantil",
    "titulo": "Bolsinha infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "uH8pA5QVvmU",
      "canal": "silva artes crochê",
      "duracao": "42:04"
     },
     {
      "youtube": "gqURkgEVayA",
      "canal": "Feito a mão por Dai",
      "duracao": "20:26"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/gorro-infantil",
    "titulo": "Gorro infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "b4sHPK5IkPg",
      "canal": "Artes e Dicas da Claudia",
      "duracao": "17:59"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/polaina-infantil",
    "titulo": "Polaina infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "T7jtmxLTiWg",
      "canal": "Da Série Eu que Fiz Suellen de Andrade",
      "duracao": "15:43"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/cachecol-infantil",
    "titulo": "Cachecol infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DlrQq7rtr3U",
      "canal": "Cantinho do croché laura",
      "duracao": "31:46"
     },
     {
      "youtube": "DPpPpvPDd88",
      "canal": "Tricô e Tal por Rosiene",
      "duracao": "5:14"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/luvinhas-infantis",
    "titulo": "Luvinhas infantis",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "sLuMjZuwWng",
      "canal": "zan crochê e cia",
      "duracao": "21:32"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/pantufa-infantil",
    "titulo": "Pantufa infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Q0R7C5kPeGs",
      "canal": "Procurando Ideias com Penha",
      "duracao": "31:07"
     },
     {
      "youtube": "F5Rp0GIl660",
      "canal": "Rosana Ramos Crochê e Costura",
      "duracao": "17:41"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/casaquinho-infantil",
    "titulo": "Casaquinho infantil",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "q3f4E27RFwM",
      "canal": "Da Série Eu que Fiz Suellen de Andrade",
      "duracao": "38:27"
     },
     {
      "youtube": "-vtojfyF4SY",
      "canal": "Linhas Corrente",
      "duracao": "48:15"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-gatinho",
    "titulo": "Touca de gatinho",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4MOQmjX3Nc4",
      "canal": "MARLETE, ARTES EM TRICÔ",
      "duracao": "28:43"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/biquini-de-bebe",
    "titulo": "Biquíni de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "RdEhmaguc6w",
      "canal": "Gleici'sCrochet",
      "duracao": "38:15"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/chapeu-de-bebe",
    "titulo": "Chapéu de bebê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Qyp8q8Klx2g",
      "canal": "Ateliê Luisa Andrade Crochê",
      "duracao": "43:35"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/porta-mamadeira",
    "titulo": "Porta-mamadeira",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "B-Ii7JjRT_4",
      "canal": "Elaine Croche Oficial",
      "duracao": "8:17"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/manta-de-bebe-de-ponto-puff",
    "titulo": "Manta de bebê de ponto puff",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3Dqeuyp7YqU",
      "canal": "Zazá Da Silva Crochê",
      "duracao": "49:18"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/saquinho-de-dormir",
    "titulo": "Saquinho de dormir",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "P1k4Nz0cbPA",
      "canal": "Margareth Suleiman Crochê",
      "duracao": "40:56"
     },
     {
      "youtube": "f_Wo6K37vI0",
      "canal": "Margareth Suleiman",
      "duracao": "1:05:29"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/body-de-croche",
    "titulo": "Body de crochê",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Bc2vKfGKYRc",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "41:06"
     },
     {
      "youtube": "xdZHNkj98V0",
      "canal": "Fio a Fio Crochê",
      "duracao": "57:56"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-bailarina",
    "titulo": "Sapatinho bailarina",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Wml-SYsT6-o",
      "canal": "Profª Izildinha Belfiori - Moda Bebê",
      "duracao": "21:59"
     },
     {
      "youtube": "psbs_tfMG8I",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "10:18"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-coelho",
    "titulo": "Touca de coelho",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "phm3G-p6laI",
      "canal": "crochês Ivanilda da silva",
      "duracao": "24:42"
     },
     {
      "youtube": "t2TDu1Ykvog",
      "canal": "Li Alvarenga",
      "duracao": "37:19"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-raposa",
    "titulo": "Touca de raposa",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "TNJ3wqxzKxg",
      "canal": "Mimos da Malu",
      "duracao": "45:21"
     },
     {
      "youtube": "Ts8UkJGSAFY",
      "canal": "Crochê da Amanda",
      "duracao": "31:53"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/casaquinho-ponto-pipoca",
    "titulo": "Casaquinho ponto pipoca",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "e7mv8aTNQuA",
      "canal": "Leonilda Crochê",
      "duracao": "9:31"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/casaquinho-de-squares",
    "titulo": "Casaquinho de squares",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "0x9ypsgqwio",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "36:10"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/naninha-de-coelho",
    "titulo": "Naninha de coelho",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4Z9RCa10o1c",
      "canal": "Fial Barbantes",
      "duracao": "51:30"
     },
     {
      "youtube": "_mzxkp28oTk",
      "canal": "Mimos da Jô Ateliê",
      "duracao": "1:04:49"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/naninha-de-urso",
    "titulo": "Naninha de urso",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "MDlq4sjR-fQ",
      "canal": "Ariane Torres",
      "duracao": "18:40"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/naninha-de-elefante",
    "titulo": "Naninha de elefante",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "8CWFc4xrQWw",
      "canal": "Bia Fhal - Octopus Ateliê",
      "duracao": "31:19"
     },
     {
      "youtube": "aaGy18km9do",
      "canal": "Stk Artesanatos",
      "duracao": "26:16"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/mobile-de-nuvem",
    "titulo": "Móbile de nuvem",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "6EJClSS69Uo",
      "canal": "Lamuca Ateliê",
      "duracao": "16:50"
     },
     {
      "youtube": "oYCPu-qPM3g",
      "canal": "Neuzy Santana",
      "duracao": "16:49"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/mobile-de-estrelas",
    "titulo": "Móbile de estrelas",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "1mt3u_kajnY",
      "canal": "Lamuca Ateliê",
      "duracao": "9:50"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/chocalho-de-coelho",
    "titulo": "Chocalho de coelho",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "gWCXfgL2ZEA",
      "canal": "Novelo de Maria",
      "duracao": "51:29"
     },
     {
      "youtube": "Tx6MPFFoT0o",
      "canal": "AnaluCrafts",
      "duracao": "5:34"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/saida-de-maternidade-de-menino",
    "titulo": "Saída de maternidade de menino",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "K0VGZR9COw8",
      "canal": "Well Croche",
      "duracao": "50:12"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/touca-de-bebe-com-laco",
    "titulo": "Touca de bebê com laço",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "QXgvNmfwkTo",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "20:46"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/sapatinho-de-bebe-com-flor",
    "titulo": "Sapatinho de bebê com flor",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "4PGJG6aBruE",
      "canal": "Fio a Fio Crochê",
      "duracao": "54:37"
     },
     {
      "youtube": "NgM9dYxc1wQ",
      "canal": "Ateliê Mary Baby's",
      "duracao": "10:04"
     }
    ]
   },
   {
    "id": "bebe-e-infantil/macacao-de-bebe-de-la",
    "titulo": "Macacão de bebê de lã",
    "materiais": "Linha de bebê e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "6rQpZVmb7rc",
      "canal": "Well Croche",
      "duracao": "38:56"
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
   },
   {
    "id": "amigurumi/lhama",
    "titulo": "Lhama",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "0wGvc_B44Bs",
      "canal": "Glê Negri",
      "duracao": "45:15"
     },
     {
      "youtube": "ClrRYScJvKM",
      "canal": "Armarinho São José",
      "duracao": "20:09"
     }
    ]
   },
   {
    "id": "amigurumi/cervo",
    "titulo": "Cervo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "gkoYQa4bhTs",
      "canal": "Crochetando com Poly Helfstein",
      "duracao": "52:48"
     }
    ]
   },
   {
    "id": "amigurumi/esquilo",
    "titulo": "Esquilo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "K_r8nEMLyCw",
      "canal": "Sandra Barreto",
      "duracao": "50:46"
     },
     {
      "youtube": "2oYabBRYHrg",
      "canal": "Hailie Crochês",
      "duracao": "59:49"
     }
    ]
   },
   {
    "id": "amigurumi/lontra",
    "titulo": "Lontra",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "TqmfIJ00V4M",
      "canal": "francisca pereira",
      "duracao": "2:26"
     },
     {
      "youtube": "7dRfSG5ZzGk",
      "canal": "Artesã Natielle",
      "duracao": "37:17"
     }
    ]
   },
   {
    "id": "amigurumi/foca",
    "titulo": "Foca",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ozVX3m4Qzcg",
      "canal": "ART DA THA",
      "duracao": "11:17"
     }
    ]
   },
   {
    "id": "amigurumi/agua-viva",
    "titulo": "Água-viva",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "dYHc4OmpaeA",
      "canal": "Tay Encantos De Crochê",
      "duracao": "18:02"
     },
     {
      "youtube": "4SHPJRsuPCA",
      "canal": "Two Bee - Bia Moraes",
      "duracao": "24:39"
     }
    ]
   },
   {
    "id": "amigurumi/estrela-do-mar",
    "titulo": "Estrela-do-mar",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "eA5v5He96bY",
      "canal": "Lamuca Ateliê",
      "duracao": "19:14"
     },
     {
      "youtube": "iEITnBgrIjk",
      "canal": "crochê mil e um fios",
      "duracao": "54:31"
     }
    ]
   },
   {
    "id": "amigurumi/caranguejo",
    "titulo": "Caranguejo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "nYLZ_miHgMk",
      "canal": "ART DA THA",
      "duracao": "23:00"
     },
     {
      "youtube": "FC1EwORGQxM",
      "canal": "50maiscombagagem",
      "duracao": "46:12"
     }
    ]
   },
   {
    "id": "amigurumi/cavalo-marinho",
    "titulo": "Cavalo-marinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ZsCLMy6tGaU",
      "canal": "ART DA THA",
      "duracao": "34:54"
     },
     {
      "youtube": "Im3mt7jynTc",
      "canal": "Ditutti Baby",
      "duracao": "53:27"
     }
    ]
   },
   {
    "id": "amigurumi/axolote",
    "titulo": "Axolote",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "SeMKZRU8t-8",
      "canal": "Luciano Crochê",
      "duracao": "59:14"
     }
    ]
   },
   {
    "id": "amigurumi/camaleao",
    "titulo": "Camaleão",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "CBzOvANTHHM",
      "canal": "Sonhando Colorido",
      "duracao": "52:49"
     }
    ]
   },
   {
    "id": "amigurumi/jacare",
    "titulo": "Jacaré",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "OTT94WDFuCU",
      "canal": "Tiago Amigurumi",
      "duracao": "46:17"
     },
     {
      "youtube": "K0xYyKCPVZs",
      "canal": "Sandra Barreto",
      "duracao": "43:32"
     }
    ]
   },
   {
    "id": "amigurumi/dragao",
    "titulo": "Dragão",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "1P5cYD6jxvM",
      "canal": "Tiago Amigurumi",
      "duracao": "46:42"
     }
    ]
   },
   {
    "id": "amigurumi/pato",
    "titulo": "Pato",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "iZb4FY-IZ3Y",
      "canal": "Magicrochê",
      "duracao": "16:49"
     },
     {
      "youtube": "0OR47e_teEU",
      "canal": "Ma crochês",
      "duracao": "34:17"
     }
    ]
   },
   {
    "id": "amigurumi/cisne",
    "titulo": "Cisne",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "l9--2fj_qds",
      "canal": "Ateliê da Sirlei",
      "duracao": "40:05"
     },
     {
      "youtube": "XFWsImCW1Y8",
      "canal": "Tiago Amigurumi",
      "duracao": "20:01"
     }
    ]
   },
   {
    "id": "amigurumi/papagaio",
    "titulo": "Papagaio",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "VUoN-yuaPDs",
      "canal": "Meire Artesanato Em Crochê",
      "duracao": "45:59"
     },
     {
      "youtube": "EkDbspWZcyk",
      "canal": "Artes da Madalena",
      "duracao": "50:22"
     }
    ]
   },
   {
    "id": "amigurumi/tucano",
    "titulo": "Tucano",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "YQRK0jcp8m0",
      "canal": "Roh Artesanatos",
      "duracao": "49:51"
     }
    ]
   },
   {
    "id": "amigurumi/beija-flor",
    "titulo": "Beija-flor",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "JTy50PTSHMk",
      "canal": "Mary Souza crochê",
      "duracao": "57:54"
     }
    ]
   },
   {
    "id": "amigurumi/passarinho",
    "titulo": "Passarinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "t3VPkV7pMZ0",
      "canal": "Dona Maria Crocheteira",
      "duracao": "53:30"
     },
     {
      "youtube": "v-3IXCRH4h8",
      "canal": "ART DA THA",
      "duracao": "27:52"
     }
    ]
   },
   {
    "id": "amigurumi/formiga",
    "titulo": "Formiga",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "WZpJ7kKcH_Q",
      "canal": "Ene Mello Crochê & Amigurumi",
      "duracao": "32:49"
     },
     {
      "youtube": "81CgYwaOUVA",
      "canal": "Tiago Amigurumi",
      "duracao": "50:53"
     }
    ]
   },
   {
    "id": "amigurumi/minhoca",
    "titulo": "Minhoca",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "gGMhpp3eHQU",
      "canal": "anapinheiro.croche",
      "duracao": "1:06:30"
     },
     {
      "youtube": "ffM4gMoC3Jo",
      "canal": "Cândido Crochê",
      "duracao": "29:57"
     }
    ]
   },
   {
    "id": "amigurumi/caracol",
    "titulo": "Caracol",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "Zcjw8FM4B1c",
      "canal": "Tiago Amigurumi",
      "duracao": "1:04:01"
     },
     {
      "youtube": "RD5evd5GLNM",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "33:43"
     }
    ]
   },
   {
    "id": "amigurumi/libelula",
    "titulo": "Libélula",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "-GDgDr_7Hd0",
      "canal": "Márcia Souza Crochê",
      "duracao": "19:42"
     }
    ]
   },
   {
    "id": "amigurumi/cabra",
    "titulo": "Cabra",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "yXGYhhs_Yzs",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "52:56"
     }
    ]
   },
   {
    "id": "amigurumi/burrinho",
    "titulo": "Burrinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "uCoow0MQErE",
      "canal": "CROCHÊ G.M",
      "duracao": "41:53"
     },
     {
      "youtube": "SNdSUVFVVDc",
      "canal": "amigurumis BIM",
      "duracao": "41:41"
     }
    ]
   },
   {
    "id": "amigurumi/lobo",
    "titulo": "Lobo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "xaQIenO5-4g",
      "canal": "CANAL CROCHET",
      "duracao": "58:06"
     },
     {
      "youtube": "zZ0QG4wzMB4",
      "canal": "Fios Pingouin",
      "duracao": "1:21:54"
     }
    ]
   },
   {
    "id": "amigurumi/urso-polar",
    "titulo": "Urso polar",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "2-LXUQ2ElZg",
      "canal": "Ateliê Shirley Borges",
      "duracao": "53:21"
     },
     {
      "youtube": "FfMzXwESX2c",
      "canal": "Pamela Barbosa Amigurumi",
      "duracao": "30:09"
     }
    ]
   },
   {
    "id": "amigurumi/cachorro-salsicha",
    "titulo": "Cachorro salsicha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "v9EELoYHXjc",
      "canal": "anapinheiro.croche",
      "duracao": "31:51"
     },
     {
      "youtube": "je1iWBu6d18",
      "canal": "Luciane Vona",
      "duracao": "33:57"
     }
    ]
   },
   {
    "id": "amigurumi/poodle",
    "titulo": "Poodle",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "etPUkDIIOpM",
      "canal": "Naty Pereira",
      "duracao": "32:47"
     },
     {
      "youtube": "KEObUPFS7eg",
      "canal": "Fabiana Punkt Rumi",
      "duracao": "37:05"
     }
    ]
   },
   {
    "id": "amigurumi/sorvete",
    "titulo": "Sorvete",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "4AbqOVpHMXg",
      "canal": "Carine Strieder - Crochet Designer",
      "duracao": "22:46"
     },
     {
      "youtube": "nVIsFZrll1Y",
      "canal": "Linha Moderna",
      "duracao": "26:28"
     }
    ]
   },
   {
    "id": "amigurumi/cupcake",
    "titulo": "Cupcake",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "-rFYFzhyzo0",
      "canal": "Mimos da Jô Ateliê",
      "duracao": "41:39"
     },
     {
      "youtube": "rK7JDj-YH6g",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "51:55"
     }
    ]
   },
   {
    "id": "amigurumi/donut",
    "titulo": "Donut",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "gu-emT-DqDI",
      "canal": "Caco Amigurumi",
      "duracao": "31:07"
     }
    ]
   },
   {
    "id": "amigurumi/hamburguer",
    "titulo": "Hambúrguer",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "XRVZ9uL5wYo",
      "canal": "Ariane Torres",
      "duracao": "20:07"
     },
     {
      "youtube": "Hwf_3KTRQdQ",
      "canal": "Duda Crochê e Artesanatos",
      "duracao": "25:18"
     }
    ]
   },
   {
    "id": "amigurumi/morango",
    "titulo": "Morango",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "cBdZJxRGqsE",
      "canal": "Mariana Fontoura",
      "duracao": "24:49"
     }
    ]
   },
   {
    "id": "amigurumi/banana",
    "titulo": "Banana",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "dp9p3xg4tog",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "16:38"
     },
     {
      "youtube": "Zf2cUjcQp1I",
      "canal": "Glê Negri",
      "duracao": "34:23"
     }
    ]
   },
   {
    "id": "amigurumi/melancia",
    "titulo": "Melancia",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "Dg_sGVB0Dm0",
      "canal": "Arte com EuroRoma",
      "duracao": "25:36"
     },
     {
      "youtube": "KArxQO_NrBE",
      "canal": "Adrielle Alves - Ami Maker",
      "duracao": "49:34"
     }
    ]
   },
   {
    "id": "amigurumi/abacaxi",
    "titulo": "Abacaxi",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "WTRRfe3DuHs",
      "canal": "Mimos da Jô Ateliê",
      "duracao": "22:03"
     },
     {
      "youtube": "AiCfvPk_DtU",
      "canal": "Mariana Fontoura",
      "duracao": "13:37"
     }
    ]
   },
   {
    "id": "amigurumi/legumes",
    "titulo": "Legumes",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "gpyxpT92mfA",
      "canal": "Sônia Nogueira CROCHÊ & VARIEDADES",
      "duracao": "5:53"
     }
    ]
   },
   {
    "id": "amigurumi/pao",
    "titulo": "Pão",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "-PLioyu-ljs",
      "canal": "Amigusrumi Amigurumi",
      "duracao": "51:29"
     },
     {
      "youtube": "inG2ahd5DaY",
      "canal": "Pedagogia do Crochê",
      "duracao": "16:15"
     }
    ]
   },
   {
    "id": "amigurumi/xicara-de-cafe",
    "titulo": "Xícara de café",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "2QB3gYZJ-tQ",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "28:20"
     },
     {
      "youtube": "N_RUC70Vc20",
      "canal": "silva artes crochê",
      "duracao": "31:46"
     }
    ]
   },
   {
    "id": "amigurumi/bolo",
    "titulo": "Bolo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "1vqIIwSO38A",
      "canal": "Vanessa Artes Crochê",
      "duracao": "17:44"
     },
     {
      "youtube": "25WSgyAfe-s",
      "canal": "amigaday",
      "duracao": "27:12"
     }
    ]
   },
   {
    "id": "amigurumi/lua-e-estrelas",
    "titulo": "Lua e estrelas",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "6JNtxxnWotI",
      "canal": "Dona Maria Crocheteira",
      "duracao": "22:05"
     },
     {
      "youtube": "ViWqPIGynAE",
      "canal": "Dazz Crochê",
      "duracao": "9:12"
     }
    ]
   },
   {
    "id": "amigurumi/sol",
    "titulo": "Sol",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "IUQkRH-bJ5o",
      "canal": "Ju Artes e Amigurumi",
      "duracao": "20:47"
     },
     {
      "youtube": "VZ3nZLUJmjE",
      "canal": "Dazz Crochê",
      "duracao": "14:44"
     }
    ]
   },
   {
    "id": "amigurumi/planeta",
    "titulo": "Planeta",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "dobXUu9VU3g",
      "canal": "Lamuca Ateliê",
      "duracao": "8:31"
     },
     {
      "youtube": "P81rTijTaK4",
      "canal": "Meu Atelie Croche",
      "duracao": "1:11:02"
     }
    ]
   },
   {
    "id": "amigurumi/foguete",
    "titulo": "Foguete",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "NxIVG4F0bkY",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "50:47"
     },
     {
      "youtube": "v35trKHFUyA",
      "canal": "Linha Moderna",
      "duracao": "1:02:31"
     }
    ]
   },
   {
    "id": "amigurumi/carrinho",
    "titulo": "Carrinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "W2PRiK9d18w",
      "canal": "Magicrochê",
      "duracao": "37:18"
     }
    ]
   },
   {
    "id": "amigurumi/aviao",
    "titulo": "Avião",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "JNPV3vJY4_o",
      "canal": "Pontos e Peças Marly Thibes",
      "duracao": "28:08"
     },
     {
      "youtube": "sFlKZlTfnm0",
      "canal": "Lamuca Ateliê",
      "duracao": "26:26"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-bailarina",
    "titulo": "Boneca bailarina",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "vAuS-Yw_ZIA",
      "canal": "Ateliê 1Máximo",
      "duracao": "42:00"
     },
     {
      "youtube": "lHMe2q7PyEg",
      "canal": "Amigulumis",
      "duracao": "46:07"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-negra",
    "titulo": "Boneca negra",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_j1UZxPk0FM",
      "canal": "Vinde a Mim",
      "duracao": "2:09"
     },
     {
      "youtube": "4ACAOwhgr_g",
      "canal": "bru_amigurumis",
      "duracao": "1:20:36"
     }
    ]
   },
   {
    "id": "amigurumi/boneco-menino",
    "titulo": "Boneco menino",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "3lMIHLnGzSo",
      "canal": "Ternurarte Amigurumi",
      "duracao": "53:29"
     },
     {
      "youtube": "3hbctkzYu7k",
      "canal": "Feito a Mão Por Mari Trevisan",
      "duracao": "44:10"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-com-roupas-trocaveis",
    "titulo": "Boneca com roupas trocáveis",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "CW9Uz4vCjqM",
      "canal": "Fátima Moraes | Designer de Amigurumi",
      "duracao": "9:10"
     }
    ]
   },
   {
    "id": "amigurumi/bebe-amigurumi",
    "titulo": "Bebê amigurumi",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "fsbKn1-Pv7M",
      "canal": "Arte em Crochê - Flavia Santana",
      "duracao": "1:03:23"
     },
     {
      "youtube": "c_Obc7yFhzc",
      "canal": "Ma crochês",
      "duracao": "38:36"
     }
    ]
   },
   {
    "id": "amigurumi/palhaco",
    "titulo": "Palhaço",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "DnV9kI5odh0",
      "canal": "NetaDeMaria",
      "duracao": "19:20"
     }
    ]
   },
   {
    "id": "amigurumi/fada",
    "titulo": "Fada",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "AZ_XVyqDegI",
      "canal": "Mirinha",
      "duracao": "2:05"
     },
     {
      "youtube": "OYXnKIVJd38",
      "canal": "Tiago Amigurumi",
      "duracao": "38:16"
     }
    ]
   },
   {
    "id": "amigurumi/astronauta",
    "titulo": "Astronauta",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "Y0BqZBfUkvQ",
      "canal": "Linha Moderna",
      "duracao": "1:13:01"
     },
     {
      "youtube": "EC3Ekule-60",
      "canal": "Ateliê Jéssica Brandão",
      "duracao": "20:53"
     }
    ]
   },
   {
    "id": "amigurumi/medica",
    "titulo": "Médica",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "131LLzcDoVU",
      "canal": "Fátima Moraes | Designer de Amigurumi",
      "duracao": "18:13"
     }
    ]
   },
   {
    "id": "amigurumi/monstrinho",
    "titulo": "Monstrinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "0uvW05yDKjs",
      "canal": "Amigurumi - Fernanda tutubi",
      "duracao": "14:55"
     },
     {
      "youtube": "-HsgVXAEe98",
      "canal": "Ateliê da Vó Bisa",
      "duracao": "48:22"
     }
    ]
   },
   {
    "id": "amigurumi/robo",
    "titulo": "Robô",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "TKVtDdEf-9A",
      "canal": "Glê Negri",
      "duracao": "2:53"
     }
    ]
   },
   {
    "id": "amigurumi/fantasminha",
    "titulo": "Fantasminha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "yfEU1OhV4Ps",
      "canal": "Ateliê da Vik",
      "duracao": "17:37"
     },
     {
      "youtube": "h9p2J3HRgxs",
      "canal": "Linhas Corrente",
      "duracao": "16:30"
     }
    ]
   },
   {
    "id": "amigurumi/cabelo-de-boneca",
    "titulo": "Cabelo de boneca",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "eTVie4mBLHs",
      "canal": "Cleide Amaral amigurumi",
      "duracao": "18:18"
     },
     {
      "youtube": "d2xeb2uKtSE",
      "canal": "Crochê da Alê 🧶",
      "duracao": "30:18"
     }
    ]
   },
   {
    "id": "amigurumi/nariz-e-focinho",
    "titulo": "Nariz e focinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "PE4H2BeqZuU",
      "canal": "Amis Crochê",
      "duracao": "8:09"
     }
    ]
   },
   {
    "id": "amigurumi/orelhas-de-amigurumi",
    "titulo": "Orelhas de amigurumi",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "k6aO3GzRYAU",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "52:03"
     },
     {
      "youtube": "K1HlmlqsytE",
      "canal": "Crochê com Mari Trevisan",
      "duracao": "5:21"
     }
    ]
   },
   {
    "id": "amigurumi/bracos-articulados",
    "titulo": "Braços articulados",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "FP_7PzOHLuE",
      "canal": "Amor em Crochê by Deb",
      "duracao": "39:49"
     },
     {
      "youtube": "9ebktcCcL2U",
      "canal": "Amis Crochê",
      "duracao": "10:31"
     }
    ]
   },
   {
    "id": "amigurumi/amigurumi-com-arame",
    "titulo": "Amigurumi com arame",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "2HCPj58jxD0",
      "canal": "Feito a Mão Por Mari Trevisan",
      "duracao": "7:14"
     },
     {
      "youtube": "TTFfvm2NXUM",
      "canal": "Deisi Cardoso",
      "duracao": "5:59"
     }
    ]
   },
   {
    "id": "amigurumi/encher-o-amigurumi",
    "titulo": "Encher o amigurumi",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "sr82P3RdLzE",
      "canal": "Emanuella Lemos - Caiu na Teia",
      "duracao": "9:22"
     },
     {
      "youtube": "bUb7nhfO5YQ",
      "canal": "Ditutti Baby",
      "duracao": "7:33"
     }
    ]
   },
   {
    "id": "amigurumi/mini-amigurumi",
    "titulo": "Mini amigurumi",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_zd_cy335N4",
      "canal": "Laura Rosa 🌹 Mimos de crochê",
      "duracao": "13:45"
     }
    ]
   },
   {
    "id": "amigurumi/amigurumi-gigante",
    "titulo": "Amigurumi gigante",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "LgvJuwjp2Tk",
      "canal": "Espaco Chelmi",
      "duracao": "57:11"
     }
    ]
   },
   {
    "id": "amigurumi/coelho-de-orelhas-longas",
    "titulo": "Coelho de orelhas longas",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "k4f0Vl8xdpQ",
      "canal": "Ateliê 1Máximo",
      "duracao": "43:24"
     }
    ]
   },
   {
    "id": "amigurumi/pinguim-bebe",
    "titulo": "Pinguim bebê",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "J67a243kNOo",
      "canal": "Dri versão e arte",
      "duracao": "57:00"
     }
    ]
   },
   {
    "id": "amigurumi/baleia-bebe",
    "titulo": "Baleia bebê",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ZzmfvKVhhf0",
      "canal": "Ateliê Flávia Alessandra",
      "duracao": "15:27"
     }
    ]
   },
   {
    "id": "amigurumi/coruja-chaveiro",
    "titulo": "Coruja chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "rIYQIzhRUec",
      "canal": "Chaveiro Doce",
      "duracao": "16:20"
     },
     {
      "youtube": "i7Tlh7zK6zI",
      "canal": "Yedabellegurumis",
      "duracao": "16:52"
     }
    ]
   },
   {
    "id": "amigurumi/raposinha",
    "titulo": "Raposinha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "gtF4KB1rIWw",
      "canal": "Luaji Crochê",
      "duracao": "30:31"
     },
     {
      "youtube": "TpTZTOT3-bs",
      "canal": "Bertini Ateliê",
      "duracao": "30:57"
     }
    ]
   },
   {
    "id": "amigurumi/ovelhinha-bebe",
    "titulo": "Ovelhinha bebê",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ryZNsqLNEYk",
      "canal": "Ternurarte Amigurumi",
      "duracao": "33:02"
     },
     {
      "youtube": "pLHS4qbgnP0",
      "canal": "Amanda Coelho Crochê",
      "duracao": "29:09"
     }
    ]
   },
   {
    "id": "amigurumi/abelhinha-chaveiro",
    "titulo": "Abelhinha chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "G3kDgP7OxN0",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "34:10"
     },
     {
      "youtube": "B4B818KZaI0",
      "canal": "Leticia Berniche - Lê Arts Crochê",
      "duracao": "29:58"
     }
    ]
   },
   {
    "id": "amigurumi/sapinho-de-pelucia",
    "titulo": "Sapinho de pelúcia",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "JxWoklYXCyc",
      "canal": "Ateliê Shirley Borges",
      "duracao": "1:01:06"
     }
    ]
   },
   {
    "id": "amigurumi/polvo-reversivel",
    "titulo": "Polvo reversível",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "1VrrhFojq58",
      "canal": "Fial Barbantes",
      "duracao": "43:04"
     },
     {
      "youtube": "so6SlYXTgWE",
      "canal": "Priscilla Berghauser Crochê",
      "duracao": "1:16:03"
     }
    ]
   },
   {
    "id": "amigurumi/bola-de-futebol",
    "titulo": "Bola de futebol",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "1WfZgfcHO0Q",
      "canal": "Chaveiro Doce",
      "duracao": "24:34"
     },
     {
      "youtube": "uHq3QH95h-Y",
      "canal": "AmiguJUmi por Juliana Penhorate",
      "duracao": "26:55"
     }
    ]
   },
   {
    "id": "amigurumi/peixinho-chaveiro",
    "titulo": "Peixinho chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "kR9OTbfnPGs",
      "canal": "CROCHÊ G.M",
      "duracao": "19:37"
     },
     {
      "youtube": "bMcgVo3tAOU",
      "canal": "Ju Artes e Amigurumi",
      "duracao": "12:15"
     }
    ]
   },
   {
    "id": "amigurumi/cactos-chaveiro",
    "titulo": "Cactos chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "9MTzG0iaYdk",
      "canal": "Lojas Da Lis Crochê",
      "duracao": "28:05"
     }
    ]
   },
   {
    "id": "amigurumi/coelha-de-vestido",
    "titulo": "Coelha de vestido",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "EtsxnqTrhWA",
      "canal": "Glê Negri",
      "duracao": "15:24"
     },
     {
      "youtube": "N9lM03Y6L6c",
      "canal": "Ma crochês",
      "duracao": "13:57"
     }
    ]
   },
   {
    "id": "amigurumi/cachorro-com-roupinha",
    "titulo": "Cachorro com roupinha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "-ccfjFZDfic",
      "canal": "Nanda Crochês",
      "duracao": "46:03"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-de-vestido-de-festa",
    "titulo": "Boneca de vestido de festa",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UCOAGEGoZ_w",
      "canal": "Raquel Gaúcha Crochet",
      "duracao": "47:10"
     },
     {
      "youtube": "Ux62ddbe_RM",
      "canal": "Dona Boneca Crochet",
      "duracao": "33:25"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-chaveiro",
    "titulo": "Boneca chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "9j82G86ZEhA",
      "canal": "Gislene crochê",
      "duracao": "48:02"
     },
     {
      "youtube": "OTfvrsoFF-o",
      "canal": "Fátima Dantas Crochê",
      "duracao": "49:06"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-de-cabelo-cacheado",
    "titulo": "Boneca de cabelo cacheado",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "c4Yy_tkIXpE",
      "canal": "Pingo de Algodão Ateliê",
      "duracao": "17:59"
     },
     {
      "youtube": "c4mpjB8su4Y",
      "canal": "Naty Pereira",
      "duracao": "12:50"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-noiva",
    "titulo": "Boneca noiva",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_d9KFwW4Jeo",
      "canal": "Dona Boneca Crochet",
      "duracao": "21:08"
     },
     {
      "youtube": "r6eU0GxGHIc",
      "canal": "Raquel Gaúcha Crochet",
      "duracao": "31:37"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-princesa",
    "titulo": "Boneca princesa",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "b6dCqMs_FgI",
      "canal": "Anny Servelin",
      "duracao": "31:48"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-com-trancas",
    "titulo": "Boneca com tranças",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "_PXXJ2cI--Y",
      "canal": "Kira's Atelier",
      "duracao": "8:42"
     },
     {
      "youtube": "lKMUayJ8ANM",
      "canal": "Ateliê 1Máximo",
      "duracao": "52:36"
     }
    ]
   },
   {
    "id": "amigurumi/ursinha-bailarina",
    "titulo": "Ursinha bailarina",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "fCc6YJ6a5jE",
      "canal": "Cláudia Stolf",
      "duracao": "47:24"
     },
     {
      "youtube": "Rbnxaj-T4cY",
      "canal": "Ateliê Shirley Borges",
      "duracao": "1:00:01"
     }
    ]
   },
   {
    "id": "amigurumi/boneca-vovo",
    "titulo": "Boneca vovó",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "cyh03u1kJig",
      "canal": "Feito a Mão Por Mari Trevisan",
      "duracao": "38:13"
     },
     {
      "youtube": "Yl797EEZHrI",
      "canal": "Eu Artes Crochê",
      "duracao": "26:27"
     }
    ]
   },
   {
    "id": "amigurumi/galo",
    "titulo": "Galo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "H6thVnOnSzs",
      "canal": "May Amigurumis",
      "duracao": "52:55"
     },
     {
      "youtube": "mgAEmeiTj6s",
      "canal": "CROCHÊ G.M",
      "duracao": "33:45"
     }
    ]
   },
   {
    "id": "amigurumi/rinoceronte",
    "titulo": "Rinoceronte",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "hRnwsPKGJbc",
      "canal": "CANAL CROCHET",
      "duracao": "1:15:04"
     }
    ]
   },
   {
    "id": "amigurumi/zebra",
    "titulo": "Zebra",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "sxLjHv_eoPg",
      "canal": "Ateliê Shirley Borges",
      "duracao": "59:27"
     },
     {
      "youtube": "i2kC5pA2AW0",
      "canal": "Tiago Amigurumi",
      "duracao": "48:02"
     }
    ]
   },
   {
    "id": "amigurumi/onca-pintada",
    "titulo": "Onça-pintada",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "vwjQZLclvZQ",
      "canal": "CROCHÊ G.M",
      "duracao": "35:32"
     },
     {
      "youtube": "0pe0irXZDzA",
      "canal": "CAmigurumi",
      "duracao": "1:00"
     }
    ]
   },
   {
    "id": "amigurumi/capivara",
    "titulo": "Capivara",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "N2GsmiOexiQ",
      "canal": "Vanessa Cunha Artesanato",
      "duracao": "20:26"
     },
     {
      "youtube": "WYEqkb3NHRw",
      "canal": "Tiago Amigurumi",
      "duracao": "37:16"
     }
    ]
   },
   {
    "id": "amigurumi/tamandua",
    "titulo": "Tamanduá",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "558czTtJYUI",
      "canal": "Artesã Natielle",
      "duracao": "41:29"
     },
     {
      "youtube": "EhBz1Xwv5hE",
      "canal": "Meu Mundo Mágico",
      "duracao": "4:04"
     }
    ]
   },
   {
    "id": "amigurumi/tatu",
    "titulo": "Tatu",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "M7W6aFXCS3w",
      "canal": "Francinilda Crochê",
      "duracao": "1:12:43"
     },
     {
      "youtube": "m_LH11vVaiY",
      "canal": "Dicas da Dani variados",
      "duracao": "59:47"
     }
    ]
   },
   {
    "id": "amigurumi/mico-leao-dourado",
    "titulo": "Mico-leão-dourado",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "vfh-cG2Xevc",
      "canal": "Linhas Corrente",
      "duracao": "10:40"
     }
    ]
   },
   {
    "id": "amigurumi/arara-azul",
    "titulo": "Arara-azul",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "D-XiGGBMACk",
      "canal": "Meire Artesanato Em Crochê",
      "duracao": "49:54"
     },
     {
      "youtube": "O6Kry-jz1kI",
      "canal": "Artesã Natielle",
      "duracao": "1:17:17"
     }
    ]
   },
   {
    "id": "amigurumi/boto-cor-de-rosa",
    "titulo": "Boto-cor-de-rosa",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "H7RfJlq4lJw",
      "canal": "Mania de Arte",
      "duracao": "53:33"
     },
     {
      "youtube": "6I6m50Q5aMs",
      "canal": "Artesã Natielle",
      "duracao": "49:38"
     }
    ]
   },
   {
    "id": "amigurumi/lobo-guara",
    "titulo": "Lobo-guará",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "I8KJjxluegY",
      "canal": "Artesã Natielle",
      "duracao": "1:05:05"
     }
    ]
   },
   {
    "id": "amigurumi/peixe-palhaco",
    "titulo": "Peixe-palhaço",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "SiBkOpAr1Zk",
      "canal": "Eliane Chagas Crochê",
      "duracao": "43:46"
     },
     {
      "youtube": "_9Yh3gh29-g",
      "canal": "DRS - Deus Realiza Sonhos",
      "duracao": "3:43"
     }
    ]
   },
   {
    "id": "amigurumi/tartaruga-marinha",
    "titulo": "Tartaruga marinha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "j1wXVK8SQhk",
      "canal": "Adrielle Alves - Ami Maker",
      "duracao": "1:00:52"
     }
    ]
   },
   {
    "id": "amigurumi/polvo-grande",
    "titulo": "Polvo grande",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "pdGZnqZ5ZBQ",
      "canal": "Rosiani Assis - Croche e Amigurumi",
      "duracao": "55:38"
     },
     {
      "youtube": "CjFfse83n3Q",
      "canal": "Lua Benicio",
      "duracao": "17:23"
     }
    ]
   },
   {
    "id": "amigurumi/vaga-lume",
    "titulo": "Vaga-lume",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "T4JWgmuMOKI",
      "canal": "Linhas Corrente e Amigulove Ateliê - Jú amigurumis",
      "duracao": "16:42"
     }
    ]
   },
   {
    "id": "amigurumi/joaninha-chaveiro",
    "titulo": "Joaninha chaveiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "6DZh36L-TQE",
      "canal": "Mimos da Jô Ateliê",
      "duracao": "32:29"
     },
     {
      "youtube": "msKGo_xg8jo",
      "canal": "valdenete crochê artes e reciclagem",
      "duracao": "20:04"
     }
    ]
   },
   {
    "id": "amigurumi/brocolis",
    "titulo": "Brócolis",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "vEbDHTTCYr8",
      "canal": "Algodão Colorido Crochet",
      "duracao": "15:40"
     },
     {
      "youtube": "PCbEO-bdy7U",
      "canal": "CROCHÊ G.M",
      "duracao": "18:02"
     }
    ]
   },
   {
    "id": "amigurumi/tomate",
    "titulo": "Tomate",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "WrH4AtkmgZM",
      "canal": "CROCHÊ G.M",
      "duracao": "17:19"
     },
     {
      "youtube": "tuGPVvlKHMg",
      "canal": "Eu Artes Crochê",
      "duracao": "13:33"
     }
    ]
   },
   {
    "id": "amigurumi/milho",
    "titulo": "Milho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "6kcYLnp0kSY",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "28:29"
     },
     {
      "youtube": "Lft97LgRYi0",
      "canal": "Isadora Almeida",
      "duracao": "34:52"
     }
    ]
   },
   {
    "id": "amigurumi/cenoura",
    "titulo": "Cenoura",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "I44HlzzSHPw",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "18:36"
     },
     {
      "youtube": "Bll7ebXs6bs",
      "canal": "Nádia Risocelia crochê",
      "duracao": "23:36"
     }
    ]
   },
   {
    "id": "amigurumi/ovo-frito",
    "titulo": "Ovo frito",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "M6dkpAP_9NY",
      "canal": "Linha Moderna",
      "duracao": "36:56"
     }
    ]
   },
   {
    "id": "amigurumi/coxinha",
    "titulo": "Coxinha",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "zVHqMjAzZ18",
      "canal": "Bruna Yamagami",
      "duracao": "12:12"
     },
     {
      "youtube": "GZJr-Hjhh-c",
      "canal": "Crochetaria e Amigurumis!",
      "duracao": "20:10"
     }
    ]
   },
   {
    "id": "amigurumi/brigadeiro",
    "titulo": "Brigadeiro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "7LRipYvf6Ps",
      "canal": "Ternurarte Amigurumi",
      "duracao": "24:09"
     },
     {
      "youtube": "zISj07BTcbk",
      "canal": "Márcia Souza Crochê",
      "duracao": "29:00"
     }
    ]
   },
   {
    "id": "amigurumi/pipoca",
    "titulo": "Pipoca",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "816xCyShvt4",
      "canal": "Ateliê MariaRê",
      "duracao": "12:55"
     }
    ]
   },
   {
    "id": "amigurumi/picole",
    "titulo": "Picolé",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "7s9RdPnghQc",
      "canal": "Mariana Fontoura",
      "duracao": "18:05"
     },
     {
      "youtube": "HfFgSnLd60I",
      "canal": "Bem Tramado",
      "duracao": "31:58"
     }
    ]
   },
   {
    "id": "amigurumi/chocolate",
    "titulo": "Chocolate",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "VK2Rg8c94L0",
      "canal": "Fazendo arte com Lis Labre",
      "duracao": "26:01"
     }
    ]
   },
   {
    "id": "amigurumi/uva",
    "titulo": "Uva",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "DPnATWFx0uM",
      "canal": "VANESSA OLIVEIRA CROCHÊ 🧶",
      "duracao": "32:44"
     },
     {
      "youtube": "3T2kKov7srE",
      "canal": "Sarinha Ferrari",
      "duracao": "35:55"
     }
    ]
   },
   {
    "id": "amigurumi/maca",
    "titulo": "Maçã",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "RvgeZ7pmY8I",
      "canal": "Ariane Torres",
      "duracao": "10:56"
     },
     {
      "youtube": "PaaU6biNb6w",
      "canal": "Sarinha Ferrari",
      "duracao": "34:10"
     }
    ]
   },
   {
    "id": "amigurumi/pera",
    "titulo": "Pera",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "ouIs051rktM",
      "canal": "Ateliê MariaRê",
      "duracao": "14:33"
     },
     {
      "youtube": "mvXhk_3HsRw",
      "canal": "Linha Moderna",
      "duracao": "17:44"
     }
    ]
   },
   {
    "id": "amigurumi/limao",
    "titulo": "Limão",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "jbK9JLmbxTA",
      "canal": "Michelle Duarte Crochê",
      "duracao": "25:36"
     },
     {
      "youtube": "eQqCko4ox24",
      "canal": "Linha Moderna",
      "duracao": "15:17"
     }
    ]
   },
   {
    "id": "amigurumi/laranja",
    "titulo": "Laranja",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "BTGQ3HpOCMo",
      "canal": "Ma crochês",
      "duracao": "16:55"
     },
     {
      "youtube": "6bLu2YWH7_I",
      "canal": "Ateliê feito por mim by Kelly Teixeira",
      "duracao": "34:33"
     }
    ]
   },
   {
    "id": "amigurumi/cereja",
    "titulo": "Cereja",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UFCdOL4Zua0",
      "canal": "Diva Crochetaria",
      "duracao": "14:23"
     },
     {
      "youtube": "uYD_ZVNrlec",
      "canal": "Carine Strieder - Crochet Designer",
      "duracao": "23:42"
     }
    ]
   },
   {
    "id": "amigurumi/pessego",
    "titulo": "Pêssego",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "FLfc_kWnPlE",
      "canal": "Leonidia Gonçalves",
      "duracao": "7:28"
     },
     {
      "youtube": "r9sIDbYryJ8",
      "canal": "CROCHÊ G.M",
      "duracao": "23:44"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-coracao",
    "titulo": "Chaveiro de coração",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "sPz0_VRXZEY",
      "canal": "Edinéia Sinatra Artesanatos CROCHÊ",
      "duracao": "8:58"
     },
     {
      "youtube": "33Xzd-pJOzk",
      "canal": "Luana Moraes | baby decor em crochê",
      "duracao": "6:54"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-estrela",
    "titulo": "Chaveiro de estrela",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "N8fd98Def14",
      "canal": "Bloom Crochê 🌷",
      "duracao": "23:06"
     },
     {
      "youtube": "MCi73nwgbzE",
      "canal": "Dazz Crochê",
      "duracao": "14:22"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-ursinho",
    "titulo": "Chaveiro de ursinho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "9Qmq5dplxOU",
      "canal": "Tecer Divino",
      "duracao": "10:01"
     },
     {
      "youtube": "zTPscDVOH6U",
      "canal": "VZ crochê",
      "duracao": "10:47"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-coelho",
    "titulo": "Chaveiro de coelho",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "tWmCSAoG8pU",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "34:53"
     },
     {
      "youtube": "XNvPqRfSEVQ",
      "canal": "Dazz Crochê",
      "duracao": "13:49"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-flor",
    "titulo": "Chaveiro de flor",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "FyrhVQVXei8",
      "canal": "Ateliê Isabela Fernanda",
      "duracao": "16:58"
     },
     {
      "youtube": "wh7ywGK27oc",
      "canal": "Crochê da Ka",
      "duracao": "20:51"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-morango",
    "titulo": "Chaveiro de morango",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "PrCH2gVD1-E",
      "canal": "Doce Amigurumi",
      "duracao": "20:44"
     },
     {
      "youtube": "E6rsMrWr-lg",
      "canal": "Tatiane Souza l Ateliê de crochê",
      "duracao": "9:02"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-abacate",
    "titulo": "Chaveiro de abacate",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UoqY30mIHWk",
      "canal": "Linha Moderna",
      "duracao": "30:49"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-polvo",
    "titulo": "Chaveiro de polvo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "rG5WmU4yeOA",
      "canal": "Ateliê Anazuly (Artes em Crochê)",
      "duracao": "1:15:19"
     },
     {
      "youtube": "8GQnArWxFUM",
      "canal": "Dicas da Dani variados",
      "duracao": "17:44"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-pinguim",
    "titulo": "Chaveiro de pinguim",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "UJ-uWQo_Ymw",
      "canal": "Professora Andréia Torres Crochê",
      "duracao": "44:27"
     },
     {
      "youtube": "f5Bv0307Gms",
      "canal": "Queiroz Ateliê",
      "duracao": "34:41"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-dinossauro",
    "titulo": "Chaveiro de dinossauro",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "YMvRL2a7MZk",
      "canal": "Professora Andréia Torres Crochê e Maker Crochê 3d",
      "duracao": "1:21:18"
     },
     {
      "youtube": "vg7nMKYCyGY",
      "canal": "Caramelos Baby",
      "duracao": "52:19"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-unicornio",
    "titulo": "Chaveiro de unicórnio",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "S4j6KVF0lGg",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "45:28"
     },
     {
      "youtube": "UNRcpab2Wwg",
      "canal": "Tiago Amigurumi",
      "duracao": "1:22:12"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-sapo",
    "titulo": "Chaveiro de sapo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "npfLTpzLP6k",
      "canal": "Marciana Arteira",
      "duracao": "25:44"
     },
     {
      "youtube": "2gyPUjNmMfY",
      "canal": "Meire Artesanato Em Crochê",
      "duracao": "39:13"
     }
    ]
   },
   {
    "id": "amigurumi/chaveiro-de-cogumelo",
    "titulo": "Chaveiro de cogumelo",
    "materiais": "Linha, agulha, enchimento e olhos",
    "peca": true,
    "videos": [
     {
      "youtube": "yYKnvIp90II",
      "canal": "Diany Neves Crochê",
      "duracao": "35:35"
     },
     {
      "youtube": "RBzI3iCtcnc",
      "canal": "Chaveiro Doce",
      "duracao": "7:31"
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
   },
   {
    "id": "datas-especiais/pinheirinho-de-natal",
    "titulo": "Pinheirinho de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DQf7cvrIHTk",
      "canal": "Aprendendo Crochê",
      "duracao": "28:59"
     },
     {
      "youtube": "NU5pIOYjKTI",
      "canal": "LAR E ARTE",
      "duracao": "26:21"
     }
    ]
   },
   {
    "id": "datas-especiais/mamae-noel",
    "titulo": "Mamãe Noel",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_fz6y2l7EBQ",
      "canal": "Tiago Amigurumi",
      "duracao": "59:10"
     },
     {
      "youtube": "CMcFCzd2SWg",
      "canal": "Tia Layla Crochê",
      "duracao": "31:50"
     }
    ]
   },
   {
    "id": "datas-especiais/duende-de-natal",
    "titulo": "Duende de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "I6CCK4SXiPU",
      "canal": "ART DA THA",
      "duracao": "24:24"
     }
    ]
   },
   {
    "id": "datas-especiais/pinguim-de-natal",
    "titulo": "Pinguim de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "HR6OYobuZCo",
      "canal": "valdenete crochê artes e reciclagem",
      "duracao": "17:06"
     },
     {
      "youtube": "KETqgUPgabA",
      "canal": "Queiroz Ateliê",
      "duracao": "42:39"
     }
    ]
   },
   {
    "id": "datas-especiais/sino-de-natal",
    "titulo": "Sino de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zcGlvRL1j3o",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "20:50"
     },
     {
      "youtube": "AFJB6UhsoW0",
      "canal": "Crochê com Danda",
      "duracao": "14:55"
     }
    ]
   },
   {
    "id": "datas-especiais/tapete-de-natal",
    "titulo": "Tapete de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Bf1LJe9vbYo",
      "canal": "CROCHÊ DA NI",
      "duracao": "39:34"
     },
     {
      "youtube": "KAU108SO8Ac",
      "canal": "Mary Souza crochê",
      "duracao": "46:44"
     }
    ]
   },
   {
    "id": "datas-especiais/toalha-de-natal",
    "titulo": "Toalha de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "5OtjLDtMj4Y",
      "canal": "Crochetar Profa Maria Rita",
      "duracao": "30:30"
     },
     {
      "youtube": "b0YyO4dS4ZQ",
      "canal": "Artes e crochê",
      "duracao": "9:03"
     }
    ]
   },
   {
    "id": "datas-especiais/trilho-de-mesa-natalino",
    "titulo": "Trilho de mesa natalino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "LBasXA6HySc",
      "canal": "Mary Souza crochê",
      "duracao": "29:05"
     },
     {
      "youtube": "A9HUYH4-U8E",
      "canal": "Crochê da GLAU",
      "duracao": "38:03"
     }
    ]
   },
   {
    "id": "datas-especiais/centro-de-mesa-de-natal",
    "titulo": "Centro de mesa de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "24ZvLjldCu0",
      "canal": "Nanda Crochês",
      "duracao": "44:44"
     },
     {
      "youtube": "gJYdSPou824",
      "canal": "Didi Melo",
      "duracao": "46:06"
     }
    ]
   },
   {
    "id": "datas-especiais/porta-guardanapo-natalino",
    "titulo": "Porta-guardanapo natalino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "PvDVExPMz8U",
      "canal": "Diany Neves Crochê",
      "duracao": "12:46"
     },
     {
      "youtube": "9ZLuKs_73Uw",
      "canal": "Vana Crochet",
      "duracao": "21:54"
     }
    ]
   },
   {
    "id": "datas-especiais/jogo-americano-natalino",
    "titulo": "Jogo americano natalino",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "qhfcraFPUEo",
      "canal": "Raquel Olher Ateliê",
      "duracao": "49:44"
     },
     {
      "youtube": "yz7bYfGbUjQ",
      "canal": "Andrea Santos Crochê",
      "duracao": "29:02"
     }
    ]
   },
   {
    "id": "datas-especiais/saquinho-de-presente",
    "titulo": "Saquinho de presente",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "y5OWuDVlx10",
      "canal": "Lany Artes Crochê",
      "duracao": "25:49"
     },
     {
      "youtube": "tKq8QaRpdNU",
      "canal": "silva artes crochê",
      "duracao": "59:59"
     }
    ]
   },
   {
    "id": "datas-especiais/flor-bico-de-papagaio",
    "titulo": "Flor bico-de-papagaio",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "B1wL5Kq7NKY",
      "canal": "Meu mágico mundo",
      "duracao": "40:21"
     },
     {
      "youtube": "AeC84RGvkMw",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "14:01"
     }
    ]
   },
   {
    "id": "datas-especiais/cachepo-de-natal",
    "titulo": "Cachepô de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "t5N401N5JtA",
      "canal": "Lany Artes Crochê",
      "duracao": "21:33"
     }
    ]
   },
   {
    "id": "datas-especiais/meia-de-natal",
    "titulo": "Meia de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "tREbt84WBt4",
      "canal": "Goretti Fernandes - Ateliê",
      "duracao": "21:16"
     },
     {
      "youtube": "_nnPt_awGNw",
      "canal": "Fial Barbantes",
      "duracao": "16:16"
     }
    ]
   },
   {
    "id": "datas-especiais/biscoito-de-gengibre",
    "titulo": "Biscoito de gengibre",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ZAH_ismJwXI",
      "canal": "ART DA THA",
      "duracao": "15:45"
     }
    ]
   },
   {
    "id": "datas-especiais/bengala-de-natal",
    "titulo": "Bengala de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "m6rfVmro4HE",
      "canal": "Ateliê da Jô",
      "duracao": "11:35"
     },
     {
      "youtube": "TXHgRcze6jY",
      "canal": "Fran Aluap - Mimo Mimarr",
      "duracao": "1:56"
     }
    ]
   },
   {
    "id": "datas-especiais/tapete-de-papai-noel",
    "titulo": "Tapete de Papai Noel",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "I8ab5GPOknk",
      "canal": "Magia Em Croche",
      "duracao": "59:13"
     },
     {
      "youtube": "KEm965OW0hg",
      "canal": "Edmarcia crochê.",
      "duracao": "57:08"
     }
    ]
   },
   {
    "id": "datas-especiais/guirlanda-de-pascoa",
    "titulo": "Guirlanda de Páscoa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "RxrAkXuZgvw",
      "canal": "Milly mimos & art's",
      "duracao": "2:51"
     },
     {
      "youtube": "bQshBlPyYMg",
      "canal": "Silene Crochet",
      "duracao": "34:56"
     }
    ]
   },
   {
    "id": "datas-especiais/coelho-de-pascoa-grande",
    "titulo": "Coelho de Páscoa grande",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "gfBF-tHE1OI",
      "canal": "Two Bee - Bia Moraes",
      "duracao": "50:00"
     },
     {
      "youtube": "IO_UJ7qqLaI",
      "canal": "Lamuca Ateliê",
      "duracao": "41:20"
     }
    ]
   },
   {
    "id": "datas-especiais/bandeirinhas-de-festa-junina",
    "titulo": "Bandeirinhas de festa junina",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "25jBbzrqT94",
      "canal": "Casulo Arte e Crochê",
      "duracao": "7:19"
     },
     {
      "youtube": "TdV9BhtWtZA",
      "canal": "Crochê Sunshine",
      "duracao": "15:21"
     }
    ]
   },
   {
    "id": "datas-especiais/morcego-de-halloween",
    "titulo": "Morcego de Halloween",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "OFBOlawGjBc",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "18:07"
     },
     {
      "youtube": "ERPiOdhTh6c",
      "canal": "Fatinha Artesã",
      "duracao": "17:11"
     }
    ]
   },
   {
    "id": "datas-especiais/fantasma-de-halloween",
    "titulo": "Fantasma de Halloween",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "8C1zbgs_i9o",
      "canal": "Tiago Amigurumi",
      "duracao": "45:06"
     }
    ]
   },
   {
    "id": "datas-especiais/buque-de-noiva",
    "titulo": "Buquê de noiva",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "VszLrdPEwAI",
      "canal": "Professora Simone Eleotério (Lifebaby Sapatinhos)",
      "duracao": "17:58"
     }
    ]
   },
   {
    "id": "datas-especiais/porta-aliancas",
    "titulo": "Porta-alianças",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "vvt-WiLNwlo",
      "canal": "Ju Ribeiro Croche",
      "duracao": "17:51"
     },
     {
      "youtube": "djCtubjRDq4",
      "canal": "Tesouros em Crochê",
      "duracao": "37:20"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-casamento",
    "titulo": "Lembrancinha de casamento",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "_Pb_rcQgXUI",
      "canal": "Celinha Crochê",
      "duracao": "26:53"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-cha-de-bebe",
    "titulo": "Lembrancinha de chá de bebê",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "CfqEzeM_paQ",
      "canal": "Alicia Barbosa",
      "duracao": "19:20"
     },
     {
      "youtube": "WdpevpDETk4",
      "canal": "Chaveiro Doce",
      "duracao": "11:31"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-dia-dos-professores",
    "titulo": "Lembrancinha de Dia dos Professores",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "3nTmFYXXjYA",
      "canal": "Naty Neves Ateliê - Crochê",
      "duracao": "14:47"
     },
     {
      "youtube": "03pQAXNiTjw",
      "canal": "Pamela Barbosa Amigurumi",
      "duracao": "19:10"
     }
    ]
   },
   {
    "id": "datas-especiais/tiara-de-carnaval",
    "titulo": "Tiara de carnaval",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "-ptim4Z45wQ",
      "canal": "Crochê, Casa e Família",
      "duracao": "18:50"
     },
     {
      "youtube": "RhbJmMggM3Y",
      "canal": "Florando Arte | Ana",
      "duracao": "19:55"
     }
    ]
   },
   {
    "id": "datas-especiais/bandeira-do-brasil",
    "titulo": "Bandeira do Brasil",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "tohWycjVK-8",
      "canal": "Meu mágico mundo",
      "duracao": "30:00"
     },
     {
      "youtube": "-602psQyT1E",
      "canal": "Ateliê Pontos da Nathy",
      "duracao": "13:24"
     }
    ]
   },
   {
    "id": "datas-especiais/coracao-de-dia-dos-namorados",
    "titulo": "Coração de Dia dos Namorados",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "dG0LeM14-7I",
      "canal": "Fifi Crocheteira",
      "duracao": "23:04"
     },
     {
      "youtube": "FoBUUYfd4mQ",
      "canal": "Gurumilândia",
      "duracao": "22:17"
     }
    ]
   },
   {
    "id": "datas-especiais/lembrancinha-de-natal-para-vender",
    "titulo": "Lembrancinha de Natal para vender",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "naXpJKAqkTc",
      "canal": "Crochê da Rithy",
      "duracao": "27:24"
     }
    ]
   },
   {
    "id": "datas-especiais/abobora-de-outono",
    "titulo": "Abóbora de outono",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zngY-PwJucs",
      "canal": "Dani Garrote",
      "duracao": "19:36"
     }
    ]
   },
   {
    "id": "datas-especiais/vela-de-natal",
    "titulo": "Vela de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "hMnfwGaLsS8",
      "canal": "VANESSA OLIVEIRA CROCHÊ 🧶",
      "duracao": "45:28"
     },
     {
      "youtube": "2_zVJzz6WCI",
      "canal": "Artes da Madalena",
      "duracao": "52:39"
     }
    ]
   },
   {
    "id": "datas-especiais/presente-de-amigo-secreto",
    "titulo": "Presente de amigo secreto",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "xgM7CAAsR3s",
      "canal": "Ateliê Diana crochê",
      "duracao": "14:04"
     }
    ]
   },
   {
    "id": "datas-especiais/presepio-mini",
    "titulo": "Presépio mini",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "DQK9FBQdJjg",
      "canal": "Ateliê da Vik",
      "duracao": "40:15"
     },
     {
      "youtube": "58c4porHEPQ",
      "canal": "Bem Tramado",
      "duracao": "52:18"
     }
    ]
   },
   {
    "id": "datas-especiais/arvore-de-natal-de-fio-de-malha",
    "titulo": "Árvore de Natal de fio de malha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "qpQ9ylozuuE",
      "canal": "Dani Magalhães - Ateliê Trama",
      "duracao": "16:22"
     },
     {
      "youtube": "X6svLRcPmWY",
      "canal": "A Crocheterapia - Angela Biazim",
      "duracao": "9:15"
     }
    ]
   },
   {
    "id": "datas-especiais/papai-noel-chaveiro",
    "titulo": "Papai Noel chaveiro",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "Ka5DIo0f1L8",
      "canal": "Dri versão e arte",
      "duracao": "53:34"
     },
     {
      "youtube": "fAaK5m5PiMc",
      "canal": "Marciana Arteira",
      "duracao": "17:51"
     }
    ]
   },
   {
    "id": "datas-especiais/guirlanda-de-natal-de-fio-de-malha",
    "titulo": "Guirlanda de Natal de fio de malha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "6tBbwt7Hbr4",
      "canal": "Ju quem fez",
      "duracao": "10:48"
     },
     {
      "youtube": "Dh5qL-4F6L4",
      "canal": "Naty Neves Ateliê - Crochê",
      "duracao": "12:02"
     }
    ]
   },
   {
    "id": "datas-especiais/floco-de-neve",
    "titulo": "Floco de neve",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "hvfDQ7PKM1w",
      "canal": "Procurando Ideias com Penha",
      "duracao": "13:46"
     },
     {
      "youtube": "ewXcv_P8Eo0",
      "canal": "Rita M - Crochê e Afins",
      "duracao": "18:37"
     }
    ]
   },
   {
    "id": "datas-especiais/toalhinha-de-natal",
    "titulo": "Toalhinha de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "vwArN0a_GKU",
      "canal": "Nanda Crochês",
      "duracao": "54:08"
     },
     {
      "youtube": "kbuIZnDC5ko",
      "canal": "crochês Raquelita",
      "duracao": "32:23"
     }
    ]
   },
   {
    "id": "datas-especiais/pano-de-prato-de-natal",
    "titulo": "Pano de prato de Natal",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "7e0BJ7WM7Vg",
      "canal": "Tia Graça - Arte aos 4 Ventos",
      "duracao": "47:53"
     },
     {
      "youtube": "ihoqUp611ME",
      "canal": "Diany Neves Crochê",
      "duracao": "20:41"
     }
    ]
   },
   {
    "id": "datas-especiais/cenoura-porta-bombom",
    "titulo": "Cenoura porta-bombom",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "aG84Lv9k8I4",
      "canal": "Renata Chaves Artes",
      "duracao": "27:31"
     },
     {
      "youtube": "Fcs2Ra20o3U",
      "canal": "Fios da Gloss",
      "duracao": "36:34"
     }
    ]
   },
   {
    "id": "datas-especiais/coelhinho-chaveiro-de-pascoa",
    "titulo": "Coelhinho chaveiro de Páscoa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "eQzF4AdXnp8",
      "canal": "Franci Klein Crochê",
      "duracao": "6:09"
     }
    ]
   },
   {
    "id": "datas-especiais/ovo-de-pascoa-de-fio-de-malha",
    "titulo": "Ovo de Páscoa de fio de malha",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "ELZkc_d7lhc",
      "canal": "Turca Crochê",
      "duracao": "34:58"
     }
    ]
   },
   {
    "id": "datas-especiais/papai-noel-de-porta",
    "titulo": "Papai Noel de porta",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zmjrSoAZ9oo",
      "canal": "Ketlyn Tapetes Banheiro",
      "duracao": "19:20"
     },
     {
      "youtube": "CUHqga-y844",
      "canal": "Crochê de A a Z",
      "duracao": "9:29"
     }
    ]
   },
   {
    "id": "datas-especiais/tapete-de-pascoa",
    "titulo": "Tapete de Páscoa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "zvUnpFXAmDc",
      "canal": "Crochê da Alessandra",
      "duracao": "47:03"
     },
     {
      "youtube": "MKMkjMaUCNo",
      "canal": "Vanessa Marcondes",
      "duracao": "29:20"
     }
    ]
   },
   {
    "id": "datas-especiais/saquinho-de-pascoa",
    "titulo": "Saquinho de Páscoa",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "5GrU3SQ1zxU",
      "canal": "silva artes crochê",
      "duracao": "29:02"
     },
     {
      "youtube": "1xyFFELC6cE",
      "canal": "Atelier LoveYu",
      "duracao": "16:33"
     }
    ]
   },
   {
    "id": "datas-especiais/coracao-de-dia-das-maes",
    "titulo": "Coração de Dia das Mães",
    "materiais": "Linha e agulha",
    "peca": true,
    "videos": [
     {
      "youtube": "K6bMACsrL_Q",
      "canal": "Chaveiro Doce",
      "duracao": "24:05"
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
   },
   {
    "id": "transformar-em-renda/vender-no-mercado-livre",
    "titulo": "Vender no Mercado Livre",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "2IPM5gjLG7c",
      "canal": "Aline croches",
      "duracao": "17:22"
     },
     {
      "youtube": "FRCBgpzkqc4",
      "canal": "Berna Vogt - Mercado Livre Expert",
      "duracao": "9:06"
     }
    ]
   },
   {
    "id": "transformar-em-renda/abrir-mei-de-artesa",
    "titulo": "Abrir MEI de artesã",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "psGiaTBTkMk",
      "canal": "Viver de Artesanato",
      "duracao": "4:54"
     },
     {
      "youtube": "yGteG8BxSrM",
      "canal": "Neska Crochê",
      "duracao": "4:51"
     }
    ]
   },
   {
    "id": "transformar-em-renda/croche-como-renda-extra",
    "titulo": "Crochê como renda extra",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "E7y-Cx5C7gc",
      "canal": "Aprenda Nó de Crochê",
      "duracao": "24:00"
     }
    ]
   },
   {
    "id": "transformar-em-renda/lembrancinhas-sob-encomenda",
    "titulo": "Lembrancinhas sob encomenda",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "OieryPOVcak",
      "canal": "Everson Marques crochê",
      "duracao": "23:37"
     }
    ]
   },
   {
    "id": "transformar-em-renda/organizar-pedidos",
    "titulo": "Organizar pedidos",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "FddTd4ekC-k",
      "canal": "Samilly Rocha | Rotina, crochê e fé",
      "duracao": "26:22"
     }
    ]
   },
   {
    "id": "transformar-em-renda/atender-clientes",
    "titulo": "Atender clientes",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "VXyq10q9Jbc",
      "canal": "Círculo Ltda",
      "duracao": "3:58"
     },
     {
      "youtube": "c6wFXi_27YI",
      "canal": "Missaeartes - Crochê, Encomendas e vida real",
      "duracao": "10:56"
     }
    ]
   },
   {
    "id": "transformar-em-renda/dar-aulas-de-croche",
    "titulo": "Dar aulas de crochê",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "1Ak0axcFEl0",
      "canal": "Aprendiz de Crocheteiras - Bruna Szpisjak",
      "duracao": "9:21"
     }
    ]
   },
   {
    "id": "transformar-em-renda/gravar-videos-de-croche",
    "titulo": "Gravar vídeos de crochê",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "vXRW9V2jBTQ",
      "canal": "Professora Coruja",
      "duracao": "4:18"
     },
     {
      "youtube": "Mh4ysxSHjU0",
      "canal": "Crochê de A a Z",
      "duracao": "10:45"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-amigurumi",
    "titulo": "Vender amigurumi",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "GjKWA9YZ0Ks",
      "canal": "Isa Monteiro Amigurumi",
      "duracao": "9:46"
     },
     {
      "youtube": "N9aXIX0dgtU",
      "canal": "Caco Amigurumi",
      "duracao": "7:50"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-tapetes",
    "titulo": "Vender tapetes",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "rlugkASTIKY",
      "canal": "Vanessa Artes Crochê",
      "duracao": "26:58"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-bolsas",
    "titulo": "Vender bolsas",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "CCF8cvI-c2s",
      "canal": "Lany Artes Crochê",
      "duracao": "31:14"
     },
     {
      "youtube": "r3XUjHkAO_w",
      "canal": "Priscila Montbags",
      "duracao": "17:41"
     }
    ]
   },
   {
    "id": "transformar-em-renda/preco-de-amigurumi",
    "titulo": "Preço de amigurumi",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "U_3668wLV0I",
      "canal": "Caco Amigurumi",
      "duracao": "6:41"
     },
     {
      "youtube": "pREI5mF7B3U",
      "canal": "Bruna Yamagami",
      "duracao": "18:37"
     }
    ]
   },
   {
    "id": "transformar-em-renda/encomendas-personalizadas",
    "titulo": "Encomendas personalizadas",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "j9qQ3G-UwLY",
      "canal": "Artes em Croche",
      "duracao": "23:13"
     },
     {
      "youtube": "7ccw9wg3EKc",
      "canal": "Rosângela Miranda crochê",
      "duracao": "8:46"
     }
    ]
   },
   {
    "id": "transformar-em-renda/controle-financeiro-da-artesa",
    "titulo": "Controle financeiro da artesã",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "SyjZuQSn7gE",
      "canal": "Artes da Isa Crochê",
      "duracao": "17:22"
     },
     {
      "youtube": "to19yeW4LP8",
      "canal": "Bela na Agulha",
      "duracao": "24:28"
     }
    ]
   },
   {
    "id": "transformar-em-renda/pecas-para-vender-no-dia-das-maes",
    "titulo": "Peças para vender no Dia das Mães",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "eVXkHPglAB4",
      "canal": "Feito a mão por Dai",
      "duracao": "12:43"
     },
     {
      "youtube": "dkx_lr9ERc8",
      "canal": "Eula Fernandes Construindo nosso Sonho",
      "duracao": "24:57"
     }
    ]
   },
   {
    "id": "transformar-em-renda/pecas-para-vender-no-natal",
    "titulo": "Peças para vender no Natal",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "RaqlG1WuOBQ",
      "canal": "Laura Gonçalves | Crochê",
      "duracao": "11:22"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-na-vizinhanca",
    "titulo": "Vender na vizinhança",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "MlfgCfC_rq0",
      "canal": "Rosa de Saron por Ariclenia",
      "duracao": "23:34"
     }
    ]
   },
   {
    "id": "transformar-em-renda/preco-de-bolsa-de-croche",
    "titulo": "Preço de bolsa de crochê",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "07oy84fZLlw",
      "canal": "Lany Bag Crochê e Lany Artes Crochê",
      "duracao": "5:18"
     }
    ]
   },
   {
    "id": "transformar-em-renda/embalagem-para-amigurumi",
    "titulo": "Embalagem para amigurumi",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "UCkIsRopKEI",
      "canal": "BARROCA ateliê",
      "duracao": "25:38"
     },
     {
      "youtube": "IzSk4EeumaE",
      "canal": "Mariana Fontoura",
      "duracao": "16:30"
     }
    ]
   },
   {
    "id": "transformar-em-renda/cartao-de-agradecimento",
    "titulo": "Cartão de agradecimento",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "Rsv2b1L7c9s",
      "canal": "Camila Camargo",
      "duracao": "12:26"
     }
    ]
   },
   {
    "id": "transformar-em-renda/fotografar-amigurumi",
    "titulo": "Fotografar amigurumi",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "dmn_YPXPTns",
      "canal": "Jana Doce Arte",
      "duracao": "10:51"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-no-facebook",
    "titulo": "Vender no Facebook",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "2GyUBYNiFZ8",
      "canal": "Crochê de A a Z",
      "duracao": "26:11"
     },
     {
      "youtube": "QAIeR33vLpA",
      "canal": "Eleni art's in crochet 🧶",
      "duracao": "23:40"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-no-atacado",
    "titulo": "Vender no atacado",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "spqhXdtnJNw",
      "canal": "Atelier Esmeralda crochê",
      "duracao": "31:31"
     },
     {
      "youtube": "r8N5dXtrTd8",
      "canal": "LOREN CROCHÊ",
      "duracao": "31:30"
     }
    ]
   },
   {
    "id": "transformar-em-renda/ganhar-dinheiro-com-amigurumi",
    "titulo": "Ganhar dinheiro com amigurumi",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "vnMBHQv3_IM",
      "canal": "Caco Amigurumi",
      "duracao": "24:28"
     }
    ]
   },
   {
    "id": "transformar-em-renda/vender-sousplat",
    "titulo": "Vender sousplat",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "ND8nAtdpRkk",
      "canal": "Crochê da Alessandra",
      "duracao": "36:48"
     },
     {
      "youtube": "wLW2nehVp0o",
      "canal": "Blog do crochê",
      "duracao": "29:10"
     }
    ]
   },
   {
    "id": "transformar-em-renda/como-conseguir-as-primeiras-clientes",
    "titulo": "Como conseguir as primeiras clientes",
    "materiais": "Nada, só assistir",
    "peca": false,
    "videos": [
     {
      "youtube": "zkyHQwZAis4",
      "canal": "Crochê da Ruth Oficial",
      "duracao": "13:05"
     },
     {
      "youtube": "ndIGkjxsgQM",
      "canal": "Dulcecroche01",
      "duracao": "17:12"
     }
    ]
   }
  ]
 }
];
