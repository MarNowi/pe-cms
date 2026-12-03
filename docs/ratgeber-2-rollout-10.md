# PEAK.Ratgeber 2.0 – Rollout 10

Zehn bestehende Artikel erhalten jeweils einen thematischen Beratungsblock und eine Fachgrafik. Neun erhalten zusätzlich ein interaktives Diagramm; der Speicherstandort bleibt bewusst eine qualitative Entscheidungshilfe. Bestehende Texte, URLs, SEO, FAQ, Veröffentlichungsdaten und CTAs bleiben unverändert.

## Reihenfolge
1. Website-PR #221 prüfen (Build, responsive Vorschau, Rechenbeispiele) und deployen.
2. CMS-PR mergen und deployen. Keine automatische Artikelmigration beim Start.
3. Im CMS-Container die Unit-Tests ausführen:
   node --test scripts/ratgeber/_rollout10.test.mjs
4. MongoDB-Backup außerhalb des Containers sichern. Dann lesender Preflight:
   node scripts/ratgeber/apply-rollout10-visuals.mjs
5. Nur nach fehlerfreiem Preflight und Freigabe:
   node scripts/ratgeber/apply-rollout10-visuals.mjs --apply
6. Erneuter Dry-run muss 0 neue Blöcke melden. API und produktive Darstellung kontrollieren.

Maximal 29 neue Blöcke. Der Preflight prüft alle zehn veröffentlichten Artikel und die eindeutigen Einfügeanker vor dem ersten Schreibzugriff. Bestehende passende Bausteine und vorhandene Conversion-Blöcke bleiben unangetastet. Änderungen erfolgen ausschließlich an inhalt und updatedAt. Bei parallelen Redaktionsänderungen stoppt die Migration; bereits erfolgreich ergänzte Artikel bleiben erhalten. Kein Multi-Dokument-Transaktionsversprechen.

Die neuen Diagrammvorlagen verwenden bewusst zentral definierte Beispielparameter im Frontend, keine Geräte- oder Tarifsimulation. Die V2H-Pilotvorlagen bleiben unverändert. Das erneute vollständige Upsert eines einzelnen Artikels aus seinem ursprünglichen Artikelscript kann die eingefügten Blöcke überschreiben. In diesem Fall den Dry-run und die Migration erneut ausführen; diese Runde verändert die allgemeine Importlogik nicht.

## Vorlagen und Artikel
- Dynamischer Stromtarif: tarif-flex / tarif-verschiebung
- Wallbox mit PV laden: pv-ladefluss / ladephasen
- Messkonzept 8: mk8-kaskade / mk8-kosten
- Wallbox Phasenumschaltung: ladephasen-technik / ladephasen
- 15 kWp Kosten: pv-kosten / pv-amortisation-15
- Wärmepumpe + PV: wp-pv-system / wp-pv-anteil
- Peak Shaving: peak-shaving-fluss / peak-shaving
- PV-Amortisation: pv-erloese / pv-amortisation
- PV-Größe: pv-auslegung / pv-dachflaeche
- Speicher-Aufstellort: speicher-standort / keine quantitative Modellrechnung
