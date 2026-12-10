# CutQuest zelf online zetten (gratis)

Je hebt nodig: een Google-account, een GitHub-account en ongeveer 30 minuten. Het liefst achter de computer.

## 1. Firebase (opslag en inloggen)
1. Ga naar https://console.firebase.google.com en kies **Project maken**. Naam bijvoorbeeld `eetlog`. Google Analytics mag uit.
2. Kies links **Build > Authentication**, klik **Aan de slag**, ga naar **Aanmeldmethode**, zet **E-mail/wachtwoord** aan en sla op.
3. Kies **Build > Firestore Database**, klik **Database maken**, kies productiemodus en een locatie in Europa (bijvoorbeeld `eur3` of `europe-west`).
4. Open in Firestore het tabblad **Regels**, vervang alles door de inhoud van `firestore.rules` en klik **Publiceren**. Dit zorgt dat iedereen alleen zijn eigen gegevens ziet.
5. Klik linksboven op het tandwiel, **Projectinstellingen**, scrol naar **Je apps** en kies het web-icoon `</>`. Geef een naam, laat Hosting uit en klik **App registreren**.
6. Je ziet nu een blok `firebaseConfig`. Kopieer `apiKey`, `authDomain`, `projectId` en `appId` naar `config.js`. Zet bij `ownerEmail` jouw eigen e-mailadres. Alleen dat account krijgt jouw persoonlijke startplan; iedereen anders begint leeg.

De waarden in `config.js` zijn niet geheim. De beveiliging zit in de regels uit stap 4.

## 2. GitHub (de app online zetten)
1. Maak op https://github.com een nieuwe repository, bijvoorbeeld `eetlog`. Gratis Pages werkt met een **openbare** repository. Zet er dus niets geheims in. Let op: `ownerEmail` in `config.js` is dan zichtbaar. Wil je dat niet, gebruik dan een ander adres dat je alleen daarvoor aanmaakt.
2. Kies **Add file > Upload files** en sleep alle bestanden uit de map erin (`index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, de twee `icon-` bestanden en `firestore.rules`). Klik **Commit changes**.
3. Ga naar **Settings > Pages**, kies bij Source **Deploy from a branch**, branch `main`, map `/ (root)`, en sla op. Na een minuut staat er een link, zoals `https://jouwnaam.github.io/eetlog/`.
4. Ga terug naar Firebase: **Authentication > Instellingen > Geautoriseerde domeinen > Domein toevoegen** en voeg `jouwnaam.github.io` toe. Zonder deze stap werkt inloggen niet.

## 3. Op de telefoon
- iPhone (Safari): open de link, tik op Delen, kies **Zet op beginscherm**.
- Android (Chrome): open de link, tik op het menu, kies **App installeren** of **Toevoegen aan startscherm**.

Je broertje doet hetzelfde met dezelfde link en maakt zijn eigen account (e-mail en wachtwoord). Hij begint leeg en ziet jouw logboek niet. Producten die jullie toevoegen worden gedeeld.

## 4. Jouw gegevens overzetten
Log in, ga naar **Meer > Account en delen > Back-up terugzetten** en kies `eetlog-back-up-eigenaar.json`. Voortgangsfoto's gaan niet mee; die voeg je opnieuw toe.

## 5. Updates
- De app haalt bij het openen altijd de nieuwste bestanden op als er internet is. Je broertje krijgt dus elke aanpassing automatisch.
- Vervang je bestanden in GitHub (Upload files, zelfde naam), dan staat de nieuwe versie na ongeveer een minuut online.
- Koppel je de repository aan Claude, dan kan die de bestanden voor je bijwerken.

## Kosten en grenzen
Firebase (Spark) en GitHub Pages zijn gratis. Voor twee gebruikers kom je ruim onder de daglimieten.

## Wat anders is dan in Claude
- Beschrijf en fotoscan door Claude zijn er niet meer. Daarvoor in de plaats: **Eten toevoegen > Online** (streepjescode of naam via Open Food Facts).
- Open Food Facts wordt door gebruikers gevuld. Controleer de getallen altijd met de verpakking.
- Camera scannen werkt in Chrome op Android het best. Op een iPhone laadt de app een extra scanner; lukt dat niet, typ dan de cijfers onder de streepjescode.
