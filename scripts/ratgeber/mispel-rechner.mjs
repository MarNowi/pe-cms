// New article only; dry-run by default, explicit --apply creates an unpublished draft.
// Never overwrites existing editorial content. No automatic startup migration.
import { MongoClient, ObjectId } from 'mongodb'
import { resolvePayloadDbName } from './_db.mjs'
import { uid, t, bold, link, p, h, ul, summaryPoint, textBlock, hinweisBlock, tippBlock, tabelleBlock, faqItem, seo } from './_helpers.mjs'

export const article = {
  titel: 'MiSpeL-Rechner: Lohnt es sich, mit dem Stromspeicher Geld zu verdienen?',
  slug: 'mispel-rechner',
  kategorie: 'stromspeicher',
  cluster: 'speicher-kosten',
  status: 'entwurf',
  teaser: 'Günstig Netzstrom laden und später teurer verkaufen: Was bleibt nach Speicherverlusten, Verschleiß und Direktvermarktung übrig? Berechne deinen möglichen Mehrwert und prüfe die Fördergrenze der MiSpeL-Pauschaloption.',
  lesezeit: 7,
  seo: seo('MiSpeL-Rechner: Stromspeicher und Stromhandel | PEAK.Energy',
    'MiSpeL-Rechner für Heimspeicher bis 30 kWp PV: Stromhandel, Verluste, Verschleiß, Gebühren und bisherige PV-Erlöse vergleichen. Mit Beispielrechnung.'),
  zusammenfassung: [
    summaryPoint(t('MiSpeL schafft neue Möglichkeiten für gemischt geladene Speicher – die Nutzung hängt vom Mess- und Vermarktungskonzept ab.')),
    summaryPoint(t('Die Pauschaloption begrenzt die grundsätzlich förderfähige Einspeisemenge auf 500 kWh je kWp und Kalenderjahr bei geeigneten PV-Anlagen bis 30 kWp.')),
    summaryPoint(t('Entscheidend ist der zusätzliche wirtschaftliche Vorteil gegenüber deiner bisherigen Betriebsweise, nicht der Umsatz aus Stromverkäufen.')),
    summaryPoint(t('Unser Rechner ist ein transparentes Szenario, keine Lastgangsimulation oder regulatorische Abrechnung.')),
  ],
  inhalt: [
    textBlock(
      h('h2', t('Strom günstig kaufen, teuer verkaufen: Was bleibt wirklich übrig?')),
      p(t('Ein Batteriespeicher kann günstige Strompreisphasen nutzen. Der Preisunterschied allein sagt jedoch wenig über den Gewinn aus. Eine Kilowattstunde, die du aus dem Netz in die Batterie lädst, kommt wegen der Umwandlungsverluste nicht vollständig wieder am Netz an. Dazu kommen zusätzliche Zyklen, Vermarktungsgebühren und möglicherweise veränderte Erlöse aus deiner Solaranlage.')),
      p(t('Mit MiSpeL eröffnet die Bundesnetzagentur neue Möglichkeiten, gemischt geladene Speicher in den Markt einzubinden. In unserem '), link('MiSpeL-Grundlagenartikel', '/strom-energiemanagement/mispel-2026-batteriespeicher-photovoltaik'), t(' erklären wir die rechtlichen Modelle. Hier geht es um die Frage, ob sich zusätzlicher Stromhandel für deinen Heimspeicher rechnet.')),
    ),
    hinweisBlock('Rechtsstand: 4. Dezember 2026',
      p(t('Die MiSpeL-Festlegung wurde am 1. Oktober 2026 beschlossen. Bis einschließlich 30. September 2027 ist die Anwendung nur mit Einverständnis des zuständigen Netz- und Messstellenbetreibers möglich. Für die Pauschaloption ist zusätzlich die beihilferechtliche Genehmigung der gesetzlichen Grundlage durch die EU-Kommission abzuwarten. Die EEG-Förderung unter den neuen Optionen setzt für die betreffenden Anlagen die Direktvermarktung mit Marktprämie voraus.')),
      p(t('Quelle: '), link('Bundesnetzagentur – MiSpeL-Festlegung', 'https://www.bundesnetzagentur.de/1067830', { newTab: true }), t('. Vor einer Umstellung sind der aktuelle Rechtsstand und das konkrete Mess- und Vertragsmodell zu prüfen.'))),
    {
      id: uid(), blockType: 'rechner', vorlage: 'mispel-wirtschaftlichkeit',
      titel: 'MiSpeL-Rechner: Deinen möglichen Mehrerlös berechnen',
      // Legacy required V2H defaults are hidden for this template and ignored by its renderer.
      mehrinvestitionEuro: 3000, nutzenergieKwhJahr: 1500, wirkungsgradProzent: 80, strompreisCent: 35, einspeiseverguetungCent: 8,
      erklaerung: 'Die Rechnung vergleicht zusätzliche Handelsumsätze mit Einkauf, Verschleiß, Fixkosten und der Veränderung deiner bisherigen PV-Erlöse. Eigenverbrauch und PV-Einspeisemenge bleiben im Modell unverändert. Die Förderobergrenze dient nur der Orientierung; Marktprämie, Saldierung und Erstattungen werden nicht automatisch berechnet.',
    },
    textBlock(
      h('h2', t('So funktioniert die Beispielrechnung')),
      p(t('Angenommen, du hast 10 kWp Photovoltaik und pro zusätzlichem Handelszyklus tatsächlich 5 kWh AC-Ladeenergie verfügbar. Bei 150 Handelszyklen im Jahr kaufst du 750 kWh. Mit einem Gesamtwirkungsgrad von 90 % gelangen 675 kWh zurück ins Netz.')),
      p(t('Wir nehmen beispielhaft 15 Cent je kWh effektive Bezugskosten, 25 Cent je kWh effektiven Verkaufserlös, 4 Cent Verschleiß je kWh Ladestrom und 60 Euro zusätzliche jährliche Fixkosten an. Das sind keine aktuellen Marktpreise oder verbindlichen Tarife.')),
    ),
    tabelleBlock('Beispiel: Handelsbilanz ohne Änderung der PV-Erlöse', [
      { spalte1: 'Stromverkauf (675 kWh × 25 ct)', spalte2: '+168,75 €' },
      { spalte1: 'Stromeinkauf (750 kWh × 15 ct)', spalte2: '−112,50 €' },
      { spalte1: 'Kalkulatorischer Verschleiß', spalte2: '−30,00 €' },
      { spalte1: 'Zusätzliche Fixkosten', spalte2: '−60,00 €' },
      { spalte1: 'Mehrwert vor Steuern', spalte2: '−33,75 €/Jahr' },
    ]),
    textBlock(
      p(t('Trotz eines Preisunterschieds von 10 Cent pro Kilowattstunde verliert dieses Szenario Geld. Erst bei einem effektiven Verkaufserlös von 30 Cent pro Kilowattstunde wäre die Rechnung unter diesen Annahmen ausgeglichen. Fallen die bisherigen PV-Erlöse zusätzlich, steigt die notwendige Verkaufsschwelle.')),
      h('h2', t('Was bedeutet die Pauschaloption für meine EEG-Erlöse?')),
      p(t('Bei passenden PV-Anlagen mit höchstens 30 kWp hinter einer Einspeisestelle liegt die rechnerische Förderobergrenze bei 500 kWh je kWp und Kalenderjahr. Bei 10 kWp sind das 5.000 kWh. Wenn du bereits 6.500 kWh Solarstrom einspeist und zusätzlich 675 kWh aus Handelszyklen zurücklieferst, beträgt die gesamte modellierte Einspeisung 7.175 kWh. Rechnerisch liegen dann 2.175 kWh über der Förderobergrenze.')),
      p(t('Diese Mengen sind nicht mit tatsächlichen Marktprämienzahlungen gleichzusetzen. Strom oberhalb der Förderobergrenze kann weiterhin am Markt verkauft werden. Für die Saldierung zuvor aus dem Netz bezogener Strommengen gelten eigene Schwellen und Voraussetzungen; sie beginnt nicht automatisch dort, wo die Förderobergrenze endet. Der Rechner berechnet diese Saldierung bewusst nicht.')),
      p(t('Vergleiche deshalb den bisherigen mittleren PV-Erlös mit dem erwarteten künftigen Durchschnittserlös einschließlich gegebenenfalls anfallender Marktprämie über die gesamte bisherige PV-Einspeisung. Der anzulegende Wert ist hierfür nicht automatisch der richtige Preis. Im Rechner wird keine weitere Marktprämie auf die zusätzlichen Handelsmengen aufgeschlagen.')),
      h('h2', t('Drei Betriebsweisen im Vergleich')),
    ),
    tabelleBlock('Welcher Speicherbetrieb passt zu dir?', [
      { spalte1: 'Klassischer PV-Speicher', spalte2: 'Solarstrom selbst nutzen, Überschüsse einspeisen. Maßstab: vermiedener Netzbezug und bisherige Einspeiseerlöse.' },
      { spalte1: 'Dynamischer Stromtarif', spalte2: 'Günstige Netzladezeiten für den eigenen Verbrauch nutzen. Kein zusätzlicher Verkauf im Modell.' },
      { spalte1: 'MiSpeL mit Direktvermarktung', spalte2: 'Zusätzlich marktgerechte Rückspeisung bei passender Technik, Messung und Verträgen; Mehrerlöse gegen alle Mehrkosten rechnen.' },
    ]),
    textBlock(
      p(t('Der Rechner vergleicht das Handelsszenario mit der bisherigen Betriebsweise bei unverändertem Eigenverbrauch. Für das reine Netzladen zum Eigenverbrauch lies unseren Beitrag über '), link('dynamische Stromtarife mit PV und Speicher', '/strom-energiemanagement/dynamischer-stromtarif-pv-speicher-lohnt-sich'), t('. Dort ist die vermiedene teurere Bezugsenergie der wirtschaftliche Nutzen – nicht der Stromverkauf.')),
      h('h2', t('Welche Kosten und technischen Grenzen solltest du prüfen?')),
      ul('Effektive Einkaufskosten inklusive Preisaufschlägen, Abgaben, Netzentgelten und nur vertraglich bestätigten Erstattungen.',
        'Tatsächlich erzielbarer Verkaufserlös und laufende Direktvermarktungs- oder Messkosten.',
        'Freie Ladeenergie nach Eigenverbrauch und Notstromreserve sowie verfügbare Lade- und Entladeleistung.',
        'AC-zu-AC-Wirkungsgrad, zusätzliche Standby-Verluste und kalkulatorischer Verschleiß.',
        'Herstellerfreigaben, Garantiebedingungen, Messkonzept, Netzanschluss und geeignete Steuerung.'),
      p(t('Eine größere Batterie führt nicht automatisch zu einem höheren Gewinn. Wenn im Sommer der Speicher bereits für PV-Überschüsse benötigt wird, steht diese Kapazität nicht gleichzeitig für zusätzliche Handelszyklen bereit. Lies dazu auch, '), link('wie groß ein Stromspeicher sein sollte', '/stromspeicher/wie-gross-sollte-ein-stromspeicher-sein'), t('.')),
    ),
    tippBlock('Eigenverbrauch und Reserve zuerst',
      p(t('Du solltest entscheiden können, wie viel Kapazität für dein Haus, deine Reserve und eine freiwillige Vermarktung zur Verfügung steht. Ein lokales Energiemanagement kann die Anlage auch unabhängig von einer Cloud betreiben; die eigentliche Marktteilnahme erfordert dennoch passende externe Marktpartner und Kommunikation. Nicht jede Anlage und jeder Anbieter unterstützt diese Kombination.'))),
    textBlock(
      h('h2', t('Unser Fazit: Mehrerlös statt Umsatzversprechen')),
      p(t('MiSpeL eröffnet interessante neue Betriebsmodelle. Ob sie sich lohnen, hängt von den tatsächlich verfügbaren Preisfenstern, der verbleibenden Speicherkapazität, den Gebühren und den bisherigen PV-Erlösen ab. Prüfe bei einem bestehenden Speicher zuerst die zusätzliche Wirtschaftlichkeit. Bei einer Neuanschaffung gehören auch die Investitionskosten in den Vergleich.')),
      p(t('Unser Rechner ersetzt keine viertelstundengenaue Simulation und keine individuelle Prüfung der Förder- und Saldierungsregeln. Er hilft dir aber, die richtige Frage zu stellen: Was bleibt nach allen berücksichtigten Kosten wirklich übrig?')),
    ),
    { id: uid(), blockType: 'conversion', titel: 'Ist dein Stromspeicher bereit für MiSpeL?', text: 'Wir prüfen mit dir am Niederrhein, ob Technik, Messkonzept und wirtschaftliche Betriebsweise zusammenpassen. Ohne verpflichtende Bindung an einen von PEAK.Energy vermarkteten Batteriepool.', ziel: 'stromspeicher', buttonText: 'Speicher persönlich beraten lassen', vertrauen: true },
  ],
  faq: [
    faqItem('Wie viel Geld kann ich mit MiSpeL verdienen?', 'Das hängt von der verfügbaren Ladeenergie, erreichbaren Zyklen, effektiven Einkaufs- und Verkaufspreisen, Wirkungsgrad, Verschleiß und Gebühren ab. Auch der bisherige PV-Erlös kann sich ändern. Ein negativer Mehrwert ist möglich.'),
    faqItem('Gilt die Pauschaloption auch bei mehr als 30 kWp?', 'Nein. Die Pauschaloption ist für geeignete Konstellationen mit insgesamt höchstens 30 kWp PV hinter einer Einspeisestelle vorgesehen. Für größere Anlagen ist die Abgrenzungsoption zu prüfen.'),
    faqItem('Bekomme ich für 500 kWh je kWp automatisch meine bisherige Einspeisevergütung?', 'Nein. Das ist eine rechnerische Förderobergrenze. Die neue Förderlogik bezieht sich auf Direktvermarktung mit Marktprämie und setzt die Einhaltung der weiteren Voraussetzungen voraus.'),
    faqItem('Berechnet der MiSpeL-Rechner auch die Erstattung von Netzentgelten und Umlagen?', 'Nein. Erstattungen werden nicht pauschal angenommen. Gib sie nur im effektiven Einkaufspreis ein, wenn die konkrete Vertrags- und Abrechnungssituation sie rechtfertigt.'),
    faqItem('Kann ich meinen bestehenden Speicher sofort umstellen?', 'Nicht ohne Prüfung. Mess- und Vermarktungskonzept, Herstellerfreigaben, Netzanschluss und aktuelle rechtliche Voraussetzungen müssen passen. Für die Pauschaloption ist die EU-beihilferechtliche Genehmigung abzuwarten.'),
  ],
}

async function main() {
  const args = process.argv.slice(2)
  if (args.length > 1 || (args.length === 1 && args[0] !== '--apply')) throw new Error('Aufruf: node scripts/ratgeber/mispel-rechner.mjs [--apply]')
  if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL fehlt')
  const client = new MongoClient(process.env.DATABASE_URL)
  try {
    await client.connect()
    const col = client.db(resolvePayloadDbName(process.env.DATABASE_URL)).collection('ratgebers')
    const existing = await col.findOne({ slug: article.slug }, { projection: { _id: 1, status: 1 } })
    if (existing) { console.log('Artikel vorhanden – keine Änderung. Status:', existing.status); return }
    console.log('Neuer Entwurf:', '/' + article.kategorie + '/' + article.slug, 'Blöcke:', article.inhalt.length)
    if (!args.includes('--apply')) { console.log('Dry-run: keine Schreibzugriffe'); return }
    const now = new Date()
    const result = await col.updateOne({ slug: article.slug }, {
      $setOnInsert: { ...article, _id: new ObjectId(), createdAt: now, updatedAt: now, publishedAt: null, titelbild: null, relatedArticles: [] }
    }, { upsert: true })
    console.log(result.upsertedCount ? 'Entwurf erstellt – fachlich prüfen und im CMS freigeben.' : 'Artikel zwischenzeitlich vorhanden – keine Änderung.')
  } finally { await client.close() }
}

import { pathToFileURL } from 'node:url'
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await main()
