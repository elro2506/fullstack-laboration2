# Laboration 2.2 - Mina resor

Denna laboratiion är en webbtjänst skapad med Node.js, ramverket Fastify och MySQL. Tjänsten hanterar mina resmål
som jag antingen besökt eller planerar att besöka.

Informationen om dessa lagras i en databas och det finns en CRUD-funktionalitet, det vill säga create, read,
update och delete (POST, GET, PUT och DELETE).

## Funktionalitet
- Hämta alla resmål från databasen
- Hämta ett specifikt resmål med hjälp av id
- Lägga till ett resmål
- Uppdatera ett befintligt resmål
- Radera ett resmål
- Validera datan

## Endpoints
Webbtjänsten körs på http://localhost:3000

- GET: /resmal (Hämtar alla resmål)
- GET: /resmal/:id (Hämtar specifikt resmål)
- POST: /resmal (Lägger till resmål)
- PUT: /resmal/:id (Uppdaterar specifikt resmål)
- DELETE: /resmal/:id (Raderar specifikt resmål)

Data skickas i följande format, i mitt fall detta exempel med hjälp av Thunder Client:
{
    "resmal": "Tokyo",
    "ar": 2023,
    "besokt": false
}

Alla tre fält är obligatoriska och datan valideras innan det ändras i databasen. Det kommer ett
felmeddelande om valideringen inte uppfylls. Detta testas i Thunder Client.

### GitHub-repo
https://github.com/elro2506/fullstack-laboration2.git