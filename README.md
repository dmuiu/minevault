# MINEVAULT — Light Edition

Site static, în stilul unui catalog modern de moduri, cu interfață light mode. MINEVAULT este dedicat exclusiv modurilor Minecraft vechi portate către versiuni noi.

## Fișiere
- `index.html` — structura site-ului
- `styles.css` — design responsive light mode
- `app.js` — căutare, filtre, pagină de detalii și adăugare proiecte
- `projects.json` — date demonstrative pentru catalog

## Publicare pe GitHub Pages
1. Creează un repository GitHub nou.
2. Încarcă toate fișierele din acest folder în rădăcina repository-ului.
3. Intră în **Settings → Pages**.
4. La **Build and deployment**, selectează **Deploy from a branch**, apoi `main` și `/ (root)`.
5. Salvează. Site-ul va apărea la `https://USERNAME.github.io/REPOSITORY/`.

## Administrarea proiectelor
Apasă **Adaugă proiect** în site. Proiectele introduse se salvează local în browserul folosit. Apasă **Exportă catalogul JSON** și înlocuiește conținutul fișierului `projects.json` din repository cu datele exportate, apoi fă commit ca modificările să apară public.

**Important:** cardurile inițiale sunt exemple demonstrative, nu portări reale și nu oferă descărcări. Înlocuiește-le înainte de lansare. Publică numai portări pe care ai dreptul să le distribui și menționează autorii originali și licențele.
