# Contributing to the World Factbook

Thank you for helping. Teachers, pupils, parents, translators, data-checkers and developers are all welcome, and you do not need to write code to be useful.

You can write to us in English, French, German or Luxembourgish.
Vous pouvez nous écrire en français. · Sie können uns auf Deutsch schreiben. · Dir kënnt eis op Lëtzebuergesch schreiwen.

## Ways to help

- **Correct a fact.** [Open an issue](https://github.com/ndovu09/worldfactbook/issues/new/choose) with the country, the figure, what it should be, and a source we can check (a link and the date you looked).
- **Suggest an idea.** Tell us what you would like pupils to be able to do, and how you would use it in a lesson.
- **Review a translation.** All text is in `i18n.js`. Luxembourgish most needs a native speaker.
- **Test accessibility.** Tell us what does not work with a keyboard, a screen reader or at high zoom.
- **Change the code or data.** Send a pull request (see below).

If you would rather not use GitHub, write to j.dyson@orange.fr.

## Four rules

1. **No personal data about pupils.** Never put a child's name, photo, work or school account in an issue, a pull request or a test file.
2. **Every figure needs a source.** A correction without a source cannot be accepted. Prefer official statistics (national statistics offices, Eurostat, the UN, the World Bank) and say which year the figure is for. If a figure is an estimate, say so.
3. **No outside code or services.** The site must keep working with no CDNs, web fonts, analytics, adverts or trackers. The only outside request is the OpenStreetMap map, and only after a pupil asks for it.
4. **Four languages, written for children.** Every piece of text a visitor sees must exist in English, French, German and Luxembourgish, in short, plain sentences. If you only know one language, send what you have and say which languages are missing; we will help.

## Changing the data

`data.js` is generated. Do not edit it by hand.

1. Edit `tools/orig.json` (population, emissions and the other base figures), or the tables at the top of `tools/build-data.js` (leaders `L`, corruption scores `CPI`, electricity mix `MIX`, EU members, capital names).
2. Run `node tools/build-data.js` from the top folder (Node 18 or newer). It writes `data.js`.
3. Say in the pull request where each new figure comes from.

## Changing the site

There is no build step. Run a local web server in the top folder and open the page:

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.

Before you send a pull request:

- Check the page in all four languages, on a phone-sized window, and using only the keyboard.
- Check the browser console shows no errors.
- If you changed any file the site uses, raise `VERSION` in **both** `app.js` and `sw.js` (for example 2.0.2 to 2.0.3). Visitors then see "A new version is available".

## How changes are published

The maintainer reviews each pull request. Changes merged into the `main` branch are then published to [worldfactbook.ovh](https://worldfactbook.ovh).

## Security

The site has no accounts and stores nothing on the server. If you find a security problem anyway, please write to j.dyson@orange.fr and do not open a public issue.

## Be kind

This is a project for schools. Be patient and polite, assume good intentions, and remember that some contributors are children or are writing in their second or third language.

## Licence

By contributing, you agree that your contribution is released under the [EUPL-1.2](LICENSE), like the rest of the project.
