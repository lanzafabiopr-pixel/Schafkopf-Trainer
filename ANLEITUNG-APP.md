# Schafkopf-Ansagetrainer als App aufs Handy

Das App-Paket ist `schafkopf-app.zip` (Inhalt = Ordner `pwa/`). Es läuft nach dem ersten Öffnen auch offline, mit openschafkopf.

## 1. Kostenlos ins Internet stellen (einmalig)

**Netlify (am einfachsten)**
1. Kostenloses Konto auf netlify.com anlegen.
2. https://app.netlify.com/drop öffnen.
3. Den Ordner `pwa` (entpackte ZIP) ins Fenster ziehen.
4. Netlify zeigt eine Adresse wie `https://irgendwas.netlify.app`. Unter "Site configuration" kann man den Namen ändern.

**GitHub Pages (Alternative)**
1. Auf github.com ein neues öffentliches Repository anlegen, z. B. `schafkopf`.
2. "Add file > Upload files": alle Dateien aus `pwa/` hochladen.
3. Settings > Pages > Branch `main`, Ordner `/ (root)` > Save.
4. Nach 1-2 Minuten: `https://<dein-name>.github.io/schafkopf/`

## 2. Auf dem Handy installieren
- **iPhone:** Adresse in Safari öffnen > Teilen-Symbol > "Zum Home-Bildschirm".
- **Android:** Adresse in Chrome öffnen > Menü (⋮) > "App installieren" bzw. "Zum Startbildschirm hinzufügen".

## 3. Neue Version
Nach Änderungen am Trainer `sh build_pwa.sh` ausführen und den neuen `pwa`-Ordner genauso wieder hochladen. Die App lädt die neue Version beim nächsten Öffnen mit Internet (eventuell einmal schließen und neu öffnen).
