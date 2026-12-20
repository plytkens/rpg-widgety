# rpg-widgety

Interaktywne panele do kampanii D&D prowadzonej z Claude (czat claude.ai).
Ładowane przez jsDelivr, żeby każdy panel w czacie był tylko kilkoma linijkami.

- `panel.js`: pergaminowy panel wyboru opcji (`Panel({...})`)
- `kostka.js`: rzuty w stylu Baldur's Gate 3: testy, rzuty obronne, ataki, obrażenia (`Kostka({...})`)

Użycie:
```html
<div id="k"></div>
<script src="https://cdn.jsdelivr.net/gh/plytkens/rpg-widgety@1/kostka.js"></script>
<script>Kostka({el:'#k', typ:'test', nazwa:'Charyzma (Perswazja)', mody:[['Charyzma',3],['Biegłość',2]], st:12, szczescie:3, inspiracja:1})</script>
```
Parametry są opisane w komentarzu na początku każdego pliku.
