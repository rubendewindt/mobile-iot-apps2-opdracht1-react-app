# Opdracht 1 -- IoT React App

*Vak: Mobile & IoT Apps 2 (2025--2026)*

##  Over dit project

Deze repository bevat de front-end React-app voor de opleiding
Electronics-ICT.\
De app functioneert als een eenvoudig IoT-dashboard dat data ophaalt uit
en wegschrijft naar Firebase (Realtime Database) voor het beheren van:

-   Status van een **button**\
-   Status van een **lamp**

De UI bestaat uit een sidebar met acties en een hoofdgedeelte waarin de
statussen worden weergegeven.

------------------------------------------------------------------------

##  Features

-   React app met Hooks (useState)
-   Firebase integratie (GET + SET)
-   Twee tabellen:
    -   Button status (timestamp + value)
    -   Lamp status
-   Component-gebaseerd ontwerp
-   Navigatie via React Router (Link component)
-   Styling via Tailwind classes + index.css
-   Automatische deploy naar Firebase via GitHub Actions (CI/CD)

------------------------------------------------------------------------

##  Gebruikte technologieën

-   **React**
-   **React Router**
-   **Firebase Realtime Database**
-   **JavaScript (ES6+)**
-   **Tailwind CSS**
-   **GitHub Actions (deploy naar Firebase Hosting)**

------------------------------------------------------------------------

##  Installatie

1.  Clone de repository:

    ``` bash
    git clone https://github.com/Mobile-IoT-Apps-2-25-26/Opdracht1-IoT-React-App.git
    cd Opdracht1-IoT-React-App
    ```

2.  Dependencies installeren:

    ``` bash
    npm install
    ```

3.  Firebase configureren:\
    Maak een bestand `src/firebaseConfig.js` of voeg een `.env` toe met:

    ``` js
    export const firebaseConfig = {
      apiKey: "XXX",
      authDomain: "XXX",
      databaseURL: "XXX",
      projectId: "XXX",
      storageBucket: "XXX",
      messagingSenderId: "XXX",
      appId: "XXX"
    };
    ```

4.  Start de app lokaal:

    ``` bash
    npm run start
    ```

------------------------------------------------------------------------

##  Builden & Deployen

### Build:

``` bash
npm run build
```

### Deploy:

Deployment gebeurt **automatisch** via GitHub Actions wanneer er naar
`main` wordt gepusht.

Je vindt de workflow in:

    .github/workflows/

Firebase deploy gebruikt: - `${{ secrets.GITHUB_TOKEN }}` -
`${{ secrets.FIREBASE_SERVICE_ACCOUNT_OPDRACHT1_IOT_REACT_APP }}`

------------------------------------------------------------------------

##  Bestandsstructuur (voorbeeld)

    /src
      ├── components
      │    ├── ButtonGetData.js
      │    ├── ButtonSetData.js
      │    ├── TabelStatusButton.js
      │    └── TabelStatusLamp.js
      ├── pages
      │    └── ContactForm.js
      ├── App.js
      ├── index.css
      └── firebaseConfig.js

------------------------------------------------------------------------

##  Data-flow overzicht

    ButtonGetData -----> setInfo() -----> info -----> TabelStatusButton
    ButtonSetData -----> SetInfodb() ---> Status ---> TabelStatusLamp

------------------------------------------------------------------------

##  Mogelijke uitbreidingen

-   Error-handling en loading states
-   Grafieken toevoegen met historische waarden
-   Firebase Auth voor beveiliging
-   Extra IoT devices integreren
-   Dashboard uitbreiden met grafieken of statistieken

------------------------------------------------------------------------

## 👤 Auteur

**Ruben De Windt**\
Student Electronica-ICT\
GitHub: https://github.com/RubenDeWindt

------------------------------------------------------------------------