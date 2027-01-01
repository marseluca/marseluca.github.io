// Zone dei verbi: stesso formato di vocabolario.js, "infinito|italiano|nota facoltativa".
// La nota «eu ...» dà la prima persona del presente quando è irregolare.
// Un verbo già presente nel vocabolario con lo stesso significato condivide il conteggio delle volte.
const VERBI = [
{id:'v-essenziali',n:'Essenziali',p:'os essenciais',v:`
# Essere e avere
ser|essere|identità, origine, qualità stabili
estar|stare|stati del momento
ficar|restare, diventare
ter|avere|eu tenho
haver|esserci|si usa «há»: c'è, ci sono
existir|esistere
# Volere, potere, dovere
querer|volere|ele quer
poder|potere|eu posso
dever|dovere
precisar de|avere bisogno di
conseguir|riuscire a|eu consigo
saber|sapere|eu sei
tentar|provare a, tentare
# Fare e dare
fazer|fare|eu faço
dar|dare|eu dou
pôr|mettere|eu ponho
tirar|togliere
usar|usare
trazer|portare (qui)|eu trago
levar|portare (via)
deixar|lasciare
receber|ricevere
# Andare e venire
ir|andare|eu vou
vir|venire|eu venho
entrar|entrare
sair|uscire|eu saio
voltar|tornare
# Inizio e fine
começar|cominciare
continuar|continuare
acabar|finire
mudar|cambiare
acontecer|succedere
# Vedere e sentire
ver|vedere|eu vejo
olhar|guardare
ouvir|sentire (con le orecchie)|eu ouço`},

{id:'v-giorno',n:'Ogni giorno',p:'o dia a dia',v:`
# Mattina
acordar|svegliarsi
levantar-se|alzarsi
lavar-se|lavarsi
tomar banho|farsi la doccia, farsi il bagno
fazer a barba|farsi la barba
pentear-se|pettinarsi
vestir-se|vestirsi|eu visto-me
calçar-se|mettersi le scarpe
tomar o pequeno-almoço|fare colazione|Brasile: tomar café da manhã
despachar-se|sbrigarsi
sair de casa|uscire di casa|eu saio
# Giornata
trabalhar|lavorare
estudar|studiare
almoçar|pranzare
descansar|riposare
passear|passeggiare
treinar|allenarsi
ler|leggere|eu leio
ver televisão|guardare la televisione|eu vejo
ouvir música|ascoltare la musica|eu ouço
cantar|cantare
dançar|ballare
tocar|suonare|uno strumento
jogar|giocare|a uno sport o a un gioco
brincar|giocare, scherzare|dei bambini, o per scherzo
# Sera
voltar para casa|tornare a casa
jantar|cenare
despir-se|spogliarsi|eu dispo-me
deitar-se|andare a letto, sdraiarsi
adormecer|addormentarsi
dormir|dormire|eu durmo
sonhar|sognare`},

{id:'v-casa',n:'In casa',p:'em casa',v:`
# Abitare
morar|abitare
viver|vivere
alugar|affittare
mudar-se|trasferirsi
mobilar|arredare|Brasile: mobiliar
# Pulire e ordinare
limpar|pulire
lavar|lavare
varrer|spazzare
aspirar|passare l'aspirapolvere
esfregar|strofinare
secar|asciugare
estender a roupa|stendere i panni
passar a ferro|stirare
dobrar|piegare
arrumar|mettere in ordine
deitar fora|buttare via|Brasile: jogar fora
sujar|sporcare
# Porte, luci, oggetti
abrir|aprire
fechar|chiudere
trancar|chiudere a chiave
bater à porta|bussare
acender|accendere (luce, fuoco)
apagar|spegnere (luce, fuoco)
ligar|accendere (un apparecchio)
desligar|spegnere (un apparecchio)
pendurar|appendere
guardar|mettere via, conservare
esconder|nascondere
procurar|cercare
encontrar|trovare
partir|rompere|vuol dire anche «partire»
# Lavoretti
consertar|riparare
montar|montare
furar|forare
colar|incollare
pintar|dipingere, verniciare
plantar|piantare
regar|annaffiare`},

{id:'v-cucina',n:'In cucina',p:'na cozinha',v:`
# Preparare
cozinhar|cucinare
cortar|tagliare
descascar|sbucciare
picar|tritare
ralar|grattugiare
misturar|mescolare
juntar|aggiungere, unire
bater|sbattere
amassar|impastare
pesar|pesare
temperar|condire
encher|riempire
esvaziar|svuotare
# Cuocere
cozer|lessare, cuocere
ferver|bollire
fritar|friggere
assar|arrostire, cuocere al forno
grelhar|grigliare
aquecer|scaldare
arrefecer|raffreddare|Brasile: esfriar
queimar|bruciare
congelar|congelare
descongelar|scongelare
# A tavola
pôr a mesa|apparecchiare|eu ponho
levantar a mesa|sparecchiare
servir|servire|eu sirvo
comer|mangiare
beber|bere
provar|assaggiare
cheirar|annusare, odorare
mastigar|masticare
engolir|inghiottire|eu engulo
brindar|brindare`},

{id:'v-movimento',n:'Movimento',p:'o movimento',v:`
# Spostarsi
andar|camminare
correr|correre
saltar|saltare
passar|passare
atravessar|attraversare
seguir|seguire|eu sigo
perseguir|inseguire|eu persigo
fugir|scappare|eu fujo
nadar|nuotare
mergulhar|tuffarsi, immergersi
escalar|arrampicare
voar|volare
# Direzione
subir|salire|eu subo, tu sobes
descer|scendere
avançar|avanzare
recuar|indietreggiare
virar|girare
parar|fermarsi
aproximar-se|avvicinarsi
afastar-se|allontanarsi
# Posizione
sentar-se|sedersi
ajoelhar-se|inginocchiarsi
baixar-se|abbassarsi, chinarsi
encostar-se|appoggiarsi
mexer-se|muoversi
cair|cadere|eu caio
escorregar|scivolare
tropeçar|inciampare
# Con le mani
empurrar|spingere
puxar|tirare
levantar|sollevare, alzare
segurar|tenere, reggere
agarrar|afferrare
apanhar|raccogliere, prendere|Brasile: pegar
atirar|lanciare
largar|mollare
apertar|stringere
rodar|ruotare
abanar|scuotere`},

{id:'v-comunicare',n:'Comunicare',p:'comunicar',v:`
# Parlare
falar|parlare
dizer|dire|eu digo
contar|raccontare, contare
conversar|chiacchierare
gritar|gridare
sussurrar|sussurrare
calar-se|tacere, stare zitto
repetir|ripetere|eu repito
pronunciar|pronunciare
interromper|interrompere
# Domande e risposte
perguntar|chiedere (per sapere)
pedir|chiedere (per ottenere)|eu peço
responder|rispondere
explicar|spiegare
mostrar|mostrare
aconselhar|consigliare
sugerir|suggerire|eu sugiro
avisar|avvisare
convencer|convincere
# Rapporti
apresentar|presentare
cumprimentar|salutare
despedir-se|congedarsi|eu despeço-me
convidar|invitare
agradecer|ringraziare
pedir desculpa|chiedere scusa|eu peço
prometer|promettere
mentir|mentire|eu minto
discutir|discutere
queixar-se|lamentarsi
concordar|essere d'accordo
discordar|non essere d'accordo
aceitar|accettare
recusar|rifiutare
# Scrivere
escrever|scrivere
traduzir|tradurre
soletrar|fare lo spelling
telefonar|telefonare
significar|significare`},

{id:'v-pensare',n:'Pensare',p:'pensar',v:`
# Capire
pensar|pensare
achar|ritenere, trovare|per dare un'opinione
acreditar|credere
perceber|capire|Brasile: entender
compreender|comprendere
conhecer|conoscere|eu conheço
reconhecer|riconoscere|eu reconheço
descobrir|scoprire|eu descubro
reparar em|accorgersi di
parecer|sembrare
refletir|riflettere|eu reflito
concentrar-se|concentrarsi
# Imparare
aprender|imparare
ensinar|insegnare
praticar|esercitarsi
rever|ripassare, rivedere|eu revejo
corrigir|correggere|eu corrijo
enganar-se|sbagliarsi
calcular|calcolare
comparar|confrontare
# Memoria e fantasia
lembrar-se de|ricordarsi di
esquecer-se de|dimenticarsi di
decorar|imparare a memoria
imaginar|immaginare
inventar|inventare
adivinhar|indovinare
# Decidere
decidir|decidere
escolher|scegliere
preferir|preferire|eu prefiro
hesitar|esitare
duvidar|dubitare
esperar|aspettare, sperare
planear|pianificare|Brasile: planejar
resolver|risolvere
mudar de ideias|cambiare idea`},

{id:'v-sentimenti',n:'Sentimenti',p:'os sentimentos',v:`
# Affetto
amar|amare
gostar de|piacere, voler bene
adorar|adorare
abraçar|abbracciare
beijar|baciare
apaixonar-se|innamorarsi
namorar|essere fidanzati
casar-se|sposarsi
separar-se|separarsi
sentir a falta de|sentire la mancanza di|eu sinto
confiar em|fidarsi di
ajudar|aiutare
cuidar de|prendersi cura di
respeitar|rispettare
perdoar|perdonare
# Gioia e calma
rir|ridere
sorrir|sorridere
divertir-se|divertirsi|eu divirto-me
festejar|festeggiare
surpreender|sorprendere
desejar|desiderare
relaxar|rilassarsi
acalmar-se|calmarsi
sentir-se|sentirsi|eu sinto-me
# Disagio
chorar|piangere
sofrer|soffrire
preocupar-se|preoccuparsi
zangar-se|arrabbiarsi
ter medo|avere paura|eu tenho
ter vergonha|vergognarsi|eu tenho
assustar-se|spaventarsi
aborrecer-se|annoiarsi
odiar|odiare|eu odeio
invejar|invidiare
arrepender-se|pentirsi
desiludir|deludere
ofender|offendere
irritar|irritare
aguentar|sopportare`},

{id:'v-lavoro',n:'Lavoro',p:'no trabalho',v:`
# In ufficio
candidatar-se|candidarsi
contratar|assumere
despedir|licenziare|eu despeço
demitir-se|dimettersi
reformar-se|andare in pensione|Brasile: aposentar-se
organizar|organizzare
reunir-se|riunirsi
marcar|fissare (un appuntamento)
adiar|rimandare
entregar|consegnare
preencher|compilare
assinar|firmare
negociar|negoziare
gerir|gestire|eu giro
colaborar|collaborare
# Tecnica
projetar|progettare
desenhar|disegnare
construir|costruire
desmontar|smontare
medir|misurare|eu meço
testar|testare
verificar|verificare
funcionar|funzionare
avariar|guastarsi
substituir|sostituire
melhorar|migliorare
produzir|produrre
programar|programmare
# Al computer
pesquisar|fare ricerche
clicar|cliccare
copiar|copiare
anexar|allegare
enviar|inviare
carregar|caricare, premere
descarregar|scaricare|Brasile: baixar
instalar|installare
atualizar|aggiornare
guardar|salvare|Brasile: salvar
apagar|cancellare
partilhar|condividere|Brasile: compartilhar
imprimir|stampare`},

{id:'v-acquisti',n:'Acquisti',p:'as compras',v:`
# Comprare
comprar|comprare
vender|vendere
pagar|pagare
custar|costare
encomendar|ordinare (un prodotto)
experimentar|provare
trocar|cambiare, scambiare
devolver|restituire
embrulhar|incartare
regatear|contrattare sul prezzo
descontar|scontare
valer a pena|valerne la pena
# Denaro
ganhar|guadagnare, vincere
gastar|spendere
poupar|risparmiare
emprestar|prestare
pedir emprestado|prendere in prestito|eu peço
levantar dinheiro|prelevare
depositar|depositare
transferir|trasferire|eu transfiro
investir|investire|eu invisto
cobrar|far pagare
dividir|dividere
# Dare e avere
oferecer|regalare, offrire|eu ofereço
possuir|possedere
pertencer a|appartenere a
perder|perdere|eu perco
roubar|rubare
faltar|mancare
sobrar|avanzare`},

{id:'v-viaggi',n:'Viaggi',p:'as viagens',v:`
# Prima di partire
viajar|viaggiare
reservar|prenotare
confirmar|confermare
cancelar|annullare
informar-se|informarsi
fazer a mala|fare la valigia
# In viaggio
partir|partire
chegar|arrivare
embarcar|imbarcarsi
descolar|decollare|Brasile: decolar
aterrar|atterrare|Brasile: pousar
fazer escala|fare scalo
apanhar o comboio|prendere il treno|Brasile: pegar o trem
perder o comboio|perdere il treno|Brasile: perder o trem
atrasar-se|fare tardi
conduzir|guidare|Brasile: dirigir
estacionar|parcheggiare
ultrapassar|sorpassare
acelerar|accelerare
travar|frenare|Brasile: frear
abastecer|fare rifornimento
# Sul posto
hospedar-se|alloggiare
visitar|visitare
explorar|esplorare
orientar-se|orientarsi
perder-se|perdersi
pedir informações|chiedere informazioni|eu peço
tirar uma fotografia|scattare una foto
acampar|campeggiare
esquiar|sciare
bronzear-se|abbronzarsi
regressar|rientrare`},

{id:'v-corpo',n:'Corpo',p:'o corpo',v:`
# Funzioni
respirar|respirare
bocejar|sbadigliare
espirrar|starnutire
tossir|tossire
suar|sudare
tremer|tremare
coçar-se|grattarsi
ressonar|russare|Brasile: roncar
# Malanni
adoecer|ammalarsi
doer|fare male
magoar-se|farsi male
cortar-se|tagliarsi
partir um osso|rompersi un osso
sangrar|sanguinare
inchar|gonfiarsi
desmaiar|svenire
vomitar|vomitare
constipar-se|prendere il raffreddore|Brasile: resfriar-se
piorar|peggiorare
# Cure
tratar|curare
examinar|visitare (un paziente)
operar|operare
vacinar|vaccinare
medir a febre|misurare la febbre|eu meço
tomar um remédio|prendere una medicina
recuperar|riprendersi
# Vita
nascer|nascere
crescer|crescere
engravidar|restare incinta
emagrecer|dimagrire
engordar|ingrassare
cortar o cabelo|tagliarsi i capelli
envelhecer|invecchiare
morrer|morire`}
];
