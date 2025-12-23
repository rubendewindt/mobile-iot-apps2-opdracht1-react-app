//het component ButtonGetData  
//met dit component kan ik de status opvragen van mijn button van mijn raspberrypie
//met de pi kan ik de waarde manipuleren in de rtdb van firebase en dan kan ik deze waarde uitlezen 
//en tonen aan de gebruiker 


//hier importeer ik de componenten van firebase/database die ik zal nodig hebben
import { getDatabase, ref, get, child } from "firebase/database";


//hier onze button functie met een prop die ik kan manipuleren genaamd GetDbInfo
export default function ButtonGetData({GetDbInfo}) {
  //we maken een functie Get aan deze functie zal worden uitgevoerd wanneer mijn button wordt bedient
  function Get() {
    //ik maak een log naar mijn console om aan te tonen dat ik op mijn button gedrukt heb
    console.log('Clicked');
    //hier roepen we onze database aan van de eerdere geimporteerde componeneten 
    //we vragen onze refeerentie van onze database 
    //we steken dit in de constante dbRef
    const dbRef = ref(getDatabase());
    //hier vragen we een child van onze db op bij deze is dut onze iot button we kijken of deze bestaat 
    //dit doen we aan de hand van een promise een promise in thenable als dit item bestaat
    //dan loggen we dit item eerst naar onze console
    //dan steken we die info in onze prop die we mee geven met onze button 
    //deze info kan dan uitgelezen worden door andere componenten
    //als er nog geen data is wordt dit ook gezegt 
    //of als er een error is wordt dit ook getoont in de console
    get(child(dbRef, `iot/button`)).then((snapshot) => {
      if (snapshot.exists()) {
        console.log(snapshot.val());
        GetDbInfo(snapshot.val());
      } else {
        console.log("No data available");
      }
    }).catch((error) => {
      console.error(error);
    });
    
  }
  //hier maken we dan onze button aan met tailwind css en kennen we de functie Get er aan toe 
  //nu kan ons component aangeroepen worden op andere pagina s 
  return (
          <button
            type="button"
            className=" bg-[#009689]  text-sm font-semibold hover:text-purple-600 mb-1 border bg-white px-3 py-2 hover:bg-violet-200 rounded-md"
          onClick={Get}>oproepen data </button>
    );
}
