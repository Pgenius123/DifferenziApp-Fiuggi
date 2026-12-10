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
function atMidnight(d){return new Date(d.getFullYear(),d.getMonth(),d.getDate())}
function mondayOf(d){const day=atMidnight(d);day.setDate(day.getDate()-((day.getDay()+6)%7));return day;}
function addDays(d,n){const result=atMidnight(d);result.setDate(result.getDate()+n);return result;}
function collection(d){
 if(d.getDay()===4){
  const diff=Math.round((atMidnight(d)-PAPER_ANCHOR)/86400000);
  const paper=(Math.floor(diff/7)%2===0);
  return paper?{name:"Carta e cartone",icon:"📦",color:"#e5efff",instruction:"Esponi carta e cartone.",note:"Giovedì · alternanza quindicinale"}:{name:"Vetro",icon:"🍾",color:"#e0f3e8",instruction:"Esponi il contenitore del vetro.",note:"Giovedì · alternanza quindicinale"};
 }
 return base[d.getDay()]||null;
}
let visibleWeek=mondayOf(new Date());
let selectedDate=atMidnight(new Date());
function makeRow(d,today,selected){
 const item=collection(d),row=document.createElement("button");
 row.type="button";row.className="day-row"+(key(d)===selected?" active":"");
 row.setAttribute("aria-pressed",String(key(d)===selected));
 row.setAttribute("aria-label",`${days[d.getDay()]} ${d.getDate()} ${months[d.getMonth()]}: ${item?item.name:"Nessuna raccolta"}`);
 const symbol=document.createElement("div");symbol.className="day-symbol";symbol.style.background=item?item.color:"#edf0f2";symbol.textContent=item?item.icon:"—";
 const label=document.createElement("div");label.className="day-label";const name=document.createElement("div");name.className="day-name";name.textContent=days[d.getDay()];const date=document.createElement("span");date.className="day-date";date.textContent=`${d.getDate()} ${months[d.getMonth()]}`;label.append(name,date);
 const waste=document.createElement("div");waste.className="day-waste";waste.textContent=item?item.name:"Nessuna raccolta";
 row.append(symbol,label,waste);
 if(key(d)===today){const tag=document.createElement("span");tag.className="today-tag";tag.textContent="OGGI";row.append(tag);}
 else if(key(d)===selected){const tag=document.createElement("span");tag.className="selected-tag";tag.textContent="SCELTO";row.append(tag);}
 row.addEventListener("click",()=>{selectedDate=atMidnight(d);render();});
 return row;
}
function render(){
 const now=atMidnight(new Date()),today=key(now),item=collection(selectedDate);
 const isToday=key(selectedDate)===today;
 document.getElementById("today-weekday").textContent=isToday?"OGGI":days[selectedDate.getDay()].toUpperCase();
 document.getElementById("today-date").textContent=`${selectedDate.getDate()} ${months[selectedDate.getMonth()]} ${selectedDate.getFullYear()}`;
 document.getElementById("today-icon").textContent=item?item.icon:"🌙";
 document.getElementById("today-waste").textContent=item?item.name:"Nessuna raccolta";
 document.getElementById("today-instruction").textContent=item?item.instruction:"In questo giorno non è prevista la raccolta ordinaria.";
 document.getElementById("today-note").textContent=item?.note||"Calendario ordinario";
 const first=visibleWeek,last=addDays(visibleWeek,6);
 const range=first.getMonth()===last.getMonth()?`${first.getDate()}–${last.getDate()} ${months[last.getMonth()]} ${last.getFullYear()}`:`${first.getDate()} ${months[first.getMonth()]} – ${last.getDate()} ${months[last.getMonth()]} ${last.getFullYear()}`;
 document.getElementById("calendar-period").textContent=range;
 const list=document.getElementById("week-list");list.replaceChildren();
 for(let i=0;i<7;i++)list.append(makeRow(addDays(visibleWeek,i),today,key(selectedDate)));
}
document.getElementById("prev-week").addEventListener("click",()=>{visibleWeek=addDays(visibleWeek,-7);selectedDate=atMidnight(visibleWeek);render();});
document.getElementById("next-week").addEventListener("click",()=>{visibleWeek=addDays(visibleWeek,7);selectedDate=atMidnight(visibleWeek);render();});
document.getElementById("go-today").addEventListener("click",()=>{selectedDate=atMidnight(new Date());visibleWeek=mondayOf(selectedDate);render();});
// Aggiorna il calendario quando l'app torna in primo piano.
document.addEventListener("visibilitychange",()=>{if(!document.hidden){const today=atMidnight(new Date());if(key(selectedDate)===key(addDays(today,-1))){selectedDate=today;visibleWeek=mondayOf(today);}render();}});
render();
