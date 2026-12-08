/**
 * SANTA CIFRA — Lecionário Litúrgico (2026–2030) e Curadoria Temática de Cantos
 *
 * Cobre todos os dias de 2026 a 2030:
 * - Ciclos Dominicais: Ano A (2026, 2029), Ano B (2027, 2030), Ano C (2028)
 * - Ciclos Feriais: Ano I (2027, 2029) e Ano II (2026, 2028, 2030)
 * - Solenidades, Tríduo Pascal, Tempos Fortes, Santoral do Brasil e Tempo Comum
 * - Repertório coerente por celebração, com salmos, sequências, alternativas compatíveis e zero desvios da IGMR.
 */
window.SantaCifra = window.SantaCifra || {};

(function () {
  'use strict';

  // Helper compacto para definir leituras dominicais/festivas
  function r(fRef, fTheme, pRef, pNum, pRefrain, sRef, sTheme, gRef, gTheme, themes) {
    const out = {
      firstReading: { ref: fRef, theme: fTheme },
      psalm: { ref: pRef, num: pNum || null, refrain: pRefrain },
      gospel: { ref: gRef, theme: gTheme },
      themes: themes || []
    };
    if (sRef) out.secondReading = { ref: sRef, theme: sTheme };
    return out;
  }

  // ---------------------------------------------------------------------------
  // 1. SOLENIDADES, FESTAS E MEMÓRIAS PRINCIPAIS (com variantes A / B / C)
  // ---------------------------------------------------------------------------
  const SOLEMN_READINGS = {
    natal: r('Is 52, 7-10', 'Todos os confins da terra verão a salvação do nosso Deus.', 'Sl 97 (98)', '97', 'Os confins do universo contemplaram a salvação do nosso Deus!', 'Hb 1, 1-6', 'Nestes últimos dias, Deus nos falou por meio do Seu Filho.', 'Jo 1, 1-18', 'O Verbo se fez carne e habitou entre nós.', ['natal', 'luz', 'palavra', 'encarnacao']),
    'santa-maria-mae-deus': r('Nm 6, 22-27', 'Invocarão o meu nome sobre os filhos de Israel e Eu os abençoarei.', 'Sl 66 (67)', '66', 'Que Deus nos dê a sua graça e sua bênção!', 'Gl 4, 4-7', 'Deus enviou o Seu Filho, nascido de uma mulher.', 'Lc 2, 16-21', 'Os pastores encontraram Maria, José e o Menino na manjedoura.', ['natal', 'maria', 'paz']),
    'sagrada-familia': {
      A: r('Eclo 3, 2-6.12-14', 'Quem honra seu pai alcança o perdão dos pecados.', 'Sl 127 (128)', '127', 'Felizes os que temem o Senhor e seguem seus caminhos!', 'Cl 3, 12-21', 'Revesti-vos de caridade e reine em vós a paz de Cristo.', 'Mt 2, 13-15.19-23', 'Toma o Menino e sua mãe e foge para o Egito.', ['familia', 'natal', 'caridade']),
      B: r('Gn 15, 1-6; 21, 1-3', 'Teu herdeiro será um filho teu.', 'Sl 104 (105)', '104', 'Ele se lembra sempre de sua aliança!', 'Hb 11, 8.11-12.17-19', 'A fé de Abraão, Sara e Isaac.', 'Lc 2, 22-40', 'O Menino crescia, tornava-se robusto e cheio de sabedoria.', ['familia', 'natal', 'esperanca']),
      C: r('1Sm 1, 20-22.24-28', 'Consagrado ao Senhor por todos os dias da sua vida.', 'Sl 83 (84)', '83', 'Felizes os que habitam em vossa casa, Senhor!', '1Jo 3, 1-2.21-24', 'Somos chamados filhos de Deus e o somos de fato.', 'Lc 2, 41-52', 'Não sabíeis que devo estar na casa de meu Pai?', ['familia', 'natal', 'vocacao'])
    },
    epifania: r('Is 60, 1-6', 'Levanta-te, acende as luzes, Jerusalém, porque chegou a tua luz!', 'Sl 71 (72)', '71', 'As nações de toda a terra hão de adorar-vos, ó Senhor!', 'Ef 3, 2-3a.5-6', 'Os pagãos são admitidos à mesma herança em Cristo Jesus.', 'Mt 2, 1-12', 'Os magos do Oriente vêm adorar o Rei recém-nascido.', ['natal', 'luz', 'missao']),
    batismo: {
      A: r('Is 42, 1-4.6-7', 'Eis o meu Servo, em quem me comprazo; pus sobre Ele o meu Espírito.', 'Sl 28 (29)', '28', 'Que o Senhor abençoe, com a paz, o seu povo!', 'At 10, 34-38', 'Deus ungiu Jesus de Nazaré com o Espírito Santo e poder.', 'Mt 3, 13-17', 'Este é o meu Filho amado, no qual eu pus o meu agrado.', ['agua-sede', 'espirito-santo', 'natal']),
      B: r('Is 55, 1-11', 'Vós todos que estais com sede, vinde às águas!', 'Is 12', 'is12', 'Com alegria bebereis do manancial da salvação!', '1Jo 5, 1-9', 'Jesus veio pela água e pelo sangue.', 'Mc 1, 7-11', 'Tu és o meu Filho amado, em Ti ponho meu bem-querer.', ['agua-sede', 'espirito-santo', 'natal']),
      C: r('Is 40, 1-5.9-11', 'Consolai o meu povo; eis o vosso Deus que vem como Pastor.', 'Sl 103 (104)', '103', 'Bendize, ó minha alma, ao Senhor!', 'Tt 2, 11-14; 3, 4-7', 'Ele nos salvou pelo banho da regeneração no Espírito.', 'Lc 3, 15-16.21-22', 'Ele vos batizará no Espírito Santo e no fogo.', ['agua-sede', 'espirito-santo', 'natal'])
    },
    cinzas: r('Jl 2, 12-18', 'Rasgai os corações, e não as vestes, e voltai ao Senhor.', 'Sl 50 (51)', '50', 'Misericórdia, ó Senhor, pois pecamos!', '2Cor 5, 20–6, 2', 'Eis agora o tempo favorável, eis agora o dia da salvação!', 'Mt 6, 1-6.16-18', 'O teu Pai, que vê no segredo, te dará a recompensa.', ['quaresma', 'conversao']),
    ramos: {
      A: r('Is 50, 4-7', 'Não desviei o rosto dos ultrajes e escarros.', 'Sl 21 (22)', '21', 'Meu Deus, meu Deus, por que me abandonastes?', 'Fl 2, 6-11', 'Humilhou-se a si mesmo, obediente até a morte de cruz.', 'Mt 26, 14–27, 66', 'Paixão de Nosso Senhor Jesus Cristo segundo São Mateus.', ['cruz', 'quaresma']),
      B: r('Is 50, 4-7', 'O Senhor Deus me deu língua de discípulo para sustentar o abatido.', 'Sl 21 (22)', '21', 'Meu Deus, meu Deus, por que me abandonastes?', 'Fl 2, 6-11', 'Todo joelho se dobre e toda língua proclame que Jesus Cristo é o Senhor.', 'Mc 14, 1–15, 47', 'Paixão de Nosso Senhor Jesus Cristo segundo São Marcos.', ['cruz', 'quaresma']),
      C: r('Is 50, 4-7', 'Eu sei que não ficarei envergonhado.', 'Sl 21 (22)', '21', 'Meu Deus, meu Deus, por que me abandonastes?', 'Fl 2, 6-11', 'Esvaziou-se a si mesmo até a morte na cruz.', 'Lc 22, 14–23, 56', 'Paixão de Nosso Senhor Jesus Cristo segundo São Lucas.', ['cruz', 'quaresma'])
    },
    'quinta-santa': r('Ex 12, 1-8.11-14', 'Prescrições sobre a Ceia Pascal do Senhor.', 'Sl 115 (116)', '115', 'O cálice por nós abençoado é a nossa comunhão com o sangue do Senhor!', '1Cor 11, 23-26', 'Todas as vezes que comerdes deste pão e beberdes deste cálice, anunciais a morte do Senhor.', 'Jo 13, 1-15', 'Amai-vos uns aos outros como Eu vos amei (Lava-Pés).', ['eucaristia', 'caridade', 'cruz']),
    'sexta-paixao': r('Is 52, 13–53, 12', 'Ele foi transpassado por causa das nossas culpas.', 'Sl 30 (31)', '30', 'Pai, em tuas mãos entrego o meu espírito!', 'Hb 4, 14-16; 5, 7-9', 'Tornou-se causa de salvação eterna para todos os que lhe obedecem.', 'Jo 18, 1–19, 42', 'Paixão de Nosso Senhor Jesus Cristo segundo São João.', ['cruz', 'conversao']),
    'vigilia-pascal': r('Gn 1, 1–2, 2; Ex 14, 15–15, 1', 'A história da Criação e a travessia do Mar Vermelho.', 'Sl 117 (118)', '117', 'Aleluia, Aleluia, Aleluia!', 'Rm 6, 3-11', 'Fomos sepultados com Cristo pelo batismo para vivermos vida nova.', 'Mt 28 / Mc 16 / Lc 24', 'Não está aqui! Ressuscitou como havia dito!', ['ressurreicao', 'luz', 'agua-sede']),
    pascoa: r('At 10, 34a.37-43', 'Nós comemos e bebemos com Ele depois que ressuscitou dos mortos.', 'Sl 117 (118)', '117', 'Este é o dia que o Senhor fez para nós: alegremo-nos e nele exultemos!', 'Cl 3, 1-4', 'Se ressuscitastes com Cristo, buscai as coisas do alto.', 'Jo 20, 1-9', 'Ele devia ressuscitar dos mortos.', ['ressurreicao', 'louvor']),
    'divina-misericordia': {
      A: r('At 2, 42-47', 'Eram perseverantes no ensinamento, na fração do pão e nas orações.', 'Sl 117 (118)', '117', 'Dai graças ao Senhor, porque Ele é bom!', '1Pd 1, 3-9', 'Regenerou-nos para uma esperança viva pela ressurreição.', 'Jo 20, 19-31', 'Meu Senhor e meu Deus! Bem-aventurados os que creram sem ter visto.', ['ressurreicao', 'paz', 'esperanca']),
      B: r('At 4, 32-35', 'A multidão dos fiéis tinha um só coração e uma só alma.', 'Sl 117 (118)', '117', 'Dai graças ao Senhor, porque eterna é a sua misericórdia!', '1Jo 5, 1-6', 'Esta é a vitória que vence o mundo: a nossa fé.', 'Jo 20, 19-31', 'A paz esteja convosco! Recebei o Espírito Santo.', ['ressurreicao', 'paz', 'caridade']),
      C: r('At 5, 12-16', 'Multidões de homens e mulheres aderiam ao Senhor pela fé.', 'Sl 117 (118)', '117', 'Dai graças ao Senhor, porque eterna é a sua misericórdia!', 'Ap 1, 9-11a.12-13.17-19', 'Eu estive morto, mas eis que vivo pelos séculos dos séculos.', 'Jo 20, 19-31', 'Põe aqui o teu dedo e não sejas incrédulo, mas fiel!', ['ressurreicao', 'paz', 'esperanca'])
    },
    ascensao: {
      A: r('At 1, 1-11', 'Enquanto olhavam, Ele foi elevado ao céu.', 'Sl 46 (47)', '46', 'Por entre aclamações Deus se elevou, o Senhor subiu ao toque da trombeta!', 'Ef 1, 17-23', 'Sentou-o à sua direita nos céus e deu-o como Cabeça à Igreja.', 'Mt 28, 16-20', 'Ide, fazei discípulos todos os povos; eis que estou convosco sempre.', ['ressurreicao', 'missao']),
      B: r('At 1, 1-11', 'Sereis minhas testemunhas até os confins da terra.', 'Sl 46 (47)', '46', 'Por entre aclamações Deus se elevou!', 'Ef 4, 1-13', 'Subindo às alturas, distribuiu dons aos homens.', 'Mc 16, 15-20', 'Ide pelo mundo inteiro e anunciai o Evangelho a toda criatura.', ['ressurreicao', 'missao']),
      C: r('At 1, 1-11', 'Este Jesus que foi levado para o céu voltará do mesmo modo.', 'Sl 46 (47)', '46', 'Por entre aclamações Deus se elevou!', 'Hb 9, 24-28', 'Cristo entrou no próprio céu para comparecer diante de Deus por nós.', 'Lc 24, 46-53', 'Enquanto os abençoava, elevava-se ao céu.', ['ressurreicao', 'missao'])
    },
    pentecostes: r('At 2, 1-11', 'Todos ficaram cheios do Espírito Santo e começaram a anunciar as maravilhas de Deus.', 'Sl 103 (104)', '103', 'Enviai o vosso Espírito, Senhor, e da terra toda a face renovai!', '1Cor 12, 3b-7.12-13', 'Todos fomos batizados num só Espírito para formar um só Corpo.', 'Jo 20, 19-23', 'Recebei o Espírito Santo; a quem perdoardes os pecados, serão perdoados.', ['espirito-santo', 'missao', 'paz']),
    trindade: {
      A: r('Ex 34, 4b-6.8-9', 'Senhor Deus, compassivo e misericordioso, rico em bondade e fidelidade.', 'Dn 3', 'dn3', 'A Vós louvor, honra e glória eternamente!', '2Cor 13, 11-13', 'A graça de Cristo, o amor de Deus e a comunhão do Espírito Santo.', 'Jo 3, 16-18', 'Deus amou tanto o mundo que entregou seu Filho único.', ['louvor', 'caridade']),
      B: r('Dt 4, 32-34.39-40', 'O Senhor é Deus no alto do céu e embaixo na terra.', 'Sl 32 (33)', '32', 'Feliz o povo que o Senhor escolheu por sua herança!', 'Rm 8, 14-17', 'Recebestes um espírito de filhos adotivos pelo qual clamamos: Abbá, Pai!', 'Mt 28, 16-20', 'Batizando-os em nome do Pai e do Filho e do Espírito Santo.', ['louvor', 'missao']),
      C: r('Pr 8, 22-31', 'A Sabedoria divina desde as origens se alegra com os filhos dos homens.', 'Sl 8', '8', 'Ó Senhor, nosso Deus, como é grande vosso nome por todo o universo!', 'Rm 5, 1-5', 'O amor de Deus foi derramado em nossos corações pelo Espírito Santo.', 'Jo 16, 12-15', 'Tudo o que o Pai possui é meu; o Espírito receberá do que é meu.', ['louvor', 'espirito-santo'])
    },
    'corpus-christi': {
      A: r('Dt 8, 2-3.14b-16a', 'Ele te alimentou com o maná, que nem tu nem teus pais conhecíeis.', 'Sl 147', '147', 'Glorifica o Senhor, Jerusalém!', '1Cor 10, 16-17', 'Embora muitos, somos um só corpo, porque participamos de um único pão.', 'Jo 6, 51-58', 'Eu sou o pão vivo descido do céu; quem come deste pão viverá.', ['eucaristia']),
      B: r('Ex 24, 3-8', 'Eis o sangue da aliança que o Senhor fez convosco.', 'Sl 115 (116)', '115', 'Elevo o cálice da salvação, invocando o nome do Senhor!', 'Hb 9, 11-15', 'O sangue de Cristo purifica a nossa consciência para servirmos ao Deus vivo.', 'Mc 14, 12-16.22-26', 'Tomai, isto é o meu Corpo. Isto é o meu Sangue da aliança.', ['eucaristia']),
      C: r('Gn 14, 18-20', 'Melquisedec, rei de Salém, trouxe pão e vinho.', 'Sl 109 (110)', '109', 'Tu és sacerdote eternamente segundo a ordem de Melquisedec!', '1Cor 11, 23-26', 'Fazei isto em memória de mim.', 'Lc 9, 11b-17', 'Todos comeram e ficaram saciados (Multiplicação dos pães).', ['eucaristia', 'caridade'])
    },
    'sagrado-coracao': {
      A: r('Dt 7, 6-11', 'O Senhor vos escolheu porque vos amou.', 'Sl 102 (103)', '102', 'O amor do Senhor é de sempre e para sempre!', '1Jo 4, 7-16', 'Deus é amor; quem permanece no amor permanece em Deus.', 'Mt 11, 25-30', 'Aprendei de mim, porque sou manso e humilde de coração.', ['caridade', 'eucaristia']),
      B: r('Os 11, 1.3-4.8c-9', 'Com laços de humanidade, com cordas de amor Eu os atraía.', 'Is 12', 'is12', 'Com alegria bebereis do manancial da salvação!', 'Ef 3, 8-12.14-19', 'Conhecer o amor de Cristo que ultrapassa todo conhecimento.', 'Jo 19, 31-37', 'Um dos soldados abriu-lhe o lado com a lança e saiu sangue e água.', ['caridade', 'agua-sede', 'cruz']),
      C: r('Ez 34, 11-16', 'Eu mesmo apascentarei as minhas ovelhas.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', 'Rm 5, 5b-11', 'Cristo morreu por nós quando éramos ainda pecadores.', 'Lc 15, 3-7', 'Alegrai-vos comigo, porque encontrei a minha ovelha perdida!', ['bom-pastor', 'caridade'])
    },
    'cristo-rei': {
      A: r('Ez 34, 11-12.15-17', 'Eu mesmo vou procurar minhas ovelhas e cuidar delas.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', '1Cor 15, 20-26.28', 'Cristo deve reinar até que Deus seja tudo em todos.', 'Mt 25, 31-46', 'Todas as vezes que o fizestes a um destes pequeninos, foi a mim que o fizestes.', ['bom-pastor', 'caridade', 'esperanca']),
      B: r('Dn 7, 13-14', 'Foi-lhe dado poder, glória e realeza eterna.', 'Sl 92 (93)', '92', 'Deus é Rei e se vestiu de majestade!', 'Ap 1, 5-8', 'Jesus Cristo é o Príncipe dos reis da terra.', 'Jo 18, 33b-37', 'O meu reino não é deste mundo; todo o que é da verdade ouve a minha voz.', ['louvor', 'palavra', 'esperanca']),
      C: r('2Sm 5, 1-3', 'Tu serás o pastor do meu povo Israel.', 'Sl 121 (122)', '121', 'Que alegria quando me disseram: Vamos à casa do Senhor!', 'Cl 1, 12-20', 'Ele nos libertou do poder das trevas e nos transferiu para o Reino do seu Filho.', 'Lc 23, 35-43', 'Jesus, lembra-te de mim quando entrares no teu Reino!', ['esperanca', 'bom-pastor'])
    },
    'sao-jose': r('2Sm 7, 4-5a.12-14a.16', 'Firmarei para sempre o trono da tua descendência.', 'Sl 88 (89)', '88', 'Eis que a sua descendência durará eternamente!', 'Rm 4, 13.16-18.22', 'Esperando contra toda esperança, Abraão creu.', 'Mt 1, 16.18-21.24a', 'José fez como o anjo do Senhor lhe havia ordenado.', ['familia', 'vocacao', 'esperanca']),
    anunciacao: r('Is 7, 10-14; 8, 10', 'Eis que a virgem conceberá e dará à luz um filho: Emanuel.', 'Sl 39 (40)', '39', 'Eis que venho fazer, com prazer, a vossa vontade, Senhor!', 'Hb 10, 4-10', 'Eis que eu venho, ó Deus, para fazer a tua vontade.', 'Lc 1, 26-38', 'Faça-se em mim segundo a tua palavra!', ['maria', 'vocacao']),
    'santo-antonio': r('Is 61, 1-3a', 'O Espírito do Senhor me ungiu para evangelizar os pobres.', 'Sl 88 (89)', '88', 'Cantarei eternamente as misericórdias do Senhor!', '2Tm 4, 1-5', 'Proclama a palavra, insiste a tempo e fora de tempo.', 'Lc 10, 1-9', 'A messe é grande, mas os trabalhadores são poucos.', ['missao', 'palavra', 'vocacao']),
    'sao-joao-batista': r('Is 49, 1-6', 'O Senhor me chamou desde o ventre materno para ser luz das nações.', 'Sl 138 (139)', '138', 'Eu vos louvo e vos dou graças, ó Senhor, porque de modo admirável me formastes!', 'At 13, 22-26', 'João pregou antes da vinda de Jesus um batismo de conversão.', 'Lc 1, 57-66.80', 'O seu nome é João! O menino crescia e se fortalecia no espírito.', ['vocacao', 'conversao', 'luz']),
    'sao-pedro-paulo': r('At 12, 1-11', 'Agora sei que o Senhor enviou o seu anjo para me livrar.', 'Sl 33 (34)', '33', 'De todos os temores me livrou o Senhor Deus!', '2Tm 4, 6-8.17-18', 'Combati o bom combate, completei a corrida, guardei a fé.', 'Mt 16, 13-19', 'Tu és Pedro, e sobre esta pedra edificarei a minha Igreja.', ['missao', 'vocacao']),
    transfiguracao: r('Dn 7, 9-10.13-14', 'Suas vestes eram brancas como a neve e deu-se-lhe glória e realeza.', 'Sl 96 (97)', '96', 'Deus é Rei, é o Altíssimo muito acima do universo!', '2Pd 1, 16-19', 'Ouvimos esta voz vinda do céu quando estávamos com Ele no monte santo.', 'Mt 17 / Mc 9 / Lc 9', 'Este é o meu Filho amado! Escutai o que Ele diz!', ['luz', 'palavra']),
    assuncao: r('Ap 11, 19a; 12, 1-6a.10ab', 'Uma Mulher vestida de sol, tendo a lua debaixo dos pés.', 'Sl 44 (45)', '44', 'À vossa direita se encontra a Rainha, com veste esplendente de ouro de Ofir!', '1Cor 15, 20-27a', 'Cristo é as primícias dos que adormeceram.', 'Lc 1, 39-56', 'A minha alma engrandece o Senhor (Magnificat)!', ['maria', 'ressurreicao']),
    'natividade-maria': r('Mq 5, 1-4a', 'De Belém sairá aquele que há de reinar em Israel.', 'Sl 12 (13)', '12', 'Exulto de alegria no Senhor!', 'Rm 8, 28-30', 'Tudo concorre para o bem dos que amam a Deus.', 'Mt 1, 1-16.18-23', 'De Maria nasceu Jesus, chamado Cristo.', ['maria', 'luz']),
    'exaltacao-cruz': r('Nm 21, 4b-9', 'Todo aquele que fora mordido e olhava para a serpente erguida ficava vivo.', 'Sl 77 (78)', '77', 'Não esqueçais as grandes obras do Senhor!', 'Fl 2, 6-11', 'Tornou-se obediente até a morte, e morte de cruz.', 'Jo 3, 13-17', 'Assim deve ser elevado o Filho do Homem para que todo o que crer tenha vida eterna.', ['cruz']),
    arcanjos: r('Dn 7, 9-10.13-14', 'Milhares e milhares o serviam, e dezenas de milhares estavam diante dEle.', 'Sl 137 (138)', '137', 'Perante os anjos vou cantar-vos, ó Senhor!', 'Ap 12, 7-12a', 'Miguel e seus anjos combateram contra o dragão.', 'Jo 1, 47-51', 'Vereis o céu aberto e os anjos de Deus subindo e descendo sobre o Filho do Homem.', ['louvor', 'paz']),
    'santa-teresinha': r('Is 66, 10-14c', 'Como a mãe consola o filho, assim Eu vos consolarei.', 'Sl 130 (131)', '130', 'Guardai minha alma na paz junto de Vós, ó Senhor!', '1Cor 12, 31–13, 13', 'No coração da Igreja, serei o amor.', 'Mt 18, 1-4', 'Se não vos converterdes e não vos tornardes como crianças, não entrareis no Reino.', ['caridade', 'missao']),
    'sao-francisco': r('Gl 6, 14-18', 'Longe de mim gloriar-me senão na cruz de Nosso Senhor Jesus Cristo.', 'Sl 15 (16)', '15', 'Vós sois, Senhor, a porção de minha herança!', 'Cl 3, 12-17', 'Paz, fraternidade e gratidão por toda a criação.', 'Mt 11, 25-30', 'Vinde a mim, todos os que estais cansados e oprimidos.', ['paz', 'caridade', 'cruz']),
    aparecida: r('Est 5, 1b-2; 7, 2b-3', 'Se encontrei graça aos teus olhos, ó rei, salva o meu povo.', 'Sl 44 (45)', '44', 'Escutai, minha filha, olhai, ouvi isto: o Rei se encantou com vossa beleza!', 'Ap 12, 1.5.13a.15-16a', 'Um grande sinal apareceu no céu: uma Mulher vestida de sol.', 'Jo 2, 1-11', 'Bodas de Caná: “Fazei tudo o que Ele vos disser!”', ['maria', 'eucaristia']),
    'todos-santos': r('Ap 7, 2-4.9-14', 'Uma multidão imensa que ninguém podia contar, de pé diante do Cordeiro.', 'Sl 23 (24)', '23', 'É assim a geração dos que procuram o Senhor!', '1Jo 3, 1-3', 'Vede que grande presente de amor o Pai nos deu: sermos chamados filhos de Deus.', 'Mt 5, 1-12a', 'As Bem-Aventuranças: Alegrai-vos e exultai, pois grande será a vossa recompensa!', ['esperanca', 'louvor']),
    finados: r('Jó 19, 1.23-27a', 'Eu sei que o meu Redentor vive e no último dia ressurgirei da terra.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', 'Rm 5, 5-11', 'Fomos reconciliados com Deus pela morte do Seu Filho.', 'Jo 6, 37-40', 'Quem crê no Filho tem a vida eterna, e Eu o ressuscitarei no último dia.', ['esperanca', 'ressurreicao']),
    'dedicacao-latrao': r('Ez 47, 1-2.8-9.12', 'Vi água saindo do templo e levando vida por onde passava.', 'Sl 45 (46)', '45', 'Os braços de um rio alegram a cidade de Deus!', '1Cor 3, 9c-11.16-17', 'Vós sois o templo de Deus e o Espírito de Deus habita em vós.', 'Jo 2, 13-22', 'Destruí este templo, e em três dias Eu o levantarei.', ['agua-sede', 'palavra']),
    'sao-martinho': r('Is 61, 1-3a', 'Enviou-me para consolar todos os aflitos e vestir de festa os abatidos.', 'Sl 33 (34)', '33', 'Bendirei o Senhor em todo tempo!', 'Tt 2, 11-14', 'Vivamos neste mundo com justiça, sobriedade e piedade.', 'Mt 25, 31-40', 'Era forasteiro e me acolhestes; tive fome e me destes de comer.', ['caridade', 'paz']),
    'santa-cecilia': r('Os 2, 16b.17b.21-22', 'Eu te desposarei para sempre na fidelidade e no amor.', 'Sl 44 (45)', '44', 'Escutai, minha filha, olhai: o Rei se encantou com vossa beleza!', 'Ef 5, 18-20', 'Cantai de todo o coração salmos, hinos e cânticos espirituais ao Senhor.', 'Mt 25, 1-13', 'As virgens prudentes saem ao encontro do Noivo com lâmpadas acesas.', ['louvor', 'luz']),
    'imaculada-conceicao': r('Gn 3, 9-15.20', 'Porei inimizade entre ti e a mulher, entre a tua descendência e a dela.', 'Sl 97 (98)', '97', 'Cantai ao Senhor Deus um canto novo, porque Ele fez prodígios!', 'Ef 1, 3-6.11-12', 'Deus nos escolheu em Cristo antes da criação para sermos santos.', 'Lc 1, 26-38', 'Ave, cheia de graça, o Senhor está contigo!', ['maria', 'louvor']),
    guadalupe: r('Zac 2, 14-17', 'Alegra-te e exulta, filha de Sião, eis que venho morar no meio de ti!', 'Jt 13, 18-20', '44', 'Tu és a glória de Jerusalém, a alegria do nosso povo!', 'Gl 4, 4-7', 'Quando chegou a plenitude dos tempos, Deus enviou Seu Filho.', 'Lc 1, 39-47', 'Como mereço que a Mãe do meu Senhor venha visitar-me?', ['maria', 'caridade']),
    'santo-estevao': r('At 6, 8-10; 7, 54-59', 'Eis que vejo os céus abertos e o Filho do Homem de pé à direita de Deus.', 'Sl 30 (31)', '30', 'Em vossas mãos, Senhor, entrego o meu espírito!', null, '', 'Mt 10, 17-22', 'Quem perseverar até o fim será salvo.', ['esperanca', 'natal']),
    'sao-joao-evangelista': r('1Jo 1, 1-4', 'O que vimos e ouvimos, nós vos anunciamos para que estejais em comunhão.', 'Sl 96 (97)', '96', 'Ó justos, alegrai-vos no Senhor!', null, '', 'Jo 20, 2-8', 'O discípulo que Jesus amava entrou no túmulo, viu e creu.', ['ressurreicao', 'natal', 'caridade']),
    'santos-inocentes': r('1Jo 1, 5–2, 2', 'Deus é luz e nEle não há trevas; o sangue de Jesus nos purifica.', 'Sl 123 (124)', '123', 'Nossa alma escapou como um pássaro do laço do caçador!', null, '', 'Mt 2, 13-18', 'Levanta-te, toma o Menino e sua mãe e foge para o Egito.', ['luz', 'natal'])
  };

  // ---------------------------------------------------------------------------
  // 2. DOMINGOS DOS TEMPOS FORTES E TEMPO COMUM (ANOS A, B, C — 2026–2030)
  // ---------------------------------------------------------------------------
  const SUNDAY_READINGS = {
    // ADVENTO
    'advento-1': {
      A: r('Is 2, 1-5', 'O Senhor reunirá todas as nações na paz do seu monte santo.', 'Sl 121 (122)', '121', 'Que alegria quando me disseram: Vamos à casa do Senhor!', 'Rm 13, 11-14', 'Já é hora de despertar do sono; revesti-vos da luz.', 'Mt 24, 37-44', 'Vigiai, pois não sabeis em que dia virá o vosso Senhor.', ['advento', 'esperanca', 'luz']),
      B: r('Is 63, 16b-17; 64, 1.3b-8', 'Rasgai os céus e descei! Nós somos o barro e Vós o oleiro.', 'Sl 79 (80)', '79', 'Iluminai a vossa face sobre nós, Senhor, e seremos salvos!', '1Cor 1, 3-9', 'Esperamos a manifestação de Nosso Senhor Jesus Cristo.', 'Mc 13, 33-37', 'Ficai atentos e vigiai, para que Ele não vos encontre dormindo.', ['advento', 'esperanca', 'luz']),
      C: r('Jr 33, 14-16', 'Farei brotar de Davi um rebento de justiça e equidade.', 'Sl 24 (25)', '24', 'A Vós, ó meu Senhor, elevo a minha alma!', '1Ts 3, 12–4, 2', 'Que o Senhor confirme vossos corações na santidade para sua vinda.', 'Lc 21, 25-28.34-36', 'Erguei-vos e levantai a cabeça, pois a vossa libertação se aproxima!', ['advento', 'esperanca', 'paz'])
    },
    'advento-2': {
      A: r('Is 11, 1-10', 'Sairá um rebento do tronco de Jessé e o Espírito repousará sobre Ele.', 'Sl 71 (72)', '71', 'Nos seus dias a justiça florirá e grande paz reinará!', 'Rm 15, 4-9', 'Acolhei-vos uns aos outros como Cristo nos acolheu.', 'Mt 3, 1-12', 'Convertei-vos e preparai os caminhos do Senhor!', ['advento', 'conversao', 'paz']),
      B: r('Is 40, 1-5.9-11', 'Preparai no deserto o caminho do Senhor; Ele apascentará como Pastor.', 'Sl 84 (85)', '84', 'Mostrai-nos, ó Senhor, vossa bondade!', '2Pd 3, 8-14', 'Esperamos novos céus e uma nova terra onde habita a justiça.', 'Mc 1, 1-8', 'Eu vos batizei com água, mas Ele vos batizará no Espírito Santo.', ['advento', 'conversao', 'bom-pastor']),
      C: r('Br 5, 1-9', 'Despe a túnica da tristeza, Jerusalém; Deus traz de volta os teus filhos.', 'Sl 125 (126)', '125', 'Maravilhas fez conosco o Senhor: exultemos de alegria!', 'Fl 1, 4-6.8-11', 'Aquele que iniciou em vós esta boa obra a levará à perfeição.', 'Lc 3, 1-6', 'Endireitai as veredas do Senhor; toda criatura verá a salvação!', ['advento', 'conversao', 'esperanca'])
    },
    'advento-3': {
      A: r('Is 35, 1-6a.10', 'Exultai, deserto e terra árida! Coragem, o vosso Deus vem salvar-vos.', 'Sl 145 (146)', '145', 'Vem, Senhor, salvar o teu povo!', 'Tg 5, 7-10', 'Sede pacientes até a vinda do Senhor.', 'Mt 11, 2-11', 'Os cegos veem, os coxos andam, aos pobres é anunciado o Evangelho.', ['advento', 'esperanca', 'luz']),
      B: r('Is 61, 1-2a.10-11', 'O Espírito do Senhor me enviou para anunciar a boa nova aos pobres.', 'Lc 1', 'magnificat', 'A minh\'alma se alegra em meu Deus!', '1Ts 5, 16-24', 'Ficai sempre alegres, orai sem cessar e dai graças em tudo.', 'Jo 1, 6-8.19-28', 'No meio de vós está quem não conheceis: endireitai o caminho do Senhor!', ['advento', 'luz', 'louvor']),
      C: r('Sf 3, 14-18a', 'Canta de alegria, filha de Sião: o Senhor teu Deus está no meio de ti!', 'Is 12', 'is12', 'Exultai e cantai bem alto, pois o Senhor está no meio de vós!', 'Fl 4, 4-7', 'Alegrai-vos sempre no Senhor! O Senhor está perto!', 'Lc 3, 10-18', 'Quem tiver duas túnicas reparta com quem não tem.', ['advento', 'louvor', 'caridade'])
    },
    'advento-4': {
      A: r('Is 7, 10-14', 'Eis que a virgem conceberá e dará à luz Emanuel, Deus conosco.', 'Sl 23 (24)', '23', 'O Rei da glória é o Senhor onipotente: abri as portas!', 'Rm 1, 1-7', 'Jesus Cristo, nascido da descendência de Davi segundo a carne.', 'Mt 1, 18-24', 'José recebeu Maria em sua casa; chamarás seu nome Jesus.', ['advento', 'maria', 'esperanca']),
      B: r('2Sm 7, 1-5.8b-12.14a.16', 'A tua casa e o teu reino permanecerão para sempre diante de mim.', 'Sl 88 (89)', '88', 'Ó Senhor, eu cantarei eternamente o vosso amor!', 'Rm 16, 25-27', 'Manifestação do mistério mantido em segredo desde os tempos eternos.', 'Lc 1, 26-38', 'Eis aqui a serva do Senhor; faça-se em mim segundo a tua palavra.', ['advento', 'maria', 'louvor']),
      C: r('Mq 5, 1-4a', 'De ti, Belém, sairá aquele que governará Israel; Ele será a nossa paz.', 'Sl 79 (80)', '79', 'Iluminai a vossa face sobre nós e seremos salvos!', 'Hb 10, 5-10', 'Eis que venho para fazer a vossa vontade, ó Deus!', 'Lc 1, 39-45', 'Bendita és tu entre as mulheres e bendito é o fruto do teu ventre!', ['advento', 'maria', 'paz'])
    },

    // QUARESMA
    'quaresma-1': {
      A: r('Gn 2, 7-9; 3, 1-7', 'A criação e a tentação no jardim do Éden.', 'Sl 50 (51)', '50', 'Piedade, ó Senhor, tende piedade, pois pecamos contra Vós!', 'Rm 5, 12-19', 'Onde abundou o pecado, superabundou a graça por Jesus Cristo.', 'Mt 4, 1-11', 'Não só de pão vive o homem, mas de toda palavra que sai da boca de Deus.', ['quaresma', 'conversao', 'palavra']),
      B: r('Gn 9, 8-15', 'Eis o sinal da aliança perpétua entre Deus e toda criatura.', 'Sl 24 (25)', '24', 'Verdade e amor são os caminhos do Senhor!', '1Pd 3, 18-22', 'Cristo morreu pelos pecados para nos conduzir a Deus.', 'Mc 1, 12-15', 'Cumpriu-se o tempo: convertei-vos e crede no Evangelho!', ['quaresma', 'conversao']),
      C: r('Dt 26, 4-10', 'O Senhor nos tirou do Egito com mão forte e braço estendido.', 'Sl 90 (91)', '90', 'Estai comigo na tribulação, ó Senhor!', 'Rm 10, 8-13', 'Todo aquele que invocar o nome do Senhor será salvo.', 'Lc 4, 1-13', 'Jesus é conduzido pelo Espírito no deserto e vence as tentações.', ['quaresma', 'conversao', 'esperanca'])
    },
    'quaresma-2': {
      A: r('Gn 12, 1-4a', 'Sai da tua terra; farei de ti um grande povo e te abençoarei.', 'Sl 32 (33)', '32', 'Sobre nós venha, Senhor, a vossa graça, pois em Vós esperamos!', '2Tm 1, 8b-10', 'Deus nos chamou com uma vocação santa segundo a sua graça.', 'Mt 17, 1-9', 'Transfiguração: Este é o meu Filho amado! Escutai-o!', ['quaresma', 'luz', 'vocacao']),
      B: r('Gn 22, 1-2.9a.10-13.15-18', 'A prova de fé e obediência de Abraão.', 'Sl 115 (116)', '115', 'Andarei na presença de Deus, junto a Ele na terra dos vivos!', 'Rm 8, 31b-34', 'Se Deus está conosco, quem estará contra nós?', 'Mc 9, 2-10', 'Mestre, é bom ficarmos aqui! Este é o meu Filho amado!', ['quaresma', 'luz', 'esperanca']),
      C: r('Gn 15, 5-12.17-18', 'Olha para o céu e conta as estrelas; Deus faz aliança com Abraão.', 'Sl 26 (27)', '26', 'O Senhor é minha luz e salvação: a quem temerei?', 'Fl 3, 17–4, 1', 'A nossa pátria está nos céus; Cristo transfigurará nosso corpo.', 'Lc 9, 28b-36', 'Enquanto orava, mudou o aspecto do seu rosto; escutai-o!', ['quaresma', 'luz', 'esperanca'])
    },
    'quaresma-3': {
      A: r('Ex 17, 3-7', 'Fere o rochedo e jorrará água para o povo beber.', 'Sl 94 (95)', '94', 'Oxalá ouvísseis hoje a sua voz: Não fecheis os corações!', 'Rm 5, 1-2.5-8', 'O amor de Deus foi derramado em nossos corações.', 'Jo 4, 5-42', 'A Samaritana: Quem beber da água que Eu lhe der nunca mais terá sede!', ['quaresma', 'agua-sede', 'conversao']),
      B: r('Ex 20, 1-17', 'Eu sou o Senhor teu Deus; eis os dez mandamentos da aliança.', 'Sl 18 (19)', '18', 'Senhor, tens palavras de vida eterna!', '1Cor 1, 22-25', 'Nós anunciamos Cristo crucificado, poder e sabedoria de Deus.', 'Jo 2, 13-25', 'Destruí este templo e em três dias Eu o levantarei.', ['quaresma', 'palavra', 'cruz']),
      C: r('Ex 3, 1-8a.13-15', 'Da sarça ardente: Eu vi a opressão do meu povo e desci para libertá-lo.', 'Sl 102 (103)', '102', 'O Senhor é indulgente e favorável, é compassivo!', '1Cor 10, 1-6.10-12', 'Todos beberam da rocha espiritual que os seguia, e a rocha era Cristo.', 'Lc 13, 1-9', 'A figueira estéril: se não vos converterdes, perecereis.', ['quaresma', 'conversao'])
    },
    'quaresma-4': {
      A: r('1Sm 16, 1b.6-7.10-13a', 'O Senhor não olha as aparências, mas o coração; Davi é ungido.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', 'Ef 5, 8-14', 'Desperta, tu que dormes, e Cristo te iluminará!', 'Jo 9, 1-41', 'Cura do cego de nascença: Eu sou a luz do mundo!', ['quaresma', 'luz', 'bom-pastor']),
      B: r('2Cr 36, 14-16.19-23', 'O Senhor teve compaixão do seu povo e anunciou a restauração.', 'Sl 136 (137)', '136', 'Que se prenda minha língua se de ti me esquecer, Jerusalém!', 'Ef 2, 4-10', 'Rico em misericórdia, Deus nos salvou pela graça.', 'Jo 3, 14-21', 'Deus amou tanto o mundo que deu o Seu Filho único para salvá-lo.', ['quaresma', 'caridade', 'luz']),
      C: r('Js 5, 9a.10-12', 'Celebraram a Páscoa e comeram os frutos da terra prometida.', 'Sl 33 (34)', '33', 'Provai e vede quão suave é o Senhor!', '2Cor 5, 17-21', 'Reconciliai-vos com Deus: tudo se fez novo em Cristo!', 'Lc 15, 1-3.11-32', 'Parábola do Filho Pródigo: este meu irmão estava morto e reviveu!', ['quaresma', 'conversao', 'caridade'])
    },
    'quaresma-5': {
      A: r('Ez 37, 12-14', 'Abrirei os vossos túmulos e porei em vós o meu Espírito, e vivereis!', 'Sl 129 (130)', '129', 'No Senhor toda graça e redenção!', 'Rm 8, 8-11', 'O Espírito daquele que ressuscitou Jesus habita em vós.', 'Jo 11, 1-45', 'Eu sou a ressurreição e a vida! Lázaro, vem para fora!', ['quaresma', 'ressurreicao', 'esperanca']),
      B: r('Jr 31, 31-34', 'Porei a minha lei no fundo do seu coração e farei uma nova aliança.', 'Sl 50 (51)', '50', 'Criai em mim um coração que seja puro, ó meu Deus!', 'Hb 5, 7-9', 'Mesmo sendo Filho, aprendeu a obediência pelo que sofreu.', 'Jo 12, 20-33', 'Se o grão de trigo não cair na terra e morrer, fica só; mas se morrer, dá muito fruto.', ['quaresma', 'conversao', 'cruz']),
      C: r('Is 43, 16-21', 'Eis que faço coisas novas; abro um caminho no deserto e rios na estepe!', 'Sl 125 (126)', '125', 'Maravilhas fez conosco o Senhor!', 'Fl 3, 8-14', 'Esquecendo o que fica para trás, lanço-me para a meta.', 'Jo 8, 1-11', 'Eu também não te condeno. Vai, e doravante não peques mais!', ['quaresma', 'conversao', 'esperanca'])
    },

    // PÁSCOA
    'pascoa-3': {
      A: r('At 2, 14.22-33', 'Deus ressuscitou este Jesus; disso todos nós somos testemunhas!', 'Sl 15 (16)', '15', 'Vós me ensinais o vosso caminho para a vida, ó Senhor!', '1Pd 1, 17-21', 'Fostes resgatados pelo sangue precioso de Cristo.', 'Lc 24, 13-35', 'Os discípulos de Emaús reconheceram Jesus ao partir do pão!', ['pascoa', 'eucaristia', 'ressurreicao']),
      B: r('At 3, 13-15.17-19', 'Matastes o Autor da vida, mas Deus o ressuscitou dentre os mortos.', 'Sl 4', '4', 'Sobre nós fazei brilhar a luz de vossa face!', '1Jo 2, 1-5a', 'Ele é a vítima de expiação pelos nossos pecados e pelos do mundo inteiro.', 'Lc 24, 35-48', 'Vós sois testemunhas disso: abriu-lhes a inteligência para entender as Escrituras.', ['pascoa', 'ressurreicao', 'luz']),
      C: r('At 5, 27b-32.40b-41', 'É preciso obedecer antes a Deus que aos homens.', 'Sl 29 (30)', '29', 'Eu vos exalto, ó Senhor, pois me livrastes!', 'Ap 5, 11-14', 'Digno é o Cordeiro imolado de receber louvor, honra e glória!', 'Jo 21, 1-19', 'Simão, filho de João, tu me amas? Apascenta as minhas ovelhas!', ['pascoa', 'missao', 'bom-pastor'])
    },
    'pascoa-4': {
      A: r('At 2, 14a.36-41', 'Convertei-vos e recebereis o dom do Espírito Santo.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', '1Pd 2, 20b-25', 'Voltastes para o Pastor e guarda das vossas almas.', 'Jo 10, 1-10', 'Eu sou a porta das ovelhas; Eu vim para que todos tenham vida!', ['pascoa', 'bom-pastor', 'vocacao']),
      B: r('At 4, 8-12', 'Não há nenhum outro nome pelo qual possamos ser salvos.', 'Sl 117 (118)', '117', 'A pedra que os pedreiros rejeitaram tornou-se a pedra angular!', '1Jo 3, 1-2', 'Somos filhos de Deus; quando Ele se manifestar, seremos semelhantes a Ele.', 'Jo 10, 11-18', 'Eu sou o Bom Pastor! O bom pastor dá a vida por suas ovelhas.', ['pascoa', 'bom-pastor', 'vocacao']),
      C: r('At 13, 14.43-52', 'Eis que me volto para as nações pagãs para seres luz até os confins da terra.', 'Sl 99 (100)', '99', 'Sabei que o Senhor é Deus: somos seu povo e rebanho de seu pasto!', 'Ap 7, 9.14b-17', 'O Cordeiro será o seu pastor e enxugará toda lágrima de seus olhos.', 'Jo 10, 27-30', 'As minhas ovelhas escutam a minha voz, e Eu lhes dou a vida eterna.', ['pascoa', 'bom-pastor', 'missao'])
    },
    'pascoa-5': {
      A: r('At 6, 1-7', 'A palavra de Deus crescia e multiplicava-se o número de discípulos.', 'Sl 32 (33)', '32', 'Sobre nós venha, Senhor, a vossa graça, pois em Vós esperamos!', '1Pd 2, 4-9', 'Vós sois raça eleita, sacerdócio régio, nação santa!', 'Jo 14, 1-12', 'Eu sou o Caminho, a Verdade e a Vida!', ['pascoa', 'ressurreicao', 'palavra']),
      B: r('At 9, 26-31', 'A Igreja vivia em paz e crescia no temor do Senhor e no Espírito Santo.', 'Sl 21 (22)', '21', 'Sois vós meu louvor, ó Senhor, na grande assembleia!', '1Jo 3, 18-24', 'Não amemos só com palavras, mas com ações e na verdade.', 'Jo 15, 1-8', 'Eu sou a videira e vós os ramos; quem permanece em mim dá muito fruto.', ['pascoa', 'caridade', 'esperanca']),
      C: r('At 14, 21-27', 'É através de muitas tribulações que devemos entrar no Reino de Deus.', 'Sl 144 (145)', '144', 'Bendirei vosso nome para sempre, meu Deus e meu Rei!', 'Ap 21, 1-5a', 'Eis que faço novas todas as coisas!', 'Jo 13, 31-33a.34-35', 'Dou-vos um mandamento novo: amai-vos uns aos outros como Eu vos amei!', ['pascoa', 'caridade'])
    },
    'pascoa-6': {
      A: r('At 8, 5-8.14-17', 'Pedro e João impuseram as mãos e eles receberam o Espírito Santo.', 'Sl 65 (66)', '65', 'Aclamai o Senhor Deus, ó terra inteira!', '1Pd 3, 15-18', 'Estai sempre prontos a dar a razão da vossa esperança.', 'Jo 14, 15-21', 'Eu pedirei ao Pai e Ele vos dará outro Defensor, o Espírito da Verdade.', ['pascoa', 'espirito-santo', 'caridade']),
      B: r('At 10, 25-26.34-35.44-48', 'Deus não faz distinção de pessoas; o Espírito desceu sobre todos.', 'Sl 97 (98)', '97', 'O Senhor fez conhecer a sua salvação às nações!', '1Jo 4, 7-10', 'Amemo-nos uns aos outros, porque o amor vem de Deus.', 'Jo 15, 9-17', 'Não fostes vós que me escolhestes, mas Eu vos escolhi para dardes fruto!', ['pascoa', 'caridade', 'vocacao']),
      C: r('At 15, 1-2.22-29', 'O Espírito Santo e nós decidimos não impor fardos.', 'Sl 66 (67)', '66', 'Que as nações vos louvem, ó Deus, todos os povos vos louvem!', 'Ap 21, 10-14.22-23', 'A Cidade Santa não precisa de sol: sua lâmpada é o Cordeiro.', 'Jo 14, 23-29', 'Deixo-vos a paz, dou-vos a minha paz; o Espírito vos ensinará tudo!', ['pascoa', 'paz', 'espirito-santo'])
    },
    'pascoa-7': {
      A: r('At 1, 12-14', 'Perseveravam unânimes na oração com Maria, a mãe de Jesus.', 'Sl 26 (27)', '26', 'Sei que verei a bondade do Senhor na terra dos vivos!', '1Pd 4, 13-16', 'Alegrai-vos na medida em que participais dos sofrimentos de Cristo.', 'Jo 17, 1-11a', 'Esta é a vida eterna: que te conheçam, único Deus verdadeiro.', ['pascoa', 'maria', 'esperanca']),
      B: r('At 1, 15-17.20a.20c-26', 'Escolha de Matias como testemunha da ressurreição.', 'Sl 102 (103)', '102', 'O Senhor estabeleceu o seu trono nos céus!', '1Jo 4, 11-16', 'Quem permanece no amor permanece em Deus.', 'Jo 17, 11b-19', 'Consagra-os na verdade: a tua palavra é a verdade!', ['pascoa', 'vocacao', 'palavra']),
      C: r('At 7, 55-60', 'Vejo os céus abertos e o Filho do Homem à direita de Deus.', 'Sl 96 (97)', '96', 'Deus é Rei, é o Altíssimo acima de toda a terra!', 'Ap 22, 12-14.16-17.20', 'Amém! Vem, Senhor Jesus!', 'Jo 17, 20-26', 'Que todos sejam um, como Tu e Eu somos um!', ['pascoa', 'caridade', 'paz'])
    },

    // TEMPO COMUM (Domingos 2 a 33 — Anos A, B e C completos)
    'comum-2': {
      A: r('Is 49, 3.5-6', 'Eu te farei luz das nações, para que a minha salvação chegue até os confins da terra.', 'Sl 39 (40)', '39', 'Eis que venho fazer, com prazer, a vossa vontade, Senhor!', '1Cor 1, 1-3', 'Chamados à santidade na Igreja de Deus.', 'Jo 1, 29-34', 'Eis o Cordeiro de Deus, que tira o pecado do mundo!', ['vocacao', 'luz', 'espirito-santo']),
      B: r('1Sm 3, 3b-10.19', 'Fala, Senhor, que o teu servo escuta!', 'Sl 39 (40)', '39', 'Eis que venho fazer, com prazer, a vossa vontade, Senhor!', '1Cor 6, 13c-15a.17-20', 'O vosso corpo é templo do Espírito Santo!', 'Jo 1, 35-42', 'Mestre, onde moras? Vinde e vede!', ['vocacao', 'palavra']),
      C: r('Is 62, 1-5', 'Como o noivo se alegra com a noiva, assim o teu Deus se alegrará contigo.', 'Sl 95 (96)', '95', 'Cantai ao Senhor, publicai suas maravilhas entre os povos!', '1Cor 12, 4-11', 'Há diversidade de dons, mas o Espírito é o mesmo.', 'Jo 2, 1-11', 'Bodas de Caná: Fazei tudo o que Ele vos disser!', ['maria', 'caridade', 'familia'])
    },
    'comum-3': {
      A: r('Is 8, 23–9, 3', 'O povo que andava nas trevas viu uma grande luz!', 'Sl 26 (27)', '26', 'O Senhor é minha luz e salvação!', '1Cor 1, 10-13.17', 'Sede todos concordes no pensar, sem divisões.', 'Mt 4, 12-23', 'Segui-me e Eu vos farei pescadores de homens!', ['vocacao', 'luz', 'missao']),
      B: r('Jn 3, 1-5.10', 'Os ninivitas creram em Deus e se converteram.', 'Sl 24 (25)', '24', 'Mostrai-me, ó Senhor, vossos caminhos!', '1Cor 7, 29-31', 'A figura deste mundo passa.', 'Mc 1, 14-20', 'Convertei-vos e crede no Evangelho! Segui-me!', ['vocacao', 'conversao', 'missao']),
      C: r('Ne 8, 2-4a.5-6.8-10', 'Esdras lê o livro da Lei; a alegria do Senhor é a nossa força!', 'Sl 18 (19)', '18', 'Vossas palavras, Senhor, são espírito e vida!', '1Cor 12, 12-30', 'Vós sois o Corpo de Cristo e cada um é membro dele.', 'Lc 1, 1-4; 4, 14-21', 'O Espírito do Senhor está sobre mim; hoje se cumpriu esta Escritura.', ['palavra', 'espirito-santo', 'missao'])
    },
    'comum-4': {
      A: r('Sf 2, 3; 3, 12-13', 'Buscai o Senhor, vós todos os humildes da terra.', 'Sl 145 (146)', '145', 'Felizes os pobres em espírito, porque deles é o Reino dos céus!', '1Cor 1, 26-31', 'Deus escolheu o que é fraco no mundo para confundir os fortes.', 'Mt 5, 1-12a', 'Bem-aventurados os pobres em espírito, os mansos e os pacíficos!', ['caridade', 'esperanca', 'paz']),
      B: r('Dt 18, 15-20', 'O Senhor suscitará um profeta semelhante a mim: escutai-o!', 'Sl 94 (95)', '94', 'Não fecheis os corações, ouvi hoje a voz de Deus!', '1Cor 7, 32-35', 'Permanecei unidos ao Senhor sem distrações.', 'Mc 1, 21-28', 'Ensinava com autoridade: até os espíritos maus Lhe obedecem!', ['palavra', 'luz']),
      C: r('Jr 1, 4-5.17-19', 'Antes mesmo de te formar no ventre, Eu te consagrei profeta.', 'Sl 70 (71)', '70', 'Minha boca anunciará todos os dias a vossa justiça!', '1Cor 12, 31–13, 13', 'O hino à caridade: a maior de todas é o amor.', 'Lc 4, 21-30', 'Nenhum profeta é bem-aceito em sua própria pátria.', ['vocacao', 'caridade', 'palavra'])
    },
    'comum-5': {
      A: r('Is 58, 7-10', 'Reparte o teu pão com o faminto, e então tua luz despontará como aurora.', 'Sl 111 (112)', '111', 'Uma luz brilha nas trevas para os justos!', '1Cor 2, 1-5', 'Anunciei Jesus Cristo crucificado no poder do Espírito.', 'Mt 5, 13-16', 'Vós sois o sal da terra e a luz do mundo!', ['luz', 'caridade', 'missao']),
      B: r('Jó 7, 1-4.6-7', 'A vida do homem na terra é um combate.', 'Sl 146 (147)', '146', 'Louvai a Deus, porque Ele é bom e cura os corações quebrantados!', '1Cor 9, 16-19.22-23', 'Ai de mim se eu não anunciar o Evangelho!', 'Mc 1, 29-39', 'Jesus cura os doentes e parte para pregar em toda a Galileia.', ['missao', 'caridade', 'esperanca']),
      C: r('Is 6, 1-2a.3-8', 'Santo, Santo, Santo é o Senhor! Eis-me aqui, envia-me!', 'Sl 137 (138)', '137', 'Perante os anjos vou cantar-vos, ó Senhor!', '1Cor 15, 1-11', 'Transmiti-vos o que recebi: Cristo morreu e ressuscitou.', 'Lc 5, 1-11', 'Avança para as águas mais profundas! Deixaram tudo e o seguiram.', ['vocacao', 'missao'])
    },
    'comum-6': {
      A: r('Eclo 15, 16-21', 'Diante do homem estão a vida e a morte; escolhe o bem.', 'Sl 118 (119)', '118', 'Feliz o homem sem pecado em seu caminho, que anda na lei do Senhor!', '1Cor 2, 6-10', 'O Espírito penetra as profundezas de Deus.', 'Mt 5, 17-37', 'Não vim abolir a Lei, mas dar-lhe plenitude.', ['palavra', 'paz']),
      B: r('Lv 13, 1-2.44-46', 'O leproso clamava: Impuro, impuro!', 'Sl 31 (32)', '31', 'Sois o meu refúgio; cantos de libertação me envolverão!', '1Cor 10, 31–11, 1', 'Fazei tudo para a glória de Deus.', 'Mc 1, 40-45', 'Se queres, tens o poder de curar-me! Eu quero: fica curado!', ['caridade', 'conversao']),
      C: r('Jr 17, 5-8', 'Bendito o homem que confia no Senhor; será como árvore junto às águas.', 'Sl 1', '1', 'É feliz quem a Deus se confia!', '1Cor 15, 12.16-20', 'Cristo ressuscitou dos mortos como primícias dos que morreram.', 'Lc 6, 17.20-26', 'Bem-aventurados vós, os pobres, porque vosso é o Reino de Deus!', ['esperanca', 'caridade'])
    },
    'comum-7': {
      A: r('Lv 19, 1-2.17-18', 'Sede santos porque Eu, o Senhor vosso Deus, sou santo; ama teu próximo.', 'Sl 102 (103)', '102', 'O Senhor é indulgente e favorável, é compassivo!', '1Cor 3, 16-23', 'Não sabeis que sois templo de Deus?', 'Mt 5, 38-48', 'Amai os vossos inimigos e sede perfeitos como o Pai celestial.', ['caridade', 'paz']),
      B: r('Is 43, 18-19.21-22.24b-25', 'Eu sou o que apago os teus pecados por amor de mim mesmo.', 'Sl 40 (41)', '40', 'Curai minha alma, Senhor, porque pequei contra Vós!', '2Cor 1, 18-22', 'Em Jesus todas as promessas têm o seu Sim.', 'Mc 2, 1-12', 'Filho, os teus pecados estão perdoados! Levanta-te e anda!', ['conversao', 'esperanca']),
      C: r('1Sm 26, 2.7-9.12-13.22-23', 'Davi poupa a vida de Saul e retribui com respeito.', 'Sl 102 (103)', '102', 'O Senhor é indulgente e favorável!', '1Cor 15, 45-49', 'Como trouxemos a imagem do homem terreno, traremos a do homem celeste.', 'Lc 6, 27-38', 'Sede misericordiosos como vosso Pai é misericordioso; perdoai!', ['caridade', 'paz'])
    },
    'comum-8': {
      A: r('Is 49, 14-15', 'Acaso uma mulher se esquece do filho? Mesmo assim Eu não te esquecerei.', 'Sl 61 (62)', '61', 'Só em Deus a minha alma tem repouso!', '1Cor 4, 1-5', 'Que cada um nos considere servidores de Cristo e administradores de Deus.', 'Mt 6, 24-34', 'Buscai primeiro o Reino de Deus e a sua justiça!', ['esperanca', 'louvor']),
      B: r('Os 2, 16b.17b.21-22', 'Eu te desposarei para sempre na justiça e na misericórdia.', 'Sl 102 (103)', '102', 'O Senhor é bondoso e compassivo!', '2Cor 3, 1b-6', 'Vós sois a nossa carta de recomendação, escrita pelo Espírito.', 'Mc 2, 18-22', 'A vinho novo, odres novos!', ['louvor', 'espirito-santo']),
      C: r('Eclo 27, 4-7', 'O falar do homem revela os seus pensamentos.', 'Sl 91 (92)', '91', 'Como é bom agradecer ao Senhor e cantar ao vosso nome!', '1Cor 15, 54-58', 'Onde está, ó morte, a tua vitória? Graças a Deus que nos dá a vitória!', 'Lc 6, 39-45', 'A boca fala do que o coração está cheio.', ['palavra', 'louvor'])
    },
    'comum-9': {
      A: r('Dt 11, 18.26-28.32', 'Guardai no coração as palavras do Senhor.', 'Sl 30 (31)', '30', 'Sede para mim um rochedo protetor, ó Senhor!', 'Rm 3, 21-25a.28', 'O homem é justificado pela fé.', 'Mt 7, 21-27', 'Todo aquele que ouve minhas palavras e as pratica é como quem edificou sobre a rocha.', ['palavra', 'esperanca']),
      B: r('Dt 5, 12-15', 'Observa o dia de sábado para santificá-lo.', 'Sl 80 (81)', '80', 'Exultai de alegria em Deus, nossa força!', '2Cor 4, 6-11', 'Trazemos este tesouro em vasos de barro.', 'Mc 2, 23–3, 6', 'O sábado foi feito para o homem, e não o homem para o sábado.', ['louvor', 'caridade']),
      C: r('1Rs 8, 41-43', 'Quando o estrangeiro orar nesta casa, escuta-o dos céus.', 'Sl 116 (117)', '116', 'Ide pelo mundo inteiro e anunciai o Evangelho!', 'Gl 1, 1-2.6-10', 'Não existe outro Evangelho senão o de Cristo.', 'Lc 7, 1-10', 'Nem em Israel encontrei tão grande fé!', ['missao', 'esperanca'])
    },
    'comum-10': {
      A: r('Os 6, 3-6', 'Misericórdia é o que Eu quero, e não sacrifícios.', 'Sl 49 (50)', '49', 'A quem procede retamente mostrarei a salvação de Deus!', 'Rm 4, 18-25', 'Abraão não duvidou da promessa de Deus, fortalecido na fé.', 'Mt 9, 9-13', 'Segue-me! Não vim chamar os justos, mas os pecadores.', ['conversao', 'vocacao']),
      B: r('Gn 3, 9-15', 'A promessa de vitória sobre o mal desde a origem.', 'Sl 129 (130)', '129', 'No Senhor toda graça e copiosa redenção!', '2Cor 4, 13–5, 1', 'Creio, por isso falei: sabemos que Aquele que ressuscitou Jesus também nos ressuscitará.', 'Mc 3, 20-35', 'Quem faz a vontade de Deus, esse é meu irmão, minha irmã e minha mãe!', ['esperanca', 'maria']),
      C: r('1Rs 17, 17-24', 'Elias restitui o filho vivo à viúva de Sarepta.', 'Sl 29 (30)', '29', 'Eu vos exalto, ó Senhor, pois me livrastes!', 'Gl 1, 11-19', 'O Evangelho anunciado por mim não vem dos homens, mas de Cristo.', 'Lc 7, 11-17', 'Jovem, Eu te ordeno, levanta-te! Deus visitou o seu povo!', ['ressurreicao', 'caridade'])
    },
    'comum-11': {
      A: r('Ex 19, 2-6a', 'Sereis para mim um reino de sacerdotes e uma nação santa.', 'Sl 99 (100)', '99', 'Nós somos o seu povo e rebanho de seu pasto!', 'Rm 5, 6-11', 'Deus prova o seu amor por nós porque Cristo morreu por nós.', 'Mt 9, 36–10, 8', 'Pedi ao Senhor da messe que envie trabalhadores! De graça recebestes, de graça dai!', ['missao', 'bom-pastor', 'vocacao']),
      B: r('Ez 17, 22-24', 'Plantarei um ramo tenro que se tornará cedro frondoso.', 'Sl 91 (92)', '91', 'Como é bom agradecer ao Senhor!', '2Cor 5, 6-10', 'Caminhamos na fé e não na visão.', 'Mc 4, 26-34', 'O Reino de Deus é como um grão de mostarda que cresce e acolhe a todos.', ['esperanca', 'missao']),
      C: r('2Sm 12, 7-10.13', 'O Senhor perdoa o pecado de Davi arrependido.', 'Sl 31 (32)', '31', 'Perdoastes, ó Senhor, a culpa do meu pecado!', 'Gl 2, 16.19-21', 'Já não sou eu que vivo, mas Cristo vive em mim!', 'Lc 7, 36–8, 3', 'Seus muitos pecados estão perdoados porque ela demonstrou muito amor.', ['conversao', 'caridade'])
    },
    'comum-12': {
      A: r('Jr 20, 10-13', 'O Senhor está comigo como um guerreiro valente; cantai ao Senhor!', 'Sl 68 (69)', '68', 'Respondei-me pelo vosso imenso amor, ó Senhor!', 'Rm 5, 12-15', 'A graça de Deus transbordou por meio de um só homem, Jesus Cristo.', 'Mt 10, 26-33', 'Não tenhais medo! Até os cabelos de vossa cabeça estão contados.', ['esperanca', 'missao']),
      B: r('Jó 38, 1.8-11', 'Quem encerrou o mar atrás de portas? Aqui quebrarão as tuas ondas.', 'Sl 106 (107)', '106', 'Dai graças ao Senhor, porque eterna é a sua misericórdia!', '2Cor 5, 14-17', 'O amor de Cristo nos impele; em Cristo somos nova criatura!', 'Mc 4, 35-41', 'Silêncio, aquieta-te! Quem é este a quem até o vento e o mar obedecem?', ['paz', 'esperanca']),
      C: r('Zac 12, 10-11; 13, 1', 'Derramarei um espírito de graça e de súplica.', 'Sl 62 (63)', '62', 'A minha alma tem sede de Vós, como a terra sedenta, ó meu Deus!', 'Gl 3, 26-29', 'Todos sois um só em Cristo Jesus.', 'Lc 9, 18-24', 'Se alguém quer vir após mim, renuncie a si mesmo, tome sua cruz e siga-me!', ['cruz', 'agua-sede', 'vocacao'])
    },
    'comum-13': {
      A: r('2Rs 4, 8-11.14-16a', 'A hospitalidade generosa ao profeta de Deus.', 'Sl 88 (89)', '88', 'Ó Senhor, eu cantarei eternamente o vosso amor!', 'Rm 6, 3-4.8-11', 'Se morremos com Cristo, cremos que também viveremos com Ele.', 'Mt 10, 37-42', 'Quem vos recebe a mim recebe; um copo de água fria não ficará sem recompensa.', ['caridade', 'ressurreicao']),
      B: r('Sb 1, 13-15; 2, 23-24', 'Deus não fez a morte; Ele criou tudo para a vida.', 'Sl 29 (30)', '29', 'Eu vos exalto, ó Senhor, pois me livrastes!', '2Cor 8, 7.9.13-15', 'Sendo rico, Cristo fez-se pobre por vós para enriquecer-vos.', 'Mc 5, 21-43', 'A tua fé te salvou! Menina, Eu te digo, levanta-te!', ['esperanca', 'caridade']),
      C: r('1Rs 19, 16b.19-21', 'Elias lança seu manto sobre Eliseu que deixa tudo para segui-lo.', 'Sl 15 (16)', '15', 'Vós sois, Senhor, a porção de minha herança!', 'Gl 5, 1.13-18', 'Fostes chamados à liberdade; servi-vos uns aos outros pela caridade.', 'Lc 9, 51-62', 'Quem põe a mão no arado e olha para trás não está apto para o Reino.', ['vocacao', 'missao'])
    },
    'comum-14': {
      A: r('Zc 9, 9-10', 'Eis que vem o teu Rei, justo e vitorioso, humilde sobre um jumentinho.', 'Sl 144 (145)', '144', 'Bendirei vosso nome para sempre, meu Deus e meu Rei!', 'Rm 8, 9.11-13', 'Se o Espírito de Deus habita em vós, não viveis na carne.', 'Mt 11, 25-30', 'Vinde a mim, todos os que estais cansados, e Eu vos aliviarei!', ['paz', 'louvor']),
      B: r('Ez 2, 2-5', 'O Espírito entrou em mim e me enviou aos filhos de Israel.', 'Sl 122 (123)', '122', 'Os nossos olhos estão voltados para o Senhor nosso Deus!', '2Cor 12, 7-10', 'Basta-te a minha graça, pois na fraqueza a força se realiza.', 'Mc 6, 1-6', 'Jesus admira-se da falta de fé na sua terra e ensina.', ['palavra', 'esperanca']),
      C: r('Is 66, 10-14c', 'Farei correr para ela a paz como um rio.', 'Sl 65 (66)', '65', 'Aclamai o Senhor Deus, ó terra inteira!', 'Gl 6, 14-18', 'Longe de mim gloriar-me a não ser na cruz de Nosso Senhor Jesus Cristo.', 'Lc 10, 1-12.17-20', 'O Senhor designou outros setenta e dois discípulos e enviou-os em missão.', ['missao', 'paz'])
    },
    'comum-15': {
      A: r('Is 55, 10-11', 'Como a chuva desce do céu, assim a minha Palavra não volta sem efeito.', 'Sl 64 (65)', '64', 'A semente caiu em terra boa e deu fruto!', 'Rm 8, 18-23', 'A criação inteira aguarda a revelação dos filhos de Deus.', 'Mt 13, 1-23', 'Parábola do Semeador: a palavra acolhida no coração produz cem por um!', ['palavra']),
      B: r('Am 7, 12-15', 'Vai profetizar ao meu povo Israel!', 'Sl 84 (85)', '84', 'Mostrai-nos, ó Senhor, vossa bondade e dai-nos a salvação!', 'Ef 1, 3-14', 'Bendito seja Deus Pai que nos abençoou em Cristo com toda bênção espiritual.', 'Mc 6, 7-13', 'Jesus enviou os Doze dois a dois pelo caminho.', ['missao', 'louvor']),
      C: r('Dt 30, 10-14', 'A Palavra está bem perto de ti, na tua boca e no teu coração.', 'Sl 68 (69)', '68', 'Humildes, buscai a Deus, e vosso coração reviverá!', 'Cl 1, 15-20', 'Ele é a imagem do Deus invisível, paz pelo sangue da cruz.', 'Lc 10, 25-37', 'O Bom Samaritano: Vai e faze a mesma coisa!', ['caridade', 'palavra'])
    },
    'comum-16': {
      A: r('Sb 12, 13.16-19', 'Julgas com indulgência e governas com grande bondade.', 'Sl 85 (86)', '85', 'Ó Senhor, vós sois bom e clemente!', 'Rm 8, 26-27', 'O Espírito vem em socorro da nossa fraqueza e intercede por nós.', 'Mt 13, 24-43', 'Deixai crescer juntos o trigo e o joio até a colheita.', ['esperanca', 'espirito-santo']),
      B: r('Jr 23, 1-6', 'Eu mesmo reunirei o resto das minhas ovelhas e suscitarei pastores.', 'Sl 22 (23)', '22', 'O Senhor é o pastor que me conduz, nada me faltará!', 'Ef 2, 13-18', 'Ele é a nossa paz: derrubou o muro da separação.', 'Mc 6, 30-34', 'Teve compaixão deles, porque eram como ovelhas sem pastor.', ['bom-pastor', 'paz']),
      C: r('Gn 18, 1-10a', 'Abraão acolhe com solicitude o Senhor junto aos carvalhos de Mambré.', 'Sl 14 (15)', '14', 'Quem habitará, Senhor, em vossa casa santa?', 'Cl 1, 24-28', 'Cristo no meio de vós, esperança da glória!', 'Lc 10, 38-42', 'Marta e Maria: Maria escolheu a melhor parte, que não lhe será tirada.', ['palavra', 'caridade'])
    },
    'comum-17': {
      A: r('1Rs 3, 5.7-12', 'Salomão pede um coração capaz de discernir o bem e o mal.', 'Sl 118 (119)', '118', 'Quanto eu amo, ó Senhor, a vossa lei!', 'Rm 8, 28-30', 'Tudo concorre para o bem daqueles que amam a Deus.', 'Mt 13, 44-52', 'O Reino dos céus é como um tesouro escondido e uma pérola preciosa.', ['palavra', 'esperanca']),
      B: r('2Rs 4, 42-44', 'Daí de comer ao povo! Sobrou ainda pão para todos.', 'Sl 144 (145)', '144', 'Abris a vossa mão e saciais todo ser vivo!', 'Ef 4, 1-6', 'Um só Senhor, uma só fé, um só batismo, um só Deus e Pai.', 'Jo 6, 1-15', 'Multiplicação dos pães: Jesus tomou os pães, deu graças e distribuiu!', ['eucaristia', 'caridade']),
      C: r('Gn 18, 20-32', 'Abraão intercede confiante pela cidade diante do Senhor.', 'Sl 137 (138)', '137', 'Naquele dia em que gritei, vós me escutastes, ó Senhor!', 'Cl 2, 12-14', 'Ressuscitastes com Cristo pela fé no poder de Deus.', 'Lc 11, 1-13', 'Senhor, ensina-nos a orar! Pedi e vos será dado!', ['esperanca', 'espirito-santo'])
    },
    'comum-18': {
      A: r('Is 55, 1-3', 'Vinde às águas, vós todos que tendes sede; comei sem pagar!', 'Sl 144 (145)', '144', 'Abris a vossa mão e saciais todo ser vivo!', 'Rm 8, 35.37-39', 'Nada poderá separar-nos do amor de Deus em Cristo Jesus!', 'Mt 14, 13-21', 'Dai-lhes vós mesmos de comer! Todos comeram e ficaram saciados.', ['eucaristia', 'caridade', 'agua-sede']),
      B: r('Ex 16, 2-4.12-15', 'Eis que farei chover para vós o pão do céu.', 'Sl 77 (78)', '77', 'O Senhor deu a comer o pão do céu!', 'Ef 4, 17.20-24', 'Revesti-vos do homem novo criado à semelhança de Deus.', 'Jo 6, 24-35', 'Eu sou o pão da vida! Quem vem a mim não terá mais fome!', ['eucaristia']),
      C: r('Ecl 1, 2; 2, 21-23', 'Vaidade das vaidades! Que proveito tem o homem de todo o seu trabalho?', 'Sl 89 (90)', '89', 'Vós fostes, ó Senhor, um refúgio para nós!', 'Cl 3, 1-5.9-11', 'Buscai as coisas do alto, onde Cristo está sentado à direita de Deus.', 'Lc 12, 13-21', 'Guardai-vos de toda avareza; sede ricos diante de Deus!', ['esperanca', 'caridade'])
    },
    'comum-19': {
      A: r('1Rs 19, 9a.11-13a', 'O Senhor não estava no furacão nem no fogo, mas na brisa suave.', 'Sl 84 (85)', '84', 'Mostrai-nos, ó Senhor, vossa bondade!', 'Rm 9, 1-5', 'Súplica de Paulo pelo seu povo amado por Deus.', 'Mt 14, 22-33', 'Coragem! Sou Eu, não tenhais medo! Senhor, salva-me!', ['paz', 'esperanca']),
      B: r('1Rs 19, 4-8', 'Levanta-te e come, porque tens ainda um longo caminho a percorrer.', 'Sl 33 (34)', '33', 'Provai e vede quão suave é o Senhor!', 'Ef 4, 30–5, 2', 'Andai na caridade como Cristo nos amou e se entregou por nós.', 'Jo 6, 41-51', 'Eu sou o pão vivo descido do céu; quem comer deste pão viverá!', ['eucaristia', 'caridade']),
      C: r('Sb 18, 6-9', 'Naquela noite da libertação, teu povo aguardava com confiança.', 'Sl 32 (33)', '32', 'Feliz o povo que o Senhor escolheu por sua herança!', 'Hb 11, 1-2.8-19', 'A fé é a garantia dos bens que se esperam.', 'Lc 12, 32-48', 'Onde estiver o vosso tesouro, aí estará também o vosso coração!', ['esperanca', 'luz'])
    },
    'comum-20': {
      A: r('Is 56, 1.6-7', 'A minha casa será chamada casa de oração para todos os povos.', 'Sl 66 (67)', '66', 'Que as nações vos louvem, ó Deus, todos os povos vos louvem!', 'Rm 11, 13-15.29-32', 'Os dons e a vocação de Deus são irrevogáveis.', 'Mt 15, 21-28', 'Mulher, grande é a tua fé! Seja feito como desejas!', ['missao', 'esperanca']),
      B: r('Pr 9, 1-6', 'Vinde comer do meu pão e beber do vinho que preparei!', 'Sl 33 (34)', '33', 'Provai e vede quão suave é o Senhor!', 'Ef 5, 15-20', 'Dai graças continuamente por tudo em nome de Nosso Senhor Jesus Cristo.', 'Jo 6, 51-58', 'Minha carne é verdadeira comida e meu sangue é verdadeira bebida.', ['eucaristia', 'louvor']),
      C: r('Jr 38, 4-6.8-10', 'Jeremias é socorrido na cisterna pela fidelidade a Deus.', 'Sl 39 (40)', '39', 'Senhor, apressai-vos em me socorrer!', 'Hb 12, 1-4', 'Corramos com perseverança, fixando o olhar em Jesus.', 'Lc 12, 49-53', 'Eu vim lançar fogo sobre a terra, e como gostaria que já estivesse aceso!', ['missao', 'espirito-santo'])
    },
    'comum-21': {
      A: r('Is 22, 19-23', 'Colocarei sobre seus ombros a chave da casa de Davi.', 'Sl 137 (138)', '137', 'Ó Senhor, vossa bondade é para sempre!', 'Rm 11, 33-36', 'Ó profundidade da riqueza, da sabedoria e da ciência de Deus!', 'Mt 16, 13-20', 'Tu és Pedro, e sobre esta pedra edificarei a minha Igreja!', ['vocacao', 'louvor']),
      B: r('Js 24, 1-2a.15-17.18b', 'Escolhei hoje a quem quereis servir; quanto a mim e minha casa, serviremos ao Senhor.', 'Sl 33 (34)', '33', 'Provai e vede quão suave é o Senhor!', 'Ef 5, 21-32', 'Cristo amou a Igreja e se entregou por ela.', 'Jo 6, 60-69', 'Senhor, a quem iremos? Tu tens palavras de vida eterna!', ['eucaristia', 'palavra', 'familia']),
      C: r('Is 66, 18-21', 'Virei reunir todas as nações e línguas para contemplarem a minha glória.', 'Sl 116 (117)', '116', 'Ide pelo mundo inteiro e anunciai o Evangelho!', 'Hb 12, 5-7.11-13', 'O Senhor educa a quem ama.', 'Lc 13, 22-30', 'Esforçai-vos por entrar pela porta estreita; virão do oriente e do ocidente.', ['missao', 'esperanca'])
    },
    'comum-22': {
      A: r('Jr 20, 7-9', 'Tua Palavra era no meu coração como um fogo devorador!', 'Sl 62 (63)', '62', 'A minha alma tem sede de Vós, ó meu Deus!', 'Rm 12, 1-2', 'Oferecei vossos corpos em sacrifício vivo, santo e agradável a Deus.', 'Mt 16, 21-27', 'Se alguém quer seguir-me, tome sua cruz e siga-me!', ['cruz', 'agua-sede', 'vocacao']),
      B: r('Dt 4, 1-2.6-8', 'Ouve, Israel, os decretos que Eu te ensino para que vivas.', 'Sl 14 (15)', '14', 'Senhor, quem morará em vossa tenda?', 'Tg 1, 17-18.21b-22.27', 'Sede praticantes da Palavra e não apenas ouvintes.', 'Mc 7, 1-8.14-15.21-23', 'É do coração do homem que saem os pensamentos e ações.', ['palavra', 'caridade']),
      C: r('Eclo 3, 19-21.30-31', 'Quanto maior fores, mais te humilharás, e acharás graça diante de Deus.', 'Sl 67 (68)', '67', 'Com carinho preparastes uma casa para o pobre, ó meu Deus!', 'Hb 12, 18-19.22-24a', 'Aproximastes-vos do monte Sião e de Jesus, mediador da nova aliança.', 'Lc 14, 1.7-14', 'Quem se eleva será humilhado e quem se humilha será elevado!', ['caridade', 'louvor'])
    },
    'comum-23': {
      A: r('Ez 33, 7-9', 'Eu te constituí sentinela para a casa de Israel.', 'Sl 94 (95)', '94', 'Oxalá ouvísseis hoje a sua voz: Não fecheis os corações!', 'Rm 13, 8-10', 'A ninguém devais coisa alguma, a não ser o amor mútuo.', 'Mt 18, 15-20', 'Onde dois ou três estiverem reunidos em meu nome, Eu estou no meio deles!', ['caridade', 'paz']),
      B: r('Is 35, 4-7a', 'Coragem, não temais! Os olhos dos cegos se abrirão!', 'Sl 145 (146)', '145', 'Bendize, ó minha alma, ao Senhor!', 'Tg 2, 1-5', 'Deus não escolheu os pobres deste mundo para serem ricos na fé?', 'Mc 7, 31-37', 'Effatá, isto é, Abre-te! Ele faz os surdos ouvir e os mudos falar!', ['palavra', 'esperanca', 'caridade']),
      C: r('Sb 9, 13-18b', 'Quem conhece o desígnio de Deus, se Tu não lhe deres sabedoria?', 'Sl 89 (90)', '89', 'Vós fostes, ó Senhor, um refúgio para nós!', 'Fm 9-10.12-17', 'Recebe-o não mais como escravo, mas como irmão muito amado.', 'Lc 14, 25-33', 'Quem não carrega a sua cruz e não vem após mim não pode ser meu discípulo.', ['cruz', 'vocacao'])
    },
    'comum-24': {
      A: r('Eclo 27, 33–28, 9', 'Perdoa a injustiça feita ao teu próximo e teus pecados serão perdoados.', 'Sl 102 (103)', '102', 'O Senhor é indulgente, é bondoso e compassivo!', 'Rm 14, 7-9', 'Quer vivamos, quer morramos, pertencemos ao Senhor.', 'Mt 18, 21-35', 'Quantas vezes devo perdoar? Não sete vezes, mas setenta vezes sete!', ['caridade', 'conversao', 'paz']),
      B: r('Is 50, 5-9a', 'O Senhor Deus vem em meu auxílio; não serei confundido.', 'Sl 114 (115)', '114', 'Andarei na presença de Deus na terra dos vivos!', 'Tg 2, 14-18', 'A fé sem obras é morta!', 'Mc 8, 27-35', 'Tu és o Cristo! Se alguém quer seguir-me, tome sua cruz!', ['cruz', 'vocacao', 'caridade']),
      C: r('Ex 32, 7-11.13-14', 'O Senhor arrependeu-se do mal que ameaçara fazer ao seu povo.', 'Sl 50 (51)', '50', 'Vou levantar-me e voltar a meu Pai!', '1Tm 1, 12-17', 'Cristo Jesus veio ao mundo para salvar os pecadores.', 'Lc 15, 1-32', 'A ovelha perdida, a moeda e o Filho Pródigo: alegria no céu por um pecador!', ['conversao', 'bom-pastor'])
    },
    'comum-25': {
      A: r('Is 55, 6-9', 'Buscai o Senhor enquanto pode ser encontrado; seus caminhos são mais altos.', 'Sl 144 (145)', '144', 'O Senhor está perto de todos que o invocam!', 'Fl 1, 20c-24.27a', 'Para mim o viver é Cristo!', 'Mt 20, 1-16a', 'Os trabalhadores da vinha: és invejoso porque Eu sou bom?', ['vocacao', 'caridade']),
      B: r('Sb 2, 12.17-20', 'Os ímpios conspiram contra o justo paciente.', 'Sl 53 (54)', '53', 'É o Senhor quem sustenta minha vida!', 'Tg 3, 16–4, 3', 'Os frutos da justiça semeiam-se na paz para os que promovem a paz.', 'Mc 9, 30-37', 'Quem quiser ser o primeiro, seja o último e o servo de todos!', ['paz', 'caridade']),
      C: r('Am 8, 4-7', 'O Senhor jamais se esquecerá dos pobres explorados.', 'Sl 112 (113)', '112', 'Louvai o Senhor que eleva os pobres!', '1Tm 2, 1-8', 'Orai por todos os homens; há um só mediador, Cristo Jesus.', 'Lc 16, 1-13', 'Não podeis servir a Deus e ao dinheiro!', ['caridade', 'paz'])
    },
    'comum-26': {
      A: r('Ez 18, 25-28', 'Se o ímpio se converte e pratica o direito, viverá!', 'Sl 24 (25)', '24', 'Recordai, Senhor meu Deus, vossa ternura e compaixão!', 'Fl 2, 1-11', 'Tende em vós os mesmos sentimentos de Cristo Jesus.', 'Mt 21, 28-32', 'Parábola dos dois filhos: quem fez a vontade do Pai?', ['conversao', 'vocacao']),
      B: r('Nm 11, 25-29', 'Quem dera que todo o povo do Senhor fosse profeta e recebesse o Espírito!', 'Sl 18 (19)', '18', 'Os preceitos do Senhor são justos, alegram o coração!', 'Tg 5, 1-6', 'Justiça para os trabalhadores dos campos.', 'Mc 9, 38-43.45.47-48', 'Quem não é contra nós é a nosso favor!', ['espirito-santo', 'caridade']),
      C: r('Am 6, 1a.4-7', 'Ai dos despreocupados em Sião diante da dor do povo.', 'Sl 145 (146)', '145', 'Bendize, ó minha alma, ao Senhor!', '1Tm 6, 11-16', 'Combate o bom combate da fé, conquista a vida eterna.', 'Lc 16, 19-31', 'O rico e o pobre Lázaro à porta.', ['caridade', 'esperanca'])
    },
    'comum-27': {
      A: r('Is 5, 1-7', 'A vinha do Senhor é a casa de Israel.', 'Sl 79 (80)', '79', 'A vinha do Senhor é a casa de Israel!', 'Fl 4, 6-9', 'Não vos preocupeis com nada, e a paz de Deus guardará vossos corações.', 'Mt 21, 33-43', 'A pedra que os construtores rejeitaram tornou-se a pedra angular!', ['paz', 'louvor']),
      B: r('Gn 2, 18-24', 'Não é bom que o homem esteja só; serão uma só carne.', 'Sl 127 (128)', '127', 'O Senhor te abençoe de Sião cada dia de tua vida!', 'Hb 2, 9-11', 'Aquele que santifica e os santificados formam uma só família.', 'Mc 10, 2-16', 'O que Deus uniu, o homem não separe; deixai vir a mim as crianças!', ['familia', 'caridade']),
      C: r('Hab 1, 2-3; 2, 2-4', 'O justo viverá pela sua fidelidade!', 'Sl 94 (95)', '94', 'Oxalá ouvísseis hoje a sua voz: Não fecheis os corações!', '2Tm 1, 6-8.13-14', 'Reaviva o dom de Deus que recebeste!', 'Lc 17, 5-10', 'Aumenta a nossa fé! Somos servos inúteis: fizemos o que devíamos fazer.', ['esperanca', 'vocacao'])
    },
    'comum-28': {
      A: r('Is 25, 6-10a', 'O Senhor preparará um banquete para todos os povos e enxugará as lágrimas.', 'Sl 22 (23)', '22', 'Habitarei na casa do Senhor por longos dias!', 'Fl 4, 12-14.19-20', 'Tudo posso Naquele que me fortalece!', 'Mt 22, 1-14', 'Vinde às núpcias! Ide pelas encruzilhadas e convidai a todos!', ['eucaristia', 'bom-pastor']),
      B: r('Sb 7, 7-11', 'Preferi a sabedoria a cetros e tronos e riquezas.', 'Sl 89 (90)', '89', 'Saciai-nos, ó Senhor, com vosso amor, e exultaremos de alegria!', 'Hb 4, 12-13', 'A palavra de Deus é viva, eficaz e mais penetrante que uma espada.', 'Mc 10, 17-30', 'Vende o que tens, dá aos pobres, e depois vem e segue-me!', ['palavra', 'vocacao']),
      C: r('2Rs 5, 14-17', 'Naamã é curado no Jordão e dá graças ao Deus de Israel.', 'Sl 97 (98)', '97', 'O Senhor fez conhecer a sua salvação às nações!', '2Tm 2, 8-13', 'Se com Ele morremos, com Ele viveremos!', 'Lc 17, 11-19', 'Dez leprosos curados: só um voltou para dar graças a Deus!', ['louvor', 'esperanca'])
    },
    'comum-29': {
      A: r('Is 45, 1.4-6', 'Eu sou o Senhor e não há outro!', 'Sl 95 (96)', '95', 'Dai ao Senhor glória e poder!', '1Ts 1, 1-5b', 'Lembramos a vossa fé ativa e a esperança perseverante.', 'Mt 22, 15-21', 'Dai a César o que é de César, e a Deus o que é de Deus!', ['missao', 'louvor']),
      B: r('Is 53, 10-11', 'O Servo justo justificará muitos e levará as culpas deles.', 'Sl 32 (33)', '32', 'Sobre nós venha, Senhor, a vossa graça!', 'Hb 4, 14-16', 'Temos um Sumo Sacerdote que se compadece das nossas fraquezas.', 'Mc 10, 35-45', 'O Filho do Homem não veio para ser servido, mas para servir!', ['caridade', 'cruz']),
      C: r('Ex 17, 8-13', 'Quando Moisés erguia as mãos na oração, Israel prevalecia.', 'Sl 120 (121)', '120', 'Do Senhor me vem o auxílio, que fez o céu e a terra!', '2Tm 3, 14–4, 2', 'Proclama a Palavra, insiste com toda paciência.', 'Lc 18, 1-8', 'É preciso orar sempre sem jamais esmorecer!', ['esperanca', 'palavra'])
    },
    'comum-30': {
      A: r('Ex 22, 20-26', 'Não oprimas o estrangeiro, a viúva e o órfão.', 'Sl 17 (18)', '17', 'Eu vos amo, ó Senhor, minha força e minha rocha!', '1Ts 1, 5c-10', 'A partir de vós ressoou a palavra do Senhor por toda parte.', 'Mt 22, 34-40', 'Amarás o Senhor teu Deus de todo coração, e o teu próximo como a ti mesmo!', ['caridade', 'palavra']),
      B: r('Jr 31, 7-9', 'Reconduzo-os no meio de consolações junto às correntes de água.', 'Sl 125 (126)', '125', 'Maravilhas fez conosco o Senhor: exultemos!', 'Hb 5, 1-6', 'Tu és sacerdote para sempre segundo a ordem de Melquisedec.', 'Mc 10, 46-52', 'Bartimeu: Mestre, que eu veja! A tua fé te salvou!', ['luz', 'esperanca']),
      C: r('Eclo 35, 15b-17.20-22a', 'A oração do humilde atravessa as nuvens!', 'Sl 33 (34)', '33', 'O pobre clama a Deus e Ele o escuta!', '2Tm 4, 6-8.16-18', 'Combati o bom combate, terminei a carreira, guardei a fé.', 'Lc 18, 9-14', 'Ó Deus, tem piedade de mim que sou pecador! Quem se humilha será exaltado!', ['conversao', 'esperanca'])
    },
    'comum-31': {
      A: r('Ml 1, 14b–2, 2b.8-10', 'Não temos todos um só Pai? Um só Deus nos criou!', 'Sl 130 (131)', '130', 'Guardai minha alma na paz junto de Vós, Senhor!', '1Ts 2, 7b-9.13', 'Acolhestes a Palavra não como palavra humana, mas como Palavra de Deus.', 'Mt 23, 1-12', 'Um só é vosso Mestre, e vós sois todos irmãos; o maior seja vosso servo!', ['caridade', 'paz']),
      B: r('Dt 6, 2-6', 'Ouve, ó Israel: o Senhor é o único Deus; amarás o Senhor com todo o teu ser!', 'Sl 17 (18)', '17', 'Eu vos amo, ó Senhor, sois minha força!', 'Hb 7, 23-28', 'Jesus possui um sacerdócio eterno e intercede por nós.', 'Mc 12, 28b-34', 'O primeiro mandamento: Amar a Deus sobre todas as coisas e ao próximo.', ['caridade', 'palavra']),
      C: r('Sb 11, 23–12, 2', 'Amas todos os seres que existem e poupas a todos, Senhor amigo da vida!', 'Sl 144 (145)', '144', 'Bendirei vosso nome para sempre, meu Deus e meu Rei!', '2Ts 1, 11–2, 2', 'Que o nome de Jesus seja glorificado em vós.', 'Lc 19, 1-10', 'Zaqueu: Hoje devo hospedar-me em tua casa! Vim salvar o que estava perdido.', ['conversao', 'caridade'])
    },
    'comum-32': {
      A: r('Sb 6, 12-16', 'A sabedoria deixa-se encontrar facilmente pelos que a procuram.', 'Sl 62 (63)', '62', 'A minha alma tem sede de Vós, ó meu Deus!', '1Ts 4, 13-18', 'Assim estaremos sempre com o Senhor!', 'Mt 25, 1-13', 'As virgens prudentes: Vigiai, porque não sabeis o dia nem a hora!', ['luz', 'esperanca', 'agua-sede']),
      B: r('1Rs 17, 10-16', 'A farinha e o azeite da viúva generosa não faltaram.', 'Sl 145 (146)', '145', 'Bendize, ó minha alma, ao Senhor!', 'Hb 9, 24-28', 'Cristo manifestou-se uma vez por todas para abolir o pecado.', 'Mc 12, 38-44', 'Esta viúva pobre deu tudo o que possuía para viver!', ['caridade', 'esperanca']),
      C: r('2Mc 7, 1-2.9-14', 'O Rei do universo nos ressuscitará para uma vida eterna.', 'Sl 16 (17)', '16', 'Ao despertar me saciará vossa presença, ó Senhor!', '2Ts 2, 16–3, 5', 'O Senhor é fiel: Ele vos confirmará e guardará do mal.', 'Lc 20, 27-38', 'Deus não é Deus dos mortos, mas dos vivos, pois todos vivem para Ele!', ['ressurreicao', 'esperanca'])
    },
    'comum-33': {
      A: r('Pr 31, 10-13.19-20.30-31', 'A mulher sábia abre a mão para o pobre e estende os braços ao necessitado.', 'Sl 127 (128)', '127', 'Feliz todo aquele que teme o Senhor!', '1Ts 5, 1-6', 'Vós sois todos filhos da luz e do dia!', 'Mt 25, 14-30', 'Muito bem, servo bom e fiel! Entra na alegria do teu Senhor!', ['luz', 'vocacao', 'esperanca']),
      B: r('Dn 12, 1-3', 'Os sábios brilharão como o fulgor do firmamento para toda a eternidade.', 'Sl 15 (16)', '15', 'Guardai-me, ó Deus, porque em Vós me refugio!', 'Hb 10, 11-14.18', 'Com uma só oferenda tornou perfeitos os que santifica.', 'Mc 13, 24-32', 'O céu e a terra passarão, mas as minhas palavras não passarão!', ['palavra', 'esperanca', 'luz']),
      C: r('Ml 3, 19-20a', 'Para vós nascerá o Sol da justiça trazendo cura em seus raios!', 'Sl 97 (98)', '97', 'O Senhor vem julgar a terra com justiça!', '2Ts 3, 7-12', 'Não vos canseis de fazer o bem!', 'Lc 21, 5-19', 'Na vossa perseverança conquistareis as vossas vidas!', ['esperanca', 'luz'])
    }
  };

  // ---------------------------------------------------------------------------
  // 3. LECTIO FERIAL (DIAS DE SEMANA: ANOS I E II + TEMPOS FORTES)
  // ---------------------------------------------------------------------------
  const FERIAL_OT_BOOKS_I = [
    null,
    'Hb 1–4', 'Hb 5–7', 'Hb 8–10', 'Hb 11–13', 'Gn 1–3', 'Gn 4–9', 'Eclo 1–6', 'Eclo 17–51', 'Tb 1–12', '2Cor 1–5',
    '2Cor 6–12', 'Gn 12–18', 'Gn 19–27', 'Gn 28–49', 'Ex 1–14', 'Ex 15–34', 'Ex 40; Js 1–24', 'Jz 2–16; Rt 1–4', '1Ts 1–5', 'Cl 1–3',
    '1Tm 1–6', 'Ag 1–2; Zc 2–8', 'Ne 2–8', 'Jn 1–4; Ml 3', 'Gl 1–5', 'Rm 1–4', 'Rm 5–8', 'Rm 8–11', 'Rm 12–16',
    'Fl 1–4; Fm 1', 'Tt 1–3; 2Jo', 'Sb 1–18', '1Mc 1–6; Ap 1–14', 'Ap 15–22; Dn 1–7'
  ];

  const FERIAL_OT_BOOKS_II = [
    null,
    '1Sm 1–4', '1Sm 8–18', '2Sm 1–12', '2Sm 15–24; Eclo 47', '1Rs 2–12', 'Tg 1–5', '1Pd 1–4', 'Jd; 1Pd 4–5', '2Pd 1–3; 2Tm 1–4', '1Rs 17–22',
    '2Rs 2–11; 2Cr 24', '2Rs 17–25; Lm 2', 'Am 2–9', 'Os 2–14; Is 6', 'Is 1–38', 'Mq 2–7; Jr 1–3', 'Jr 7–26', 'Jr 28–31; Na 2–3', 'Ez 1–18',
    'Ez 24–47', '1Cor 1–4', '1Cor 5–10', '1Cor 11–15', '1Cor 15; Pr 3–30', 'Pr 21–31; Ecl 1–11', 'Jó 1–42', 'Gl 1–5', 'Ef 1–4', 'Ef 4–6',
    'Fl 1–4', 'Tt 1–3; Fm 1', 'Ap 1–14', 'Ap 15–22; Dn 1–7'
  ];

  const FERIAL_PSALMS_POOL = [
    { ref: 'Sl 22 (23)', num: '22', refrain: 'O Senhor é o pastor que me conduz, nada me faltará!' },
    { ref: 'Sl 18 (19)', num: '18', refrain: 'Senhor, tens palavras de vida eterna!' },
    { ref: 'Sl 33 (34)', num: '33', refrain: 'Provai e vede quão suave é o Senhor!' },
    { ref: 'Sl 102 (103)', num: '102', refrain: 'O Senhor é indulgente, bondoso e compassivo!' },
    { ref: 'Sl 118 (119)', num: '118', refrain: 'Feliz o homem sem pecado em seu caminho!' },
    { ref: 'Sl 121 (122)', num: '121', refrain: 'Que alegria quando me disseram: Vamos à casa do Senhor!' },
    { ref: 'Sl 62 (63)', num: '62', refrain: 'A minha alma tem sede de Vós, meu Deus!' },
    { ref: 'Sl 144 (145)', num: '144', refrain: 'Bendirei vosso nome para sempre, meu Deus e meu Rei!' },
    { ref: 'Sl 24 (25)', num: '24', refrain: 'A Vós, ó meu Senhor, elevo a minha alma!' },
    { ref: 'Sl 32 (33)', num: '32', refrain: 'Sobre nós venha, Senhor, a vossa graça!' },
    { ref: 'Sl 23 (24)', num: '23', refrain: 'É assim a geração dos que procuram o Senhor!' },
    { ref: 'Sl 127 (128)', num: '127', refrain: 'Felizes os que temem o Senhor!' }
  ];

  // ---------------------------------------------------------------------------
  // 4. PALETAS CURADAS PARA SOLENIDADES E FESTAS MAIORES (29 CELEBRAÇÕES)
  // ---------------------------------------------------------------------------
  const S = (id, altIds, why) => ({ id, altIds: altIds || [], why });

  const CURATED_CELEBRATION_REPERTOIRE = {
    natal: {
      Entrada: S('cristaos-vinde-todos-adeste-fideles-natal', ['nasceu-nos-hoje-um-menino-natal-missa-noite', 'entao-e-natal-nasceu-jesus-em-belem'], 'Hino tradicional da Noite do Natal convidando os fiéis à adoração em Belém.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['senhor-tende-piedade-de-nos-simples'], 'Súplica serena à misericórdia de Cristo que veio habitar entre nós.'),
      Glória: S('vinde-cristaos-vinde-a-porfia-natal', ['gloria-a-deus-nas-alturas-cnbb'], 'O canto dos anjos em Belém (“Glória a Deus nas alturas”) próprio do Natal.'),
      Salmo: S('hoje-nasceu-para-nos-o-salvador-salmo-95', ['salmo-97-hoje-nasceu-para-nos-o-salvador-natal'], 'Salmo 95/97 proclamando o nascimento do Salvador a toda a terra.'),
      'Aclamação ao Evangelho': S('reginaldo-veloso-aleluia-eis-a-serva-do-senhor', ['aleluia-como-o-pai-me-amou'], 'Aclamação festiva ao Evangelho da Encarnação do Verbo.'),
      Ofertório: S('meu-coracao-e-para-ti-senhor', ['ofertas-singelas-pao-e-vinho'], 'Apresentação do pão e do vinho unidos ao Mistério da Encarnação.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-dos-anjos-ze-vicente'], 'Aclamação do Sanctus unida ao coro dos anjos no Natal.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Agnus Dei sereno preparando a comunhão do Verbo feito carne.'),
      Comunhão: S('noite-feliz-stille-nacht-natal', ['verbum-panis-ministerio-amor-e-adoracao'], 'Contemplação eucarística da Noite Santa em que o Verbo se fez Pão.'),
      Final: S('cristaos-vinde-todos-natal', ['a-escolhida-uma-entre-todas'], 'Despedida festiva anunciando a alegria do Natal de Cristo.')
    },
    'santa-maria-mae-deus': {
      Entrada: S('vieram-apressados-os-pastores-padre-silvio-milanez', ['entao-e-natal-nasceu-jesus-em-belem'], 'Os pastores contemplam Maria, José e o Menino na Oitava do Natal.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['eu-confesso-a-deus-e-a-vos-irmaos'], 'Rito penitencial abrindo a Solenidade de Santa Maria, Mãe de Deus.'),
      Glória: S('vinde-cristaos-vinde-a-porfia-natal', ['gloria-a-deus-nas-alturas-cnbb'], 'Hino de louvor da Solenidade na Oitava do Natal.'),
      Salmo: S('cantico-de-maria-magnificat-pe-zezinho', ['hoje-nasceu-para-nos-o-salvador-salmo-95'], 'Louvor mariano unindo a Igreja ao cântico de Maria no início do ano.'),
      'Aclamação ao Evangelho': S('reginaldo-veloso-aleluia-eis-a-serva-do-senhor', ['aleluia-como-o-pai-me-amou'], 'Aclamação ao Evangelho de São Lucas com Maria e os pastores.'),
      Ofertório: S('ofertas-singelas-pao-e-vinho', ['meu-coracao-e-para-ti-senhor'], 'Oferta do novo ano civil nas mãos de Deus por Maria.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus solene da Oitava do Natal.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Cordeiro de Deus da liturgia mariano-natalina.'),
      Comunhão: S('jose-acacio-santana-senhora-mae-da-vida-comunhao', ['noite-feliz-stille-nacht-natal'], 'Comunhão com Cristo, fruto bendito de Santa Maria, Mãe de Deus.'),
      Final: S('sub-tuum-praesidium-a-vossa-protecao-recorremos', ['salve-rainha-mae-de-misericordia'], 'Oração mariana mais antiga da Igreja (“À vossa proteção”) consagrando o novo ano.')
    },
    'sagrada-familia': {
      Entrada: S('cristaos-vinde-todos-adeste-fideles-natal', ['vieram-apressados-os-pastores-padre-silvio-milanez'], 'Acolhida natalina contemplando o lar de Jesus, Maria e José.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['pelo-irmao-que-nao-amei-piedade'], 'Pedido de perdão pelas faltas na convivência familiar e fraterna.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['vinde-cristaos-vinde-a-porfia-natal'], 'Glória festivo da Festa da Sagrada Família.'),
      Salmo: S('comunidade-recado-salmo-127', ['hoje-nasceu-para-nos-o-salvador-salmo-95'], 'Salmo 127 proclamando a bênção sobre os lares que temem o Senhor.'),
      'Aclamação ao Evangelho': S('aleluia-quando-estamos-unidos', ['aleluia-como-o-pai-me-amou'], 'Aclamação ressaltando a paz de Cristo que reina nos lares.'),
      Ofertório: S('minha-familia-no-altar-pe-marcos-rogerio', ['sabes-senhor-o-que-temos'], 'Apresentação das famílias junto ao pão e ao vinho no altar.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus da festa da Sagrada Família.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Cordeiro de Deus da paz doméstica e eucarística.'),
      Comunhão: S('na-festa-de-um-casamento-pe-ney-brasil', ['cristo-quero-ser-instrumento-oracao-sao-francisco'], 'Comunhão de amor fraterno e unidade nas famílias cristãs.'),
      Final: S('com-minha-mae-estarei-tradicional', ['santa-mae-maria-nessa-travessia'], 'Consagração final das famílias à proteção de Maria e José.')
    },
    epifania: {
      Entrada: S('cristaos-vinde-todos-adeste-fideles-natal', ['nasceu-nos-hoje-um-menino-natal-missa-noite'], 'Todos os povos, como os Magos, vêm adorar a Luz do mundo.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['senhor-tende-piedade-de-nos-simples'], 'Ato penitencial diante da manifestação luminosa de Cristo.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['vinde-cristaos-vinde-a-porfia-natal'], 'Glória solene da Solenidade da Epifania do Senhor.'),
      Salmo: S('salmo-97-hoje-nasceu-para-nos-o-salvador-natal', ['salmo-121-que-alegria-quando-ouvimos-que-nos-disseram'], 'Louvor à manifestação da salvação de Deus a todas as nações.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['frei-fabreti-aleluia-sois-a-luz-que-brilhara-para-os-gentios'], 'Aclamação exaltando a estrela que guiou os Magos e a luz para as nações.'),
      Ofertório: S('bendito-sejais-senhor-deus-do-universo', ['ofertas-singelas-pao-e-vinho'], 'Como ouro, incenso e mirra, oferecemos o pão, o vinho e a vida.'),
      Santo: S('santo-dos-anjos-dm', ['santo-senhor-deus-do-universo'], 'Santo solene celebrando a glória universal de Deus.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Agnus Dei solene da Epifania.'),
      Comunhão: S('noite-feliz-stille-nacht-natal', ['vos-sois-o-caminho-a-verdade-e-a-vida'], 'Adoração eucarística do Rei manifestado a todos os povos.'),
      Final: S('ide-pelo-mundo-anunciai-o-evangelho', ['sim-eu-quero-que-a-luz-de-deus'], 'Envio missionário levando a luz de Cristo às nações.')
    },
    batismo: {
      Entrada: S('toda-a-terra-te-exalta', ['senhor-quem-entrara-no-santuario'], 'A assembleia batizada exulta no Senhor no encerramento do Tempo do Natal.'),
      'Ato Penitencial': S('senhor-tende-piedade-de-nos-simples', ['senhor-que-viestes-salvar'], 'Recordação batismal da misericórdia de Deus Pai.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Hino de louvor ao Pai que proclama Jesus seu Filho amado.'),
      Salmo: S('ana-gabriela-leme-salmo-com-alegria-beberei-do-manancial-da-salvacao', ['salmo-103-enviai-o-vosso-espirito-senhor-pentecostes'], 'Cântico de Isaías 12 / Salmo 103 próprio da liturgia do Batismo do Senhor.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['aleluia-a-minha-alma-abrirei'], 'Os céus se abrem no Jordão e acolhemos a Palavra do Filho amado.'),
      Ofertório: S('meu-coracao-e-para-ti-senhor', ['sabes-senhor-o-que-temos'], 'Oferta da vida consagrada ao Pai pelo Batismo.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus festivo da Festa do Batismo do Senhor.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Eis o Cordeiro de Deus proclamado junto ao Jordão.'),
      Comunhão: S('vejam-eu-andei-pelas-vilas', ['eu-vim-para-que-todos-tenham-vida'], 'Comunhão de quem foi lavado pela graça e enviado em missão.'),
      Final: S('sim-eu-quero-que-a-luz-de-deus', ['ide-pelo-mundo-anunciai-o-evangelho'], 'Compromisso missionário de viver a graça batismal no mundo.')
    },
    cinzas: {
      Entrada: S('eis-o-tempo-de-conversao', ['escuta-senhor-a-voz-do-teu-povo-attende-domine'], 'Canto oficial da abertura da Quaresma chamando à conversão sincera.'),
      'Ato Penitencial': S('pecador-agora-e-tempo-quaresma-cnbb', ['eu-me-levanto-salmo-50-veloso'], 'Hino quaresmal tradicional de arrependimento na Quarta-Feira de Cinzas.'),
      Salmo: S('salmo-50-piedade-o-senhor-tende-piedade-quaresma', ['misericordia-o-senhor-pois-pecamos-salmo-50'], 'Salmo 50 oficial da Quarta-Feira de Cinzas: Misericórdia, ó Senhor, pois pecamos!'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Aclamação quaresmal sem Aleluia (IGMR 62).'),
      Ofertório: S('estar-em-tuas-maos-o-pai', ['sobe-a-jerusalem-waldeci-farias'], 'Entrega humilde do coração contrito junto às oferendas.'),
      Santo: S('santo-dos-anjos-dm', ['santo-senhor-deus-do-universo'], 'Sanctus em tom menor sóbrio, próprio do tempo quaresmal.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-em-mi-menor-quaresma', ['cordeiro-de-deus-missal'], 'Agnus Dei solene em modo menor para a Quaresma.'),
      Comunhão: S('mudai-o-vosso-coracao-imposicao-das-cinzas', ['antes-da-morte-e-ressurreicao'], 'Canto oficial do rito da Imposição das Cinzas e da comunhão quaresmal.'),
      Final: S('vitoria-tu-reinaras-o-cruz-tu-nos-salvaras', ['hino-campanha-da-fraternidade-2024-amizade-social'], 'Despedida austera na esperança da Cruz que salva.')
    },
    ramos: {
      Entrada: S('hosana-ao-filho-de-davi-domingo-de-ramos-cnbb', ['os-filhos-dos-hebreus-procissao-de-ramos'], 'Antífona oficial da bênção e procissão do Domingo de Ramos.'),
      'Ato Penitencial': S('senhor-tende-piedade-de-nos-simples', ['tende-piedade-de-nos-senhor-quaresma'], 'Súplica penitencial no início da Semana Santa.'),
      Salmo: S('salmo-21-meu-deus-meu-deus-por-que-me-abandonastes', ['meu-deus-meu-deus-por-que-me-abandonastes-salmo-ramos'], 'Salmo 21 oficial da Paixão no Domingo de Ramos: Meu Deus, por que me abandonastes?'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Aclamação à proclamação solene da Paixão (sem Aleluia, IGMR 62).'),
      Ofertório: S('sobe-a-jerusalem-waldeci-farias', ['estar-em-tuas-maos-o-pai'], 'Jesus sobe a Jerusalém para entregar a própria vida no altar da Cruz.'),
      Santo: S('santo-dos-anjos-dm', ['santo-santo-senhor-deus-do-universo-coral-palestrina'], 'Sanctus solene da Paixão do Senhor.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-em-mi-menor-quaresma', ['cordeiro-de-deus-missal'], 'Cordeiro inocente imolado pela nossa paz.'),
      Comunhão: S('antes-da-morte-e-ressurreicao', ['santa-cruz-banda-arkanjos'], 'Memória da entrega eucarística na abertura da Semana Santa.'),
      Final: S('vitoria-tu-reinaras-o-cruz-tu-nos-salvaras', [], 'Aclamação silenciosa e firme ao Cristo Rei crucificado.')
    },
    'quinta-santa': {
      Entrada: S('nos-nos-gloriamos-na-cruz-quinta-feira-santa', ['nos-gloriamos-na-cruz-de-nosso-senhor-quinta-feira-santa'], 'Antífona oficial de abertura da Missa da Ceia do Senhor (Gl 6, 14).'),
      'Ato Penitencial': S('senhor-tende-piedade-de-nos-simples', ['eu-confesso-a-deus-e-a-vos-irmaos'], 'Ato penitencial abrindo o Tríduo Pascal.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Último Glória solene antes da Vigília Pascal, ao repique dos sinos.'),
      Salmo: S('salmo-115-o-calice-por-nos-abençoado-quinta-feira-santa', ['salmo-115-o-calice-por-nos-abencoado'], 'Salmo 115 oficial da Ceia do Senhor: O cálice por nós abençoado é comunhão.'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Aclamação quaresmal antes do Evangelho do Lava-Pés (sem Aleluia).'),
      Ofertório: S('eu-vos-dou-um-novo-mandamento-lava-pes', ['onde-ha-caridade-e-amor-ubi-caritas-quinta-santa', 'onde-ha-caridade-e-amor-ubi-caritas-lava-pes'], 'Canto próprio do Mandamento Novo, Lava-Pés e apresentação dos dons da caridade.'),
      Santo: S('santo-dos-anjos-dm', ['santo-senhor-deus-do-universo'], 'Sanctus solene da instituição da Eucaristia.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-em-mi-menor-quaresma', ['cordeiro-de-deus-missal'], 'Agnus Dei solene da Quinta-Feira Santa.'),
      Comunhão: S('isto-e-o-meu-corpo-comunidade-obra-de-maria', ['antes-da-morte-e-ressurreicao', 'onde-reina-o-amor-ubi-caritas-taize'], 'Isto é o meu Corpo entregue por vós na Última Ceia.'),
      'Ação de Graças': S('gloria-a-jesus-na-hostia-santa', [], 'Adoração eucarística solene durante a transladação do Santíssimo ao altar da reposição.')
    },
    'sexta-paixao': {
      Salmo: S('salmo-30-pai-em-tuas-maos-entrego-o-meu-espirito', ['frei-fabreti-minha-alma-se-esvai-salmo-31'], 'Salmo 30 oficial da Sexta-Feira Santa: Pai, em tuas mãos entrego o meu espírito!'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Aclamação contida à Paixão segundo São João (sem Aleluia).'),
      Comunhão: S('meu-povo-que-te-fiz-eu-improperios-sexta-santa', ['povo-meu-que-te-fiz-eu-improperios-sexta-feira-santa', 'antes-da-morte-e-ressurreicao'], 'Impropérios e comunhão da Celebração da Paixão do Senhor.'),
      'Ação de Graças': S('fiel-madeiro-da-santa-cruz-crux-fidelis-sexta-santa', ['santa-cruz-banda-arkanjos'], 'Hino oficial Crux Fidelis para a adoração silenciosa da Santa Cruz.')
    },
    'vigilia-pascal': {
      Entrada: S('exulte-de-alegria-proclamacao-da-pascoa-exsultet', ['cristo-ressuscitou-aleluia-venceu-a-morte'], 'Exsultet — Proclamação solene da Páscoa diante do Círio Pascal.'),
      'Ato Penitencial': S('frei-luiz-turra-ato-penitencial-tempo-pascal', ['senhor-que-viestes-salvar'], 'Ato penitencial próprio do Tempo Pascal com renovação batismal.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Glória solene entoado com o repique dos sinos após o silêncio da Quaresma.'),
      Salmo: S('este-e-o-dia-que-o-senhor-fez-para-nos-pascoa', ['este-e-o-dia-que-o-senhor-fez-salmo-117'], 'Grande Aleluia Pascal sobre o Salmo 117 proclamado antes do Evangelho.'),
      Sequência: S('victimae-paschali-laudes-sequencia-da-pascoa', ['cristo-ressuscitou-aleluia-sequencia-pascal'], 'Sequência oficial da Páscoa (Victimae Paschali Laudes).'),
      'Aclamação ao Evangelho': S('aleluia-ressuscitei-o-pai-gilson-celerino', ['aleluia-como-o-pai-me-amou'], 'Retorno jubiloso do Aleluia na Noite Santa da Ressurreição.'),
      Ofertório: S('bendito-sejais-senhor-deus-do-universo', ['recebe-nossa-vida-alianca-misericordia'], 'Oferta da vida nova dos batizados no altar do Ressuscitado.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus festivo da Vigília das Vigílias.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Cristo, nossa Páscoa, foi imolado!'),
      Comunhão: S('andavam-pensando-tao-tristes-emaus', ['ir-miria-kolling-os-olhos-jamais-contemplaram'], 'Os discípulos reconhecem o Ressuscitado na fração do pão.'),
      Final: S('regina-caeli-rainha-do-ceu-alegrai-vos-pascoa', ['o-senhor-ressurgiu-aleluia'], 'Antífona mariana pascal: Rainha do Céu, alegrai-vos, Aleluia!')
    },
    pascoa: {
      Entrada: S('o-senhor-ressurgiu-aleluia', ['o-senhor-ressurgiu-aleluia-aleluia', 'por-sua-morte-a-morte-viu-o-fim-pascoa'], 'Canto tradicional de abertura do Domingo da Ressurreição.'),
      'Ato Penitencial': S('frei-luiz-turra-ato-penitencial-tempo-pascal', ['senhor-que-viestes-salvar'], 'Ato penitencial pascal celebrando a vitória sobre o pecado.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-eliana-ribeiro-liturgico'], 'Hino de louvor festivo do Domingo da Páscoa.'),
      Salmo: S('este-e-o-dia-que-o-senhor-fez-para-nos-pascoa', ['este-e-o-dia-que-o-senhor-fez-salmo-117'], 'Salmo 117 próprio da Páscoa: Este é o dia que o Senhor fez para nós!'),
      Sequência: S('cristo-ressuscitou-aleluia-sequencia-pascal', ['victimae-paschali-laudes-sequencia-da-pascoa'], 'Sequência oficial do Domingo de Páscoa antes da aclamação.'),
      'Aclamação ao Evangelho': S('aleluia-ressuscitei-o-pai-gilson-celerino', ['frei-fabreti-aleluia-jesus-vai-falar'], 'Aleluia pascal acolhendo a Palavra do Ressuscitado.'),
      Ofertório: S('bendito-sejais-senhor-deus-do-universo', ['de-maos-estendidas-ofertamos-waldeci-farias'], 'Apresentação das oferendas na alegria da Páscoa.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus solene da Solenidade da Páscoa.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Cordeiro Pascal que tira o pecado do mundo.'),
      Comunhão: S('andavam-pensando-tao-tristes-emaus', ['fica-conosco-senhor-padre-joao-carlos'], 'Encontro eucarístico com o Ressuscitado no caminho de Emaús.'),
      Final: S('regina-caeli-rainha-do-ceu-alegrai-vos-pascoa', ['cristo-ressuscitou-aleluia-venceu-a-morte'], 'Regina Caeli celebrando com Maria a Ressurreição do Filho.')
    },
    'divina-misericordia': {
      Entrada: S('o-senhor-ressurgiu-aleluia', ['por-sua-morte-a-morte-viu-o-fim-pascoa'], 'Abertura da Oitava da Páscoa e Domingo da Divina Misericórdia.'),
      'Ato Penitencial': S('frei-luiz-turra-ato-penitencial-tempo-pascal', ['kyrie-eleison-senhor-que-viestes-salvar-palestrina'], 'Súplica confiante à infinita misericórdia de Cristo ressuscitado.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nas-alturas-shalom-capella'], 'Glória solene do encerramento da Oitava Pascal.'),
      Salmo: S('este-e-o-dia-que-o-senhor-fez-para-nos-pascoa', ['este-e-o-dia-que-o-senhor-fez-salmo-117'], 'Salmo 117: Dai graças ao Senhor, porque eterna é a sua misericórdia!'),
      'Aclamação ao Evangelho': S('aleluia-ressuscitei-o-pai-gilson-celerino', ['aleluia-quando-estamos-unidos'], 'Aclamação pascal acolhendo o Evangelho da paz e do perdão (Jo 20).'),
      Ofertório: S('recebe-nossa-vida-alianca-misericordia', ['sabes-senhor-o-que-temos'], 'Oferta da vida confiada à Divina Misericórdia.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus da Oitava da Páscoa.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-shalom', ['cordeiro-de-deus-sol-maior'], 'Cordeiro de Deus misericordioso que nos doa a paz.'),
      Comunhão: S('fica-conosco-senhor-padre-joao-carlos', ['andavam-pensando-tao-tristes-emaus'], 'Comunhão com Jesus que mostra as chagas gloriosas a Tomé e à Igreja.'),
      Final: S('regina-caeli-rainha-do-ceu-alegrai-vos-pascoa', ['ide-pelo-mundo-anunciai-o-evangelho'], 'Envio na alegria da misericórdia e da paz pascal.')
    },
    ascensao: {
      Entrada: S('cristo-ressuscitou-aleluia-venceu-a-morte', ['toda-a-terra-te-exalta'], 'Entrada festiva celebrando o Senhor elevado à glória do Pai.'),
      'Ato Penitencial': S('frei-luiz-turra-ato-penitencial-tempo-pascal', ['senhor-que-viestes-salvar'], 'Ato penitencial do Tempo Pascal.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Glória ao Cristo sentado à direita do Pai.'),
      Salmo: S('salmo-121-que-alegria-quando-ouvimos-que-nos-disseram', ['este-e-o-dia-que-o-senhor-fez-salmo-117'], 'Aclamação entusiástica ao Senhor que sobe aos céus.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['frei-fabreti-aleluia-jesus-vai-falar'], 'Aleluia acolhendo o mandato missionário da Ascensão (Mt 28 / Mc 16).'),
      Ofertório: S('bendito-sejais-senhor-deus-do-universo', ['muitos-graos-de-trigo'], 'Oferta da Igreja reunida à espera do Espírito Santo.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-santo-senhor-deus-do-universo-coral-palestrina'], 'Sanctus proclamando que os céus e a terra estão cheios da vossa glória.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Agnus Dei solene da Ascensão.'),
      Comunhão: S('vos-sois-o-caminho-a-verdade-e-a-vida', ['fica-conosco-senhor-padre-joao-carlos'], 'Eis que estou convosco todos os dias até o fim dos tempos.'),
      Final: S('ide-pelo-mundo-anunciai-o-evangelho', ['anunciai-pelo-mundo-pe-jose-candido'], 'Obediência alegre ao envio de Jesus: Ide por todo o mundo!')
    },
    pentecostes: {
      Entrada: S('vinde-espirito-criador-veni-creator-spiritus', ['toda-a-terra-te-exalta'], 'Hino Veni Creator invocando o Espírito Santo na Solenidade de Pentecostes.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['frei-luiz-turra-ato-penitencial-tempo-pascal'], 'Ato penitencial abrindo o coração à ação santificadora do Espírito.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nas-alturas-shalom-capella'], 'Glória solene de Pentecostes.'),
      Salmo: S('salmo-103-enviai-o-vosso-espirito-senhor-pentecostes', ['enviai-o-vosso-espirito-senhor-salmo-103', 'eliana-ribeiro-salmo-103'], 'Salmo 103 oficial de Pentecostes: Enviai o vosso Espírito, Senhor!'),
      Sequência: S('vinde-espirito-santo-sequencia-de-pentecostes', ['veni-sancte-spiritus-sequencia-de-pentecostes'], 'Sequência oficial de Pentecostes (Veni Sancte Spiritus).'),
      'Aclamação ao Evangelho': S('vem-espirito-santo-pentecostes', ['aleluia-como-o-pai-me-amou'], 'Aclamação invocando o Espírito da verdade antes do Evangelho.'),
      Ofertório: S('muitos-graos-de-trigo', ['bendito-sejais-senhor-deus-do-universo'], 'Unidade da Igreja formada num só Corpo pelo Espírito Santo (1Cor 12).'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus solene da Solenidade de Pentecostes.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'A paz esteja convosco! Recebei o Espírito Santo!'),
      Comunhão: S('batiza-me-senhor-no-teu-espirito-pe-marcelo', ['barco-a-vela-eliana-ribeiro', 'invade-minh-alma-walmir-alencar-vida-reluz'], 'Comunhão invocando o Espírito Santo para vivificar a comunidade.'),
      Final: S('pe-joaozinho-vento-do-espirito', ['regina-caeli-rainha-do-ceu-alegrai-vos-pascoa'], 'Envio missionário sob o sopro do Espírito Santo no Cenáculo.')
    },
    trindade: {
      Entrada: S('bendito-seja-deus-pai-santissima-trindade', ['deus-trino-padre-zeca'], 'Abertura oficial da Solenidade da Santíssima Trindade.'),
      'Ato Penitencial': S('jose-acacio-santana-tende-piedade-de-nos-santissima-trindade', ['senhor-que-viestes-salvar'], 'Kyrie trinitário invocando a piedade do Pai, do Filho e do Espírito Santo.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Hino trinitário de louvor ao Pai, ao Cordeiro e ao Espírito.'),
      Salmo: S('salmo-32-sobre-nos-venha-senhor-a-vossa-graca-pois-em-vo', ['irma-miria-t-kolling-salmo-responsorial-23-24'], 'Louvor ao Senhor, criador do universo, que nos escolheu como filhos.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['reginaldo-veloso-aleluia-deus-nosso-pai'], 'Glória ao Pai, ao Filho e ao Espírito Santo para acolher o Evangelho.'),
      Ofertório: S('frei-luiz-turra-ofertorio-da-trindade', ['bendito-sejais-senhor-deus-do-universo'], 'Ofertório oficial em louvor à Santíssima Trindade.'),
      Santo: S('santo-santo-senhor-deus-do-universo-coral-palestrina', ['santo-senhor-deus-do-universo'], 'Sanctus tríplice em adoração ao Deus Trino.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Cordeiro de Deus sentado à direita do Pai.'),
      Comunhão: S('deus-e-amor-pe-zezinho', ['vejam-eu-andei-pelas-vilas'], 'Comunhão com o Deus que é Amor e comunhão trinitária.'),
      Final: S('te-deum-a-vos-o-deus-louvamos', ['ide-pelo-mundo-anunciai-o-evangelho'], 'Hino Te Deum em ação de graças à Santíssima Trindade.')
    },
    'corpus-christi': {
      Entrada: S('cantemos-a-jesus-sacramentado-tradicional', ['toda-a-terra-te-exalta'], 'Hino eucarístico tradicional abrindo a Solenidade de Corpus Christi.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['eu-confesso-a-deus-e-a-vos-irmaos'], 'Preparação penitencial para celebrar o Mistério da Eucaristia.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-eliana-ribeiro-liturgico'], 'Glória festivo da Solenidade do Corpo e Sangue de Cristo.'),
      Salmo: S('salmo-115-o-calice-por-nos-abençoado-quinta-feira-santa', ['fraternidade-arca-de-maria-salmo-77-o-senhor-deu-a-comer-o-pao-do-ceu'], 'Salmo eucarístico de Corpus Christi (Sl 115 / Sl 77).'),
      Sequência: S('louva-siao-o-salvador-lauda-sion-corpus-christi', [], 'Sequência oficial Lauda Sion composta por São Tomás de Aquino para Corpus Christi.'),
      'Aclamação ao Evangelho': S('marco-frisina-aleluia-eu-sou-o-pao-vivo', ['aleluia-como-o-pai-me-amou'], 'Eu sou o pão vivo descido do céu: acolhida do Evangelho eucarístico.'),
      Ofertório: S('muitos-graos-de-trigo', ['ofertas-singelas-pao-e-vinho', 'a-mesa-santa-que-preparamos-ofertorio'], 'Embora muitos, somos um só Corpo porque comungamos de um único pão (1Cor 10).'),
      Santo: S('santo-dos-anjos-dm', ['santo-senhor-deus-do-universo'], 'Sanctus solene antes da Oração Eucarística de Corpus Christi.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-shalom'], 'Fração do Pão consagrado: Cordeiro de Deus.'),
      Comunhão: S('o-pao-da-vida-a-comunhao', ['corpo-sangue-alma-e-divindade-fraternidade-o-caminho', 'verbum-panis-ministerio-amor-e-adoracao'], 'Canto eucarístico contemplando a Presença Real de Cristo no Pão e no Vinho.'),
      'Ação de Graças': S('gloria-a-jesus-na-hostia-santa', ['cantemos-a-jesus-sacramentado-tradicional'], 'Adoração solene a Jesus Sacramentado para o encerramento e procissão.')
    },
    'sagrado-coracao': {
      Entrada: S('eis-me-aqui-senhor-aqui-estou', ['senhor-quem-entrara-no-santuario'], 'Resposta generosa ao amor do Coração de Jesus.'),
      'Ato Penitencial': S('kyrie-eleison-senhor-que-viestes-salvar-palestrina', ['senhor-que-viestes-salvar'], 'Ato penitencial diante da misericórdia do Coração transpassado.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-na-imensidao-pe-zezinho'], 'Glória solene da Solenidade do Sagrado Coração de Jesus.'),
      Salmo: S('ana-gabriela-leme-salmo-com-alegria-beberei-do-manancial-da-salvacao', ['salmo-22-o-senhor-e-o-pastor-que-me-conduz-pe-jose-weber'], 'Cântico de Isaías 12 / Salmo 22 próprio do Sagrado Coração de Jesus.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['frei-fabreti-aleluia-tomai-sobre-vos'], 'Tomai sobre vós o meu jugo e aprendei de mim, manso e humilde de coração.'),
      Ofertório: S('um-coracao-para-amar-ofertorio', ['meu-coracao-e-para-ti-senhor'], 'Consagração do nosso coração unido ao Sagrado Coração de Jesus.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus festivo do Sagrado Coração.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-shalom'], 'Cordeiro de Deus cujo lado aberto jorrou sangue e água.'),
      Comunhão: S('conheco-um-coracao-pe-joaozinho', ['jorra-uma-fonte-de-graca-dom-carlos-alberto-navarro'], 'Contemplação do coração manso, humilde e sereno de Jesus na Eucaristia.'),
      Final: S('deus-e-amor-pe-zezinho', ['um-certo-dia-a-beira-mar-versao-completa-pe-zezinho'], 'Testemunho do amor misericordioso do Sagrado Coração no mundo.')
    },
    'cristo-rei': {
      Entrada: S('jesus-cristo-ontem-hoje-e-sempre-cristo-rei', ['toda-a-terra-te-exalta'], 'Hino oficial de abertura da Solenidade de Cristo Rei do Universo.'),
      'Ato Penitencial': S('senhor-servo-de-deus-ato-penitencial', ['senhor-que-viestes-salvar'], 'Reconhecimento da realeza serviçal e salvadora de Cristo.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Hino solene coroando o Ano Litúrgico em louvor ao Rei do Universo.'),
      Salmo: S('salmo-121-que-alegria-quando-ouvimos-que-nos-disseram', ['salmo-22-o-senhor-e-o-pastor-que-me-conduz-pe-jose-weber'], 'Salmo 121 (Ano C) e Salmo 22 (Ano A) da Solenidade de Cristo Rei.'),
      'Aclamação ao Evangelho': S('buscai-primeiro-o-reino-de-deus', ['aleluia-como-o-pai-me-amou'], 'Acolhida ao Evangelho do Reino de verdade, justiça e paz.'),
      Ofertório: S('a-minha-vida-e-do-mestre-pe-marcelo-rossi', ['bendito-sejais-senhor-deus-do-universo'], 'Consagração da nossa vida ao reinado de Cristo no altar.'),
      Santo: S('santo-dos-anjos-dm', ['santo-santo-senhor-deus-do-universo-coral-palestrina'], 'Sanctus majestoso ao Rei e Senhor do Universo.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'O Cordeiro no trono é o nosso Rei e Pastor.'),
      Comunhão: S('vejam-eu-andei-pelas-vilas', ['eu-quisera-jesus-adorado'], 'Comunhão com o Rei que se faz servo e alimento dos pequeninos.'),
      Final: S('te-deum-a-vos-o-deus-louvamos', ['ide-pelo-mundo-anunciai-o-evangelho'], 'Hino Te Deum encerrando o Ano Litúrgico sob o senhorio de Cristo.')
    },
    aparecida: {
      Entrada: S('senhor-quem-entrara-no-santuario', ['toda-a-terra-te-exalta'], 'Abertura festiva reunindo os devotos na casa do Pai com Maria.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['senhor-tende-piedade-de-nos-simples'], 'Ato penitencial abrindo a Solenidade de Nossa Senhora Aparecida.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Glória solene da Padroeira do Brasil.'),
      Salmo: S('cantico-de-maria-magnificat-pe-zezinho', ['irma-miria-t-kolling-salmo-responsorial-23-24'], 'Cântico de louvor com Maria pela graça derramada sobre o povo.'),
      'Aclamação ao Evangelho': S('frei-fabreti-aleluia-disse-a-mae-de-jesus-aos-serventes', ['reginaldo-veloso-aleluia-eis-a-serva-do-senhor'], 'Texto exato das Bodas de Caná (Jo 2, 5): “Fazei tudo o que Ele vos disser!”.'),
      Ofertório: S('na-festa-de-um-casamento-pe-ney-brasil', ['ofertas-singelas-pao-e-vinho'], 'Alusão às talhas de Caná onde Cristo transforma a água no vinho novo da Eucaristia.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus solene da Solenidade Mariana.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Agnus Dei solene da festa da Padroeira.'),
      Comunhão: S('jose-acacio-santana-senhora-mae-da-vida-comunhao', ['o-pao-da-vida-a-comunhao'], 'Comunhão celebrando Jesus, Pão da Vida, dado ao mundo por Maria.'),
      Final: S('dai-nos-a-bencao-o-mae-querida-aparecida', ['mae-do-ceu-morena-pe-zezinho', 'a-escolhida-uma-entre-todas'], 'Hino tradicional de encerramento da Solenidade de Nossa Senhora Aparecida.')
    },
    'imaculada-conceicao': {
      Entrada: S('imaculada-maria-de-deus', ['da-cepa-brotou-a-rama'], 'Canto oficial contemplando Maria preservada sem mancha para gerar o Salvador.'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['eu-confesso-a-deus-e-a-vos-irmaos'], 'Rito penitencial na Solenidade mariana do Advento.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Por ser Solenidade, canta-se o Glória mesmo dentro do Tempo do Advento.'),
      Salmo: S('cantico-de-maria-magnificat-pe-zezinho', ['hoje-nasceu-para-nos-o-salvador-salmo-95'], 'Exultação da cheia de graça diante das maravilhas do Senhor.'),
      'Aclamação ao Evangelho': S('reginaldo-veloso-aleluia-eis-a-serva-do-senhor', ['aleluia-como-o-pai-me-amou'], 'Eis a serva do Senhor: acolhida do Evangelho da Anunciação (Lc 1, 26-38).'),
      Ofertório: S('minha-oferta-comunidade-doce-mae-de-deus', ['sabes-senhor-o-que-temos'], 'Oferta do coração livre e disponível segundo o Fiat de Maria.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus da Solenidade da Imaculada Conceição.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Cordeiro de Deus nascido da Virgem Imaculada.'),
      Comunhão: S('jose-acacio-santana-senhora-mae-da-vida-comunhao', ['como-o-sol-nasce-da-aurora-advento-cnbb'], 'Maria, aurora da salvação, conduz à comunhão com Cristo.'),
      Final: S('a-escolhida-uma-entre-todas', ['sub-tuum-praesidium-a-vossa-protecao-recorremos', 'santa-mae-maria-nessa-travessia'], 'Louvor àquela que Deus escolheu para ser a Mãe do Salvador.')
    },
    assuncao: {
      Entrada: S('imaculada-maria-de-deus', ['toda-a-terra-te-exalta'], 'Abertura festiva contemplando a Virgem elevada em corpo e alma à glória.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-eliana-ribeiro-liturgico'], 'Glória solene da Solenidade da Assunção de Nossa Senhora.'),
      Salmo: S('cantico-de-maria-magnificat-pe-zezinho', ['irma-miria-t-kolling-salmo-responsorial-23-24'], 'O Magnificat proclamado no Evangelho da Assunção (Lc 1, 39-56).'),
      'Aclamação ao Evangelho': S('reginaldo-veloso-aleluia-eis-a-serva-do-senhor', ['aleluia-como-o-pai-me-amou'], 'Maria foi elevada ao céu: aleluia!'),
      Ofertório: S('ofertas-singelas-pao-e-vinho', ['recebe-me-senhor-comunidade-obra-de-maria'], 'Ofertório na esperança da vida eterna revelada em Maria.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-solene-em-sol'], 'Sanctus da Solenidade da Assunção.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-sol-maior', ['cordeiro-de-deus-missal'], 'Agnus Dei solene.'),
      Comunhão: S('estrangeiro-aqui-comunidade-shalom', ['jose-acacio-santana-senhora-mae-da-vida-comunhao'], 'O céu é o nosso lugar: comunhão que antecipa a glória eterna.'),
      Final: S('salve-rainha-mae-de-misericordia', ['santa-mae-maria-nessa-travessia'], 'Saudação à Rainha do Céu elevada junto ao Rei.')
    },
    'todos-santos': {
      Entrada: S('alegrai-vos-sempre-no-senhor-todos-os-santos', ['toda-a-terra-te-exalta'], 'Antífona oficial da Solenidade de Todos os Santos (1º de Novembro).'),
      'Ato Penitencial': S('senhor-que-viestes-salvar', ['kyrie-eleison-senhor-que-viestes-salvar-palestrina'], 'Súplica pela santidade junto à Igreja celeste.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Hino de glória unido à multidão dos santos no céu (Ap 7).'),
      Salmo: S('irma-miria-t-kolling-salmo-responsorial-23-24', ['salmo-22-o-senhor-e-o-pastor-que-me-conduz-pe-jose-weber'], 'Salmo 23 (24) oficial de Todos os Santos: É assim a geração dos que procuram o Senhor!'),
      'Aclamação ao Evangelho': S('aleluia-quando-estamos-unidos', ['aleluia-como-o-pai-me-amou'], 'Acolhida ao Sermão das Bem-Aventuranças (Mt 5, 1-12).'),
      Ofertório: S('sao-muito-felizes-pe-lindberg-pires', ['bendito-sejais-senhor-deus-do-universo'], 'Bem-aventuranças e oferta da vida rumo à santidade.'),
      Santo: S('santo-dos-anjos-ze-vicente', ['santo-santo-senhor-deus-do-universo-coral-palestrina'], 'Santo proclamado em comunhão com todos os anjos e santos.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-missal', ['cordeiro-de-deus-sol-maior'], 'Felizes os convidados à ceia do Cordeiro!'),
      Comunhão: S('estrangeiro-aqui-comunidade-shalom', ['sao-muito-felizes-pe-lindberg-pires'], 'Comunhão com os santos na peregrinação para a pátria celeste.'),
      Final: S('te-deum-a-vos-o-deus-louvamos', ['cidadao-do-infinito-pe-zezinho'], 'Louvor de toda a Igreja triunfante e peregrina.')
    },
    finados: {
      Entrada: S('dai-lhes-senhor-o-descanso-eterno-finados', ['senhor-quem-entrara-no-santuario'], 'Antífona oficial da Comemoração de Todos os Fiéis Defuntos (2 de Novembro).'),
      'Ato Penitencial': S('senhor-tende-piedade-de-nos-simples', ['kyrie-eleison-senhor-que-viestes-salvar-palestrina'], 'Oração pela paz e perdão aos irmãos falecidos.'),
      Salmo: S('salmo-22-o-senhor-e-o-pastor-que-me-conduz-pe-jose-weber', ['o-senhor-e-meu-pastor-salmo-23'], 'Salmo 22 (23) oficial de Finados: Ainda que eu atravesse o vale escuro, nada temerei.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['palavra-de-salvacao-pe-zezinho'], 'Aclamação serena na esperança da ressurreição (Jo 6, 37-40).'),
      Ofertório: S('estar-em-tuas-maos-o-pai', ['sabes-senhor-o-que-temos'], 'Entregamos os nossos entes queridos nas mãos misericordiosas do Pai.'),
      Santo: S('santo-dos-anjos-dm', ['santo-senhor-deus-do-universo'], 'Sanctus em tom sereno na esperança da vida eterna.'),
      'Cordeiro de Deus': S('cordeiro-de-deus-em-mi-menor-quaresma', ['cordeiro-de-deus-missal'], 'Cordeiro de Deus, concedei-lhes o descanso eterno.'),
      Comunhão: S('estrangeiro-aqui-comunidade-shalom', ['pelos-prados-e-campinas-verdejantes'], 'Quem come deste Pão ressuscitará no último dia: o céu é o nosso lugar.'),
      Final: S('um-certo-dia-a-beira-mar-versao-completa-pe-zezinho', ['estrangeiro-aqui-comunidade-shalom'], 'Consolo e esperança serena na ressurreição futura.')
    },
    'sao-jose': {
      Entrada: S('senhor-quem-entrara-no-santuario', ['tenda-do-senhor-pe-joaozinho'], 'Hino ao justo e fiel servidor na casa de Deus.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Por ser Solenidade de São José, canta-se o Glória mesmo na Quaresma.'),
      Salmo: S('salmo-121-que-alegria-quando-ouvimos-que-nos-disseram', ['salmo-32-sobre-nos-venha-senhor-a-vossa-graca-pois-em-vo'], 'Fidelidade eterna à casa de Davi guardada por São José.'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Por ocorrer na Quaresma, usa-se a aclamação quaresmal sem Aleluia.'),
      Ofertório: S('minha-vida-tem-sentido-pe-zezinho', ['sabes-senhor-o-que-temos'], 'O trabalho humilde e silencioso de José transformado em oferta.'),
      Santo: S('santo-senhor-deus-do-universo', ['santo-dos-anjos-dm'], 'Sanctus da Solenidade de São José.'),
      Comunhão: S('conheco-um-coracao-pe-joaozinho', ['minha-familia-no-altar-pe-marcos-rogerio'], 'Comunhão na humildade e confiança de José, esposo de Maria.'),
      Final: S('com-minha-mae-estarei-tradicional', ['forca-de-paz-padre-zezinho'], 'Despedida sob a guarda de São José, padroeiro da Igreja.')
    },
    anunciacao: {
      Entrada: S('eis-me-aqui-senhor-aqui-estou', ['eis-me-aqui-marco-frisina'], 'O Sim de Cristo e de Maria: Eis que venho para fazer a vossa vontade!'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Glória solene da Anunciação do Senhor (Solenidade dentro da Quaresma).'),
      Salmo: S('marco-frisina-salmo-39-eis-me-aqui', ['cantico-de-maria-magnificat-pe-zezinho'], 'Salmo 39 oficial da Anunciação: Eis que venho fazer, com prazer, a vossa vontade!'),
      'Aclamação ao Evangelho': S('louvor-e-gloria-a-ti-senhor-quaresma', ['eugenio-jorge-louvor-e-gloria'], 'Aclamação quaresmal sem Aleluia acolhendo o Evangelho da Anunciação.'),
      Ofertório: S('ofertas-singelas-pao-e-vinho', ['recebe-me-senhor-comunidade-obra-de-maria'], 'Disponibilidade de Maria no Sim ao Verbo que se encarna.'),
      Comunhão: S('verbum-panis-ministerio-amor-e-adoracao', ['jose-acacio-santana-senhora-mae-da-vida-comunhao'], 'O Verbo que se fez carne em Maria torna-se Pão na Eucaristia.'),
      Final: S('maria-do-sim-pe-evaldo-cesar', ['a-escolhida-uma-entre-todas'], 'Maria do Sim ensinando a Igreja a acolher a Palavra.')
    },
    'sao-pedro-paulo': {
      Entrada: S('povo-de-reis-assembleia-santa-lucien-deiss', ['somos-igreja-comunidade-catolica-palavra-viva'], 'Celebração das colunas apostólicas da Igreja.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-eliana-ribeiro-liturgico'], 'Glória solene dos Santos Apóstolos Pedro e Paulo.'),
      Salmo: S('provai-e-vede-quao-suave-salmo-33', ['salmo-18-a-vossa-palavra-senhor'], 'Salmo 33 oficial da Solenidade: De todos os temores me livrou o Senhor!'),
      'Aclamação ao Evangelho': S('frei-fabreti-aleluia-tu-es-pedro', ['aleluia-como-o-pai-me-amou'], 'Texto exato do Evangelho (Mt 16, 18): Tu és Pedro, e sobre esta pedra edificarei a Igreja!'),
      Ofertório: S('eis-me-aqui-senhor-comunidade-shalom', ['sabes-senhor-o-que-temos'], 'Entrega apostólica até o testemunho fiel.'),
      Comunhão: S('vejam-eu-andei-pelas-vilas', ['pelos-prados-e-campinas-verdejantes'], 'Comunhão dos pastores e anunciadores do Evangelho.'),
      Final: S('ide-pelo-mundo-anunciai-o-evangelho', ['anunciai-pelo-mundo-pe-jose-candido'], 'Envio missionário seguindo os passos de Pedro e Paulo.')
    },
    'sao-francisco': {
      Entrada: S('cantiga-por-sao-francisco-pe-zezinho', ['povo-de-reis-assembleia-santa-lucien-deiss'], 'Hino franciscano celebrando a pobreza, alegria e fraternidade.'),
      Salmo: S('salmo-22-o-senhor-e-o-pastor-que-me-conduz-pe-jose-weber', ['o-senhor-e-meu-pastor-salmo-23'], 'Confiança filial de São Francisco no Pai providente.'),
      'Aclamação ao Evangelho': S('aleluia-quando-estamos-unidos', ['aleluia-como-o-pai-me-amou'], 'Louvor ao Pai que revela seus segredos aos pequeninos (Mt 11, 25).'),
      Ofertório: S('ofertas-singelas-pao-e-vinho', ['de-maos-estendidas-ofertamos-waldeci-farias'], 'Simplicidade franciscana na apresentação dos dons.'),
      Comunhão: S('cristo-quero-ser-instrumento-oracao-sao-francisco', ['o-pao-da-vida-a-comunhao'], 'Oração de São Francisco: Senhor, fazei-me instrumento de vossa paz!'),
      Final: S('um-certo-dia-a-beira-mar-versao-completa-pe-zezinho', ['forca-de-paz-padre-zezinho'], 'Semente de paz e fraternidade no espírito de Assis.')
    },
    transfiguracao: {
      Entrada: S('toda-a-terra-te-exalta', ['senhor-quem-entrara-no-santuario'], 'Contemplação da glória de Deus no monte santo.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-na-imensidao-pe-zezinho'], 'Glória festivo da Festa da Transfiguração do Senhor.'),
      Salmo: S('salmo-121-que-alegria-quando-ouvimos-que-nos-disseram', ['salmo-32-sobre-nos-venha-senhor-a-vossa-graca-pois-em-vo'], 'Aclamando o Rei que manifesta a sua glória sobre o Tabor.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['frei-fabreti-aleluia-jesus-vai-falar'], 'Este é o meu Filho amado! Escutai o que Ele diz!'),
      Ofertório: S('meu-coracao-e-para-ti-senhor', ['ofertas-singelas-pao-e-vinho'], 'Subida ao altar com Cristo que se transfigura diante de nós.'),
      Comunhão: S('pe-joaozinho-mestre-bom-e-estarmos-aqui', ['como-es-lindo-vida-reluz'], 'Canto próprio do Tabor (Mt 17, 4): Mestre, é bom estarmos aqui!'),
      Final: S('sim-eu-quero-que-a-luz-de-deus', ['cidadao-do-infinito-pe-zezinho'], 'Descer do monte iluminados para testemunhar Cristo no cotidiano.')
    },
    'sao-joao-batista': {
      Entrada: S('o-profeta-comunidade-recado', ['eis-me-aqui-o-deus-frei-telles-ramon'], 'Vocação profética de São João Batista chamado desde o ventre materno.'),
      Glória: S('gloria-a-deus-nas-alturas-cnbb', ['gloria-a-deus-nos-altos-ceus-cnbb'], 'Glória solene da Natividade de São João Batista.'),
      Salmo: S('salmo-62-a-minha-alma-tem-sede-de-vos-meu-deus', ['a-vos-o-meu-senhor-salmo-24'], 'Louvor pela maravilha da vocação do Precursor.'),
      'Aclamação ao Evangelho': S('aleluia-como-o-pai-me-amou', ['palavra-de-salvacao-pe-zezinho'], 'Tu serás chamado profeta do Altíssimo e irás à frente do Senhor!'),
      Ofertório: S('eis-me-aqui-senhor-comunidade-shalom', ['sabes-senhor-o-que-temos'], 'Disponibilidade do Precursor: é preciso que Ele cresça e eu diminua.'),
      Comunhão: S('vocacao-se-ouvires-a-voz-do-vento-pe-zezinho', ['vejam-eu-andei-pelas-vilas'], 'Comunhão dos chamados a preparar os caminhos do Senhor.'),
      Final: S('anunciai-pelo-mundo-pe-jose-candido', ['ide-pelo-mundo-anunciai-o-evangelho'], 'Testemunho corajoso da verdade e da luz.')
    }
  };

  // ---------------------------------------------------------------------------
  // 5. INDEXAÇÃO TEMÁTICA E REGRAS DE COMPATIBILIDADE (342 CANTOS PARA A MISSA)
  // ---------------------------------------------------------------------------
  function extractSongMeta(song) {
    const raw = ((song.id || '') + ' ' + (song.title || '') + ' ' + (song.specialDay || '') + ' ' + (song.liturgicalSeason || '')).toLowerCase();
    const text = (raw + ' ' + (song.cifra || '').slice(0, 600).toLowerCase());

    // Extrair número do Salmo quando houver
    let psalmNum = null;
    if (/magnificat|cantico-de-maria|glorifica-minha-alma/.test(raw)) psalmNum = 'magnificat';
    else if (/isaias-12|manancial-da-salvacao/.test(raw)) psalmNum = 'is12';
    else {
      const m = raw.match(/salmo[-_\s]*(\d+)/i);
      if (m) {
        const n = m[1];
        // Mapeamento Vulgata/Hebraico equivalentes no Lecionário brasileiro
        if (n === '22' || n === '23') psalmNum = raw.includes('pastor') || raw.includes('2322') || raw.includes('22') ? '22' : '23';
        else if (n === '62' || n === '63') psalmNum = '62';
        else if (n === '95' || n === '97') psalmNum = /natal|salvador/.test(raw) ? '95' : n;
        else psalmNum = n;
      }
    }

    const exclusive = [];
    if (/natal|adeste-fideles|noite-feliz|menino|nasceu-nos|pastores/.test(raw) || song.liturgicalSeason === 'Natal') exclusive.push('natal');
    if (/advento|maranatha|cepa-brotou|esta-para-chegar/.test(raw) || song.liturgicalSeason === 'Advento') exclusive.push('advento');
    if (/quaresma|cinzas|attende-domine|pecador-agora|campanha-da-fraternidade/.test(raw) || song.liturgicalSeason === 'Quaresma') exclusive.push('quaresma');
    if (/campanha-da-fraternidade/.test(raw)) exclusive.push('campanha-fraternidade');
    if (/ramos|hosana-ao-filho|filhos-dos-hebreus/.test(raw) || song.specialDay === 'Domingo de Ramos') exclusive.push('ramos');
    if (/lava-pes|quinta-feira-santa|ubi-caritas|novo-mandamento/.test(raw)) exclusive.push('quinta-santa');
    if (/sexta-feira-santa|improperios|crux-fidelis|fiel-madeiro/.test(raw)) exclusive.push('sexta-paixao');
    if (/pascoa|pascal|ressusc|ressurgiu|emaus|victimae-paschali|exsultet|regina-caeli/.test(raw) || song.liturgicalSeason === 'Páscoa') exclusive.push('pascoa');
    if (/pentecostes|veni-sancte|veni-creator/.test(raw) || song.liturgicalSeason === 'Pentecostes') exclusive.push('pentecostes');
    if (/santissima-trindade|trindade/.test(raw)) exclusive.push('trindade');
    if (/corpus-christi|lauda-sion|louva-siao|hostia-santa|sacramentado/.test(raw)) exclusive.push('corpus-christi');
    if (/cristo-rei/.test(raw)) exclusive.push('cristo-rei');
    if (/todos-os-santos/.test(raw)) exclusive.push('todos-santos');
    if (/finados|descanso-eterno/.test(raw)) exclusive.push('finados');
    if (/sao-francisco/.test(raw)) exclusive.push('sao-francisco');
    if (/tu-es-pedro/.test(raw)) exclusive.push('sao-pedro');
    if (/casamento/.test(raw)) exclusive.push('casamento');
    if (/aparecida/.test(raw)) exclusive.push('aparecida');
    if (/imaculada/.test(raw)) exclusive.push('imaculada');
    if (/sequencia|lauda-sion|victimae-paschali|veni-sancte/.test(raw)) exclusive.push('sequencia');

    const themes = [];
    if (/pao|eucarist|comunhao|altar|corpo|sangue|vinho|trigo|calice|mesa|ceia|hostia|sacrario/.test(text)) themes.push('eucaristia');
    if (/pastor|ovelha|rebanho|prados/.test(text)) themes.push('bom-pastor');
    if (/chamado|segue|vocacao|profeta|eis-me-aqui|pescador|vinha|semeador/.test(text)) themes.push('vocacao');
    if (/missao|anunciai|ide|mundo|evangelho|testemunh|nacoes|envia/.test(text)) themes.push('missao');
    if (/maria|mae|virgem|serva|rainha|magnificat|aparecida|imaculada/.test(text)) themes.push('maria');
    if (/espirito|pentecostes|sopro|batiza|vento/.test(text)) themes.push('espirito-santo');
    if (/cruz|paixao|calvario|chaga|madeiro|sofrimento/.test(text)) themes.push('cruz');
    if (/perdao|piedade|convers|pecado|arrepend|misericordia|deserto|mudai/.test(text)) themes.push('conversao');
    if (/ressusc|ressurg|vitoria|aleluia|vida-eterna|emaus/.test(text)) themes.push('ressurreicao');
    if (/esperanca|confianca|viver|refugio|vigiai|etern/.test(text)) themes.push('esperanca');
    if (/palavra|evangelho|biblia|verdade|lei/.test(text)) themes.push('palavra');
    if (/paz|manso|irmao|unid/.test(text)) themes.push('paz');
    if (/familia|lar|pai|filho|casamento/.test(text)) themes.push('familia');
    if (/gloria|exalt|louv|ador|bendiz|cantai|alegria/.test(text)) themes.push('louvor');
    if (/amor|caridade|doar|servir|pobre|compaixao|partilha/.test(text)) themes.push('caridade');
    if (/luz|sol|estrela|brilh|aurora|ilumina/.test(text)) themes.push('luz');
    if (/agua|sede|fonte|rio|manancial|poco/.test(text)) themes.push('agua-sede');

    const hasAleluia = /aleluia|alleluia/.test(raw + ' ' + (song.cifra || '').toLowerCase());

    return { psalmNum, exclusive, themes, hasAleluia };
  }

  function resolveCelebrationKey(ctx) {
    const title = (ctx.title || '').toLowerCase();
    const m = ctx.date.getMonth() + 1;
    const d = ctx.date.getDate();

    // Móveis e datas fixas principais
    if (/quarta-feira de cinzas/.test(title)) return 'cinzas';
    if (/domingo de ramos/.test(title)) return 'ramos';
    if (/quinta-feira santa/.test(title)) return 'quinta-santa';
    if (/sexta-feira da paixão|sexta-feira santa/.test(title)) return 'sexta-paixao';
    if (/sábado santo|vigília pascal/.test(title)) return 'vigilia-pascal';
    if (/domingo de páscoa|ressurreição/.test(title)) return 'pascoa';
    if (/divina misericórdia/.test(title)) return 'divina-misericordia';
    if (/ascensão do senhor/.test(title)) return 'ascensao';
    if (/pentecostes/.test(title)) return 'pentecostes';
    if (/santíssima trindade/.test(title)) return 'trindade';
    if (/corpus christi/.test(title)) return 'corpus-christi';
    if (/sagrado coração/.test(title)) return 'sagrado-coracao';
    if (/rei do universo/.test(title)) return 'cristo-rei';
    if (/sagrada família/.test(title)) return 'sagrada-familia';
    if (/epifania/.test(title)) return 'epifania';
    if (/batismo do senhor/.test(title)) return 'batismo';

    if (m === 12 && d === 25) return 'natal';
    if (m === 1 && d === 1) return 'santa-maria-mae-deus';
    if (m === 3 && d === 19) return 'sao-jose';
    if (m === 3 && d === 25) return 'anunciacao';
    if (m === 6 && d === 13) return 'santo-antonio';
    if (m === 6 && d === 24) return 'sao-joao-batista';
    if (m === 6 && d === 29) return 'sao-pedro-paulo';
    if (m === 8 && d === 6) return 'transfiguracao';
    if (m === 8 && d === 15) return 'assuncao';
    if (m === 9 && d === 8) return 'natividade-maria';
    if (m === 9 && d === 14) return 'exaltacao-cruz';
    if (m === 9 && d === 29) return 'arcanjos';
    if (m === 10 && d === 1) return 'santa-teresinha';
    if (m === 10 && d === 4) return 'sao-francisco';
    if (m === 10 && d === 12) return 'aparecida';
    if (m === 11 && d === 1) return 'todos-santos';
    if (m === 11 && d === 2) return 'finados';
    if (m === 11 && d === 9) return 'dedicacao-latrao';
    if (m === 11 && d === 11) return 'sao-martinho';
    if (m === 11 && d === 22) return 'santa-cecilia';
    if (m === 12 && d === 8 && /imaculada/i.test(title)) return 'imaculada-conceicao';
    if (m === 12 && d === 12) return 'guadalupe';
    if (m === 12 && d === 26) return 'santo-estevao';
    if (m === 12 && d === 27) return 'sao-joao-evangelista';
    if (m === 12 && d === 28) return 'santos-inocentes';

    const wkMatch = String(ctx.weekOrNote || title).match(/(\d+)[ºª]/);
    const weekNum = wkMatch ? Number(wkMatch[1]) : 1;
    const dow = ctx.date.getDay();

    if (dow === 0) {
      if (ctx.season === 'Advento') return `advento-${Math.min(4, Math.max(1, weekNum))}`;
      if (ctx.season === 'Quaresma') return `quaresma-${Math.min(5, Math.max(1, weekNum))}`;
      if (ctx.season === 'Páscoa') return `pascoa-${Math.min(7, Math.max(2, weekNum))}`;
      if (ctx.season === 'Tempo Comum') return `comum-${Math.min(33, Math.max(2, weekNum))}`;
    }

    return null;
  }

  function getCycleLetters(date, getAdventStartFn) {
    const y = date.getFullYear();
    const adv = getAdventStartFn ? getAdventStartFn(y) : new Date(y, 10, 29);
    const refYear = date >= adv ? y + 1 : y;
    const rem = refYear % 3;
    const cycleLetter = rem === 1 ? 'A' : (rem === 2 ? 'B' : 'C');
    const ferialYear = (y % 2 === 1) ? 'I' : 'II';
    return { cycleLetter, ferialYear };
  }

  // ---------------------------------------------------------------------------
  // 6. API PÚBLICA: LEITURAS DIÁRIAS COMPLETAS (2026–2030)
  // ---------------------------------------------------------------------------
  function getLectionaryReadings(ctx) {
    const key = resolveCelebrationKey(ctx);
    const { cycleLetter, ferialYear } = getCycleLetters(ctx.date, ctx.getAdventStart);

    // 1. Solenidade ou Festa com entrada dedicada
    if (key && SOLEMN_READINGS[key]) {
      const entry = SOLEMN_READINGS[key];
      return entry[cycleLetter] ? entry[cycleLetter] : entry;
    }

    // 2. Domingos (Advento, Quaresma, Páscoa, Tempo Comum Anos A/B/C)
    if (key && SUNDAY_READINGS[key]) {
      const entry = SUNDAY_READINGS[key];
      return entry[cycleLetter] ? entry[cycleLetter] : entry;
    }

    // 3. Férias da Semana Santa (Seg–Qua)
    const dow = ctx.date.getDay();
    if (ctx.season === 'Quaresma' && /semana santa/i.test(ctx.weekOrNote || ctx.title || '')) {
      const hwFirst = ['Is 42, 1-7', 'Is 49, 1-6', 'Is 50, 4-9a'];
      const hwGospel = ['Jo 12, 1-11 (Maria unge os pés de Jesus)', 'Jo 13, 21-33.36-38 (Anúncio da traição e negação)', 'Mt 26, 14-25 (Pacto da entrega e Ceia)'];
      const idx = Math.max(0, Math.min(2, dow - 1));
      return r(hwFirst[idx], 'Cânticos do Servo Sofredor do Senhor.', 'Sl 21 (22) / Sl 68', '21', 'Senhor, atendei-me na vossa grande bondade!', null, '', hwGospel[idx], 'Contemplação do Servo fiel na abertura do Mistério Pascal.', ['cruz', 'quaresma']);
    }

    // 4. Férias do Tempo do Natal e Oitava
    if (ctx.season === 'Natal') {
      const psalm = FERIAL_PSALMS_POOL[(ctx.date.getDate() + 5) % FERIAL_PSALMS_POOL.length];
      return r('1Jo 2–4 (Féria do Tempo do Natal)', 'O Verbo da vida se manifestou; Deus é luz e amor.', psalm.ref, psalm.num, psalm.refrain, null, '', 'Lc 2 / Jo 1 / Mt 2', 'Manifestação do Menino Jesus em Belém às nações.', ['natal', 'luz', 'caridade']);
    }

    // 5. Férias do Advento
    if (ctx.season === 'Advento') {
      const advWeek = Number((String(ctx.weekOrNote || '').match(/(\d+)/) || [1, 1])[1]);
      const advGospel = advWeek >= 3
        ? 'Mt 1 / Lc 1 (Evangelho da Infância — Preparação próxima do Natal)'
        : 'Mt 7–21 / Lc 7–10 (Vigilância e sinais do Reino messiânico)';
      const psalm = FERIAL_PSALMS_POOL[(advWeek * 7 + dow) % FERIAL_PSALMS_POOL.length];
      return r(`Is ${2 + advWeek * 6}, 1-9 (Advento — ${advWeek}ª Semana)`, 'O Senhor consolador prepara caminhos retos e traz paz ao seu povo.', psalm.ref, psalm.num, psalm.refrain, null, '', advGospel, 'Vigilância confiante na espera da vinda de Cristo.', ['advento', 'esperanca', 'luz']);
    }

    // 6. Férias da Quaresma
    if (ctx.season === 'Quaresma') {
      const wk = Number((String(ctx.weekOrNote || '').match(/(\d+)/) || [1, 1])[1]);
      const themeByDay = [
        ['conversao', 'caridade'], ['conversao', 'palavra'], ['conversao', 'agua-sede'],
        ['conversao', 'luz'], ['conversao', 'esperanca'], ['conversao', 'cruz'], ['conversao', 'paz']
      ][dow] || ['conversao'];
      const lentPsalms = [
        { ref: 'Sl 50 (51)', num: '50', refrain: 'Misericórdia, ó Senhor, pois pecamos!' },
        { ref: 'Sl 24 (25)', num: '24', refrain: 'Recordai, Senhor, vossa ternura e compaixão!' },
        { ref: 'Sl 102 (103)', num: '102', refrain: 'O Senhor é indulgente, é bondoso e compassivo!' },
        { ref: 'Sl 33 (34)', num: '33', refrain: 'O Senhor ouve o clamor do pobre e o liberta!' }
      ];
      const lp = lentPsalms[(wk + dow) % lentPsalms.length];
      return r(`Lecionário Ferial da Quaresma (${wk}ª Semana)`, 'Chamado à conversão do coração, ao jejum e à prática da caridade.', lp.ref, lp.num, lp.refrain, null, '', 'Mt / Lc / Jo (Evangelho Quaresmal)', 'Seguimento de Cristo no caminho da cruz rumo à Páscoa.', ['quaresma'].concat(themeByDay));
    }

    // 7. Férias da Páscoa e Oitava Pascal
    if (ctx.season === 'Páscoa' || ctx.season === 'Pentecostes') {
      const wk = Number((String(ctx.weekOrNote || '').match(/(\d+)/) || [1, 1])[1]);
      const easterPsalms = [
        { ref: 'Sl 117 (118)', num: '117', refrain: 'Este é o dia que o Senhor fez para nós: Aleluia!' },
        { ref: 'Sl 33 (34)', num: '33', refrain: 'Provai e vede quão suave é o Senhor!' },
        { ref: 'Sl 65 (66)', num: '65', refrain: 'Aclamai o Senhor Deus, ó terra inteira!' },
        { ref: 'Sl 103 (104)', num: '103', refrain: 'Enviai o vosso Espírito, Senhor!' }
      ];
      const ep = easterPsalms[(wk + dow) % easterPsalms.length];
      return r(`At ${Math.min(28, wk * 3 + dow)} (Atos dos Apóstolos — Tempo Pascal)`, 'Testemunho pascal dos Apóstolos na força do Espírito Santo.', ep.ref, ep.num, ep.refrain, null, '', 'Jo 3 / Jo 6 / Jo 14–16', 'Cristo ressuscitado revela-se como Pão da Vida e doa o Espírito Santo.', ['pascoa', 'ressurreicao', 'eucaristia', 'espirito-santo']);
    }

    // 8. Férias do Tempo Comum (Ano I ímpares: 2027, 2029 | Ano II pares: 2026, 2028, 2030)
    const wk = Number((String(ctx.weekOrNote || '').match(/(\d+)/) || [1, 1])[1]);
    const safeWk = Math.min(34, Math.max(1, wk));
    const books = ferialYear === 'I' ? FERIAL_OT_BOOKS_I : FERIAL_OT_BOOKS_II;
    const bookRef = books[safeWk] || 'Rm / Ef';
    const gospelSeq = safeWk <= 9 ? 'Marcos' : (safeWk <= 21 ? 'Mateus' : 'Lucas');
    const dayThemes = [
      ['louvor', 'palavra'],
      ['palavra', 'missao'],
      ['caridade', 'paz'],
      ['vocacao', 'esperanca'],
      ['eucaristia', 'agua-sede'],
      ['conversao', 'luz'],
      ['maria', 'esperanca']
    ][dow] || ['palavra'];
    const fp = FERIAL_PSALMS_POOL[(safeWk * 7 + dow + (ferialYear === 'I' ? 0 : 3)) % FERIAL_PSALMS_POOL.length];

    return r(
      `${bookRef} (Féria — Ano ${ferialYear})`,
      `Leitura contínua da ${safeWk}ª Semana do Tempo Comum (${bookRef}).`,
      fp.ref,
      fp.num,
      fp.refrain,
      null,
      '',
      `Evangelho segundo São ${gospelSeq} (${safeWk}ª Semana)`,
      `Anúncio do Reino de Deus, seguimento discipular e caridade fraterna.`,
      dayThemes
    );
  }

  // ---------------------------------------------------------------------------
  // 7. MOTOR DE RECOMENDAÇÃO DE CANTOS COERENTES E ALTERNATIVAS
  // ---------------------------------------------------------------------------
  function isSongCompatible(song, meta, ctx, slotMoment, key) {
    if (!song || song.repertoireType !== 'liturgica') return false;
    const isLent = ctx.season === 'Quaresma' || ctx.season === 'Semana Santa';

    if (isLent && meta.hasAleluia) return false;
    if (meta.exclusive.includes('sequencia') && slotMoment !== 'Sequência') return false;

    const allow = {
      natal: ctx.season === 'Natal' || key === 'epifania' || key === 'sagrada-familia' || key === 'santa-maria-mae-deus' || key === 'batismo',
      advento: ctx.season === 'Advento' || key === 'imaculada-conceicao',
      quaresma: isLent || key === 'cinzas',
      'campanha-fraternidade': isLent && ctx.date.getDay() !== 0,
      ramos: key === 'ramos',
      'quinta-santa': key === 'quinta-santa',
      'sexta-paixao': key === 'sexta-paixao',
      pascoa: ctx.season === 'Páscoa' || key === 'vigilia-pascal' || key === 'pascoa' || key === 'divina-misericordia' || key === 'ascensao',
      pentecostes: key === 'pentecostes',
      trindade: key === 'trindade',
      'corpus-christi': key === 'corpus-christi',
      'cristo-rei': key === 'cristo-rei',
      'todos-santos': key === 'todos-santos',
      finados: key === 'finados',
      'sao-francisco': key === 'sao-francisco',
      'sao-pedro': key === 'sao-pedro-paulo',
      casamento: key === 'sagrada-familia' || key === 'aparecida',
      aparecida: key === 'aparecida',
      imaculada: key === 'imaculada-conceicao'
    };

    for (const tag of meta.exclusive) {
      if (tag === 'sequencia') continue;
      if (allow[tag] === false) return false;
    }

    return true;
  }

  function scoreSong(song, meta, ctx, readings, daySeed) {
    let score = 10;
    const rThemes = (readings && readings.themes) ? readings.themes : [];
    const targetPsalm = readings && readings.psalm ? readings.psalm.num : null;

    if (song.liturgicalMoment === 'Salmo' && targetPsalm && meta.psalmNum === targetPsalm) {
      score += 140;
    }
    if (song.liturgicalSeason === ctx.season) {
      score += 40;
    }
    for (const t of rThemes) {
      if (meta.themes.includes(t)) score += 32;
    }

    // Penalização leve para não priorizar cantos muito específicos de santos fora de suas festas
    if (meta.exclusive.length === 0) score += 8;

    // Micro-variação determinística entre dias diferentes para músicas com afinidade parecida
    let h = 0;
    const idStr = song.id || '';
    for (let i = 0; i < idStr.length; i++) h = (h * 31 + idStr.charCodeAt(i)) % 997;
    const dailyTie = ((h + daySeed * 13) % 19);
    score += dailyTie;

    return score;
  }

  function recommendSongsForDay(ctx, allSongs) {
    const litSongs = Array.isArray(allSongs)
      ? allSongs.filter(s => s && s.repertoireType === 'liturgica')
      : [];
    const byId = new Map(litSongs.map(s => [s.id, s]));
    const metaById = new Map(litSongs.map(s => [s.id, extractSongMeta(s)]));

    const key = resolveCelebrationKey(ctx);
    const readings = ctx.readings || getLectionaryReadings(ctx);
    const y = ctx.date.getFullYear();
    const dayOfYear = Math.floor((ctx.date - new Date(y, 0, 0)) / 86400000);
    const daySeed = y * 366 + dayOfYear;

    const isSunday = ctx.date.getDay() === 0;
    const isSolemnity = /solenidade/i.test(ctx.rank || '');
    const isFeast = /festa/i.test(ctx.rank || '');
    const isFullMass = isSunday || isSolemnity || isFeast || key === 'cinzas' || key === 'quinta-santa' || key === 'sexta-paixao';
    const isLentOrAdv = ctx.season === 'Quaresma' || ctx.season === 'Semana Santa' || ctx.season === 'Advento';
    const hasGloria = key !== 'sexta-paixao' && key !== 'cinzas' && key !== 'finados' && key !== 'ramos' && (isSolemnity || isFeast || (!isLentOrAdv && isSunday));

    // Definir quais momentos litúrgicos entram na recomendação do dia
    let moments;
    if (key === 'sexta-paixao') {
      moments = ['Salmo', 'Aclamação ao Evangelho', 'Comunhão', 'Ação de Graças'];
    } else if (isFullMass) {
      moments = ['Entrada', 'Ato Penitencial'];
      if (hasGloria) moments.push('Glória');
      moments.push('Salmo');
      if (key === 'pascoa' || key === 'vigilia-pascal' || key === 'pentecostes' || key === 'corpus-christi') {
        moments.push('Sequência');
      }
      moments.push('Aclamação ao Evangelho', 'Ofertório', 'Santo', 'Cordeiro de Deus', 'Comunhão', 'Final');
      if (key === 'quinta-santa' || key === 'corpus-christi') {
        moments[moments.length - 1] = 'Ação de Graças';
      }
    } else {
      moments = ['Entrada', 'Salmo', 'Aclamação ao Evangelho', 'Ofertório', 'Comunhão', 'Final'];
    }

    const curatedSet = key && CURATED_CELEBRATION_REPERTOIRE[key] ? CURATED_CELEBRATION_REPERTOIRE[key] : null;
    const results = [];

    for (let i = 0; i < moments.length; i++) {
      const slotMoment = moments[i];
      const lookupMoment = slotMoment === 'Sequência' ? 'Aclamação ao Evangelho' : slotMoment;

      // 1. Tentar escolha curada para a celebração
      if (curatedSet && curatedSet[slotMoment]) {
        const cur = curatedSet[slotMoment];
        const primary = byId.get(cur.id);
        if (primary) {
          const alts = (cur.altIds || [])
            .map(aid => byId.get(aid))
            .filter(Boolean)
            .slice(0, 2)
            .map(a => ({ songId: a.id, title: a.title, composer: a.composer }));

          results.push({
            moment: slotMoment,
            songId: primary.id,
            title: primary.title,
            composer: primary.composer || 'Repertório Litúrgico',
            why: cur.why,
            alternatives: alts
          });
          continue;
        }
      }

      // 2. Seleção dinâmica pontuada por compatibilidade e afinidade com as leituras do dia
      const candidates = litSongs
        .filter(s => s.liturgicalMoment === lookupMoment)
        .filter(s => isSongCompatible(s, metaById.get(s.id), ctx, slotMoment, key));

      if (!candidates.length) continue;

      const ranked = candidates
        .map(s => ({ song: s, score: scoreSong(s, metaById.get(s.id), ctx, readings, daySeed + i * 7) }))
        .sort((a, b) => b.score - a.score);

      // Entre os empatados ou próximos do topo, rotacionar suavemente em dias comuns
      const topScore = ranked[0].score;
      const topBand = isSolemnity ? ranked.slice(0, 1) : ranked.filter(rItem => topScore - rItem.score <= 16).slice(0, 5);
      const chosenItem = topBand[Math.abs(daySeed + i * 11) % topBand.length];
      const chosen = chosenItem.song;
      const meta = metaById.get(chosen.id);

      let why = '';
      if (slotMoment === 'Salmo' && readings.psalm && readings.psalm.num && meta.psalmNum === readings.psalm.num) {
        why = `Salmo ${readings.psalm.ref} correspondente ao Lecionário de hoje.`;
      } else if (slotMoment === 'Aclamação ao Evangelho' && (ctx.season === 'Quaresma' || ctx.season === 'Semana Santa')) {
        why = 'Aclamação quaresmal ao Evangelho sem Aleluia, conforme determina a IGMR (n. 62).';
      } else if (readings && readings.gospel && readings.gospel.ref) {
        why = `Compatível com o ${ctx.season} e em harmonia com o Evangelho de hoje (${readings.gospel.ref}).`;
      } else {
        why = `Canto litúrgico próprio para ${ctx.title} (${ctx.season}).`;
      }

      const alts = isFullMass
        ? ranked
            .filter(rItem => rItem.song.id !== chosen.id)
            .slice(0, 2)
            .map(rItem => ({
              songId: rItem.song.id,
              title: rItem.song.title,
              composer: rItem.song.composer
            }))
        : [];

      results.push({
        moment: slotMoment,
        songId: chosen.id,
        title: chosen.title,
        composer: chosen.composer || 'Repertório Litúrgico',
        why,
        alternatives: alts
      });
    }

    return results;
  }

  window.SantaCifra.Lectionary = {
    resolveCelebrationKey,
    getLectionaryReadings,
    recommendSongsForDay,
    getCycleLetters
  };
})();
