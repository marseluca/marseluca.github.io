// Una lezione = id, titolo (t), assaggio in portoghese (s), blocchi (b).
// Blocchi: "testo" | {h:sottotitolo} | {n:nota} | {t:[intestazioni, righe...]} | {c:[...]} coniugazione | {e:"pt|it" una per riga}.
// Le parole tra *asterischi* sono portoghese e si possono ascoltare.
const GRAMMATICA = [
{g:'Suoni e scrittura',l:[
{id:'pronuncia',t:'Pronuncia',s:'lh, nh, ão',b:[
'In Portogallo le vocali senza accento quasi spariscono: *telefone* suona circa «tlfón», *pequeno* circa «pkénu». Per questo il parlato sembra più lontano dall’italiano di quanto sia lo scritto.',
{t:['Si scrive|Si legge|Esempi',
'lh|gli di «figlio»|*filho*, *trabalho*',
'nh|gn di «gnomo»|*vinho*, *amanhã*',
'ch|sc di «scena»|*chave*, *chuva*',
'x|di solito sc di «scena»; a volte s sonora, s sorda o cs|*peixe*, *exame*, *próximo*, *táxi*',
'ç|s di «sole»|*coração*, *praça*',
'j, ge, gi|j francese di «abat-jour»|*janela*, *gelo*',
's tra vocali|s di «rosa»|*casa*, *mesa*',
's a fine parola|sc di «scena»|*dois*, *as férias*',
'r iniziale, rr|r di gola, alla francese|*rua*, *carro*',
'r tra vocali|r italiana, breve|*caro*, *hora*',
'o finale|u|*gato*, *livro*',
'e finale|quasi muta|*noite*, *leite*',
'h iniziale|muta|*hotel*, *hoje*']},
{h:'Suoni nasali'},
'Una vocale è nasale quando l’aria esce anche dal naso, come in francese «bon». In portoghese la segnalano la tilde (~) oppure una m o n dopo la vocale, che non si pronuncia come consonante.',
{t:['Si scrive|Si legge|Esempi','ão|«au» nasale|*pão*, *não*','ãe|«ai» nasale|*mãe*, *pães*','õe|«oi» nasale|*limões*, *põe*','em finale|«ei» nasale|*bem*, *homem*','im, um|i, u nasali|*sim*, *um*']}]},
{id:'accenti',t:'Accenti',s:'avó, avô',b:[
{t:['Segno|Che cosa indica|Esempi','á é ó|sillaba forte, vocale aperta|*avó*, *café*','â ê ô|sillaba forte, vocale chiusa|*avô*, *você*','ã õ|vocale nasale|*irmã*, *limões*','à|fusione di due a: preposizione + articolo|*à praia*','ç|c che si legge s|*almoço*']},
{h:'Dove cade l’accento se non è scritto'},
{t:['La parola finisce in|Sillaba forte|Esempi','a, e, o (anche con s o m)|la penultima|*cidade*, *homem*','i, u, l, r, z, ão|l’ultima|*aqui*, *hotel*, *feliz*']},
{h:'Un accento cambia il significato'},
{e:`a avó, o avô|la nonna, il nonno
esta, está|questa, sta
os pais, o país|i genitori, il paese
por, pôr|per, mettere
e, é|e, è`}]}]},

{g:'Nomi e articoli',l:[
{id:'articoli',t:'Articoli',s:'o, a, os, as',b:[
'Una sola forma per genere e numero: niente differenze come il/lo/l’.',
{t:['|Maschile|Femminile','il, la|*o livro*|*a casa*','i, le|*os livros*|*as casas*','un, una|*um livro*|*uma casa*','dei, delle|*uns livros*|*umas casas*']},
{h:'Quando si usa'},
{e:`A Maria chegou.|Maria è arrivata.
O João está em casa.|João è a casa.
O meu irmão vive em Lisboa.|Mio fratello vive a Lisbona.
Vivo em Portugal.|Vivo in Portogallo.
Gosto do Porto.|Mi piace Porto.`},
{n:'In Portogallo l’articolo davanti ai nomi di persona è normale in tutto il paese. Serve anche con i parenti: *o meu pai*, non «meu pai». *Portugal* invece non lo vuole; tra le città lo hanno *o Porto* e *o Rio de Janeiro*.'}]},
{id:'genere-plurale',t:'Genere e plurale',s:'limão, limões',b:[
'Di norma -o è maschile e -a femminile, come in italiano. Sono sempre femminili i nomi in -agem e -dade: *a viagem*, *a cidade*.',
{h:'Nomi con il genere opposto all’italiano'},
{t:['Femminili|Maschili','*a árvore* (l’albero)|*o vale* (la valle)','*a flor* (il fiore)|*o fim* (la fine)','*a cor* (il colore)|*o ar* (l’aria)','*a dor* (il dolore)|*o carvalho* (la quercia)','*a ponte* (il ponte)|*o mapa* (la mappa)']},
{h:'Plurale'},
{t:['Il singolare finisce in|Plurale|Esempi','vocale|+ s|*casa, casas*','r, z, s accentata|+ es|*flor, flores*; *luz, luzes*; *país, países*','m|ns|*homem, homens*','al, el, ol, ul|is al posto di l|*animal, animais*; *hotel, hotéis*','il accentata|is|*barril, barris*','il non accentata|eis|*fácil, fáceis*','ão, il caso più comune|ões|*limão, limões*','ão, pochi nomi|ães|*pão, pães*; *cão, cães*','ão, pochi nomi|ãos|*mão, mãos*; *irmão, irmãos*']},
{n:'Il plurale di -ão non si può prevedere con certezza. Se non lo conosci, -ões è la scelta più probabile.'}]},
{id:'preposizioni',t:'Preposizioni',s:'no, do, pelo',b:[
'Come in italiano, la preposizione si fonde con l’articolo.',
{t:['|o|a|os|as','de (di, da)|*do*|*da*|*dos*|*das*','em (in, a)|*no*|*na*|*nos*|*nas*','a (a)|*ao*|*à*|*aos*|*às*','por (per)|*pelo*|*pela*|*pelos*|*pelas*']},
'Si fondono anche con altre parole: *num* e *numa* (in un, in una), *dele* e *dela* (di lui, di lei), *neste* (in questo), *daquele* (di quello).',
{h:'Por e para'},
'*Para* indica la meta o lo scopo. *Por* indica la causa, il mezzo, il passaggio.',
{e:`Este presente é para ti.|Questo regalo è per te.
Estudo para aprender.|Studio per imparare.
Obrigado por tudo.|Grazie di tutto.
Passámos por Coimbra.|Siamo passati per Coimbra.`},
{h:'Andare a, andare para'},
{e:`Vou a Lisboa.|Vado a Lisbona (e torno).
Vou para Lisboa.|Vado a Lisbona (per restarci).`},
{h:'Con me, con te'},
{e:`Vens comigo?|Vieni con me?
Quero falar contigo.|Voglio parlare con te.
Ele vem connosco.|Lui viene con noi.`},
{n:'Lo stato in luogo si fa con *em*, anche con le città: *Moro em Lisboa*, «abito a Lisbona».'}]},
{id:'aggettivi',t:'Aggettivi e confronti',s:'mais alto do que',b:[
'L’aggettivo concorda con il nome e di solito lo segue. Quelli in -e o in consonante non cambiano al femminile.',
{t:['Maschile|Femminile|Significato','*novo*|*nova*|nuovo','*português*|*portuguesa*|portoghese','*feliz*|*feliz*|felice','*bom*|*boa*|buono','*mau*|*má*|cattivo']},
{h:'Confronti'},
{t:['Confronto|Struttura|Esempio','più … di|mais … do que|*É mais alto do que eu.*','meno … di|menos … do que|*É menos caro do que o outro.*','tanto … quanto|tão … como|*É tão rápido como tu.*','il più … di|o mais … de|*É o mais novo da família.*']},
{h:'Forme irregolari'},
{t:['Base|Comparativo|Significato','*bom*|*melhor*|migliore','*mau*|*pior*|peggiore','*grande*|*maior*|più grande','*pequeno*|*mais pequeno*, *menor*|più piccolo']},
{e:`Este vinho é muito bom.|Questo vino è molto buono.
É lindíssimo!|È bellissimo!`}]}]},

{g:'Pronomi',l:[
{id:'soggetto',t:'Pronomi soggetto',s:'eu, tu, você',b:[
{t:['Pronome|Significato|Quando','*eu*|io|','*tu*|tu|amici, famiglia, coetanei','*o senhor*, *a senhora*|Lei|formale','*você*|Lei|in Portogallo può suonare brusco: meglio evitarlo','*ele*, *ela*|lui, lei|','*nós*|noi|','*a gente*|noi|informale, con il verbo alla terza singolare','*vocês*|voi|informale e neutro','*eles*, *elas*|loro|']},
'Il pronome di solito si omette, come in italiano: *Falo italiano.*',
{h:'Dare del Lei senza dire «você»'},
'Si usa il verbo alla terza persona e basta, oppure il nome della persona con l’articolo.',
{e:`Quer um café?|Vuole un caffè?
O Pedro quer um café?|Vuole un caffè, Pedro?
A senhora é de cá?|Lei è di qui, signora?
A gente vai à praia.|Noi andiamo in spiaggia.`},
{n:'In Brasile *você* è il «tu» di tutti i giorni in gran parte del paese.'}]},
{id:'possessivi',t:'Possessivi',s:'o meu, a tua',b:[
'Concordano con la cosa posseduta e vogliono l’articolo.',
{t:['|Maschile|Femminile|Plurale','mio|*o meu*|*a minha*|*os meus*, *as minhas*','tuo|*o teu*|*a tua*|*os teus*, *as tuas*','Suo (formale)|*o seu*|*a sua*|*os seus*, *as suas*','nostro|*o nosso*|*a nossa*|*os nossos*, *as nossas*','vostro|*o vosso*|*a vossa*|*os vossos*, *as vossas*']},
{h:'Suo di lui, suo di lei, loro'},
'*Seu* si capisce spesso come «Suo» formale. Per parlare di una terza persona si usano *dele*, *dela*, *deles*, *delas* dopo il nome.',
{e:`o carro dele|la sua auto (di lui)
o carro dela|la sua auto (di lei)
a casa deles|la loro casa
Um amigo meu mora aqui.|Un mio amico abita qui.`}]},
{id:'dimostrativi',t:'Questo, codesto, quello',s:'este, esse, aquele',b:[
'Il portoghese distingue tre distanze: vicino a chi parla, vicino a chi ascolta, lontano da entrambi. È lo stesso schema del toscano questo, codesto, quello.',
{t:['|Vicino a me|Vicino a te|Lontano','maschile|*este*|*esse*|*aquele*','femminile|*esta*|*essa*|*aquela*','«questa cosa»|*isto*|*isso*|*aquilo*','luogo|*aqui*|*aí*|*ali*']},
'*Isto*, *isso* e *aquilo* non cambiano mai e indicano una cosa senza nominarla.',
{e:`O que é isto?|Che cos’è questo?
Esse casaco fica-te bem.|Quella giacca (che hai addosso) ti sta bene.
Moro naquela rua.|Abito in quella via.
Gosto disso.|Mi piace, questa cosa che dici.`}]},
{id:'complemento',t:'Mi, ti, lo, gli',s:'chamo-me',b:[
{t:['Persona|Chi, che cosa|A chi','io|*me*|*me*','tu|*te*|*te*','lui, lei, Lei|*o*, *a*|*lhe*','noi|*nos*|*nos*','voi|*vos*|*vos*','loro|*os*, *as*|*lhes*']},
{h:'Dove si mette'},
'In Portogallo il pronome va dopo il verbo, unito da un trattino.',
{e:`Chamo-me Rita.|Mi chiamo Rita.
Dou-te o livro amanhã.|Ti do il libro domani.`},
'Passa davanti al verbo dopo una negazione, una parola interrogativa, *que* e avverbi come *já*, *também*, *ainda*, *só*.',
{e:`Não me chamo Rita.|Non mi chiamo Rita.
Como te chamas?|Come ti chiami?
Já o vi.|L’ho già visto.
Acho que me enganei.|Credo di essermi sbagliato.`},
{h:'O, a diventano lo, la oppure no, na'},
{t:['Il verbo finisce in|Che cosa succede|Esempio','r, s, z|cade la consonante e si aggiunge l|comer + o = *comê-lo*','m, ão, õe|si aggiunge n|compram + o = *compram-no*']},
{n:'In Brasile il pronome sta quasi sempre davanti: *Me chamo Rita*.'}]}]},

{g:'Verbi',l:[
{id:'ser-estar-ficar',t:'Ser, estar, ficar',s:'sou, estou, fico',b:[
'Dove l’italiano dice «essere» il portoghese sceglie tra tre verbi.',
{t:['Verbo|Si usa per|Esempio','*ser*|identità, origine, mestiere, ora, qualità stabili|*Sou de Turim.*','*estar*|stati del momento, posizione di persone e oggetti, meteo|*Estou cansado.*','*ficar*|posizione di edifici e luoghi; restare; diventare|*O banco fica ali.*']},
{c:['|ser|estar|ficar','eu|sou|estou|fico','tu|és|estás|ficas','ele, ela, você|é|está|fica','nós|somos|estamos|ficamos','eles, vocês|são|estão|ficam']},
{h:'Stessa frase, verbo diverso'},
{e:`A sopa é boa.|La zuppa è buona (in generale).
A sopa está boa.|Questa zuppa è buona (la sto mangiando).
Ele é nervoso.|È un tipo nervoso.
Ele está nervoso.|È nervoso adesso.
Fiquei triste.|Ci sono rimasto male.`}]},
{id:'presente',t:'Presente regolare',s:'falo, como, abro',b:[
'Tre gruppi di verbi: -ar, -er, -ir. Il «voi» (*vocês*) usa la stessa forma di «loro».',
{c:['|falar (parlare)|comer (mangiare)|abrir (aprire)','eu|falo|como|abro','tu|falas|comes|abres','ele, ela, você|fala|come|abre','nós|falamos|comemos|abrimos','eles, vocês|falam|comem|abrem']},
{h:'Verbi che vogliono «de»'},
{e:`Gosto de música.|Mi piace la musica.
Preciso de ajuda.|Ho bisogno di aiuto.
Lembras-te de mim?|Ti ricordi di me?`},
{h:'Cambio di vocale in alcuni -ir'},
'La vocale cambia solo con «io»: *dormir, durmo*; *sentir, sinto*; *preferir, prefiro*; *servir, sirvo*.',
{n:'*Gostar* funziona al contrario di «piacere»: il soggetto è la persona. *Gosto de Lisboa* vuol dire, alla lettera, «io gradisco Lisbona».'}]},
{id:'presente-irregolare',t:'Presente irregolare',s:'tenho, vou, faço',b:[
{c:['|eu|tu|ele|nós|eles','ter (avere)|tenho|tens|tem|temos|têm','ir (andare)|vou|vais|vai|vamos|vão','vir (venire)|venho|vens|vem|vimos|vêm','fazer (fare)|faço|fazes|faz|fazemos|fazem','dizer (dire)|digo|dizes|diz|dizemos|dizem','trazer (portare)|trago|trazes|traz|trazemos|trazem','poder (potere)|posso|podes|pode|podemos|podem','querer (volere)|quero|queres|quer|queremos|querem','saber (sapere)|sei|sabes|sabe|sabemos|sabem','ver (vedere)|vejo|vês|vê|vemos|veem','ler (leggere)|leio|lês|lê|lemos|leem','dar (dare)|dou|dás|dá|damos|dão','pôr (mettere)|ponho|pões|põe|pomos|põem','ouvir (sentire)|ouço|ouves|ouve|ouvimos|ouvem','pedir (chiedere)|peço|pedes|pede|pedimos|pedem']},
{e:`Não sei.|Non lo so.
Queres vir?|Vuoi venire?
Vejo mal ao longe.|Vedo male da lontano.`},
{n:'*Pedir* è chiedere per ottenere (*pedir um café*), *perguntar* è chiedere per sapere (*perguntar as horas*).'}]},
{id:'ter-haver',t:'Ter e haver',s:'há, tenho de',b:[
{h:'C’è, ci sono: há'},
'*Há* vale sia per il singolare sia per il plurale. Al passato: *havia* (c’era) e *houve* (ci fu).',
{e:`Há um problema.|C’è un problema.
Há muitas pessoas.|C’è molta gente.
Cheguei há dois dias.|Sono arrivato due giorni fa.
Moro aqui há dois anos.|Abito qui da due anni.`},
{h:'Dovere: ter de'},
{e:`Tenho de ir.|Devo andare.
Não tens de pagar.|Non devi pagare (non serve).
Não deves fumar.|Non dovresti fumare.`},
{h:'Avevo fatto: tinha + participio'},
'Il participio è la forma «parlato, mangiato»: *falado*, *comido*, *aberto*. L’ausiliare è sempre *ter*, mai «essere», e il participio non concorda.',
{e:`Já tinha saído.|Ero già uscito.
Elas tinham chegado.|Loro erano arrivate.`},
{t:['Verbo|Participio irregolare|Significato','fazer|*feito*|fatto','dizer|*dito*|detto','ver|*visto*|visto','escrever|*escrito*|scritto','abrir|*aberto*|aperto','pôr|*posto*|messo','vir|*vindo*|venuto','pagar|*pago*|pagato']},
{n:'In Brasile nel parlato «c’è» si dice *tem*: *Tem um problema*.'}]},
{id:'verbo-verbo',t:'Verbo + verbo',s:'estou a ler',b:[
'Alcuni verbi, davanti a un infinito, danno una sfumatura di tempo: azione in corso, appena finita, abituale.',
{t:['Struttura|Significato|Esempio','estar a + infinito|sto facendo|*Estou a ler.*','andar a + infinito|in questo periodo faccio|*Ando a estudar português.*','começar a + infinito|comincio a|*Começou a chover.*','continuar a + infinito|continuo a|*Continua a falar.*','acabar de + infinito|ho appena|*Acabei de chegar.*','voltar a + infinito|faccio di nuovo|*Voltou a ligar.*','deixar de + infinito|smetto di|*Deixei de fumar.*','costumar + infinito|sono solito|*Costumo jantar cedo.*','ir + infinito|sto per, farò|*Vou sair.*']},
{n:'In Brasile l’azione in corso si fa con il gerundio, come in italiano: *Estou lendo*.'}]},
{id:'passato',t:'Passato: ho fatto',s:'falei, comi, fui',b:[
'Il «pretérito perfeito» vale sia per «ho parlato» sia per «parlai»: un solo tempo, una sola parola, nessun ausiliare.',
{c:['|falar|comer|abrir','eu|falei|comi|abri','tu|falaste|comeste|abriste','ele, ela, você|falou|comeu|abriu','nós|falámos|comemos|abrimos','eles, vocês|falaram|comeram|abriram']},
{h:'Irregolari'},
{c:['|eu|tu|ele|nós|eles','ser, ir|fui|foste|foi|fomos|foram','ter|tive|tiveste|teve|tivemos|tiveram','estar|estive|estiveste|esteve|estivemos|estiveram','fazer|fiz|fizeste|fez|fizemos|fizeram','dizer|disse|disseste|disse|dissemos|disseram','poder|pude|pudeste|pôde|pudemos|puderam','querer|quis|quiseste|quis|quisemos|quiseram','saber|soube|soubeste|soube|soubemos|souberam','trazer|trouxe|trouxeste|trouxe|trouxemos|trouxeram','vir|vim|vieste|veio|viemos|vieram','ver|vi|viste|viu|vimos|viram','dar|dei|deste|deu|demos|deram','pôr|pus|puseste|pôs|pusemos|puseram']},
{e:`Ontem fui ao cinema.|Ieri sono andato al cinema.
Já comeste?|Hai già mangiato?
O filme foi ótimo.|Il film è stato ottimo.`},
{n:'*Tenho comido* non vuol dire «ho mangiato»: indica qualcosa che si ripete da un po’. *Tenho comido fora* è «ultimamente mangio fuori».'}]},
{id:'imperfetto',t:'Imperfetto: facevo',s:'falava, comia, era',b:[
'Si usa come in italiano: abitudini, descrizioni, azioni in corso nel passato.',
{c:['|falar|comer|abrir','eu|falava|comia|abria','tu|falavas|comias|abrias','ele, ela, você|falava|comia|abria','nós|falávamos|comíamos|abríamos','eles, vocês|falavam|comiam|abriam']},
{h:'Gli unici quattro irregolari'},
{c:['|ser|ter|vir|pôr','eu|era|tinha|vinha|punha','tu|eras|tinhas|vinhas|punhas','ele, ela, você|era|tinha|vinha|punha','nós|éramos|tínhamos|vínhamos|púnhamos','eles, vocês|eram|tinham|vinham|punham']},
{e:`Quando era pequeno, vivia no campo.|Da piccolo vivevo in campagna.
Estava a dormir quando ligaste.|Stavo dormendo quando hai chiamato.`},
{h:'Al posto di «vorrei»'},
'In Portogallo l’imperfetto è la forma normale per chiedere con garbo o esprimere un desiderio.',
{e:`Queria um café, por favor.|Vorrei un caffè, per favore.
Gostava de visitar os Açores.|Mi piacerebbe visitare le Azzorre.
Podia ajudar-me?|Potrebbe aiutarmi?`}]},
{id:'futuro',t:'Futuro e condizionale',s:'vou falar, falarei',b:[
'Nel parlato il futuro si fa con *ir* al presente + infinito, oppure con il semplice presente.',
{e:`Vou viajar amanhã.|Domani parto.
Vamos ver.|Vedremo.
Amanhã trabalho.|Domani lavoro.`},
{h:'Forme semplici'},
'Si aggiungono all’infinito intero, uguali per tutti i verbi. Il futuro semplice è formale, oppure esprime un dubbio.',
{c:['|futuro|condizionale','eu|falarei|falaria','tu|falarás|falarias','ele, ela, você|falará|falaria','nós|falaremos|falaríamos','eles, vocês|falarão|falariam']},
{t:['Unici irregolari|Futuro|Condizionale','fazer|*farei*|*faria*','dizer|*direi*|*diria*','trazer|*trarei*|*traria*']},
{e:`Será verdade?|Sarà vero?
Eu não faria isso.|Io non lo farei.`}]},
{id:'imperativo',t:'Imperativo',s:'fala! não fales!',b:[
{c:['|tu|tu, negativo|Lei|voi','falar|fala|não fales|fale|falem','comer|come|não comas|coma|comam','abrir|abre|não abras|abra|abram','ir|vai|não vás|vá|vão','vir|vem|não venhas|venha|venham','fazer|faz|não faças|faça|façam','dizer|diz|não digas|diga|digam','pôr|põe|não ponhas|ponha|ponham','ser|sê|não sejas|seja|sejam']},
{e:`Espera aí!|Aspetta!
Diga?|Mi dica? Pronto?
Não te esqueças.|Non dimenticarti.
Vamos embora!|Andiamo via!`},
{n:'Al negativo l’italiano usa l’infinito («non parlare»), il portoghese no: *Não fales*.'}]},
{id:'congiuntivo',t:'Congiuntivo presente',s:'que eu fale',b:[
'È il «che io parli» italiano. Si parte dalla prima persona del presente, si toglie la -o e si scambiano le vocali: -ar prende e, -er e -ir prendono a. Così *tenho* dà *tenha*, *faço* dà *faça*.',
{c:['|falar|comer|ter','eu|fale|coma|tenha','tu|fales|comas|tenhas','ele, ela, você|fale|coma|tenha','nós|falemos|comamos|tenhamos','eles, vocês|falem|comam|tenham']},
{t:['Irregolari|Forma','ser|*seja*','estar|*esteja*','ir|*vá*','saber|*saiba*','querer|*queira*','dar|*dê*','haver|*haja*']},
{h:'Quando serve'},
{e:`Quero que venhas.|Voglio che tu venga.
Espero que esteja tudo bem.|Spero che vada tutto bene.
Talvez chova.|Forse piove.
É preciso que saibas isto.|Bisogna che tu lo sappia.
Embora seja caro, vale a pena.|Anche se è caro, ne vale la pena.`},
{n:'Dopo *acho que* e *penso que* ci vuole l’indicativo: *Acho que ele tem razão*, «penso che abbia ragione». Il congiuntivo torna se neghi: *Não acho que ele tenha razão*.'}]},
{id:'congiuntivo-futuro',t:'Congiuntivo passato e futuro',s:'se eu tiver',b:[
'Il congiuntivo futuro non esiste in italiano: si usa dopo «se», «quando» e «appena» per cose che possono ancora succedere.',
{t:['Frase|Significato|Tempo','*Se tiver tempo, vou contigo.*|Se ho tempo, vengo con te|futuro: è possibile','*Se tivesse tempo, ia contigo.*|Se avessi tempo, verrei con te|imperfetto: è un’ipotesi']},
{h:'Come si formano'},
'Si prende «loro» al passato e si toglie -ram: *fizeram* dà *fize-*. Da lì *fizesse* e *fizer*.',
{c:['|imperfetto|futuro','eu|falasse|falar','tu|falasses|falares','ele, ela, você|falasse|falar','nós|falássemos|falarmos','eles, vocês|falassem|falarem']},
{c:['Prima persona|imperfetto|futuro','ser, ir|fosse|for','ter|tivesse|tiver','estar|estivesse|estiver','fazer|fizesse|fizer','poder|pudesse|puder','querer|quisesse|quiser','vir|viesse|vier','ver|visse|vir']},
{e:`Quando chegares, liga-me.|Quando arrivi, chiamami.
Se quiseres, podemos ir.|Se vuoi, possiamo andare.
Assim que puder, respondo.|Appena posso, rispondo.
Seja como for.|Comunque sia.`}]},
{id:'infinito-personale',t:'Infinito personale',s:'para irmos',b:[
'È un infinito che dice chi compie l’azione. In italiano non c’è: dove noi usiamo «che» + congiuntivo, il portoghese spesso aggiunge una desinenza all’infinito.',
{c:['|falar|ser|ir','eu|falar|ser|ir','tu|falares|seres|ires','ele, ela, você|falar|ser|ir','nós|falarmos|sermos|irmos','eles, vocês|falarem|serem|irem']},
'Si usa soprattutto dopo una preposizione e dopo espressioni come *é melhor*, *é importante*, *é normal*. È regolare per tutti i verbi.',
{e:`É melhor irmos embora.|È meglio che andiamo via.
Trouxe isto para vocês verem.|Ho portato questo perché lo vediate.
Depois de chegarmos, jantamos.|Dopo che siamo arrivati, ceniamo.
É normal teres dúvidas.|È normale che tu abbia dubbi.`},
{n:'Nei verbi regolari è identico al congiuntivo futuro. Si distinguono negli irregolari: *para fazermos* (infinito), *se fizermos* (congiuntivo futuro).'}]}]},

{g:'Frasi e parole',l:[
{id:'domande',t:'Domande e negazioni',s:'onde é que moras?',b:[
{t:['Parola|Significato|Esempio','*quem*|chi|*Quem é?*','*o que*|che cosa|*O que é isto?*','*qual*, *quais*|quale, quali|*Qual preferes?*','*onde*|dove|*Onde estás?*','*quando*|quando|*Quando chegas?*','*como*|come|*Como estás?*','*quanto*, *quantos*|quanto, quanti|*Quanto custa?*','*porque*|perché, nella domanda|*Porque não vens?*','*porquê*|perché, da solo|*Porquê?*']},
{h:'É que'},
'Nel parlato si infila *é que* dopo la parola interrogativa. Non cambia il significato.',
{e:`Onde é que moras?|Dove abiti?
O que é que queres?|Che cosa vuoi?`},
{h:'Rispondere con il verbo'},
'Al posto di «sì» si ripete il verbo della domanda.',
{e:`Queres café? Quero.|Vuoi un caffè? Sì.
Já acabaste? Já.|Hai già finito? Sì.
Tens frio? Não, não tenho.|Hai freddo? No.`},
{h:'Negare'},
{e:`Não vi ninguém.|Non ho visto nessuno.
Nunca fui a Faro.|Non sono mai stato a Faro.
Já não moro aqui.|Non abito più qui.
Ainda não sei.|Non lo so ancora.
Não quero nem um nem outro.|Non voglio né l’uno né l’altro.`},
{n:'*Pois* si sente di continuo in Portogallo: detto da solo vuol dire «eh già, infatti».'}]},
{id:'collegare',t:'Collegare le frasi',s:'mas, porque, embora',b:[
{t:['Per|Portoghese|Italiano','aggiungere|*também*, *além disso*|anche, inoltre','opporre|*mas*, *no entanto*|ma, tuttavia','concedere|*embora*, *apesar de*|sebbene, nonostante','spiegare|*porque*, *como*|perché, siccome','concludere|*por isso*, *portanto*|perciò, quindi','dire quando|*enquanto*, *assim que*, *até*|mentre, appena, fino a','porre condizioni|*se*, *caso*, *a não ser que*|se, nel caso, a meno che','precisare|*ou seja*, *por exemplo*|cioè, per esempio','riprendere|*então*, *aliás*, *afinal*|allora, anzi, alla fine']},
{e:`Está a chover, por isso fico em casa.|Piove, perciò resto a casa.
Como era tarde, fomos de táxi.|Siccome era tardi, siamo andati in taxi.
Apesar da chuva, saímos.|Nonostante la pioggia, siamo usciti.
Afinal não vou.|Alla fine non vado.`}]},
{id:'falsi-amici',t:'Falsi amici',s:'esquisito',b:[
'Parole che somigliano all’italiano ma vogliono dire altro.',
{t:['Portoghese|Sembra|Significa','*acordar*|accordare|svegliare, svegliarsi','*autista*|autista|autistico','*birra*|birra|capriccio','*bravo*|bravo|arrabbiato; mosso (mare)','*burro*|burro|asino','*caldo*|caldo|brodo','*cantina*|cantina|mensa','*cara*|cara|faccia','*cena*|cena|scena','*constipado*|costipato|raffreddato','*escritório*|scrittoio|ufficio','*esquisito*|squisito|strano','*firma*|firma|ditta','*gamba*|gamba|gambero','*guardar*|guardare|conservare, salvare','*loja*|loggia|negozio','*mala*|mala|valigia','*motorista*|motorista|autista','*pasta*|pasta|cartella','*presunto*|presunto|prosciutto crudo','*procurar*|procurare|cercare','*roxo*|rosso|viola','*salsa*|salsa|prezzemolo','*sono*|sono|sonno','*subir*|subire|salire','*tasca*|tasca|osteria','*testa*|testa|fronte','*tirar*|tirare|togliere; scattare (foto)','*topo*|topo|cima']}]},
{id:'portogallo-brasile',t:'Portogallo e Brasile',s:'comboio, trem',b:[
'Quest’app segue il portoghese del Portogallo; nel vocabolario trovi la parola brasiliana quando cambia. Le differenze principali:',
{t:['|Portogallo|Brasile','azione in corso|*Estou a ler.*|*Estou lendo.*','pronome|*Chamo-me Rita.*|*Me chamo Rita.*','dare del tu|*tu*|*você*, nella maggior parte del paese','«c’è» parlato|*há*|*tem*','possessivo|*o meu carro*|*meu carro* o *o meu carro*','vocali senza accento|quasi mute|ben pronunciate','di, ti|come in italiano|quasi «gi», «ci»','s finale|sc di «scena»|s di «sole» in molte zone','ortografia|*facto*, *receção*, *económico*|*fato*, *recepção*, *econômico*']}]}]}
];
