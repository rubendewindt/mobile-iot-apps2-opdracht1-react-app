//dit is het component ButtonSetData 
//dit component zullen we gebruiken om data  op te vragen en eveneens te veranderen van onze data base 
//heeft dezelfde functionoliteit als onze andere button maar hier kan ik ook data in de db aanpassen 

//hier importeer ik de verschillende componeneten van firebase/database die ik zal nodig hebben 
import { getDatabase, ref, get, set, child } from "firebase/database";
//de css die ik zelf schrijf importeer ik hier ook
import './index.css';
//ik importeer de useState hook om data op te slaan en te veranderen 
import { useState } from 'react';

//de ButtonSetData functie met een prop DataBaseInfo die ik meegeef zodat ik die kan uitlezen met andere componenten 
export default function ButtonSetData({DataBaseInfo}) {
//hier maak ik gebruik van men useState hook om een boolean aan toe te kennen 
//die zit in setLampStatus
//met LamStatus kan ik de waarde hiervan verannderen
const [LampStatus, setLampStatus] = useState(false);
  //de functie Set deze zal worden aangeroepen wanneer ik op mijn button druk
  function Set() {
    //ik roep men database aan en steek dit in de constante db
    const db = getDatabase();
    //ik maak een let aan LampId deze zet ik op 1 
    let LampId = 1;
    //nog een let newStatus 
    //dit is het omgekeerde van LampStatus zo kan ik de waarde togelen 
    //dit steek ik dan in newStatus
    let newStatus = !LampStatus
    //met newStatus kan ik dan de waarde van setLampStatus veranderen
    setLampStatus(newStatus);
    //nu dat het opbject lamp in onze db aangemaakt is kan ik hem oproepen 
    //en kan ik dan de waarde van de lamp in onze db aanpassen
    //die ik dan kan uitlezen met mijn raspberry pi en zo een led lampje togelen
    set(ref(db, 'lamp/' + LampId), {
      LampStatus: newStatus,
    });

    //eveneens wil ik die info die in men db zit te zien krijgen op mijn web  pagina dus zal ik de data weer moeten oproepen
    //ik roep de referentie van mij firebase database terug op en steek dit in de constante dbRef
    const dbRef = ref(getDatabase());
    //ik roep het kind lamp op van mijn database als dit bestaat krijg ik een promise en voer ik een then uit 
    //ik log dit naar de console
    //en de status van mijn lamp true of false in mijn db geef ik mee met mijn prop van mijn button genaamd DataBaseInfo 
    //deze prop zal ik dan uitlezen in een tabel op mijn hoofdpagina
    //als dit niet lukt bv er is geen data dan log ik dit 
    //en als er een error is van ik dit op en log dit ook naar mijn console
    get(child(dbRef, `lamp/${LampId}`)).then((snapshot) => {
      if (snapshot.exists()) {
        console.log(snapshot.val());
        DataBaseInfo(snapshot.val().LampStatus);
      } else {
        console.log("No data available");
      }
    }).catch((error) => {
      console.error(error);
    });

  }

  //hier maak ik dan mijn button aan met tailwind css en get de functie Set er aan toe 
  return (
          <button
            type="button"
            className=" bg-[#009689]  text-sm font-semibold hover:text-purple-600 mb-1 border bg-white px-3 py-2 hover:bg-violet-200 rounded-md"
          onClick={Set}>lamp aan en uit zetten </button>
    );
}