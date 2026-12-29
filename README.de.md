# World Factbook 2026

[English](README.md) · [Français](README.fr.md) · **Deutsch** · [Lëtzebuergesch](README.lb.md)

Ein kostenloses Open-Source-Factbook über die Länder der Welt für Schulkinder, auf Englisch, Französisch, Deutsch und Luxemburgisch.

**Hier nutzen: [worldfactbook.ovh](https://worldfactbook.ovh)**

## Warum es dieses Projekt gibt

Jahrzehntelang nutzten Lehrkräfte und Schulkinder *The World Factbook* der CIA als kostenloses, verlässliches Nachschlagewerk über die Länder der Welt. Für die Öffentlichkeit gab es das Werk ab 1975 gedruckt und ab 1997 online. Am 4. Februar 2026 hat die CIA es [eingestellt](https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/), ohne einen Grund zu nennen.

Dieses Projekt wurde nach dieser Einstellung aufgebaut. Das Ziel ist einfach: Schulkinder sollen weiterhin einen kostenlosen und verlässlichen Ort haben, um ein Land nachzuschlagen.

Es ist ein unabhängiges Schulprojekt. Es hat nichts mit der CIA zu tun.

## Was „verlässlich“ hier bedeutet

- **Die Quellen werden genannt.** Die Seite „Über dieses Factbook“ sagt, woher jede Art von Zahl stammt und wie alt sie ist.
- **Schätzungen sind als Schätzungen gekennzeichnet.** Manche Zahlen sind gerundete Schätzungen, die noch mit einer offiziellen Quelle abgeglichen werden müssen. Die Website sagt das, und die Liste unten nennt sie.
- **Jeder kann die Daten prüfen und korrigieren.** Die Daten und das Werkzeug, das sie erzeugt, liegen in diesem Repository.
- **Keine Werbung, kein Tracking, keine Konten.** Die Website setzt keine Cookies und lädt nichts von anderen Unternehmen. Eine Karte wird erst von OpenStreetMap geladen, wenn ein Kind auf „Karte anzeigen“ drückt.

## Was es kann

- Profile von 195 Ländern: Regierung, Staats- und Regierungschefs, Bevölkerung, Energie, Emissionen, Wälder und mehr
- Zwei Länder nebeneinander vergleichen
- Filter für die EU und für jeden Kontinent
- Ein Glossar mit 15 Begriffen, für Kinder geschrieben
- Ein Quiz (Welt, Europa oder EU)
- Die Daten als CSV-Datei herunterladen
- Funktioniert offline und lässt sich als App installieren
- Alles in vier Sprachen

## Beiträge und Vorschläge sind willkommen

Programmieren muss man dafür nicht können. Lehrkräfte, Schulkinder, Eltern, Übersetzerinnen und Übersetzer und alle, die Daten prüfen möchten, sind willkommen.

- **Einen Fehler bei einer Angabe gefunden?** [Ein Issue eröffnen](https://github.com/ndovu09/worldfactbook/issues/new/choose) und eine Quelle nennen, die wir prüfen können.
- **Eine Idee für eine Unterrichtsstunde oder eine Funktion?** Ein Issue eröffnen und beschreiben, wie Sie sie im Unterricht nutzen würden.
- **Sie sprechen Luxemburgisch, Französisch oder Deutsch?** Helfen Sie uns, die Übersetzungen zu prüfen. Luxemburgisch braucht am dringendsten eine Muttersprachlerin oder einen Muttersprachler.
- **Sie möchten Code oder Daten selbst ändern?** Lesen Sie [CONTRIBUTING.md](CONTRIBUTING.md) (auf Englisch) und schicken Sie einen Pull Request.

Sie können auf Englisch, Französisch, Deutsch oder Luxemburgisch schreiben. Wer GitHub lieber nicht nutzt, schreibt an j.dyson@orange.fr.

### Wobei wir gerade Hilfe suchen

- Prüfung des luxemburgischen Textes durch eine Muttersprachlerin oder einen Muttersprachler
- Abgleich der gerundeten Schätzungen mit offiziellen Quellen: Bevölkerung, Gini-Index, Lohnlücke zwischen Frauen und Männern außerhalb der EU, Schiffe, Hühner und Katzen
- Prüfung der Staats- und Regierungschefs in jedem Schultrimester (derzeit Stand 27. November 2026)
- Rückmeldungen von Kindern und Lehrkräften, die einen Screenreader oder nur die Tastatur nutzen

## Woher die Daten stammen

| Daten | Quelle |
|---|---|
| Staats- und Regierungschefs | Wikipedia-Liste der amtierenden Staats- und Regierungschefs, jüngste Änderungen in Nachrichtenberichten geprüft (27. November 2026) |
| Korruptionswahrnehmungsindex | Transparency International, CPI 2025 |
| Strommix der Länder mit Kernkraft sowie von Luxemburg, Polen und Estland | Ember / Our World in Data, etwa 2024, gerundet |
| Ländernamen in vier Sprachen | Unicode CLDR |
| Übrige Zahlen (Bevölkerung, Emissionen, Gini, Lohnlücke, Schiffe, Wälder, Tiere) | Gerundete Schätzungen, werden noch geprüft |

## Wie es aufgebaut ist

Die Website besteht aus einfachem HTML, CSS und JavaScript, ohne Build-Schritt und ohne fremden Code. Die Website wird aus dem Branch `main` dieses Repositorys veröffentlicht. Die Dateien sind im [englischen README](README.md#how-it-is-built) beschrieben.

Zum Ausprobieren auf dem eigenen Computer:

```bash
git clone https://github.com/ndovu09/worldfactbook.git
cd worldfactbook
python3 -m http.server 8000
```

Dann http://localhost:8000 öffnen.

## Datenschutz

Die [Datenschutzerklärung und das Impressum](https://ndovu.org.uk/soundbrief/privacy.html) gelten für diese Website. Sie wird von OVHcloud in Kanada gehostet.

## Lizenz

Copyright © 2026 James Dyson (Dyson-Fereday Education).

Code, Texte und Übersetzungen sind Open Source unter der [Open-Source-Lizenz der Europäischen Union 1.2](LICENSE) (EUPL-1.2). Sie dürfen sie nach den Bedingungen dieser Lizenz nutzen, ändern und weitergeben, auch an Ihrer eigenen Schule.

Die Zahlen stammen aus den oben genannten Quellen, die eigene Bedingungen haben. Prüfen Sie diese, bevor Sie die Daten für sich allein weiterverwenden.
