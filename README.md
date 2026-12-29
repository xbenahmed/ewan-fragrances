# Ewan Perfumes demo store

Static site, no build step: open `index.html`. Works on GitHub Pages.

- Data: `assets/js/data.js`: 8 perfumes, each 30 ml (250 EGP) or 50 ml (390 EGP). Prices come from Ewan's own reply on Facebook (23 Dec 2026: 3 x 30 ml = 500, 3 x 50 ml = 780, pay for two). Notes come from their posts; Wajd, Raheeq and Dif have no published notes yet.
- Offer: buy 2 get 1 (the cheapest of every 3 is free) until 1 January 2027 (`offer.until`). After that date the box and the discount hide by themselves.
- Store settings in `data.js` → `store`: WhatsApp orders go to 201021248809 during the demo, call +201055050282 (Ewan). `instapay` and `vodafoneCash` stay empty until Ewan gives them.
- Looks: three skins (Paper & Olive, Ewan Night, Amber & Ribbon). Settings lets the customer pick one for day and one for night; the day/night button in the top bar switches between them. Defaults: day = Paper & Olive, night = Ewan Night.
- Settings also hold the language and the install button. Once the app is installed, the install button is gone.
- Intro: the Arabic logo writes itself stroke by stroke, then EWAN, then «حيثُ يسكُن الطِّيب». Plays once per browser session, skipped with reduced motion.
- Floating liquid-glass bottom bar, smart search (notes, families, Arabic/English spelling), cart kept until «الطلب اتبعت», PWA with offline browsing.
- Photos: Ewan's own Instagram and Facebook posts. Sanad and Sehr use generic Ewan bottles (no labeled photo published).

Release rule: change the cache name in `sw.js` on every release.
