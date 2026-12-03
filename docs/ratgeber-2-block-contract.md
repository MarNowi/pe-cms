# PEAK.Ratgeber 2.0 – Blockvertrag v1

## Umfang / Reihenfolge

Die bestehenden Blöcke (text, tipp, hinweis, tabelle, bild, cta) bleiben unverändert. Wiederverwendbare neue Blöcke sind optional innerhalb von inhalt. Es gibt keine automatische Bestandsmigration, keine neuen URLs und keine Änderungen an Autor, SEO, Veröffentlichung oder Zugriffskontrolle.

1. CMS-Schema reviewen, `pnpm generate:types`, `pnpm exec tsc --noEmit` und vorhandene Tests ausführen; generierte Typen mitcommitten.
2. In MarNowi/pe: diskriminierte Blocktypen und Renderer ergänzen (RatgeberArticlePage.tsx), bestehende Corporate-Design-Komponenten und echte Anfragewege wiederverwenden. Vorhandene cta- und bild-Blöcke für normale CTAs und Medien nutzen. Unbekannte oder ungültige neue Blöcke defensiv behandeln; keine bestehende Seite darf fehlschlagen.
3. Frontend kompatibel deployen, CMS-Schema deployen, erst dann einen Pilotartikel mit neuen Blöcken ausstatten. PR #35 (fachliches Update) separat reviewen; keine ungeprüften Produktions-Upserts. Vor späteren Imports prüfen, ob der vollständige Inhalt bestehende CMS-Änderungen überschreibt.
4. Mobil/Desktop, Tastatur, Screenreader, SEO/Canonical/Schema und Performance prüfen; danach schrittweiser Rollout. Referenz- und Vertrauensdaten erst nach Prüfung ihrer vorhandenen Quellen integrieren.

## Blocktypen

| blockType | Pflichtfelder | Optionale Felder |
| --- | --- | --- |
| conversion | titel, ziel, buttonText | text, vertrauen (default false) |
| infografik | titel, vorlage, erklaerung | quelle |
| diagramm | titel, vorlage, betriebsverbrauchW, erklaerung | – |
| rechner | titel, vorlage, mehrinvestitionEuro, nutzenergieKwhJahr, wirkungsgradProzent, strompreisCent, einspeiseverguetungCent, erklaerung | – |

`conversion.ziel`: unabhaengigkeitsrechner, solaranlage, stromspeicher, wallbox, waermepumpe, gewerbe. Der Renderer mappt bekannte Ziele auf verifizierte interne Pfade/Anfragewege. Keine frei konfigurierbaren URLs oder ausführbaren Inhalte. Vertrauenshinweise nur für zutreffende Leistungen und mit gepflegten Daten; keine statische Bewertungszahl.

`infografik.vorlage`: v2l-v2h-v2g, bidi-ac-dc. Serverseitig gerenderte Grafik mit verständlicher Textalternative. Keine Skripte oder SVG-Markup aus dem CMS.

`diagramm.vorlage`: v2h-teillast. Betriebsverbrauch 0–500 W (Annahme, kein Messwert). Bei positiver Nutzleistung P und zusätzlichem Verbrauch B gilt: eta = P/(P+B). Weitere Verluste sind nicht enthalten. Bei P=0 keinen Wirkungsgrad ausgeben; positive Leistungswerte und zugängliche Datentabelle anbieten.

`rechner.vorlage`: v2h-wirtschaftlichkeit. Die Berechnung verwendet ausschließlich zusätzliche nutzbare Hausenergie aus überschüssigem PV-Strom. Bei E kWh/Jahr, eta = wirkungsgradProzent/100, p und q in ct/kWh:
- PV-Ladung = E / eta.
- Jährlicher Vorteil = E * p/100 - E/eta * q/100.
- Einfache Amortisation = Mehrinvestition / Vorteil, nur bei positivem Vorteil und positiver Mehrinvestition.
- Bei Vorteil <= 0 keine Amortisation; bei Mehrinvestition = 0 und positivem Vorteil keine Mehrinvestition zu amortisieren.
- Referenz: 3000 EUR, 1500 kWh, 80 %, 35 ct, 8 ct ergeben 375 EUR/Jahr und 8 Jahre. Bei 500 kWh 125 EUR/Jahr und 24 Jahre.
- Keine Finanzierung, Alterung, Wartung oder V2G-Erlöse; Annahmen sichtbar. Eingaben clientseitig validieren (endlich, innerhalb CMS-Grenzen, eta > 0). Zahlenwerte nicht unbesehen aus dem API-Response übernehmen.

## Abnahme vor Pilot-Veröffentlichung

- Alte Artikel unverändert; neue Blocktypen werden nicht automatisch eingefügt.
- Rechner ohne Kontaktzwang, ohne zusätzlichen Tracking-Cookie, ohne externe Widgets.
- Fallbacks erklären das Ergebnis auch ohne JavaScript; dynamische Diagramme zugänglich und responsive.
- Event-Messung und regionale Lead-Zuordnung folgen gesondert; kein Tracking in diesem PR.
