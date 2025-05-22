# Ingelstad-website

## Projektbeskrivning
Detta projekt är en webbplats för Ingelstad Bil- och Båtvårdcenter som är ett rekonditioneringsföretag i Ingelstad som erbjuder professionella fordonstvätt- och rekonditioneringstjänster.

Webbplatsen är byggd med Node.js, Express och MongoDB på backend och använder EJS-mallar med Tailwind CSS för frontend samt JavScript som programmeringsspråk. Projektet fokuserar på att skapa en användarvänlig och responsiv webbplats för ett litet lokalt företag där kunder kan:

- Läsa om företaget och dess bakgrund.
- Utforska företagets olika tjänster som erbjuds.
- Se priser för olika fordonstyper.
- Se lite före- och efterbilder
- Kontakta företaget.

## Webbplatsens stuktur
Webbplatsen består av följande huvudsektioner: 
 - Startsida
 - Huvudsida för tjänster med följande undersidor:
   - Handtvättsprogram
   - Rekonditioneringsprogram
   - Tillägsstjänster
   - Erbjudanden
- Gallerisida med för- och efterbilder.
- Kontakt, ett kontaktformulär med CAPTCHA-skydd.
- Informatioon om GDPR/Integritetspolicy.

## Funktioner och innehåll
#### Tjänster och priser
Webbplatsen presenterar detaljerad information om alla företagets tjänster. 
Varje tjänst har tydliga priser för olika fodonstyper och detaljerade beskrivningar av vad som ingår. 

#### Före- och efterbilder
Ett bildgalleri som visar resultat av utförda arbeten med före- och efterbilder. Bilderna har en interaktiv hover-effekt som gör att bilderna förstoras när man för muspekaren över dem. 

#### Kontaktmöjligheter 
Webbplatsen erbjuder flera sätt för kunder att kontakta företaget:
- Kontaktfomulär
- Telefonnnummer
- E-post 
- Facebook

#### Säkerhet och GDPR
Projektet inkluderar:
- GDPR kontaktformulär: Kräver samtycke innan data skickas in.
- Integritetspolicy: Förklarar hur uppgifter hanteras.
- CAPTCHA-verifiering: Skyddar mot skräppost.
- Säkerhetsåtgärder - För att skydda användardata och förhindra attacker.

#### Responsiv design
Webbplatsen är byggd med mobilanpassning som prioritet och fungerar som tänkt på alla enheter med:
- Anpassningsbar navigationsmeny.
- Responsiva bilder.

#### Användargränssnitt och användbarhet
- Webbplatsen har ett tydligt och rent blått färgtema.
- Menyn är enkel och lätt att hitta i. 
- Gallerisidan visa tydligt företagets arbete med före- och efterbilder. 
- Kontaktformuläret get direkt feedback när man fyller i det eller om man missar något fält.
- Finns smidiga funktioner som: 
    - Mjuk scroll till formuläret.
    - Hover-effeket på gallerisidans bilder.
    - Snabblänkar för att ringa eller skiva via Facebook.
    - En karta som visar var företaget ligger.

#### Backen-struktur
Projektet använder en MVC-liknande arkitektur för att separera datahämtning, företagslogik och presentationer

## Tester 
För att säkerställa att allt fungerar som det ska använder projektet automatiska tester med hjälp av Jest. 
Det finns två typer av tester:
  - Enhetstester: Testar små, avgränsade delar som e-postvalidering och CAPTCHA-funktioner.
  - Integrationstester: Testar att flera delar fungerar tillsammans t.ex hela flödet för kontaktformuläret. 

Verktyg som används:
  - Jest: För att köra testerna.
  - Supertest: För att simulera HTTP-anrop.
  - Mock-funktioner: Används för att låtsas att t.ex e-post skickas utan att göra det på riktigt.

En särskild testmiljö används (.env.test) och alla externa beroenden är mockade för att undvika sidoeffekter. 
Testerna hjälper till att upptäcka fel tidigt och gör koden mer stabil och pålitlig.

## Skapad av 
Fatima Alkashaf
fa223ns@student.lnu.se
