# Brittany museums explorer

https://arnandor.github.io/explorateur-musees/

## What it does
A page to browse the museums of Brittany: search by name or city,
open the details of a museum. The data comes from an open API.
The visitor's favorites are stored in their browser (localStorage), 
without requiring an account and without sending any data to a server.

## Features
- US-1: list of museums (name and city), with a summary
- US-2: search by name or city
- US-3: details of a museum, usable with the keyboard
- US-4: live data from the API, with a clear message if it fails
- US-7: Favorites remain after a reload.

## Screenshots
![Desktop view, 1280 px](captures/web.png)

![Desktop view, 1280 px](captures/web-detail.png)

![Mobile view, 375 px](captures/mobile.png)
![Mobile view, 375 px](captures/mobile-detail.png)

## Data source and licence
Museums of France, "Répertoire des Musées de France : base Muséofile", French Ministry of Culture,
published on data.gouv.fr under the Licence Ouverte 2.0:
https://www.data.gouv.fr/datasets/musees-de-france-base-museofile

## How to run it
Open the folder in VS Code, then open index.html with Live Preview.

## Tests
node --test projet-1.test.js

node --test projet-1.defi.test.js

node --test projet-1-us4.test.js

node --test projet-1-us7.test.js

## AI usage
(tools used and what for, or "none")