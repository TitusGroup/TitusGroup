# Titus Group — hemsida

Statisk hemsida byggd med ren HTML5, CSS3 och Vanilla JavaScript. Inga
byggverktyg eller beroenden krävs — filerna fungerar direkt som de är.

## Filstruktur

```
/index.html        Sidans innehåll och struktur
/style.css          All styling (design-tokens/färger finns överst i filen)
/script.js           Interaktivitet: meny, animationer, FAQ, slider, formulär
/assets/logo.png     Er logotyp (webboptimerad)
/assets/logo-original.png   Logotyp i full upplösning (backup)
```

## Så lanserar ni sidan gratis med GitHub Pages

1. **Skapa ett nytt repository** på GitHub (t.ex. `titus-group-hemsida`).
2. **Ladda upp alla filer** i den här mappen till repots rotmapp — antingen
   genom att dra och släppa dem i GitHub:s webbgränssnitt ("Add file" →
   "Upload files"), eller via git:

   ```bash
   git init
   git add .
   git commit -m "Första versionen av hemsidan"
   git branch -M main
   git remote add origin https://github.com/ANVANDARNAMN/titus-group-hemsida.git
   git push -u origin main
   ```

3. Gå till repots **Settings → Pages**.
4. Under "Build and deployment" → **Source**, välj **Deploy from a branch**.
5. Under **Branch**, välj `main` och mappen `/ (root)` → **Save**.
6. Vänta någon minut. Sidan blir sedan tillgänglig på:

   ```
   https://ANVANDARNAMN.github.io/titus-group-hemsida/
   ```

7. Vill ni ha en egen domän (t.ex. `titusgroup.se`) istället för
   `github.io`-adressen: lägg till en `CNAME`-fil med er domän i rotmappen
   och peka domänens DNS mot GitHub Pages enligt
   [GitHub:s instruktioner](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site).

## Innan ni publicerar — saker att dubbelkolla

- **Kontaktformuläret** går via [FormSubmit](https://formsubmit.co) till
  `titusgroupsweden@gmail.com`. Första gången någon skickar formuläret på
  den publicerade sidan (inte lokalt på `file://`) skickar FormSubmit ett
  bekräftelsemail — klicka på länken i det mejlet en gång för att aktivera
  adressen. Därefter går alla förfrågningar fram automatiskt.
- **Favicon och delningsbild** saknas ännu — se `assets/README.txt`.
- Sök i koden efter `ÄNDRA:` för fler ställen som är markerade för er att
  fylla i eller byta ut (adress, sociala medier-länkar m.m.).

## Lokal förhandsgranskning

Öppna helt enkelt `index.html` i en webbläsare. Observera att
kontaktformuläret inte skickas när ni öppnar filen lokalt (`file://`) —
testa det på den publicerade GitHub Pages-adressen istället.
