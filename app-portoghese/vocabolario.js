// Una zona = id, nome italiano (n), nome portoghese (p), testo (v).
// Nel testo: "# Gruppo" e "portoghese|italiano|nota facoltativa".
// Per aggiungere una zona basta aggiungere un oggetto qui e la sua icona in icone.js.
const ZONE = [
{id:'saluti',n:'Saluti',p:'as saudações',v:`
# Incontrarsi
olá|ciao
bom dia|buongiorno|fino all'ora di pranzo
boa tarde|buon pomeriggio|da pranzo al tramonto
boa noite|buonasera, buonanotte
tudo bem?|tutto bene?
prazer|piacere (di conoscerti)
# Cortesia
por favor|per favore
se faz favor|per favore|tipico del Portogallo
obrigado|grazie|se parla un uomo
obrigada|grazie|se parla una donna
de nada|prego, di niente
desculpe|mi scusi
desculpa|scusa
com licença|permesso
# Congedarsi
adeus|arrivederci, addio
até logo|a più tardi
até já|a tra poco
até amanhã|a domani
tchau|ciao|solo quando si va via
# Parole essenziali
sim|sì
não|no, non
talvez|forse
claro|certo
está bem|va bene`},

{id:'numeri',n:'Numeri',p:'os números',v:`
# Da 0 a 10
zero|zero
um, uma|uno, una
dois, duas|due|ha anche il femminile: duas casas
três|tre
quatro|quattro
cinco|cinque
seis|sei
sete|sette
oito|otto
nove|nove
dez|dieci
# Da 11 a 20
onze|undici
doze|dodici
treze|tredici
catorze|quattordici
quinze|quindici
dezasseis|sedici|Brasile: dezesseis
dezassete|diciassette|Brasile: dezessete
dezoito|diciotto
dezanove|diciannove|Brasile: dezenove
vinte|venti
# Decine e oltre
vinte e um|ventuno
trinta|trenta
quarenta|quaranta
cinquenta|cinquanta
sessenta|sessanta
setenta|settanta
oitenta|ottanta
noventa|novanta
cem|cento|solo per 100 esatto
cento e um|centouno
duzentos|duecento|femminile: duzentas
quinhentos|cinquecento
mil|mille
um milhão|un milione
# Ordine
primeiro|primo
segundo|secondo
terceiro|terzo
quarto|quarto
quinto|quinto
último|ultimo
# Quantità
a metade|la metà
o dobro|il doppio
meio quilo|mezzo chilo
uma dúzia|una dozzina
muito|molto
pouco|poco
mais|più
menos|meno`},

{id:'tempo',n:'Tempo',p:'o tempo',v:`
# Giorni
segunda-feira|lunedì|a voce spesso solo «segunda»
terça-feira|martedì
quarta-feira|mercoledì
quinta-feira|giovedì
sexta-feira|venerdì
sábado|sabato
domingo|domenica
# Mesi
janeiro|gennaio
fevereiro|febbraio
março|marzo
abril|aprile
maio|maggio
junho|giugno
julho|luglio
agosto|agosto
setembro|settembre
outubro|ottobre
novembro|novembre
dezembro|dicembre
# Momenti
hoje|oggi
ontem|ieri
amanhã|domani
agora|adesso
cedo|presto
tarde|tardi
a manhã|la mattina
a tarde|il pomeriggio
a noite|la sera, la notte
a semana|la settimana
o fim de semana|il fine settimana
o mês|il mese
o ano|l'anno
a hora|l'ora
# Stagioni
a primavera|la primavera
o verão|l'estate
o outono|l'autunno
o inverno|l'inverno
# Meteo
o sol|il sole
a chuva|la pioggia
o vento|il vento
a nuvem|la nuvola
a trovoada|il temporale
o nevoeiro|la nebbia
o calor|il caldo
o frio|il freddo`},

{id:'famiglia',n:'Famiglia',p:'a família',v:`
# Parenti stretti
a mãe|la madre
o pai|il padre
os pais|i genitori
o irmão|il fratello
a irmã|la sorella
o filho|il figlio
a filha|la figlia
o marido|il marito
a mulher|la moglie, la donna
# Altri parenti
o avô|il nonno|ô chiusa
a avó|la nonna|ó aperta
o neto|il nipote (di nonni)
o sobrinho|il nipote (di zii)
o tio|lo zio
a tia|la zia
o primo|il cugino
a prima|la cugina
o sogro|il suocero
a sogra|la suocera
o cunhado|il cognato
o genro|il genero
a nora|la nuora
# Persone
o homem|l'uomo
a criança|il bambino, la bambina|sempre femminile
o bebé|il neonato|Brasile: o bebê
o rapaz|il ragazzo
a rapariga|la ragazza|in Brasile è offensivo: lì si dice «moça»
o amigo|l'amico
a amiga|l'amica
o namorado|il fidanzato
a namorada|la fidanzata
o vizinho|il vicino di casa
# Tappe
nascer|nascere
crescer|crescere
casar|sposarsi
o casamento|il matrimonio
o aniversário|il compleanno`},

{id:'casa',n:'Casa',p:'a casa',v:`
# Stanze
o apartamento|l'appartamento
o quarto|la camera da letto
a sala|il soggiorno
a cozinha|la cucina
a casa de banho|il bagno|Brasile: o banheiro
o corredor|il corridoio
a varanda|il balcone
o sótão|la soffitta
a cave|la cantina, il seminterrato
o jardim|il giardino
# Parti della casa
a porta|la porta
a janela|la finestra
a parede|la parete
o chão|il pavimento
o teto|il soffitto
o telhado|il tetto
as escadas|le scale
a chave|la chiave
# Mobili
a cama|il letto
a mesa|il tavolo
a cadeira|la sedia
o armário|l'armadio
a estante|la libreria (mobile)
o sofá|il divano
o tapete|il tappeto
o espelho|lo specchio
o candeeiro|la lampada
# Cucina e bagno
o frigorífico|il frigorifero|Brasile: a geladeira
o fogão|i fornelli
o forno|il forno
a máquina de lavar|la lavatrice
o prato|il piatto
o copo|il bicchiere
a chávena|la tazza|Brasile: a xícara
o garfo|la forchetta
a faca|il coltello
a colher|il cucchiaio
a panela|la pentola
o duche|la doccia|Brasile: o chuveiro
a toalha|l'asciugamano, la tovaglia
o sabonete|il sapone
# Faccende
limpar|pulire
lavar a loiça|lavare i piatti|Brasile: lavar a louça
varrer|spazzare
aspirar|passare l'aspirapolvere
passar a ferro|stirare
arrumar|mettere in ordine
o lixo|la spazzatura`},

{id:'lavoro',n:'Lavoro',p:'o trabalho',v:`
# In ufficio
o emprego|l'impiego, il posto di lavoro
a empresa|l'azienda
o escritório|l'ufficio
a fábrica|la fabbrica
a reunião|la riunione
a secretária|la scrivania|anche «segretaria»
o relatório|la relazione, il report
o projeto|il progetto
a tarefa|il compito, l'attività
o prazo|la scadenza
# Persone e mestieri
o chefe|il capo
o colega|il collega
o cliente|il cliente
o engenheiro|l'ingegnere
o professor|l'insegnante
o médico|il medico
o advogado|l'avvocato
o cozinheiro|il cuoco
o empregado de mesa|il cameriere|Brasile: o garçom
o polícia|il poliziotto
o reformado|il pensionato|Brasile: o aposentado
# Contratto
o contrato|il contratto
o salário|lo stipendio
o horário|l'orario
as férias|le ferie
o estágio|il tirocinio
a entrevista|il colloquio, l'intervista
o currículo|il curriculum
os impostos|le tasse
a reforma|la pensione|Brasile: a aposentadoria
# Azioni
trabalhar|lavorare
contratar|assumere
despedir|licenziare
demitir-se|dimettersi
marcar|fissare (un appuntamento)
enviar|inviare
assinar|firmare
ganhar|guadagnare, vincere`},

{id:'citta',n:'Città',p:'a cidade',v:`
# Luoghi
o centro|il centro
a rua|la via, la strada
a avenida|il viale
a praça|la piazza
o bairro|il quartiere
a ponte|il ponte|femminile
o parque|il parco
a igreja|la chiesa
o museu|il museo
a biblioteca|la biblioteca
a livraria|la libreria (negozio)
a loja|il negozio
a padaria|la panetteria
os correios|le poste
o banco|la banca
o hospital|l'ospedale
a escola|la scuola
a câmara municipal|il municipio|Brasile: a prefeitura
a esquadra|il commissariato|Brasile: a delegacia
# Muoversi
o carro|l'auto
a bicicleta|la bicicletta
o autocarro|l'autobus|Brasile: o ônibus
o elétrico|il tram|Brasile: o bonde
o metro|la metropolitana|Brasile: o metrô
a paragem|la fermata|Brasile: o ponto
o bilhete|il biglietto
o semáforo|il semaforo
a passadeira|le strisce pedonali|Brasile: a faixa de pedestres
o passeio|il marciapiede|Brasile: a calçada
o trânsito|il traffico
o estacionamento|il parcheggio
# Indicazioni
à direita|a destra
à esquerda|a sinistra
em frente|dritto; di fronte
perto|vicino
longe|lontano
ao lado de|accanto a
a esquina|l'angolo della strada
virar|girare
atravessar|attraversare`},

{id:'viaggio',n:'Viaggio',p:'a viagem',v:`
# Aeroporto
o aeroporto|l'aeroporto
o avião|l'aereo
o voo|il volo
o cartão de embarque|la carta d'imbarco
a porta de embarque|il gate
a mala|la valigia
a bagagem de mão|il bagaglio a mano
a alfândega|la dogana
a partida|la partenza
a chegada|l'arrivo
o atraso|il ritardo
descolar|decollare|Brasile: decolar
aterrar|atterrare|Brasile: pousar
# Treno
o comboio|il treno|Brasile: o trem
a estação|la stazione
o cais|la banchina
a linha|il binario, la linea
a carruagem|la carrozza|Brasile: o vagão
o lugar|il posto
o bilhete de ida e volta|il biglietto di andata e ritorno
o revisor|il controllore
# Alloggio
o hotel|l'hotel
a reserva|la prenotazione
o quarto individual|la camera singola
o quarto duplo|la camera doppia
a receção|la reception|Brasile: a recepção
o elevador|l'ascensore
o andar|il piano
# Documenti
o passaporte|il passaporto
o cartão de cidadão|la carta d'identità
a carta de condução|la patente|Brasile: a carteira de motorista
o seguro|l'assicurazione
o mapa|la mappa
# Azioni
viajar|viaggiare
reservar|prenotare
partir|partire
chegar|arrivare
fazer a mala|fare la valigia`},

{id:'ristorante',n:'Ristorante',p:'o restaurante',v:`
# Pasti
o pequeno-almoço|la colazione|Brasile: o café da manhã
o almoço|il pranzo
o lanche|la merenda
o jantar|la cena
# A tavola
a ementa|il menù|Brasile: o cardápio
a entrada|l'antipasto
o prato principal|il piatto principale
a sobremesa|il dolce
o guardanapo|il tovagliolo
a conta|il conto
a gorjeta|la mancia
# Bevande
a água sem gás|l'acqua naturale
a água com gás|l'acqua frizzante
o vinho tinto|il vino rosso
o vinho branco|il vino bianco
o vinho verde|il vinho verde|vino giovane e leggero del nord del Portogallo
a cerveja|la birra
a imperial|la birra piccola alla spina|a Porto: o fino
o sumo|il succo|Brasile: o suco
o café|il caffè|a Lisbona anche «a bica»
o galão|il latte macchiato|servito nel bicchiere
o chá|il tè
# Piatti
a sopa|la zuppa
o bacalhau|il baccalà
as sardinhas assadas|le sardine alla griglia
o bife|la bistecca
o frango assado|il pollo arrosto
o arroz|il riso
as batatas fritas|le patatine fritte
a salada|l'insalata
o pastel de nata|il pasticcino di sfoglia alla crema
o gelado|il gelato|Brasile: o sorvete
# Sapori e cotture
doce|dolce
salgado|salato
picante|piccante
amargo|amaro
grelhado|alla griglia
cozido|bollito
frito|fritto
mal passado|al sangue
bem passado|ben cotto`},

{id:'mercato',n:'Mercato',p:'o mercado',v:`
# Frutta
a maçã|la mela
a pera|la pera
a laranja|l'arancia
o limão|il limone
a banana|la banana
o morango|la fragola
a uva|l'uva
o pêssego|la pesca
a cereja|la ciliegia
a melancia|l'anguria
o ananás|l'ananas|Brasile: o abacaxi
# Verdura
os legumes|le verdure
o tomate|il pomodoro
a cebola|la cipolla
o alho|l'aglio
a batata|la patata
a cenoura|la carota
a alface|la lattuga
o pepino|il cetriolo
o pimento|il peperone|Brasile: o pimentão
a couve|il cavolo
a salsa|il prezzemolo
o feijão|i fagioli
# Carne e pesce
o frango|il pollo
a carne de vaca|il manzo
a carne de porco|il maiale
o borrego|l'agnello
o presunto|il prosciutto crudo
o fiambre|il prosciutto cotto|Brasile: o presunto
o peixe|il pesce
o atum|il tonno
o polvo|il polpo
a lula|il calamaro
o camarão|il gambero
# Dispensa
o pão|il pane
o leite|il latte
o queijo|il formaggio
a manteiga|il burro
os ovos|le uova
a massa|la pasta|Brasile: o macarrão
a farinha|la farina
o azeite|l'olio d'oliva
o óleo|l'olio di semi
o vinagre|l'aceto
o sal|il sale
o açúcar|lo zucchero
# Alla cassa
a caixa|la cassa
o saco|la busta
o talão|lo scontrino
o troco|il resto
o desconto|lo sconto
barato|economico
caro|caro`},

{id:'mare',n:'Mare',p:'o mar',v:`
# Paesaggio
a praia|la spiaggia
a onda|l'onda
a areia|la sabbia
a maré|la marea
a costa|la costa
a falésia|la scogliera
a rocha|lo scoglio, la roccia
a ilha|l'isola
o porto|il porto
o farol|il faro
# In spiaggia
o guarda-sol|l'ombrellone
a sombra|l'ombra
a toalha de praia|il telo mare
o protetor solar|la crema solare
os óculos de sol|gli occhiali da sole
o fato de banho|il costume da bagno|Brasile: a roupa de banho
os chinelos|le infradito, le ciabatte
o nadador-salvador|il bagnino|Brasile: o salva-vidas
# In acqua
nadar|nuotare
mergulhar|tuffarsi, immergersi
flutuar|galleggiare
o barco|la barca
a vela|la vela
a prancha|la tavola da surf
a corrente|la corrente
a boia|la boa, il salvagente
o pescador|il pescatore
# Creature
a gaivota|il gabbiano
a concha|la conchiglia
o caranguejo|il granchio
a alforreca|la medusa|Brasile: a água-viva
o golfinho|il delfino
a baleia|la balena
as algas|le alghe`},

{id:'montagna',n:'Montagna',p:'a montanha',v:`
# Paesaggio
a serra|la catena montuosa
o cume|la cima
a encosta|il versante
o vale|la valle|maschile
a floresta|la foresta
o bosque|il bosco
o prado|il prato
o rio|il fiume
o ribeiro|il ruscello
o lago|il lago
a cascata|la cascata|Brasile: a cachoeira
a gruta|la grotta
a neve|la neve
o gelo|il ghiaccio
# Escursione
a caminhada|la camminata, l'escursione
o trilho|il sentiero|Brasile: a trilha
o abrigo|il rifugio
a mochila|lo zaino
as botas|gli scarponi, gli stivali
o cantil|la borraccia
a bússola|la bussola
a lanterna|la torcia
a corda|la corda
a tenda|la tenda|Brasile: a barraca
o saco-cama|il sacco a pelo
a fogueira|il falò
# Natura
a árvore|l'albero|femminile
o pinheiro|il pino
o carvalho|la quercia
a folha|la foglia
a flor|il fiore|femminile
a pedra|la pietra
o cogumelo|il fungo
a águia|l'aquila
# Azioni
subir|salire
descer|scendere
caminhar|camminare
escalar|arrampicare
acampar|campeggiare
esquiar|sciare
descansar|riposare`},

{id:'corpo',n:'Corpo',p:'o corpo',v:`
# Testa
a cabeça|la testa
a cara|la faccia
o cabelo|i capelli|al singolare
o olho|l'occhio
a orelha|l'orecchio
o nariz|il naso
a boca|la bocca
o dente|il dente
a língua|la lingua
o pescoço|il collo
# Corpo
o ombro|la spalla
o braço|il braccio
o cotovelo|il gomito
a mão|la mano
o dedo|il dito
o peito|il petto
as costas|la schiena|al plurale
a barriga|la pancia
a perna|la gamba
o joelho|il ginocchio
o pé|il piede
a pele|la pelle
o coração|il cuore
o osso|l'osso
# Malanni
a doença|la malattia
a dor|il dolore|femminile
a febre|la febbre
a tosse|la tosse
a constipação|il raffreddore|Brasile: o resfriado
a gripe|l'influenza
a ferida|la ferita
a alergia|l'allergia
# Cure
a saúde|la salute
a consulta|la visita medica
a receita|la ricetta
o comprimido|la compressa
o penso|il cerotto|Brasile: o curativo
a farmácia|la farmacia
as urgências|il pronto soccorso
a ambulância|l'ambulanza`},

{id:'vestiti',n:'Vestiti',p:'a roupa',v:`
# Capi
a camisa|la camicia
a t-shirt|la maglietta|Brasile: a camiseta
a camisola|il maglione|in Brasile è la camicia da notte
as calças|i pantaloni
as calças de ganga|i jeans|Brasile: a calça jeans
os calções|i pantaloncini
a saia|la gonna
o vestido|il vestito da donna
o fato|il completo|Brasile: o terno
o casaco|la giacca, il cappotto
as cuecas|le mutande
as meias|le calze
o pijama|il pigiama
# Scarpe e accessori
os sapatos|le scarpe
os ténis|le scarpe da ginnastica|a Porto: as sapatilhas
o chapéu|il cappello
o cachecol|la sciarpa
as luvas|i guanti
o cinto|la cintura
a gravata|la cravatta
os óculos|gli occhiali
o relógio|l'orologio
a carteira|il portafoglio
o guarda-chuva|l'ombrello
# Colori
branco|bianco
preto|nero
cinzento|grigio|Brasile: cinza
vermelho|rosso
azul|blu
verde|verde
amarelo|giallo
cor de laranja|arancione
cor-de-rosa|rosa
roxo|viola
castanho|marrone|Brasile: marrom
# Misure e materiali
o tamanho|la taglia
largo|largo
apertado|stretto
comprido|lungo
curto|corto
o algodão|il cotone
a lã|la lana
experimentar|provare`},

{id:'sport',n:'Sport',p:'o desporto',v:`
# Sport
o futebol|il calcio
o basquetebol|la pallacanestro|Brasile: o basquete
o ténis|il tennis|Brasile: o tênis
a natação|il nuoto
o ciclismo|il ciclismo
a corrida|la corsa
o ginásio|la palestra|Brasile: a academia
a dança|la danza
# Partita
o jogo|la partita, il gioco
a equipa|la squadra|Brasile: o time
o jogador|il giocatore
o guarda-redes|il portiere|Brasile: o goleiro
o defesa|il difensore
o médio|il centrocampista
o avançado|l'attaccante|Brasile: o atacante
o árbitro|l'arbitro
a bola|la palla
a baliza|la porta (nel calcio)
o golo|il gol|Brasile: o gol
o penálti|il rigore
o fora de jogo|il fuorigioco|Brasile: o impedimento
o adepto|il tifoso|Brasile: o torcedor
a vitória|la vittoria
a derrota|la sconfitta
o empate|il pareggio
# Svago
a música|la musica
a guitarra|la chitarra|Brasile: o violão
o livro|il libro
o cinema|il cinema
o concerto|il concerto
o jogo de tabuleiro|il gioco da tavolo
# Azioni
jogar|giocare|a uno sport o a un gioco
brincar|giocare, scherzare|dei bambini, o per scherzo
tocar|suonare|uno strumento
correr|correre
treinar|allenarsi
marcar|segnare
ganhar|vincere
perder|perdere`},

{id:'tecnologia',n:'Tecnologia',p:'a tecnologia',v:`
# Dispositivi
o telemóvel|il cellulare|Brasile: o celular
o computador|il computer
o portátil|il portatile|Brasile: o notebook
o ecrã|lo schermo|Brasile: a tela
o teclado|la tastiera
o rato|il mouse|Brasile: o mouse
o carregador|il caricabatterie
a bateria|la batteria
os auscultadores|le cuffie|Brasile: os fones de ouvido
a impressora|la stampante
o cabo|il cavo
a tomada|la presa di corrente
# Rete e file
a rede|la rete
a palavra-passe|la password|Brasile: a senha
o utilizador|l'utente|Brasile: o usuário
o ficheiro|il file|Brasile: o arquivo
a pasta|la cartella
a aplicação|l'app|Brasile: o aplicativo
a mensagem|il messaggio
a cópia de segurança|il backup
# Azioni
ligar|accendere, collegare, telefonare
desligar|spegnere, riagganciare
carregar|caricare, premere
descarregar|scaricare|Brasile: baixar
guardar|salvare|Brasile: salvar
apagar|cancellare
atualizar|aggiornare
partilhar|condividere|Brasile: compartilhar
imprimir|stampare
# Officina ed elettronica
a máquina|la macchina (macchinario)
o motor|il motore
o circuito|il circuito
o sensor|il sensore
o fio|il filo
a ferramenta|l'attrezzo
o parafuso|la vite
a chave de fendas|il cacciavite
a avaria|il guasto
consertar|riparare`},

{id:'animali',n:'Animali',p:'os animais',v:`
# In casa
o cão|il cane|Brasile: o cachorro
o gato|il gatto
o coelho|il coniglio
o pássaro|l'uccello
o papagaio|il pappagallo
a tartaruga|la tartaruga
# Fattoria
o cavalo|il cavallo
a vaca|la mucca
o porco|il maiale
a ovelha|la pecora
a cabra|la capra
o burro|l'asino
a galinha|la gallina
o galo|il gallo
o pato|l'anatra
# Selvatici
o lobo|il lupo
a raposa|la volpe
o urso|l'orso
o javali|il cinghiale
o veado|il cervo
o rato|il topo
o ouriço|il riccio
a coruja|la civetta, il gufo
o morcego|il pipistrello
a cobra|il serpente
o macaco|la scimmia
o leão|il leone
# Insetti e simili
a abelha|l'ape
a vespa|la vespa
a formiga|la formica
a borboleta|la farfalla
a mosca|la mosca
o mosquito|la zanzara
a aranha|il ragno
# Parti e versi
a pata|la zampa
a cauda|la coda
a asa|l'ala
o bico|il becco
o pelo|il pelo
a pena|la piuma
voar|volare
morder|mordere
miar|miagolare
ladrar|abbaiare|Brasile: latir`},

{id:'emozioni',n:'Emozioni',p:'as emoções',v:`
# Emozioni
a alegria|la gioia
a tristeza|la tristezza
o medo|la paura
a raiva|la rabbia
a surpresa|la sorpresa
o amor|l'amore
a vergonha|la vergogna
a inveja|l'invidia
o orgulho|l'orgoglio
a esperança|la speranza
a saudade|la nostalgia, la mancanza|di persone, luoghi o tempi lontani
# Come sto
feliz|felice
contente|contento
triste|triste
zangado|arrabbiato|Brasile: bravo
cansado|stanco
nervoso|nervoso
preocupado|preoccupato
assustado|spaventato
aborrecido|annoiato, noioso|in Brasile: seccato
apaixonado|innamorato
sozinho|solo, da solo
# Carattere
simpático|simpatico
engraçado|divertente
inteligente|intelligente
trabalhador|gran lavoratore
preguiçoso|pigro
teimoso|testardo
tímido|timido
generoso|generoso
sincero|sincero
mentiroso|bugiardo
esquisito|strano
# Azioni
rir|ridere
sorrir|sorridere
chorar|piangere
gritar|gridare
abraçar|abbracciare
beijar|baciare
gostar de|piacere, voler bene
odiar|odiare
acreditar|credere`}
];
