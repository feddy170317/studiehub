# ELE1-tavlen (opsætning)

Tavlen (`tavle.html`) og tavle-biblioteket (`bibliotek.html`) gemmer håndregnede løsninger i
Firebase RTDB, projekt **via-quiz** (samme som QuizLive/Bordfodbold/SEP3-tidslinjen), under `tavle/`.

## Engangs-trin: tilføj database-reglen

Firebase Console → **via-quiz** → Realtime Database → **Rules**. Indsæt denne nøgle som søskende
til de eksisterende (`games`, `quizzes`, `bordfodbold` …), lige før `"$other"`, og tryk **Publish**:

```json
"tavle": { ".read": true, ".write": true }
```

Rør ikke ved de andre nøgler. Indtil reglen er der, gemmes tavler kun i den browser, de er lavet i,
og uploades automatisk, første gang tavlen eller biblioteket åbnes, efter reglen er publiceret.

## Data

- `tavle/ele1/idx/t<tema>/o<opg>/<id>`: navn, note, tidspunkt, miniature (JPEG), antal streger
- `tavle/ele1/data/<id>`: stregerne som JSON-tekst (vektor), plus billeder og tekster

Skrivning er åben ligesom `bordfodbold`, så alle med linket kan gemme og slette.
