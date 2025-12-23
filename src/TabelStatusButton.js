//dit is mijn tabel voor het tonen van de status van mijn butto
//ik gebruik tailwin css om deze tabel te stijlen 
//en heeft 2 props die kunnen aangesproken worden 
//aan deze props zal ik de waarde van de button die de status van mijn drukknop uitleest aan toe kennen 
// dit component zal aangeroepen worden in de hoofd pagina 
export default function TabelStatusButton({datum, waarde}){
return(
        <div class="overflow-x-auto rounded border border-gray-300 dark:border-gray-600">
          <h1 class="text-center">status button op de raspberry pie</h1>
          <table class="min-w-full divide-y-2 divide-gray-200 dark:divide-gray-700">
            <thead class="ltr:text-left rtl:text-right">
              <tr class="*:font-bold *:text-gray-900 dark:*:text-black">
                <th class="px-3 py-2 whitespace-nowrap">datum</th>
                <th class="px-3 py-2 whitespace-nowrap">aan of uit</th>
              </tr>
            </thead>

            <tbody class="divide-y divide-gray- dark:divide-gray-700">
              <tr class="*:text-gray-900 *:first:font-medium dark:*:text-black">
                <td class="px-3 py-2 whitespace-nowrap text-center">{datum.toLocaleString()}</td>
                <td class="px-3 py-2 whitespace-nowrap text-center">{waarde}</td>
              </tr>
            </tbody>
          </table>
        </div>
    );
}