//deze tabel zal de status tonen van mijn lamp 
//de waarde die hier uitgelezen wordt is de waarde uit de database van mijn lamp 
//dus een true of een false 
//ik kan dit in men tabel steken door de prop waarde die wordt opgevuld door een prop van de button ButtonSetData
//wat ik ook doe is ik kijk of waarde true of false is en ken er een string waarde aan toe deze string waarde zal dan getoont worden in de tabel
//dit component zal getoont worden in de hoofdpagina
export default function TabelStatusLamp({waarde}){
const AanUit = waarde ? "aan" : "uit";

return(
        <div class="overflow-x-auto rounded border border-gray-300 dark:border-gray-600">
          <h1 class="text-center">status lamp op de raspberry pie</h1>
          <table class="min-w-full divide-y-2 divide-gray-200 dark:divide-gray-700">
            <thead class="ltr:text-left rtl:text-right">
              <tr class="*:font-bold *:text-gray-900 dark:*:text-black">
                <th class="px-3 py-2 whitespace-nowrap">aan of uit</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-gray- dark:divide-gray-700">
              <tr class="*:text-gray-900 *:first:font-medium dark:*:text-black">
                <td class="px-3 py-2 whitespace-nowrap text-center">{AanUit}</td>
              </tr>
            </tbody>
          </table>
        </div>
    );
}