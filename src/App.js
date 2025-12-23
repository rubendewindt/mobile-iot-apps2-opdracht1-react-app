//hier importeer ik de useState hook binnen van react
//hiermee kan ik data opslaan van mijn componenten en kan ik die data ook manipuleren 
import {useState } from 'react';
//hier importeer ik mijn eigen componenten die ik zelf aangemaakt heb zodat ik ze kan aanspreken 
import ButtonGetData from './ButtonGetData';
import ButtonSetData from './ButtonSetData';
import TabelStatusButton from './TabelStatusButton';
import TabelStatusLamp from './TabelStatusLamp';
//ik importerr Link van de react-router-dom 
// dit stelt me in staat te navigeren naar een andere pagina zonder dat de voledeig website wordt herladen 
import { Link } from 'react-router-dom';


//dit is mijn hoofdpagina deze zal je te zien krijgen wanneer je de app opent deze functie zal worden aangeroepen in de index.js
function App() {
    // hier maak ik mij constanten aan
    // waar ik de data die ik verkregen heb van mijn props kan in opslaan 
   const [info, setInfo] = useState({ ts: null, value: null });
   const datums = new Date(info.ts);
   const [Status, SetInfodb] = useState(null);
  return (
            //mijn pagina waar ik mijn componenten inlaad die ik zelf gemaakt heb 
            //ik haal de data verkregen uit mijn buttons 
            //ken die toe aan men eerder gedeclareerde hooks 
            //die waarden kan ik datn mee geven aan mijn tabellen 
            //eveneens heb je een link naar een contact formulier
            <div class=" w-full flex flex-col gap-5 px-3 md:px-16 lg:px-28 md:flex-row">
                <aside class=" md:w-1/3 lg:w-1/4 py-4 md:block">
                    <div class="sticky top-12 flex flex-col gap-2 p-2 border rounded-xl">
                        <Link to="/Contactform" className="px-3 py-1 font-semibold hover:bg-indigo-50 rounded-md">
                          Contact
                        </Link>
                        <ButtonGetData GetDbInfo={setInfo} />
                        <ButtonSetData DataBaseInfo={SetInfodb} />
                    </div>
                </aside>
                <main class="md:w-2/3 lg:w-3/4 w-full py-1 min-h-screen">
                    <div class="p-2 md:p-4">
                        <div>
                            <h2 class="text-xl font-bold mb-4">Status Button</h2>
                            <TabelStatusButton datum={datums} waarde={info.value} />
                              <h2 class="text-xl font-bold mb-4">Status lamp</h2>
                            <TabelStatusLamp waarde={Status} />
                        </div>
                    </div>
                </main>
            </div>

    );
}


export default App;
