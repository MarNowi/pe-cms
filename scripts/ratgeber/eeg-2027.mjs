import { MongoClient } from 'mongodb'
import { resolvePayloadDbName } from './_db.mjs'
import { t, h, p, link, summaryPoint, textBlock, hinweisBlock, tippBlock, tabelleBlock, faqItem, ctaBlock, seo } from './_helpers.mjs'

const heading = label => h('h2', t(label))
const paragraph = value => p(t(value))
const article = {
  slug: 'eeg-2027',
  kategorie: 'solaranlage',
  cluster: 'pv-recht',
  status: 'veroeffentlicht',
  titel: 'EEG 2027 im Bundestag beschlossen – was ändert sich für dein Solardach?',
  teaser: 'Was bekommst du 2027 für deinen Solarstrom? Wir rechnen es für ein 10-kWp-Dach am Niederrhein durch und zeigen, wann die 50-Prozent-Grenze tatsächlich greift.',
  lesezeit: 4,
  seo: seo('EEG 2027 – Einspeisevergütung und 50-Prozent-Regel', 'Was der Bundestag für neue PV-Dachanlagen unter 20 kWp beschlossen hat. Mit Rechenbeispiel für 10 kWp und Tipps zur Speicherplanung.'),
  zusammenfassung: [
    summaryPoint(t('Für neue Dachanlagen unter 20 kWp sieht der Beschluss bei Inbetriebnahme 2027 oder 2028 eine feste Vergütung von 7 Cent je vergüteter Kilowattstunde vor.')),
    summaryPoint(t('50 Prozent beziehen sich auf die Leistung, die du im jeweiligen Moment ins Netz einspeist. Wie viel Strom du im Jahr erzeugst, ist eine andere Frage.')),
  ],
  inhalt: [
    hinweisBlock('Stand 12. Dezember 2026', paragraph('Der Bundestag hat die Novelle am 10. Dezember beschlossen. Wir beschreiben diesen Beschluss. Für deine Investition sind die verkündete Fassung, die Übergangsregeln und gegebenenfalls die beihilferechtliche Freigabe der EU maßgeblich.')),
    textBlock(
      heading('Was bringt dir eine Kilowattstunde vom Dach?'),
      paragraph('Wenn du in Kalkar eine Solaranlage planst, lohnt sich zuerst ein Blick auf deine Stromrechnung. Kostet dich eine Kilowattstunde aus dem Netz 35 Cent, sparst du beim direkten Verbrauch einer Kilowattstunde Solarstrom diese 35 Cent. Speist du sie für 7 Cent ein, bleiben dir 28 Cent weniger. Der Grundpreis deines Stromvertrags läuft in beiden Fällen weiter.'),
      paragraph('Für kleine Dachanlagen unter 20 kWp soll die feste Einspeisevergütung über 20 Jahre möglich bleiben. Die Zeile in der Tabelle richtet sich nach dem Jahr der Inbetriebnahme. Der Satz einer 2027 gestarteten Anlage sinkt also 2029 nicht automatisch auf 6,5 Cent.'),
    ),
    tabelleBlock('Feste Vergütung für neue Dachanlagen unter 20 kWp laut Bundestagsbeschluss', [
      { spalte1: 'Inbetriebnahme', spalte2: 'Vergütung je kWh' },
      { spalte1: '2027 oder 2028', spalte2: '7,00 ct' },
      { spalte1: '2029', spalte2: '6,50 ct' },
      { spalte1: '2030', spalte2: '6,00 ct' },
    ]),
    textBlock(
      heading('Wie viel macht der Unterschied zu 2026 aus?'),
      p(t('Nehmen wir ein Einfamilienhaus mit 10 kWp und 5.000 vergüteten Kilowattstunden Überschuss pro Jahr. Bei einer Inbetriebnahme im Dezember 2026 ergeben sich mit '), link('7,70 Cent je Kilowattstunde', '/solaranlage/einspeiseverguetung-photovoltaik-2026'), t(' genau 385 Euro. Bei 7 Cent wären es 350 Euro. Das sind 35 Euro Unterschied im Jahr.')),
      paragraph('Wir halten die vergütete Menge bewusst gleich. Ob durch Abregelung oder Zeiten ohne Vergütung weniger Kilowattstunden bezahlt werden, muss die Ertragsberechnung für dein Dach zeigen. Für größere Anlagen gelten 2026 zudem gestaffelte Sätze.'),
      heading('Was passiert mittags bei der 50-Prozent-Grenze?'),
      paragraph('Bei 10 kWp wären am Netzanschluss höchstens 5 kW Einspeisung erlaubt, solange die Grenze gilt. Stell dir vor, die Anlage könnte gerade 8 kW liefern. Im Haus laufen Verbraucher mit 1 kW und der Speicher lädt mit 2 kW. Die übrigen 5 kW fließen ins Netz. In diesem Moment geht durch die Grenze kein Strom verloren.'),
      paragraph('Ist der Speicher schon voll und bleibt der Verbrauch bei 1 kW, müssten bei gleicher Sonne 2 kW abgeregelt werden. Hält dieser Zustand eine halbe Stunde an, fehlt dir 1 kWh Ertrag. Wie oft das passiert, hängt unter anderem von Dachausrichtung, Verbrauch und Ladezeiten ab.'),
      paragraph('Unter 20 kWp soll die Begrenzung vorübergehend gelten, bis die Voraussetzungen für Messung und Steuerung einschließlich der erfolgreichen Prüfung durch den Netzbetreiber erfüllt sind. Für neue Dachanlagen ab 20 bis unter 100 kWp sieht der Beschluss die Begrenzung dauerhaft vor.'),
    ),
    tippBlock('Unser Tipp für sonnige Tage', p(t('Prüfe, wann dein Speicher voll ist. Wenn er schon vormittags vollgeladen ist, kann eine prognosebasierte Ladung Platz für die Mittagsspitze lassen. Ob sich mehr Kapazität lohnt, zeigen wir im '), link('Ratgeber zur Speichergröße und Wirtschaftlichkeit', '/stromspeicher/lohnt-sich-ein-stromspeicher'), t('.'))),
    textBlock(
      heading('Solltest du unter 20 kWp bleiben?'),
      paragraph('Bei 19 und 23 kWp auf demselben Dach würden wir beide Varianten durchrechnen. Die größere Anlage kann an trüben Wintertagen mehr Strom für die Wärmepumpe liefern. Dafür gehören die Kosten der zusätzlichen Module, die dauerhafte Einspeisegrenze und die Konditionen der Direktvermarktung ins Angebot. Genau 20 kWp liegen bereits außerhalb der Regel für kleine Dachanlagen.'),
      p(t('Für eine erste Einschätzung von Ertrag und Eigenverbrauch kannst du unseren '), link('Unabhängigkeitsrechner', '/rechner'), t(' nutzen. Prüfe den dort angegebenen Tarifstand, bevor du die Erlöse vergleichst.')),
      heading('Quellen und Änderungsverlauf'),
      p(t('12.12.2026 · Erste Fassung zum '), link('Beschluss des Bundestags vom 10. Dezember', 'https://www.bundestag.de/dokumente/textarchiv/2026/kw50-de-energiepolitik-1243970'), t('. Die Leistungsschwellen und Vergütungssätze findest du in der '), link('Drucksache 21/9691', 'https://dserver.bundestag.de/btd/21/096/2109691.pdf'), t(' (insbesondere Seiten 194 und 217–218).')),
    ),
    ctaBlock({ titel: 'Wie viel Solarstrom kannst du selbst nutzen?', text: 'Schick uns deinen Jahresverbrauch und sag uns, ob du ein E-Auto oder eine Wärmepumpe planst. Wir vergleichen die passenden Anlagengrößen für dein Dach am Niederrhein.', buttonText: 'Solaranlage planen', buttonLink: '/angebot/solaranlage' }),
  ],
  faq: [
    faqItem('Ändert sich die Vergütung meiner bestehenden Anlage?', 'Die Tabelle beschreibt neue Anlagen. Für deine bestehende Anlage sind das ursprüngliche Inbetriebnahmedatum und die einschlägigen Übergangsregeln entscheidend. Eine Erweiterung prüfen wir separat.'),
    faqItem('Muss ich für die 50-Prozent-Grenze einen Speicher kaufen?', 'Die Grenze betrifft die Einspeisung. Auch zeitlich verschiebbare Verbraucher wie ein E-Auto können Überschüsse aufnehmen. Ein Speicher lohnt sich nur, wenn du den gespeicherten Strom später sinnvoll nutzt.'),
  ],
}

const args = process.argv.slice(2)
if (!args.length) {
  console.log(JSON.stringify(article, null, 2))
} else if (args.length === 1 && args[0] === '--apply') {
  const url = process.env.DATABASE_URL
  if (!url) throw new Error('DATABASE_URL fehlt')
  const client = new MongoClient(url)
  try {
    await client.connect()
    const collection = client.db(resolvePayloadDbName(url)).collection('ratgebers')
    const now = new Date()
    const result = await collection.updateOne({ slug: article.slug }, {
      $setOnInsert: { ...article, createdAt: now, updatedAt: now, publishedAt: now, relatedArticles: [], titelbild: null },
    }, { upsert: true })
    console.log(result.upsertedCount ? 'EEG 2027 veröffentlicht' : 'Slug vorhanden – unverändert')
  } finally {
    await client.close()
  }
} else {
  throw new Error('Aufruf ohne Argumente zur Vorschau oder mit --apply zum Veröffentlichen')
}
