import { uid } from './_helpers.mjs'

const conversion = (titel, text, ziel, buttonText) => ({
  blockType: 'conversion', titel, text, ziel, buttonText, vertrauen: true,
})
const graphic = (vorlage, titel, erklaerung, quelle = 'Vereinfachte Systemdarstellung; die konkrete Auslegung ist projektabhängig.') => ({
  blockType: 'infografik', vorlage, titel, erklaerung, quelle,
})
const diagram = (vorlage, titel, erklaerung) => ({
  blockType: 'diagramm', vorlage, titel, erklaerung,
})
const article = (slug, kategorie, cta, graphicAnchor, infographic, diagramAnchor, chart) => ({
  slug, kategorie, specs: [{ after: null, block: cta }, { after: graphicAnchor, block: infographic }, ...(chart ? [{ after: diagramAnchor, block: chart }] : [])],
})

export const rollout = [
  article('dynamischer-stromtarif-pv-speicher-lohnt-sich', 'strom-energiemanagement',
    conversion('Passt ein dynamischer Tarif zu deinem Haus?', 'Wir betrachten PV, Speicher und flexible Verbraucher zusammen – statt nur günstige Börsenpreise zu versprechen.', 'unabhaengigkeitsrechner', 'Eigenversorgung berechnen'),
    'Mit Batteriespeicher: sinnvoll – aber nur mit der richtigen Strategie',
    graphic('tarif-flex', 'Eigenstrom, Netzbezug und Flexibilität zusammendenken', 'Ein niedriger Preis spart nur Geld, wenn du in dieser Zeit tatsächlich Netzstrom beziehst. Speicherverluste und Fixkosten gehören in die Entscheidung.'),
    'Die eigentliche Frage: Wie viel Netzstrom kannst du verschieben?',
    diagram('tarif-verschiebung', 'Was bringt verschiebbarer Netzbezug?', 'Vergleiche den angenommenen Endkundenpreis vor und nach der Verschiebung. Verändere die jährliche Strommenge und zusätzliche Tarifkosten.')),
  article('wallbox-mit-pv-laden', 'wallbox',
    conversion('Dein E-Auto mit eigenem Sonnenstrom laden?', 'Wir prüfen, ob Wallbox, Wechselrichter, Messung und Speicher miteinander arbeiten – auch bei bestehenden PV-Anlagen.', 'wallbox', 'Ladeinfrastruktur beraten lassen'),
    'Welche Technik braucht man dafür wirklich?',
    graphic('pv-ladefluss', 'So funktioniert echtes PV-Überschussladen', 'Nicht allein die PV-Leistung, sondern der nach Hausverbrauch und Speicherregelung verfügbare Überschuss entscheidet über den Ladestrom.'),
    'Warum die Phasenumschaltung so wichtig sein kann',
    diagram('ladephasen', 'Ab wann reicht der PV-Überschuss zum Laden?', 'Bei üblichen 6 A je aktiver Phase liegen die rechnerischen Mindestleistungen bei 1,38 bzw. 4,14 kW. Das konkrete Fahrzeug und die Wallbox müssen die Betriebsart unterstützen.')),
  article('14a-enwg-waermepumpe-messkonzept-8', 'waermepumpe',
    conversion('Welches Messkonzept passt zu deiner Wärmepumpe?', 'Wir prüfen bei deiner Anlage die Zählerstruktur, den Netzbezug und die möglichen Tarife. Grundlage sind die Anforderungen deines Netzbetreibers.', 'waermepumpe', 'Messkonzept besprechen'),
    'Wie ist Messkonzept 8 aufgebaut? Z1, Z2 und die Kaskade',
    graphic('mk8-kaskade', 'Messkonzept 8: Z1 und Z2 in der Kaskade', 'Der Netzbezug der Wärmepumpe wird im beschriebenen Messkonzept als Bezug Z1 minus Bezug Z2 ermittelt. PV und Haushalt liegen hinter Z2.', 'Vereinfachung des im Artikel erläuterten Westnetz-Messkonzepts 8. Kein Installations- oder Verdrahtungsplan.'),
    'Beispielrechnung: ein Zähler oder MK8-Kaskade',
    diagram('mk8-kosten', 'Rechnet sich der zusätzliche Zählpunkt?', 'Die Beispielrechnung startet mit den Werten des Artikels: 3.500 kWh Netzbezug, 31 bzw. 21 ct/kWh und 120 € zusätzliche jährliche Kosten.')),
  article('wallbox-phasenumschaltung-pv-ueberschussladen', 'wallbox',
    conversion('Wallbox und Phasenumschaltung passend auslegen', 'Wir schauen auf dein Fahrzeug, die PV-Anlage und die Regelung. Nicht jede Kombination unterstützt automatisches Umschalten.', 'wallbox', 'Wallbox-Beratung starten'),
    'Mindestleistung bei 6 A Ladestrom – rechnerisch',
    graphic('ladephasen-technik', 'Warum eine Phase bei wenig Überschuss hilft', 'Bei gleicher Mindeststromstärke verdreifacht sich die Mindestleistung beim dreiphasigen Laden. Der Wechsel muss von Fahrzeug und Ladeeinrichtung unterstützt werden.'),
    'Wie automatische Phasenumschaltung funktioniert',
    diagram('ladephasen', 'Ladegrenzen interaktiv vergleichen', 'Stelle deinen momentan verfügbaren Überschuss ein und vergleiche ihn mit den rechnerischen Mindestleistungen.')),
  article('kosten-15-kwp-solaranlage-mit-speicher', 'solaranlage',
    conversion('Was kostet deine 15 kWp PV-Anlage konkret?', 'Wir planen die Anlage anhand deines Dachs, deines Verbrauchs und der vorhandenen Elektroinstallation. Ein Angebot enthält die tatsächlich erforderlichen Leistungen.', 'solaranlage', 'PV-Angebot starten'),
    '4. Welche Kosten stecken in einer 15 kWp Anlage?',
    graphic('pv-kosten', 'Diese Bausteine bestimmen die Projektkosten', 'Nicht nur Module und Speicher zählen: Auch Montagebedingungen, Zählerschrank, Schutztechnik und Inbetriebnahme beeinflussen den Gesamtpreis.'),
    'Grobe Preisorientierung mit Speicher',
    diagram('pv-amortisation-15', '15 kWp: Kosten und jährlichen Ertrag selbst einordnen', 'Die voreingestellte Investition ist eine Modellannahme innerhalb der im Artikel genannten Spanne. Passe alle Werte an dein Angebot und die geplante Nutzung an.')),
  article('waermepumpe-und-photovoltaik', 'waermepumpe',
    conversion('Wärmepumpe und PV als Gesamtsystem planen', 'Wir betrachten Heizlast, Dachpotenzial und zeitlichen Strombedarf zusammen – damit nicht nur die Jahresbilanz gut aussieht.', 'waermepumpe', 'Systemberatung starten'),
    'Wie viel WP-Strom kommt realistisch aus PV?',
    graphic('wp-pv-system', 'Warum Wärmepumpe und PV zeitlich zusammenpassen müssen', 'Jahresertrag und Jahresverbrauch alleine ergeben noch keine reale Eigenversorgung. Gerade im Winter unterscheiden sich Erzeugung und Wärmebedarf.'),
    'PV-Eigenversorgung der Wärmepumpe nach Saison – typische Größenordnung',
    diagram('wp-pv-anteil', 'Wie viel Netzstrom bleibt für die Wärmepumpe?', 'Verändere Strombedarf und angenommene PV-Deckung. Das Modell zeigt die daraus resultierende Jahresaufteilung, keine saisonale Simulation.')),
  article('lastspitzenkappung-stromspeicher-gewerbe', 'stromspeicher',
    conversion('Deinen Lastgang statt pauschaler Speichergrößen prüfen', 'Wir untersuchen abrechnungsrelevante Lastspitzen, Leistungspreis und zeitlichen Bedarf am Standort. Daraus entsteht eine nachvollziehbare Speicherauslegung.', 'gewerbe', 'Lastgang-Analyse anfragen'),
    'Was Peak Shaving technisch macht',
    graphic('peak-shaving-fluss', 'Peak Shaving: Messen, regeln, Lastspitzen kappen', 'Das EMS muss den Speicher rechtzeitig mit ausreichender Leistung und nutzbarer Energie einsetzen. Die abrechnungsrelevante Spitze muss tatsächlich sinken.'),
    'Beispielrechnung: Mittelständischer Betrieb am Niederrhein',
    diagram('peak-shaving', 'Wie viel Leistungspreis könnte eingespart werden?', 'Setze eine realistisch erreichbare Reduktion der Jahresspitze und den vertraglichen Leistungspreis ein. Die Berechnung ist keine vollständige Wirtschaftlichkeitsanalyse.')),
  article('amortisation-pv-anlage', 'solaranlage',
    conversion('Deine PV-Wirtschaftlichkeit individuell berechnen', 'Eine seriöse Auslegung berücksichtigt Verbrauch, Eigenversorgung, Dach und Kosten. Unser Rechner hilft bei der ersten Einordnung.', 'unabhaengigkeitsrechner', 'Eigenversorgung berechnen'),
    'Die Grundrechnung: einfacher als gedacht',
    graphic('pv-erloese', 'Woher kommt der finanzielle Nutzen einer PV-Anlage?', 'Eigenverbrauch und Einspeisung sind zwei unterschiedliche Erlösbestandteile. Betriebskosten und Investition gehören in dieselbe Rechnung.'),
    'Beispielrechnung: 10 kWp mit Speicher im Einfamilienhaus',
    diagram('pv-amortisation', 'Einfache Amortisation deiner PV-Anlage', 'Ändere Investition, Ertrag, tatsächlich selbst genutzten Anteil und laufende Kosten. Die Rechnung ist bewusst ein statisches Modell.')),
  article('wie-gross-sollte-eine-solaranlage-fuer-einfamilienhaus-sein', 'solaranlage',
    conversion('Welche PV-Größe passt zu deinem Zuhause?', 'Plane heutige und künftige Verbraucher mit ein. Wir berücksichtigen Dachfläche, Technik und die passende Speichergröße.', 'unabhaengigkeitsrechner', 'PV-Größe berechnen'),
    '2. Welche Rolle spielt die Dachfläche?',
    graphic('pv-auslegung', 'Drei Faktoren für eine passende Solaranlage', 'Eine Anlage wird weder allein nach Jahresverbrauch noch allein nach Modulzahl ausgelegt. Dach, Verbrauchsprofil und Systemtechnik gehören zusammen.'),
    'Orientierung für typische Fälle',
    diagram('pv-dachflaeche', 'Wie viel Modulleistung passt rechnerisch aufs Dach?', 'Teile die nutzbare Fläche durch die Modulfläche und rechne mit der jeweiligen Modulleistung. Die reale Belegung kann wegen Dachgeometrie und Sicherheitsabständen kleiner sein.')),
  article('stromspeicher-aufstellort-keller-garage-brandschutz', 'stromspeicher',
    conversion('Den richtigen Standort für deinen Stromspeicher finden', 'Wir prüfen Herstelleranforderungen, Aufstellfläche, Leitungswege und Umgebungsbedingungen – bevor die Anlage montiert wird.', 'stromspeicher', 'Speicherstandort besprechen'),
    'Aufstellorte im Praxischeck',
    graphic('speicher-standort', 'Keller, Hauswirtschaftsraum oder Garage?', 'Kein Raum ist pauschal geeignet. Entscheidend sind die Freigabe des konkreten Geräts sowie Temperatur, Feuchtigkeit, Abstände, Tragfähigkeit und Schutz vor mechanischen Einwirkungen.', 'Qualitative Planungshilfe, keine brandschutzrechtliche oder baurechtliche Freigabe.')),
]

function nodeText(node) {
  if (!node || typeof node !== 'object') return ''
  return typeof node.text === 'string' ? node.text : (Array.isArray(node.children) ? node.children.map(nodeText).join('') : '')
}
function hasAnchor(block, title) {
  if (block?.blockType === 'tabelle') return block.titel === title
  if (block?.blockType !== 'text') return false
  return (block.content?.root?.children ?? []).some(node => node?.type === 'heading' && nodeText(node).trim() === title)
}
function matches(block, spec) {
  if (block?.blockType !== spec.block.blockType) return false
  // An existing conversion is editorial work: never insert a competing funnel.
  return spec.block.blockType === 'conversion' || block.vorlage === spec.block.vorlage
}
export function withRolloutVisuals(inhalt, entry, createId = uid) {
  if (!Array.isArray(inhalt) || !inhalt.length) throw new Error('Ratgeberinhalt fehlt: ' + entry.slug)
  for (const spec of entry.specs) {
    if (inhalt.filter(block => matches(block, spec)).length > 1) throw new Error('Doppelter Baustein: ' + entry.slug + ' / ' + spec.block.titel)
    if (inhalt.some(block => matches(block, spec))) continue
    if (spec.after && inhalt.filter(block => hasAnchor(block, spec.after)).length !== 1) throw new Error('Anker fehlt oder mehrdeutig: ' + entry.slug + ' / ' + spec.after)
  }
  const next = [...inhalt]
  for (const spec of entry.specs) {
    if (next.some(block => matches(block, spec))) continue
    const index = spec.after === null ? 0 : next.findIndex(block => hasAnchor(block, spec.after)) + 1
    next.splice(index, 0, { id: createId(), ...spec.block })
  }
  return next
}
