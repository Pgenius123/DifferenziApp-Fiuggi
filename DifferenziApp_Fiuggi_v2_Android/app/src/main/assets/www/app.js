// Alternanza confermata dall'utente: giovedì 10 dicembre 2026 = carta.
const PAPER_ANCHOR = new Date(2026, 11, 10);
const base = {
  1:{name:"Organico",icon:"🥬",color:"#e5f2e8",instruction:"Esponi il contenitore dell'organico."},
  2:{name:"Indifferenziato",icon:"🗑️",color:"#edf0f2",instruction:"Esponi il contenitore del secco residuo."},
  3:{name:"Organico",icon:"🥬",color:"#e5f2e8",instruction:"Esponi il contenitore dell'organico."},
  5:{name:"Plastica e metalli",icon:"🧴",color:"#fff1cf",instruction:"Esponi plastica e metalli."},
  6:{name:"Organico",icon:"🥬",color:"#e5f2e8",instruction:"Esponi il contenitore dell'organico."}
};
const days=["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"];
const months=["gennaio","febbraio","marzo","aprile","maggio","giugno","luglio","agosto","settembre","ottobre","novembre","dicembre"];
function key(d){return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`}
function collection(d){
 if(d.getDay()===4){
  const diff=Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-PAPER_ANCHOR)/86400000);
  const paper=(Math.floor(diff/7)%2===0);
  return paper?{name:"Carta e cartone",icon:"📦",color:"#e5efff",instruction:"Esponi carta e cartone.",note:"Giovedì · alternanza quindicinale"}:{name:"Vetro",icon:"🍾",color:"#e0f3e8",instruction:"Esponi il contenitore del vetro.",note:"Giovedì · alternanza quindicinale"};
 }
 return base[d.getDay()]||null;
}
function makeRow(d,today){
 const item=collection(d),row=document.createElement("div");row.className="day-row"+(key(d)===today?" active":"");
 const symbol=document.createElement("div");symbol.className="day-symbol";symbol.style.background=item?item.color:"#edf0f2";symbol.textContent=item?item.icon:"—";
 const label=document.createElement("div");label.className="day-label";const name=document.createElement("div");name.className="day-name";name.textContent=days[d.getDay()];const date=document.createElement("span");date.className="day-date";date.textContent=`${d.getDate()} ${months[d.getMonth()]}`;label.append(name,date);
 const waste=document.createElement("div");waste.className="day-waste";waste.textContent=item?item.name:"Nessuna raccolta";
 row.append(symbol,label,waste);
 if(key(d)===today){const tag=document.createElement("span");tag.className="today-tag";tag.textContent="OGGI";row.append(tag);}
 return row;
}
function render(){
 const now=new Date(),item=collection(now),today=key(now);
 document.getElementById("today-weekday").textContent=days[now.getDay()].toUpperCase();
 document.getElementById("today-date").textContent=`${now.getDate()} ${months[now.getMonth()]} ${now.getFullYear()}`;
 document.getElementById("today-icon").textContent=item?item.icon:"🌙";
 document.getElementById("today-waste").textContent=item?item.name:"Nessuna raccolta";
 document.getElementById("today-instruction").textContent=item?item.instruction:"Oggi non è prevista la raccolta ordinaria.";
 document.getElementById("today-note").textContent=item?.note||"Calendario ordinario";
 const start=new Date(now.getFullYear(),now.getMonth(),now.getDate()-((now.getDay()+6)%7));
 const list=document.getElementById("week-list");list.replaceChildren();
 for(let i=0;i<7;i++)list.append(makeRow(new Date(start.getFullYear(),start.getMonth(),start.getDate()+i),today));
}
render();
