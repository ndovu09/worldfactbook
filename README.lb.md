# World Factbook 2026

[English](README.md) · [Français](README.fr.md) · [Deutsch](README.de.md) · **Lëtzebuergesch**

E gratis Open-Source-Factbook iwwer d'Länner vun der Welt fir Schoulkanner, op Englesch, Franséisch, Däitsch a Lëtzebuergesch.

**Hei benotzen: [worldfactbook.ovh](https://worldfactbook.ovh)**

> Dësen Text gouf nach net vun engem Mammesproochler nogekuckt. Korrekture si wëllkomm.

## Firwat et dëse Projet gëtt

Joerzéngte laang hunn Enseignanten a Schüler *The World Factbook* vun der CIA als gratis an zouverlässegt Nokuckwierk iwwer d'Länner vun der Welt benotzt. Fir de Public gouf et dat Wierk vun 1975 u gedréckt a vun 1997 un online. De 4. Februar 2026 huet d'CIA et [agestallt](https://www.cia.gov/stories/story/spotlighting-the-world-factbook-as-we-bid-a-fond-farewell/), ouni e Grond ze nennen.

Dëse Projet gouf no där Astellung opgebaut. D'Zil ass einfach: Schoulkanner solle weider eng gratis an zouverlässeg Plaz hunn, fir e Land nozekucken.

Et ass en onofhängege Schoulprojet. En huet näischt mat der CIA ze dinn.

## Wat „zouverlässeg“ hei heescht

- **D'Quelle gi genannt.** D'Säit „Iwwer dëse Factbook“ seet, vu wou all Zort Zuel kënnt a wéi al se ass.
- **Schätzunge sinn als Schätzunge markéiert.** Verschidden Zuele si gerond Schätzungen, déi nach mat enger offizieller Quell musse verglach ginn. De Site seet dat, an d'Lëscht hei ënnendrënner nennt se.
- **Jidderee kann d'Date kontrolléieren a verbesseren.** D'Daten an d'Tool, dat se mécht, leien an dësem Repository.
- **Keng Reklamm, keen Tracking, keng Accounten.** De Site setzt keng Cookien a luet näischt vun anere Firmen. Eng Kaart gëtt eréischt vun OpenStreetMap gelueden, wann e Kand op „Kaart weisen“ dréckt.

## Wat e kann

- Profiller vun 195 Länner: Regierung, Staats- a Regierungscheffen, Bevëlkerung, Energie, Emissiounen, Bëscher a méi
- Zwee Länner niewenteneen vergläichen
- Filtere fir d'EU a fir all Kontinent
- E Glossar mat 15 Begrëffer, fir Kanner geschriwwen
- E Quiz (Welt, Europa oder EU)
- D'Daten als CSV-Datei eroflueden
- Fonctionnéiert offline a léisst sech als App installéieren
- Alles a véier Sproochen

## Bäiträg a Virschléi si wëllkomm

Dir musst net programméiere kënnen. Enseignanten, Schüler, Elteren, Iwwersetzer an all déi, déi Date kontrolléiere wëllen, si wëllkomm.

- **E Feeler bei enger Informatioun fonnt?** [Maacht en Issue op](https://github.com/ndovu09/worldfactbook/issues/new/choose) a nennt eng Quell, déi mir kontrolléiere kënnen.
- **Eng Iddi fir eng Schoulstonn oder eng Funktioun?** Maacht en Issue op a sot eis, wéi Dir se an der Klass géift benotzen.
- **Dir schwätzt Lëtzebuergesch, Franséisch oder Däitsch?** Hëlleft eis, d'Iwwersetzungen nozekucken. Lëtzebuergesch brauch am meeschten e Mammesproochler.
- **Dir wëllt de Code oder d'Date selwer änneren?** Liest [CONTRIBUTING.md](CONTRIBUTING.md) (op Englesch) a schéckt e Pull Request.

Dir kënnt op Englesch, Franséisch, Däitsch oder Lëtzebuergesch schreiwen. Wien GitHub léiwer net benotzt, schreift un j.dyson@orange.fr.

### Wou mir elo Hëllef sichen

- E Mammesproochler, deen de lëtzebuergeschen Text nokuckt
- D'gerond Schätzunge mat offizielle Quelle vergläichen: Bevëlkerung, Gini-Index, Loundifferenz tëscht Fraen a Männer ausserhalb vun der EU, Schëffer, Hénger a Kazen
- D'Staats- a Regierungscheffen all Trimester kontrolléieren (elo Stand 27. November 2026)
- Réckmeldunge vu Schüler an Enseignanten, déi e Screenreader oder just d'Tastatur benotzen

## Vu wou d'Date kommen

| Daten | Quell |
|---|---|
| Staats- a Regierungscheffen | Wikipedia-Lëscht vun den aktuelle Staats- a Regierungscheffen, rezent Ännerungen an der Press kontrolléiert (27. November 2026) |
| Korruptiounsindex | Transparency International, CPI 2025 |
| Stroummix vun de Länner mat Atomkraaft a vu Lëtzebuerg, Polen an Estland | Ember / Our World in Data, ongeféier 2024, gerond |
| Lännernimm a véier Sproochen | Unicode CLDR |
| Aner Zuelen (Bevëlkerung, Emissiounen, Gini, Loundifferenz, Schëffer, Bëscher, Déieren) | Gerond Schätzungen, ginn nach kontrolléiert |

## Wéi en opgebaut ass

De Site besteet aus einfachem HTML, CSS a JavaScript, ouni Build-Schrëtt an ouni frieme Code. De Site gëtt aus dem Branch `main` vun dësem Repository publizéiert. D'Dateie sinn am [englesche README](README.md#how-it-is-built) beschriwwen.

Fir en um eegene Computer auszeprobéieren:

```bash
git clone https://github.com/ndovu09/worldfactbook.git
cd worldfactbook
python3 -m http.server 8000
```

Duerno http://localhost:8000 opmaachen.

## Dateschutz

D'[Dateschutzerklärung an den Impressum](https://ndovu.org.uk/soundbrief/privacy.html) gëllen och fir dëse Site. E gëtt vun OVHcloud a Kanada gehost.

## Lizenz

Copyright © 2026 James Dyson (Dyson-Fereday Education).

De Code, d'Texter an d'Iwwersetzunge sinn Open Source ënner der [Open-Source-Lizenz vun der Europäescher Unioun 1.2](LICENSE) (EUPL-1.2). Dir däerft se no de Bedingunge vun där Lizenz benotzen, änneren a weiderginn, och an Ärer eegener Schoul.

D'Zuele kommen aus de Quellen hei uewendriwwer, déi hir eege Bedingungen hunn. Kuckt déi no, ier Dir d'Daten eleng weiderbenotzt.
