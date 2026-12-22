# Flyer Go-AG

`go-ag-flyer-a4.pdf` – DIN A4, beidseitig 4/4-farbig, CMYK, druckfertig für Flyeralarm & Co.

- Datenformat 216 × 303 mm = Endformat 210 × 297 mm + 3 mm Beschnitt
- Seite 1 Vorderseite, Seite 2 Rückseite; alle Schriften eingebettet
- Texte ≥ 12 mm vom Endformatrand

Der QR-Code zeigt auf die Startseite `https://go-ag.levinkeller.de`.

Der erste Termin steht als `start-date` oben in `flyer.typ`. Solange dort `none` steht, druckt der
Flyer einen gelb markierten Platzhalter und ist nicht druckfertig.

Neu erzeugen (Schriften Carlito und IPAGothic müssen installiert sein,
Debian: `fonts-crosextra-carlito fonts-ipafont-gothic`):

```bash
typst compile flyer/flyer.typ flyer/go-ag-flyer-a4.pdf
```

Das Steiner-Zitat auf der Rückseite ist am Volltext des Rudolf Steiner Online Archivs
(anthroposophie.byu.edu) geprüft; die Quellen stehen im Kopf von `flyer.typ`.
