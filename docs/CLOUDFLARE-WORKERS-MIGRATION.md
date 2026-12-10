# AMARA · Migration von Pages zu Workers

**Stand 10. Dezember 2026 · Isoliertes Workers-Staging geprüft. Produktionsfreigabe offen.**

## Ausgangslage

Die folgende Bestandsaufnahme beschreibt den Beginn der Migration. Während
der Abnahme übernahm `amara-lodging-live` die Hauptadresse auf Pages. Die
aktuelle Domainzuordnung und das Rückfallziel stehen im
[Cutover-Runbook](CLOUDFLARE-WORKERS-CUTOVER.md).

| Oberfläche | Verifizierter Stand |
| --- | --- |
| Öffentliche Website | `amara-lodging.es` liefert die Lodgify-Website. `www.amara-lodging.es` antwortet mit 301 zur Hauptdomain. |
| Cloudflare Pages | Das Projekt `amara-staging` liefert die neue Astro-Website mit `noindex`. Beim Vergleich am 10. Dezember war Deployment `334a4acd-55de-4ef0-bf84-2a45cc51eae3` vom Pages-Branch `staging` mit Quelle `45adc2f447a7622237c600a48d2679c5f9cef564` aktiv. Die Bezeichnung Production im Pages-Projekt betrifft dessen Stamm-URL. |
| Alter Workers-Versuch | `amara-lodging.rob-boehmer.workers.dev` bedient den Stand von PR #153. Cloudflare meldete `f70ae6e2-d545-430a-9b05-dde741ea0bb2` mit 100 Prozent Traffic. Der historische PR lief mit 83 grünen Browser-Tests und einem durch drei High-Advisories blockierten Build-Job. |
| Basis dieses Branches | `75cef58455cf8ed5a5d7f5eae37b186363511710` mit der GA4-Beschränkung auf den live vorgesehenen Host. Die zugehörige CI war grün. |
| Neues Workers-Staging | [amara-lodging-migration-staging](https://amara-lodging-migration-staging.rob-boehmer.workers.dev/) · Version `3d77bd1c-1553-48dd-8e68-4d712f0b6b50`. Der Upload meldete ausschließlich das Assets-Binding. |

[Ausgangscommit](https://github.com/RSB1305/amara/commit/75cef58455cf8ed5a5d7f5eae37b186363511710) ·
[Historischer PR](https://github.com/RSB1305/amara/pull/153) ·
[Historischer CI-Lauf](https://github.com/RSB1305/amara/actions/runs/38793286153)

## Ist-Architektur und Umsetzung

Astro baut fünf Sprachversionen als einzelne HTML-Dateien ohne abschließenden
Slash. `PUBLIC_SITE_URL` steuert den kanonischen Ursprung. Die spanische
Standardsprache hat regulär kein Präfix. `public/_redirects` enthält 1.092
301-Regeln. `public/_headers` trägt den CSP- und Sicherheitssatz, die
`noindex`-Regeln für Pages und die Immutable-Regel für `/_astro/*`.

| Bestehender Einstieg | Methode und Zuständigkeit |
| --- | --- |
| `/api/booking/{availability,rates,quote,search-calendar,checkout}` | GET. Providerneutrale Eingaben und Antworten, feste Lodgify-Adapteroperationen. Checkout ist ein validierter 302 zu `checkout.lodgify.com`. Alle Antworten sind `no-store`. |
| `/api/guest/session` | Same-origin POST zur Buchungsprüfung, Same-origin DELETE zum Löschen des Cookies. Verschlüsselte Session, `HttpOnly`, `Secure`, `SameSite=Lax`, host-only. |
| `/api/guest/profile` | Same-origin GET. Liefert den Vornamen für die Begrüßung, mit privatem Cache-Verhalten. |
| `/api/weather/{frigiliana,nerja,tarifa,tarifa-kite,tarifa-warnings}` | GET. AEMET OpenData, bestehende Datenprojektion und Cache-Zeiten. |
| `/api/weather/guide-forecast` | GET. Open-Meteo, bestehende Koordinaten- und Cache-Logik. |
| `/guia-huesped/*`, `/en/guest-guide/*`, `/de/gaesteguide/*`, `/nl/gastengids/*`, `/sv/gastguide/*` | 37 Seiten pro Sprache hinter dem Gastzugang. Buchungsprüfung bei Anmeldung und stündliche Revalidierung. Öffentliche Zugangsformulare sowie ursprüngliche Root-Weiterleitungen bleiben zugänglich. |

Die Pages-Shims und `public/_routes.json` bleiben im Repository. Der Worker
dispatcht dieselben Geschäftslogiken direkt. `scripts/prepare-workers.mjs`
trennt 185 gerenderte Gästedokumente vom öffentlichen Asset-Bestand. Der
Worker liefert sie nach der bestehenden Sessionprüfung aus. Der
Asset-Bestand schließt Maps, interne Build-Dateien und die Pages-Routensteuerung
aus. Die Header-Datei für Workers übernimmt die bestehende Policy und fügt
`workers.dev`-Noindex sowie Cache- und Referrer-Regeln für die fünf Zugangsseiten
hinzu. Das Worker-Bundle übernimmt die Basisheader für eigene Antworten und
behält speziellere Header wie `Set-Cookie` und `Cache-Control` bei.

| Geänderte Dateien | Verantwortung |
| --- | --- |
| `wrangler.jsonc`, `worker/index.mjs`, `scripts/prepare-workers.mjs` | Zielkonfiguration, Asset-Trennung und Runtime-Dispatcher |
| `guest-experience/middleware.mjs`, `weather-gateway/*.mjs` | Gemeinsame Gastprüfung, bestehender Upstream-Fallback bei Cache-Lesefehlern |
| `package.json`, `package-lock.json`, `.gitignore` | Gesperrtes Wrangler 4.172.1, Build- und Testbefehle, ignorierte Artefakte. Die direkte Abhängigkeitsliste wächst um Wrangler. |
| `.github/workflows/check.yml`, `tests/workers/runtime.test.mjs` | Zusätzliche Cloudflare-Runtime-Prüfung bei erhaltenen Build- und Browser-Gates |
| `README.md`, `docs/AMARA_REGISTER.md`, `AMARA-BOOKING-ARCHITECTURE.md`, `AMARA-DNS-INVENTORY.md`, ADR und Runbooks | Übergang, Zielarchitektur, Abnahme und Rollback |

## Testmatrix

| ID | Funktionsbereich | Erwartung | Tatsächliches Verhalten | Umgebung | Ergebnis | Evidenz | Offene Risiken |
| --- | --- | --- | --- | --- | --- | --- | --- |
| WEB-01 | Startseiten, Navigation, fünf Sprachen, sechs Unterkünfte | 200, bisherige Routen und Inhalte | 511 Manifest-Routen mit dem bytegleichen Astro-Dokument ausgeliefert. 30 Unterkunftsseiten im Edge-Staging per HTTPS geprüft. | workerd, Workers-Staging | Bestanden | Runtime-Suite und Edge-Smoke | Andere noch nicht zusammengeführte Inhaltsänderungen liegen in eigenen Branches. |
| WEB-02 | Desktop und Mobil, Bilder und Schriften | Seite sichtbar, Medien laden, unveränderte Pfade | Drei Desktop- und drei Mobil-Navigationen je Plattform. Auf dem Worker zeigen beide Viewports die Startseite mit Bildern, Fonts und Skripten. | Chrome, Pages und Workers | Bestanden | Labortabelle unten | Die vollständige Interaktionssuite läuft separat in GitHub CI. |
| WEB-03 | Redirects, Slash, Query und 404 | Bestehende Redirectziele, echter 404 | Stichproben für Sprache, gebuchte Gäste, Lodgify und UTM. Cloudflare hat alle 1.092 Regeln akzeptiert. | workerd, Workers-Staging | Bestanden | Runtime-Suite und Edge-Smoke | Weitere Zoneneinstellungen erst mit der Live-Domain wirksam. |
| BKG-01 | Verfügbarkeit, Nichtverfügbarkeit, Raten und Aufenthaltsregeln | Providerneutrales GET, korrekte Tage und Währung | Synthetische verfügbare und gesperrte Tage, EUR, Mindest- und Maximalaufenthalt geprüft. | workerd, Contract-Tests | Bestanden | Runtime-Suite und Booking-Contracts | Live-Provider-Latenz und Konfiguration stehen aus. |
| BKG-02 | Kalender, Angebote und Teilfehler | Quote autoritativ, Teildaten bleiben nutzbar | Suchkalender und Quote mit Mock geprüft. Teilausfälle und Rate-Varianten durch vorhandene Contracts abgesichert. | workerd, Contract-Tests | Bestanden | Runtime-Suite und Booking-Contracts | Fachliche Live-Abnahme im kontrollierten Provider-Konto steht aus. |
| BKG-03 | Checkout und Providergrenze | Validiertes 302 zu Lodgify, reine Provider-Reads | Ziel und Query geprüft. Checkout löste keinen Provider-Fetch aus. Ungültige Eingaben und Methoden wurden abgewiesen. | workerd, Workers-Staging | Bestanden | Runtime-Suite, 400-Smoke-Responses | Vollständiger externer Browser-Buchungsweg steht aus. |
| BKG-04 | Fehlende Schlüssel und Upstream-Fehler | Kontrollierter Fehler, keine internen Details | Mock-502 der Quote, fehlender Schlüssel und öffentliche 400er geprüft. | workerd, Workers-Staging | Bestanden | Runtime-Suite und Edge-Smoke | Echter Provider-Timeout nur über dokumentierte Clientgrenze und Contract abgedeckt. |
| GST-01 | Anmeldung, Profil, Logout, fünf Sprachen | Valide Session, nur zugelassener Profilwert, Cookie löschen | Fünf synthetische Anmeldungen, jeweils Hub, Profil und Logout geprüft. Same-Origin und Methodengrenzen greifen. | workerd | Bestanden | Runtime-Suite | Autorisierter Testzugang am Cloudflare-Edge steht aus. |
| GST-02 | Expired, manipuliert, widerrufen, Revalidierung | Fail-closed oder erneuerter Cookie | Fehlerfälle und erfolgreiche Erneuerung mit synthetischen Daten geprüft. | workerd | Bestanden | Runtime-Suite | Keine reale Reservierung verwendet. |
| GST-03 | Alternative Pfade, Preview, direkte Asset-Zugriffe | Unautorisierter Zugriff ohne Dokument | Alle 185 kanonischen Ziele ohne Session, Varianten je Sprache, öffentliche Zugangspfade und interne Dateipfade geprüft. Die Cloudflare-Preview verweigerte fünf repräsentative Hubs. | workerd, Workers-Staging | Bestanden | Runtime-Suite, separater Upload und Edge-Smoke | Versions-URLs sind abgeschaltet. |
| SEC-01 | Cache, Header und Geheimnisse | Private Antworten bleiben privat, öffentliche Build-Artefakte frei von Secrets | Cache-Isolation nach authentifizierter Auslieferung verifiziert. Upload auf private HTML-Marker, bekannte private Felder und Server-Dateien geprüft. CSP und Standard-Header geprüft. | Build, workerd, Workers-Staging | Bestanden | Runtime-Suite und Edge-Smoke | Zonenspezifische Regeln am späteren Apex stehen aus. |
| WTH-01 | Wetter, Provider- und Cache-Fehler | GET, bisherige Prognose- und Cache-Semantik | AEMET-Städte und Open-Meteo mit Mock. Keine AEMET-Secrets im Staging, daher fünf kontrollierte 503s; Kite- und Warnungserfolge in den bestehenden Contracts. | workerd, Contracts, Workers-Staging | Bestanden | Runtime-Suite und Wetter-Contracts | Live-Wetter und Cache am späteren Custom Domain stehen aus. |
| SEO-01 | Canonical, hreflang, Robots, Sitemap, JSON-LD, Meta und Bilder | Bestehendes HTML, indexierbare URLs bleiben erhalten | 511 öffentliche Routen bytegleich zum selben Build. Structured-Data-, SEO-, Sitemap-, Routen- und Bildprüfungen grün. | Build, workerd, Workers-Staging | Bestanden | Astro-Postbuild, Contracts, Runtime-Suite, 30 Rental-Smokes | Search Console nach Umstellung prüfen. |
| ANA-01 | Preview und GA4 | `noindex`, keine Messanfragen vom Staging | Preview-Header auf allen fünf Locale-Startseiten. Chrome prüfte bei gesetzter Analytics-Einwilligung null GA4-Skripte und null Anfragen auf dem neuen Worker. | workerd, Workers-Staging | Bestanden | Edge- und Chrome-Smoke | Live-Consent, Buchungsereignisse und Cross-Domain-Zuordnung stehen am späteren Live-Setup aus. |
| INF-01 | Reproduzierbarer Build, Runtime, Konfiguration | Validierte Bytes und isolierter Deploy | Astro-Build mit allen Gates, Wrangler-Dry-Run, 9 Workers- und 155 Contract-Tests bestanden. Staging-Version mit 85 ms Startup und ohne produktive Bindings ausgerollt. | Lokal, Cloudflare | Bestanden | Build- und Deploy-Ausgabe | GitHub-Status am Prüf-PR auswerten. |
| INF-02 | Monitoring, Live-Secrets und Rollback | Diagnose sicher, Rückfall operativ vorbereitet | Logs für eigene, reduzierte Diagnose konfiguriert. Bestehende Heartbeats bleiben auf Pages. Code- und Domain-Rollback dokumentiert. | Repository und Cloudflare-Staging | Teilweise | [Deploy-Runbook](CLOUDFLARE-WORKERS-DEPLOY.md) | Live-Metriken, beide freigegebenen Secret-Sätze und ein tatsächlicher Rollback stehen aus. |
| CUT-01 | Lodgify, Domain, TLS, Mail und Search Console | Buchungshost unabhängig erreichbar, Domainwechsel rückstellbar | Headless Chrome erhielt beim Lodgify-Buchungseinstieg eine Cloudflare-Challenge mit HTTP 403. Separate Prüfung im erlaubten Buchungs- und Zugangssetup erforderlich. | Öffentliches HTTPS | Offen · No-Go | Edge- und Chrome-Probe, [Cutover-Runbook](CLOUDFLARE-WORKERS-CUTOVER.md) | Provider-Hauptdomain, Checkout, Live-Secrets und Live-Freigabe. |

## Performance und Kosten

Chrome-Labormessung vom selben Rechner am 10. Dezember. Drei frische
Browser-Kontexte je Host und Viewport, abwechselnd gemessen, ohne künstliche
Drosselung. Die Werte sind Mediane. Die aktive Pages-Vorschau enthält andere
redaktionelle Änderungen als der Workers-Kandidat. Die Messung liefert eine
Stichprobe, während das Runtime-Gate die Bytegleichheit des jeweiligen
Astro-Builds prüft.

| Plattform und Ansicht | TTFB | LCP | CLS | Requests ab demselben Host | Langsamstes Bild / Font |
| --- | ---: | ---: | ---: | ---: | ---: |
| Pages Desktop | 122 ms | 396 ms | 0,0004 | 23 | 126 / 185 ms |
| Workers Desktop | 95 ms | 472 ms | 0,0004 | 23 | 99 / 207 ms |
| Pages Mobil | 99 ms | 508 ms | 0 | 22 | 126 / 166 ms |
| Workers Mobil | 108 ms | 452 ms | 0 | 22 | 138 / 177 ms |

Die Startseite hatte 96.419 Bytes auf Pages und 96.518 Bytes auf Workers,
jeweils 22.092 Bytes JavaScript. Alle sechs Workers-Startseitenproben meldeten
CDN-Hits. Der Build enthielt 2.952 Dateien im öffentlichen Upload-Verzeichnis.
Wrangler übertrug 2.767 neue Assets. Das Worker-Bundle belegte 5.442 KiB, per gzip
840 KiB. Cloudflare meldete 85 ms Startzeit für die Version. Das Laufzeit-CPU-Limit
pro Aufruf und der Startup-Wert sind unterschiedliche Messgrößen.

Lighthouse 13.7.0 (mobile Simulation, drei Läufe je Host) ergab **94/100**
für Pages und **98/100** für Workers im Median. Median-LCP betrug 1.755 ms
beziehungsweise 1.751 ms. Median-CLS betrug jeweils 0. Die getrennte HTTP-Probe
der Booking-Eingabevalidierung erhielt auf beiden Hosts 400 und mediane TTFB
von 114 ms (Pages) und 113 ms (Workers). Diese Probe misst keinen Provider-Call.
Die ältere Pages-URL mit passendem Ausgangscommit lieferte 404, daher wurde der
erreichbare Pages-Staging-Host für die vergleichenden Labormessungen verwendet.

Die Staging-Vergleiche geben keine Feldwerte für INP und keine Live-Latenzen
für Lodgify oder AEMET. Die Kostenschätzung beruht auf öffentlichen
Tarifgrenzen und bleibt bis zur Auswertung der Konto- und Traffic-Daten ein
Szenario.

| Kostenbereich | Pages | Workers-Ziel |
| --- | --- | --- |
| Statische Requests | Kostenlos im bisherigen Setup | Direkt vom CDN kostenlos |
| Dynamische Requests | Pages Functions nach Workers-Tarif | Gleiches Abrechnungsmodell. Beispiel mit 20.000 Aufrufen pro Tag innerhalb des kontoweiten Free-Limits von 100.000 und 10 ms CPU pro Aufruf. |
| CI und Preview | 500-Build-Budget des Betreibers für Pages | Vorhandene GitHub Actions, manuell ausgelöstes Workers-Staging. Cloudflare Workers Builds wären optional mit 3.000 Free-Build-Minuten pro Monat. |
| Logs und Provider | Bisherige Providerverträge und Diagnose | Plattformmetriken und reduzierte sichere Diagnose. Provideraufrufe und Call-Grenzen vom bestehenden Adapter übernommen. |

[Cloudflare Preise](https://developers.cloudflare.com/workers/platform/pricing/) ·
[Workers Limits](https://developers.cloudflare.com/workers/platform/limits/) ·
[Workers Builds](https://developers.cloudflare.com/workers/ci-cd/builds/limits-and-pricing/)

## Abnahme vor dem Domainwechsel

- [x] Astro und Static First erhalten, Workers Static Assets über den Edge geprüft.
- [x] Öffentliche statische Dateien, Canonicals, fünf Sprachen, URL- und SEO-Verträge im Build geprüft.
- [x] Alle 13 Pages-Function-Einstiege migriert, HTTP- und API-Verträge im Worker geprüft.
- [x] Booking Gateway, schreibfreie Adapter, Angebots- und Checkout-Verträge mit Mocks geprüft.
- [x] Gästemappen vom öffentlichen Upload getrennt, Zugangsprüfung und Varianten in workerd geprüft.
- [x] Session-, Cache-, Header- und Secret-Grenzen in Build und Runtime geprüft.
- [x] Preview-Noindex und GA4-Unterdrückung auf dem Workers-Host verifiziert.
- [x] Vorhandene Quality Gates beibehalten, zusätzliche Worker-Runtime-Prüfungen integriert.
- [x] Isoliertes Deployment reproduzierbar vorbereitet und auf Cloudflare durchgeführt.
- [x] Kostenannahmen, Architektur, Betriebsanleitung und beide Rückfallverfahren dokumentiert.
- [x] Live-Domain und bisheriges Pages-Projekt bestehen.
- [ ] Akzeptierten Release-Commit mit sämtlichen CI-Ergebnissen dokumentieren.
- [ ] Live-Verfügbarkeit, Preis, Gästeprüfung und Lodgify-Checkout mit freigegebenen Zugangsdaten prüfen.
- [ ] Live-Consent, GA4-Events und Cross-Domain-Attribution im zugelassenen Setup prüfen.
- [ ] Produktionsmetriken für Cache, CPU, Provider-Latenz und reale Nutzerwerte bewerten.
- [ ] DNS, TLS, Mail, Search Console und tatsächlichen Rückfall im Freigabefenster verifizieren.
- [ ] Ausdrückliche Betreiberfreigabe für den Domainwechsel einholen.

## Nachtrag zur Live-Vorbereitung

- Die geschützte Workers-Testseite lieferte echte Lodgify-Angebote und erreichte
  den Checkout in allen fünf Sprachen. Eine freigegebene Testbuchung öffnete
  die zugehörige Gästemappe. Nach der Abmeldung griff die Zugriffssperre.
- Die früheren Buchungseinstiege für Niederländisch und Schwedisch lieferten
  bei Lodgify 404. Die vier alten Links führen mit und ohne abschließenden Slash
  per 301 zur vorhandenen AMARA-Suche in der jeweiligen Sprache. Der
  workerd-Test prüft alle acht Aufrufe einschließlich Datum und UTM-Parameter.
- In einer früheren Produktionsversion auf Pages antwortete AEMET bei der
  Frigiliana-Abfrage mit HTTP 401. AMARA lieferte kontrolliert 503. Die
  aktuelle Pages-Version liefert wieder drei Vorhersagetage. Die Namen der
  verschlüsselten Bindungen sind für beide Workers bestätigt. Die
  Wetterantwort des Workers wird auf der geschützten Testseite geprüft.
- Die bereits auf Pages veröffentlichten Orts- und Wettertexte aus PR #163
  gehören zum Workers-Kandidaten. Das aktuelle Pages-Deployment
  `0db9f40b-a76f-4e39-84fe-1c2ae80a6e20` ist der erste Rückfallpunkt.

## Freigabe und Rückfall

**No-Go für den Domainwechsel.** Der akzeptierte Release-Commit, die
Produktionsbindungen, die Wetterabnahme und der konkrete DNS-Rückfall
gehören zur [Go-/No-Go-Liste](CLOUDFLARE-WORKERS-CUTOVER.md).
Das laufende Pages-Projekt `amara-lodging-live` ist das erste Rückfallziel.
