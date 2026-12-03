import { upsertRatgeberArticle } from './_articleFactory.mjs'
import { withBidirektionalesLadenVisuals } from './_bidiVisuals.mjs'
import {
  t,
  bold,
  link,
  p,
  h,
  ul,
  summaryPoint,
  textBlock,
  hinweisBlock,
  tippBlock,
  tabelleBlock,
  ctaBlock,
  faqItem,
  seo,
} from './_helpers.mjs'

const article = {
  titel: 'Bidirektionales Laden: Wenn das E-Auto zum Stromspeicher wird',
  slug: 'bidirektionales-laden',
  kategorie: 'wallbox',
  status: 'veroeffentlicht',
  teaser:
    'Ein E-Auto hat 40 bis 100 kWh Batterie an Bord – das Fünf- bis Zehnfache eines Heimspeichers. Bidirektionales Laden macht diese Kapazität fürs Haus und fürs Netz nutzbar. 2026 fallen dafür wichtige regulatorische Hürden. Was V2H und V2G können, was heute schon geht und worauf man beim Wallbox-Kauf achten sollte.',
  lesezeit: 13,
  seo: seo(
    'Bidirektionales Laden erklärt: V2H, V2G & Stand 2026 | PEAK.Energy',
    'Bidirektionales Laden 2026: Vehicle-to-Home und Vehicle-to-Grid erklärt – rechtlicher Stand (MiSpeL, VDE-Norm, ISO 15118-20), verfügbare Technik und ehrliche Einordnung.',
  ),
  zusammenfassung: [
    summaryPoint(
      bold('V2H (Vehicle-to-Home)'),
      t(' versorgt das eigene Haus aus der Autobatterie, '),
      bold('V2G (Vehicle-to-Grid)'),
      t(' speist ins Netz zurück und vermarktet die Flexibilität – zwei verwandte, aber verschiedene Anwendungen.'),
    ),
    summaryPoint(
      t('Die Regulatorik zieht nach: Die '),
      bold('MiSpeL-Festlegung vom Oktober 2026'),
      t(' schafft neue Regeln zur Strommengenabgrenzung. Die Umsetzung erfolgt schrittweise; VDE-AR-N 4105 und EU-Kommunikationsstandards schaffen technische Grundlagen.'),
    ),
    summaryPoint(
      t('Praktisch braucht es heute drei Dinge: ein '),
      bold('bidirektional fähiges Fahrzeug'),
      t(', eine '),
      bold('kompatible bidirektionale Ladeeinrichtung'),
      t(' (AC oder DC, je nach Fahrzeugfreigabe) und ein Energiemanagement, das die Flüsse steuert – das Angebot wächst, ist aber noch überschaubar.'),
    ),
    summaryPoint(
      t('Der Batterieverschleiß hängt vom Ladezustand, der Temperatur, der Leistung, dem Energiedurchsatz und der Zellchemie ab. Herstellerfreigabe und Garantiebedingungen sind entscheidend.'),
    ),
  ],
  inhalt: withBidirektionalesLadenVisuals([
    textBlock(
      h('h2', t('Die Idee: 60 kWh stehen nutzlos in der Garage')),
      p(
        t('Ein durchschnittliches E-Auto steht über 90 % der Zeit – mit einer Batterie, die den Tagesverbrauch eines Einfamilienhauses fünf- bis zehnmal decken könnte. Bidirektionales Laden dreht den Ladestecker um: Das Auto nimmt Strom nicht nur auf, sondern gibt ihn gezielt wieder ab. Damit wird die teuerste Komponente des Fahrzeugs vom Stehzeug zum größten Speicher des Hauses.'),
      ),
      p(
        t('Die Anwendungen unterscheiden sich im Ziel: '),
        bold('V2L (Vehicle-to-Load)'),
        t(' versorgt einzelne Geräte über eine Steckdose am Auto – nett fürs Camping, energiewirtschaftlich irrelevant. '),
        bold('V2H (Vehicle-to-Home)'),
        t(' speist ins Hausnetz: PV-Überschuss vom Wochenende deckt den Montagabend, das Auto übernimmt die Rolle des Heimspeichers oder ergänzt ihn. '),
        bold('V2G (Vehicle-to-Grid)'),
        t(' geht den letzten Schritt und vermarktet die Batterie am Strommarkt – gegen Vergütung, gebündelt über Aggregatoren.'),
      ),
    ),
    textBlock(
      h('h2', t('Was sich 2025/2026 regulatorisch getan hat')),
      ul(
        p(
          bold('Netzentgelte und Umlagen:'),
          t(' Für aus dem Netz bezogenen und später wieder ins Netz eingespeisten Strom sind Entlastungen unter bestimmten Voraussetzungen vorgesehen. Das ist keine pauschale Befreiung für jeden Ladevorgang oder den Verbrauch im Haus. Maßgeblich sind Messkonzept, Abrechnung und die anwendbaren Regelungen.'),
        ),
        p(
          bold('VDE-Anwendungsregel für bidirektionale Wallboxen:'),
          t(' Die VDE-AR-N 4105:2026 enthält Anforderungen und Nachweisverfahren für rückspeisefähige Ladeeinrichtungen. Netzanschluss, Schutzkonzept und Anmeldung sind mit dem zuständigen Netzbetreiber abzustimmen. Quelle: '),
          link('VDE FNN – Technische Anschlussregeln', 'https://www.vde.com/de/fnn/themen/tar/tar-niederspannung/erzeugungsanlagen-am-niederspannungsnetz-vde-ar-n-4105-2018', { newTab: true }),
          t('.'),
        ),
        p(
          bold('ISO 15118-20:'),
          t(' Die delegierte EU-Verordnung 2025/656 enthält ab 1. Januar 2027 Anforderungen für bestimmte neu errichtete oder erneuerte Ladepunkte, unter anderem private Ladepunkte der Modi 3 und 4 mit erweiterten Ladefunktionen über High-Level-Kommunikation. Die Norm allein garantiert keine V2H-Freigabe oder universelle Kompatibilität. Quelle: '),
          link('EU-Verordnung 2025/656', 'https://eur-lex.europa.eu/eli/reg_del/2025/656/oj', { newTab: true }),
          t('.'),
        ),
        p(
          bold('Messwesen – MiSpeL:'),
          t(' Am 1. Oktober 2026 hat die Bundesnetzagentur die Festlegung zur Marktintegration von Speichern und Ladepunkten beschlossen. Die Übergangszeit für Netz- und Messstellenbetreiber läuft bis Ende September 2027. Eine frühere Anwendung ist im Einvernehmen möglich; für die Pauschaloption ist die beihilferechtliche Genehmigung der gesetzlichen Grundlage abzuwarten. Quelle: '),
          link('Bundesnetzagentur – MiSpeL', 'https://www.bundesnetzagentur.de/1067830', { newTab: true }),
          t('.'),
        ),
      ),
    ),
    tabelleBlock('V2H und V2G im Vergleich', [
      {
        spalte1: 'V2H (Vehicle-to-Home)',
        spalte2: 'Eigenverbrauch maximieren, Notstrom-Option',
        spalte3: 'Mit freigegebenem Fahrzeug und kompatibler Ladeeinrichtung möglich; Notstrom nur mit separater Systemfreigabe',
      },
      {
        spalte1: 'V2G (Vehicle-to-Grid)',
        spalte2: 'Vermarktung am Strommarkt, Netzdienstleistung',
        spalte3: 'Erste Angebote über Aggregatoren, zunächst v. a. für Flotten – Privatmarkt im Aufbau',
      },
      {
        spalte1: 'Voraussetzung Fahrzeug',
        spalte2: 'Bidirektionale Freigabe des Herstellers',
        spalte3: 'Modellliste wächst – vor dem Autokauf explizit prüfen, inkl. Garantiebedingungen',
      },
      {
        spalte1: 'Voraussetzung Wallbox',
        spalte2: 'Kompatible AC- oder DC-Ladeeinrichtung',
        spalte3: 'Bei DC liegt die Umwandlung außerhalb des Autos; bei AC muss der Onboard-Lader rückspeisefähig sein',
      },
      {
        spalte1: 'Voraussetzung System',
        spalte2: 'HEMS + Anmeldung beim Netzbetreiber',
        spalte3: 'Steuerung der Energieflüsse, §14a-konforme Einbindung, passendes Messkonzept',
      },
    ]),
    textBlock(
      h('h2', t('AC oder DC: Wo findet die Stromumwandlung statt?')),
      p(
        t('Die Traktionsbatterie speichert Gleichstrom. Bei AC-bidirektionalem Laden übernimmt der rückspeisefähige Onboard-Lader im Auto die Umwandlung zwischen Gleich- und Wechselstrom. Die Ladeeinrichtung übernimmt unter anderem Kommunikation, Freigabe und Überwachung. Bei DC-bidirektionalem Laden erfolgt die Umwandlung außerhalb des Autos, etwa in der Ladestation oder im gekoppelten Hausenergiesystem.'),
      ),
      p(
        t('Eine gewöhnliche AC-Wallbox wird dadurch nicht automatisch bidirektional. Fahrzeug, Ladeeinrichtung, Software, Schutzfunktionen und Hausenergiesystem müssen als Kombination geeignet sein. Eine DC-Lösung ist ebenfalls nicht automatisch effizienter: Entscheidend ist der Wirkungsgrad des gesamten Energiepfads bei der tatsächlich benötigten Leistung.'),
      ),
    ),
    textBlock(
      h('h2', t('Welche Autos und Wallboxen passen zusammen?')),
      p(
        t('Stand: 3. Dezember 2026. Die folgende Auswahl beruht auf Herstellerinformationen und unterscheidet nutzbare Funktionen von angekündigten Angeboten. Sie ist keine vollständige Marktübersicht oder Lieferzusage. Prüfe vor dem Kauf Modelljahr, Batteriegröße, Software, Garantie, Netzanschluss und die Freigabe der konkreten Kombination.'),
      ),
    ),
    tabelleBlock('Beispiele für Fahrzeug- und Ladekombinationen (Stand Dezember 2026)', [
      {
        spalte1: 'VW ID.-Modelle ab Software 3.5 und 77 kWh, bzw. neue ID.-Modelle mit Software 6',
        spalte2: 'V2H: kompatible bidirektionale DC-Wallbox laut VW-Freigabe',
        spalte3: 'Beispiel: E3/DC EDISON V2H mit geeignetem Hauskraftwerk; konkrete Fahrzeug-/Systemfreigabe prüfen',
      },
      {
        spalte1: 'Hyundai IONIQ 5, 6, 9; KONA Elektro ab Modelljahr 2024',
        spalte2: 'V2L: fahrzeugspezifischer Adapter oder Bordsteckdose',
        spalte3: 'Keine allgemeine V2H-/V2G-Freigabe daraus ableitbar',
      },
      {
        spalte1: 'Kompatible VW-, VW-Nutzfahrzeuge- und CUPRA-Modelle',
        spalte2: 'V2G: Elli BiDi Charger mit vorgesehenem Tarif und App',
        spalte3: 'Produktpaket im Juni 2026 vorgestellt; konkrete Buchbarkeit und Freigabe separat prüfen',
      },
    ]),
    textBlock(
      p(
        t('Herstellerquellen: '),
        link('Volkswagen – Bidirektionales Laden', 'https://www.volkswagen.de/de/elektromobilitaet/laden/laden-zuhause/bidirektionales-laden.html', { newTab: true }),
        t('; '),
        link('E3/DC – EDISON V2H mit VW ID.', 'https://www.e3dc.com/elektroautos-werden-stromspeicher-fuer-gebaeude/', { newTab: true }),
        t('; '),
        link('Hyundai – V2L und V2H', 'https://www.hyundai.com/de/de/elektromobilitaet/laden/ladetechnologie/bidirektionales-laden.html', { newTab: true }),
        t('; '),
        link('Volkswagen Group – Elli V2G-Angebot', 'https://www.volkswagen-group.com/de/pressemitteilungen/volkswagen-group-und-elli-bringen-vehicle-to-grid-laden-in-den-volumenmarkt-20489', { newTab: true }),
        t('.'),
      ),
    ),
    hinweisBlock(
      'Macht V2H den Heimspeicher überflüssig?',
      p(
        t('Nicht so schnell. Das Auto ist nicht immer zu Hause – ausgerechnet tagsüber, wenn die PV liefert, steht es oft beim Arbeitgeber. Der stationäre Speicher ist immer da, arbeitet unabhängig vom Fahrplan und ist auf tägliche Zyklen ausgelegt. Realistisch ist ein Zusammenspiel: Der Heimspeicher deckt die tägliche Grundlast, das Auto bringt die große Reserve für Schlechtwetterphasen, hohe Preisstunden oder Notstrom. Wie ein HEMS beide koordiniert, zeigt unser Beitrag zum Energiemanagement.'),
      ),
    ),
    textBlock(
      h('h2', t('Rechnet sich das schon?')),
      p(
        t('Ehrliche Antwort: Es kommt darauf an. Die Mehrkosten entstehen durch die bidirektionale Ladeeinrichtung und gegebenenfalls zusätzliche Mess-, Schutz- und Steuerungstechnik. Dem stehen vermiedener Netzbezug, mögliche Erlöse aus Vermarktung und gegebenenfalls ein kleinerer stationärer Speicher gegenüber. Entscheidend ist der zusätzliche Nutzen gegenüber der bereits vorhandenen Anlage.'),
      ),
      p(
        t('Zusätzlicher Energiedurchsatz kann die Batteriealterung erhöhen. Ein schonendes Ladefenster kann andere Alterungseinflüsse reduzieren, ist aber keine Garantie für weniger Verschleiß. Pauschale Prozentwerte über zehn Jahre sind ohne konkrete Zellchemie und Betriebsstrategie nicht belastbar. Prüfe die Garantiebedingungen und plane eine ausreichende Fahrreserve.'),
      ),
    ),
    textBlock(
      h('h2', t('Wirkungsgrad und Umwandlungsverluste bei V2H')),
      p(
        t('Beim Laden und Entladen entstehen Verluste in der Leistungselektronik, im Akku und durch den Eigenverbrauch der aktiven Systeme. Besonders bei geringer Hauslast können feste Betriebsverbräuche einen großen Anteil ausmachen. Beispiel zur Veranschaulichung: Benötigt ein System beim Entladen zusätzlich 100 W aus der Batterie, müssen bei 200 W nutzbarer Hausleistung allein dafür insgesamt 300 W bereitgestellt werden. Das entspricht rund 67 % Wirkungsgrad vor weiteren Verlusten. Bei 2.000 W Nutzleistung wären es rund 95 %. Die 100 W sind eine Rechenannahme, kein gemessener Gerätewert.'),
      ),
      p(
        t('Für die Wirtschaftlichkeit zählt die gesamte Energie vom Ladepunkt bis zum Hausverbrauch. Bei einem angenommenen Gesamtwirkungsgrad von 80 % müssen für 4 kWh nutzbaren Strom 5 kWh geladen werden. Ein vorhandener Heimspeicher kann bei niedriger Grundlast die bessere Wahl sein; prüfe daher Teillastwirkungsgrad, Mindestleistung, Standby-Verbrauch und Abschaltstrategie des konkreten Systems.'),
      ),
    ),
    textBlock(
      h('h2', t('Was kostet V2H – zwei Rechenbeispiele')),
      p(
        t('Wir vergleichen nur den zusätzlichen Nutzen gegenüber einer normalen Wallbox und nehmen beispielhaft 3.000 Euro Mehrinvestition, 80 % Gesamtwirkungsgrad, 35 ct/kWh vermiedenen Netzstrom und 8 ct/kWh entgangene PV-Einspeisevergütung an. Das sind frei gewählte Rechenwerte, keine Marktpreise oder garantierte Vergütung.'),
      ),
    ),
    tabelleBlock('V2H-Wirtschaftlichkeit bei Nutzung von überschüssigem PV-Strom', [
      {
        spalte1: 'Gelegentlich: 500 kWh/Jahr zusätzlich im Haus genutzt',
        spalte2: '625 kWh PV-Ladung; 175 Euro vermiedener Bezug minus 50 Euro entgangene Einspeisung',
        spalte3: '125 Euro/Jahr; einfache Amortisation der angenommenen Mehrkosten: 24 Jahre',
      },
      {
        spalte1: 'Regelmäßig: 1.500 kWh/Jahr zusätzlich im Haus genutzt',
        spalte2: '1.875 kWh PV-Ladung; 525 Euro vermiedener Bezug minus 150 Euro entgangene Einspeisung',
        spalte3: '375 Euro/Jahr; einfache Amortisation: 8 Jahre',
      },
    ]),
    textBlock(
      p(
        t('Die Rechnung enthält weder Finanzierung, Wartung, Batterieverschleiß noch mögliche zusätzliche Tarif- und Messkosten. V2G-Erlöse sind nicht enthalten. Bei vorhandenem Heimspeicher darf nur der zusätzliche Eigenverbrauch angesetzt werden. Auch bei Netzladung muss der vollständige Bezugspreis inklusive aller Preisbestandteile durch den Wirkungsgrad geteilt werden. Ein günstiger Börsenpreis allein reicht nicht aus.'),
      ),
    ),
    tippBlock(
      'Heute kaufen, ohne sich zu verbauen',
      p(
        t('Wer jetzt Wallbox oder E-Auto anschafft und bidirektional später nutzen will, sollte drei Dinge tun: ein Fahrzeug mit angekündigter oder vorhandener Bidirektional-Freigabe wählen (und die Garantiebedingungen lesen), bei der Wallbox auf ISO-15118-Fähigkeit achten, und die Hausinstallation mit offenem Energiemanagement und ausreichend Platz im Zählerschrank vorbereiten. Das kann den späteren Umbau vereinfachen; ein reiner Gerätetausch ist aber nicht garantiert. Genau dieser Denkweise folgt auch unser PEAK.Flex-Ansatz: Flexibilität im Haus aufbauen, bevor der Markt sie vergütet.'),
      ),
    ),
    textBlock(
      h('h2', t('Unser Fazit')),
      p(
        t('Bidirektionales Laden ist kein Hype mehr, sondern ein Markt im Hochlauf: Die technischen und regulatorischen Grundlagen entwickeln sich weiter; die praktische Umsetzung und Freigabe sind noch nicht flächendeckend abgeschlossen. Für die breite Masse der Einfamilienhäuser ist V2H der naheliegende Einstieg – V2G folgt, sobald Aggregator-Angebote den Privatmarkt erreichen.'),
      ),
      p(
        bold('Unsere Empfehlung: vorbereiten statt abwarten oder überstürzen.'),
        t(' Wer heute PV, Speicher und Wallbox plant, sollte die bidirektionale Zukunft in Schnittstellen und Auslegung mitdenken – und einsteigen, wenn Fahrzeug und Wallbox-Preis für den eigenen Fall passen. Wir beraten dazu herstelleroffen und ohne Glaskugel-Versprechen.'),
      ),
    ),
    ctaBlock({
      titel: 'Ladeinfrastruktur zukunftssicher planen',
      text:
        'Wallbox, PV und Energiemanagement so geplant, dass bidirektionales Laden andocken kann, sobald es für Sie passt – herstelleroffen und §14a-konform.',
      buttonText: 'Beratung anfragen',
      buttonLink: '/kontakt',
    }),
  ]),
  faq: [
    faqItem(
      'Welche Autos können heute bidirektional laden?',
      'Die Liste wächst laufend – freigegeben haben u. a. mehrere asiatische und europäische Hersteller einzelne Modelle, teils nur V2L, teils volles V2H/V2G. Da sich Freigaben und Garantiebedingungen schnell ändern, gehört die Frage konkret in die Kaufberatung: nicht „kann die Marke das", sondern „ist dieses Modell mit dieser Software für V2H freigegeben".',
    ),
    faqItem(
      'Brauche ich eine spezielle Wallbox?',
      'Ja. Für V2H oder V2G brauchst du eine zum Fahrzeug passende rückspeisefähige Ladeeinrichtung. Bei AC erfolgt die Umwandlung im Fahrzeug, bei DC außerhalb des Fahrzeugs. Kläre die konkrete Systemfreigabe, den Netzanschluss und die Anmeldung beim Netzbetreiber.',
    ),
    faqItem(
      'Schadet Rückspeisen der Autobatterie?',
      'Zusätzlicher Energiedurchsatz kann Verschleiß verursachen; Ladefenster, Temperatur, Leistung und Zellchemie beeinflussen die Alterung. Ein pauschaler Kapazitätsverlust lässt sich nicht angeben. Prüfe die Garantie und mögliche Grenzen für die Rückspeisung.',
    ),
    faqItem(
      'Kann ich mit V2H mein Haus bei Stromausfall versorgen?',
      'Prinzipiell ja – wenn Wallbox und Hausinstallation für Insel-/Ersatzstrombetrieb ausgelegt sind, analog zum Heimspeicher-Backup: Umschalteinrichtung, Netztrennung, Lastkonzept. Die mögliche Überbrückungsdauer hängt von nutzbarer Kapazität, Fahrreserve, Last und Systemverlusten ab. Die Anforderungen erklären wir im Beitrag „Notstrom und Backup nachrüsten".',
    ),
    faqItem(
      'Verdiene ich mit V2G wirklich Geld?',
      'Ja, sofern ein passendes V2G-Angebot verfügbar ist und du dessen technische und vertragliche Voraussetzungen erfüllst. Aggregatoren bündeln Fahrzeugbatterien und vermarkten ihre Flexibilität; Vergütung, Kosten und verfügbare Standzeit entscheiden über den Nutzen. Kurzfristig liegt der greifbare Nutzen im V2H-Eigenverbrauch – besonders in Kombination mit einem dynamischen Stromtarif.',
    ),
  ],
}

await upsertRatgeberArticle(article)
