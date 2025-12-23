// dit is een contact formulier in mij web app
// is een demo versie de info wordt gelogdt naar de console maar zend geen mail vanaf de site
// dus deze pagina heeft nog niet functionaliteiten heb deze gemaakt om roeting te testen en use server
// hiermee kan je je formdata doorgeven naar de backend zonder dat je paggina herlaad 

//ik importeer Link van de react-router-dom
import {  Link } from 'react-router-dom';



//hier de functie voor onze pagina
export default function Page() {
    //een async functie submitFrom met formdata die ik mee krijg van mijn contact formulier
    //waarom async ik wacht tot ik de data binnenkrijg van mijn form
    //deze functie wordt opgeroepen onSubmit bij onze form 
    //met de button van het type submit
    async function submitForm(formData){
        //use server wordt gebruikt om data te sturen naar de backend 
        //waarom geen POST post herlaad de pagina en dit willen we niet 
        //met use server wordt onze pagina niet herladen 
        "use server";
        // hier nemen we de data uit onze form en steken we die in een constante
        // deze info tonen we dan in onze console 
        //hier kan verder op gewerkt worden maar dit doen we nog niet 
        const formFields = {
            email: formData.get("email"),
            message: formData.get("message")
        };
        console.log("formFields", formFields);
        console.log("TODO: send these form field values to a backend");
        return formFields;
    }
    return(
            <div class=" w-full flex flex-col gap-5 px-3 md:px-16 lg:px-28 md:flex-row">
                <aside class=" md:w-1/3 lg:w-1/4 py-4 md:block">
                    <div class="sticky top-12 flex flex-col gap-2 p-2 border rounded-xl">
                        
                        <Link to="/App" className="px-3 py-1 font-semibold hover:bg-indigo-50 rounded-md">
                        hoofdpagina
                        </Link>
                    </div>
                </aside>
                <main className="max-w-md mx-auto p-8 bg-white shadow-md rounded-xl mt-10">
                    <div>
                        <h1 className="text-2xl font-bold text-center mb-6">contact gegevens</h1>
                        <form className="space-y-4" onSubmit={submitForm}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700" htmlFor="email">Email</label>
                                    <input 
                                        id="email"
                                        type="email"
                                        name="email"
                                        required
                                        className="border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:boder-blue-500"/>
                                </div>
                            <div>
                                <label htmlFor="message"className="block text-sm font-medium text-gray-700">Message</label>
                                 <textarea 
                                    id="message"
                                    required
                                    name="message"
                                    rows="8"
                                    className="border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:boder-blue-500"
                                ></textarea>
                            </div>
                            <button type="submit" className="bg-[#009689]  text-sm font-semibold hover:text-purple-600 mb-1 border bg-white px-3 py-2 hover:bg-violet-200 rounded-md">
                                send Message
                            </button>
                        </form>
            </div>
                </main>
            </div>
    );
}