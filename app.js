"use strict";

const $ = id => document.getElementById(id);

const currencies = [
"USD","HTG","EUR","DOP","CAD","GBP","MXN","COP","CLP","ARS",
"CUP","PHP","XOF","BRL","UYU","VES","AUD","CHF","JPY","CNY",
"INR","KRW","JMD","TTD","BSD","BBD","BZD","XCD","PAB","CRC",
"GTQ","HNL","NIO","PEN","BOB","PYG","GHS","NGN","KES","ZAR",
"EGP","MAD","TND","DZD","ETB","UGX","TZS","RWF","XAF","AED",
"SAR","QAR","KWD","ILS","TRY","RUB","UAH","PLN","CZK","HUF",
"RON","SEK","NOK","DKK","ISK","NZD","SGD","HKD","TWD","THB",
"VND","IDR","MYR","PKR","BDT","LKR","NPR","MMK","KHR","LAK",
"MNT","KZT","UZS","GEL","AMD","AZN","IRR","IQD","JOD","LBP",
"SYP","YER","OMR","BHD","MUR","SCR","MVR","FJD","PGK","SBD",
"VUV","WST","TOP","XPF","ALL","BAM","BGN","BYN","MDL","MKD",
"RSD","GIP","GGP","JEP","IMP","ANG","AWG","SRD","GYD","BND",
"KPW","MOP","AFN","BTN","KGS","TJS","SOS","SDG","SSP","ERN",
"DJF","KMF","MGA","MWK","ZMW","BWP","NAD","LSL","SZL","AOA",
"MZN","CDF","BIF","GNF","SLL","LRD","GMD","CVE","STN","MRU",
"LYD","XDR","BOV","CLF","COU","MXV","UYI","UYW","VED","ZWL"
];

const names = {
USD:"US Dollar",
HTG:"Haitian Gourde",
EUR:"Euro",
DOP:"Dominican Peso",
CAD:"Canadian Dollar",
GBP:"British Pound",
MXN:"Mexican Peso",
COP:"Colombian Peso",
CLP:"Chilean Peso",
ARS:"Argentine Peso",
CUP:"Cuban Peso",
PHP:"Philippine Peso",
XOF:"West African CFA Franc",
BRL:"Brazilian Real",
UYU:"Uruguayan Peso",
VES:"Venezuelan Bolívar",
AUD:"Australian Dollar",
CHF:"Swiss Franc",
JPY:"Japanese Yen",
CNY:"Chinese Yuan",
INR:"Indian Rupee",
ZAR:"South African Rand",
XAF:"Central African CFA Franc"
};

const words = {
ht:{
heading:"Konvètisè lajan",
amount:"Montan",
from:"Soti nan",
to:"Pou ale nan",
convert:"Konvèti kounye a",
result:"Rezilta",
loading:"Ap chèche dènye to echanj yo…",
updated:"To yo ajou.",
cached:"Pa gen koneksyon. N ap itilize dènye to ki te anrejistre a.",
error:"To yo poko disponib. Verifye koneksyon entènèt ou.",
invalid:"Tanpri antre yon montan ki pi gran pase zewo.",
rate:"1 {from} = {value} {to}"
},

en:{
heading:"Currency converter",
amount:"Amount",
from:"From",
to:"To",
convert:"Convert now",
result:"Result",
loading:"Getting the latest exchange rates…",
updated:"Rates updated.",
cached:"Offline. Showing the last saved exchange rates.",
error:"Rates are unavailable. Check your internet connection.",
invalid:"Please enter an amount greater than zero.",
rate:"1 {from} = {value} {to}"
},

fr:{
heading:"Convertisseur de devises",
amount:"Montant",
from:"De",
to:"Vers",
convert:"Convertir",
result:"Résultat",
loading:"Récupération des derniers taux…",
updated:"Taux mis à jour.",
cached:"Hors ligne. Affichage des derniers taux enregistrés.",
error:"Taux indisponibles. Vérifiez votre connexion.",
invalid:"Veuillez saisir un montant supérieur à zéro.",
rate:"1 {from} = {value} {to}"
},

es:{
heading:"Conversor de divisas",
amount:"Cantidad",
from:"De",
to:"A",
convert:"Convertir ahora",
result:"Resultado",
loading:"Obteniendo los últimos tipos de cambio…",
updated:"Tipos actualizados.",
cached:"Sin conexión. Se muestran los últimos tipos guardados.",
error:"Tipos no disponibles. Comprueba tu conexión.",
invalid:"Introduce una cantidad mayor que cero.",
rate:"1 {from} = {value} {to}"
},

pt:{
heading:"Conversor de moedas",
amount:"Valor",
from:"De",
to:"Para",
convert:"Converter agora",
result:"Resultado",
loading:"Obtendo as taxas de câmbio…",
updated:"Taxas atualizadas.",
cached:"Offline. Exibindo as últimas taxas salvas.",
error:"Taxas indisponíveis. Verifique a conexão.",
invalid:"Digite um valor maior que zero.",
rate:"1 {from} = {value} {to}"
}
};

let rates = {USD:1};
let lang = "ht";

function cachedRates(){
  try {
    return JSON.parse(localStorage.getItem("alphaRates") || "null");
  } catch {
    return null;
  }
}

function fillSelects(){
  for(const id of ["from","to"]){
    const el = $(id);
    el.innerHTML = "";

    currencies.forEach(currency=>{
      const option = document.createElement("option");
      option.value = currency;
      option.textContent =
        currency + " — " + (names[currency] || currency);
      el.append(option);
    });
  }
}

function showStatus(key){
  $("status").textContent = words[lang][key];
}

function convert(){
  const amount = Number($("amount").value);
  const from = $("from").value;
  const to = $("to").value;

  if(!(amount > 0)){
    $("result").textContent = "—";
    $("rate").textContent = "";

    if($("amount").value !== ""){
      showStatus("invalid");
    }
    return;
  }

  if(!rates[from] || !rates[to]){
    $("result").textContent = "—";
    return;
  }

  const value = amount / rates[from] * rates[to];

  $("result").textContent =
    new Intl.NumberFormat(undefined,{
      maximumFractionDigits:4
    }).format(value) + " " + to;

  $("rate").textContent =
    words[lang].rate
      .replace("{from}",from)
      .replace("{value}",
        new Intl.NumberFormat(undefined,{
          maximumFractionDigits:5
        }).format(rates[to] / rates[from]))
      .replace("{to}",to);
}

function translate(){
  const t = words[lang];

  $("heading").textContent = t.heading;
  $("amountLabel").textContent = t.amount;
  $("fromLabel").textContent = t.from;
  $("toLabel").textContent = t.to;
  $("convert").textContent = t.convert;
  $("resultLabel").textContent = t.result;

  convert();
}

async function loadRates(){
  showStatus("loading");

  try {
    const response = await fetch(
      "https://open.er-api.com/v6/latest/USD",
      {cache:"no-store"}
    );

    if(!response.ok){
      throw new Error("Network error");
    }

    const data = await response.json();

    if(data.result !== "success" || !data.rates){
      throw new Error("Invalid exchange data");
    }

    rates = data.rates;

    localStorage.setItem(
      "alphaRates",
      JSON.stringify({
        rates:rates,
        updated:data.time_last_update_utc ||
          new Date().toISOString()
      })
    );

    showStatus("updated");

  } catch(error) {

    const old = cachedRates();

    if(old && old.rates){
      rates = old.rates;
      showStatus("cached");

    } else {

      rates = {
        USD:1,
        HTG:135,
        DOP:59,
        EUR:0.92,
        CAD:1.36,
        GBP:0.79,
        MXN:17.5,
        COP:3950,
        CLP:950,
        ARS:850,
        PHP:56,
        BRL:5
      };

      showStatus("error");
    }
  }

  convert();
}

$("from").addEventListener("change",convert);
$("to").addEventListener("change",convert);
$("amount").addEventListener("input",convert);
$("convert").addEventListener("click",convert);

$("swap").addEventListener("click",()=>{
  const first = $("from").value;

  $("from").value = $("to").value;
  $("to").value = first;

  convert();
});

$("language").addEventListener("change",event=>{
  lang = event.target.value;
  localStorage.setItem("alphaLang",lang);
  translate();
});

$("themeBtn").addEventListener("click",()=>{
  const light = document.body.dataset.theme !== "light";

  document.body.dataset.theme = light ? "light" : "dark";

  document.body.style.background =
    light ? "#eef4fb" :
    "radial-gradient(circle at top,#172943,#0b1220 55%)";

  document.body.style.color =
    light ? "#122033" : "#edf3ff";

  localStorage.setItem(
    "alphaTheme",
    light ? "light" : "dark"
  );
});

function init(){

  fillSelects();

  $("from").value = "USD";
  $("to").value = "HTG";

  $("year").textContent = new Date().getFullYear();

  lang = localStorage.getItem("alphaLang") || "ht";
  $("language").value = lang;

  if(localStorage.getItem("alphaTheme") === "light"){
    $("themeBtn").click();
  }

  translate();

  if("serviceWorker" in navigator &&
     location.protocol !== "file:"){

    navigator.serviceWorker.register("./service-worker.js")
      .catch(error=>{
        console.warn("Service worker:",error);
      });
  }

  loadRates();
}

document.addEventListener("DOMContentLoaded",init);
