# Adventskalender : 24 Tage Mut & Licht

Ein kleiner Adventskalender für den Browser.
Jeden Tag im Dezember kann man ein neues Türchen öffnen.
Hinter jedem Türchen steht ein Satz, der Mut macht.

**Live ansehen:** https://brunelleybgit.github.io/adventskalender/

![Adventskalender](docs/kalender.png)

## Was der Kalender kann

- 24 Türchen, die sich an jede Bildschirmgröße anpassen (auch am Handy).
- Ein Türchen geht erst an seinem Tag auf. Vorher ist es dunkel und gesperrt.
- Türchen von den Tagen davor kann man auch noch öffnen.
- Klickt man auf ein offenes Türchen, geht es wieder zu.
- Der Browser merkt sich, welche Türchen offen sind (localStorage).
  Nach dem Neuladen sind sie immer noch offen.

## Was ich benutzt habe

- **HTML** für den Aufbau der Seite
- **CSS** für das Aussehen (Grid für das Raster, Farben, Hintergrundbild)
- **JavaScript** für das Verhalten (Datum prüfen, Türchen öffnen, speichern)

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst der Seite |
| `style.css` | Aussehen der Türchen und des Hintergrunds |
| `script.js` | Die 24 Sätze und die ganze Logik |
| `noel.png` | Hintergrundbild |

## So funktioniert es

1. `script.js` baut mit einer Schleife 24 Knöpfe und hängt sie in die Liste.
2. `istFrei(tag)` prüft mit `new Date()`, ob Dezember ist und ob der Tag schon da ist.
   (JavaScript zählt Monate ab 0, darum ist Dezember die 11.)
3. Beim Klick wird der Satz aus der Liste `inhalte` angezeigt.
   Der Tag wird in `localStorage` gespeichert.

## Testen

In `script.js` steht oben `const TESTMODUS = false;`.
Mit `true` sind alle Türchen sofort frei, auch außerhalb vom Dezember.

## Starten

Einfach `index.html` im Browser öffnen. Man braucht keinen Server.

