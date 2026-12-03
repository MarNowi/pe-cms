import { uid } from './_helpers.mjs'

// Die Vorlagen-IDs entsprechen dem Vertrag in docs/ratgeber-2-block-contract.md.
// Keine externen Widgets, keine Tracking-Parameter, keine Lieferzusage.
const specs = [
  {
    after: null,
    block: {
      blockType: 'conversion',
      titel: 'Passt bidirektionales Laden zu deinem Zuhause?',
      text: 'Wir prüfen mit dir, wie PV, Stromspeicher, Wallbox und dein Fahrzeug zusammenspielen – und welche Technik sich heute schon sinnvoll vorbereiten lässt.',
      ziel: 'wallbox',
      buttonText: 'Ladeinfrastruktur beraten lassen',
      vertrauen: true,
    },
  },
  {
    after: 'Die Idee: 60 kWh stehen nutzlos in der Garage',
    block: {
      blockType: 'infografik',
      titel: 'Drei Wege, Strom aus dem E-Auto zu nutzen',
      vorlage: 'v2l-v2h-v2g',
      erklaerung: 'V2L versorgt einzelne Geräte, V2H das Hausnetz und V2G speist ins öffentliche Netz zurück. Die Freigabe einer dieser Funktionen bedeutet nicht automatisch, dass auch die anderen unterstützt werden.',
      quelle: 'Vereinfachte Systemdarstellung. Fahrzeug, Ladeeinrichtung und Schutzkonzept müssen zusammenpassen.',
    },
  },
  {
    after: 'AC oder DC: Wo findet die Stromumwandlung statt?',
    block: {
      blockType: 'infografik',
      titel: 'AC und DC: Der Ort der Stromumwandlung entscheidet',
      vorlage: 'bidi-ac-dc',
      erklaerung: 'Bei AC-bidirektionalem Laden übernimmt der rückspeisefähige Onboard-Lader die Umwandlung. Bei DC findet sie außerhalb des Fahrzeugs statt. Beide Varianten benötigen eine freigegebene Systemkombination.',
      quelle: 'Vereinfachte Darstellung der Energiepfade; keine Aussage über einen konkreten Hersteller oder die Effizienz eines Produkts.',
    },
  },
  {
    after: 'Wirkungsgrad und Umwandlungsverluste bei V2H',
    block: {
      blockType: 'diagramm',
      titel: 'Wie stark beeinflusst die Hauslast den Wirkungsgrad?',
      vorlage: 'v2h-teillast',
      betriebsverbrauchW: 100,
      erklaerung: 'Verändere den angenommenen zusätzlichen Betriebsverbrauch. Der berechnete Anteil nutzbarer Leistung berücksichtigt nur diesen Verbrauch, keine weiteren Verluste. Die Werte sind keine Gerätemessungen.',
    },
  },
  {
    after: 'V2H-Wirtschaftlichkeit bei Nutzung von überschüssigem PV-Strom',
    block: {
      blockType: 'rechner',
      titel: 'V2H-Wirtschaftlichkeit selbst berechnen',
      vorlage: 'v2h-wirtschaftlichkeit',
      mehrinvestitionEuro: 3000,
      nutzenergieKwhJahr: 1500,
      wirkungsgradProzent: 80,
      strompreisCent: 35,
      einspeiseverguetungCent: 8,
      erklaerung: 'Rechenmodell für zusätzlichen Eigenverbrauch gegenüber einer normalen Wallbox. Berücksichtige nur tatsächlich zusätzlich genutzten PV-Strom. Finanzierung, Wartung, Batteriealterung, Messkosten und V2G-Erlöse sind nicht enthalten.',
    },
  },
]

function nodeText(node) {
  if (!node || typeof node !== 'object') return ''
  return typeof node.text === 'string'
    ? node.text
    : (Array.isArray(node.children) ? node.children.map(nodeText).join('') : '')
}

function hasAnchor(block, title) {
  if (block?.blockType === 'tabelle') return block.titel === title
  if (block?.blockType !== 'text') return false
  return (block.content?.root?.children ?? []).some(
    (node) => node?.type === 'heading' && nodeText(node).trim() === title,
  )
}

function matches(block, spec) {
  if (block?.blockType !== spec.block.blockType) return false
  return spec.block.vorlage
    ? block.vorlage === spec.block.vorlage
    : block.titel === spec.block.titel
}

/**
 * Fügt ausschließlich fehlende Pilotblöcke ein.
 * Bricht bei mehrdeutigen Ankern oder doppelten Vorlagen ab.
 * Vorhandene (auch redaktionell angepasste) Blöcke bleiben unverändert.
 */
export function withBidirektionalesLadenVisuals(inhalt, createId = uid) {
  if (!Array.isArray(inhalt) || inhalt.length === 0) throw new Error('Ratgeberinhalt fehlt')
  // Alle Anker prüfen, auch wenn bereits einzelne Blöcke vorhanden sind.
  for (const spec of specs) {
    if (spec.after && inhalt.filter((block) => hasAnchor(block, spec.after)).length !== 1) {
      throw new Error('Anker fehlt oder ist mehrdeutig: ' + spec.after + ' – zuerst fachlichen Artikelstand #35 prüfen')
    }
    if (inhalt.filter((block) => matches(block, spec)).length > 1) {
      throw new Error('Doppelter Pilotblock: ' + spec.block.titel)
    }
  }
  const next = [...inhalt]
  for (const spec of specs) {
    if (next.some((block) => matches(block, spec))) continue
    const index = spec.after === null ? 0 : next.findIndex((block) => hasAnchor(block, spec.after)) + 1
    next.splice(index, 0, { id: createId(), ...spec.block })
  }
  return next
}
