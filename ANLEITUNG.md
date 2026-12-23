# Forscherkiste einrichten

Du brauchst einen Computer. Danach läuft alles auf den iPads.
Die Menüs bei GitHub und Supabase können mit der Zeit etwas anders heißen.

## 1. App ins Internet stellen (GitHub Pages)

1. Entpacke `forscherkiste.zip`.
2. Lege auf https://github.com ein kostenloses Konto an.
3. Klicke oben rechts auf **+ → New repository**. Name: `forscherkiste`, Sichtbarkeit: **Public**, dann **Create repository**.
   (Kostenlos geht GitHub Pages nur öffentlich. Dort liegt nur das Programm. Namen und Fortschritt deiner Kinder stehen nicht darin.)
4. Klicke auf **uploading an existing file** und ziehe den **Inhalt** des entpackten Ordners hinein. Dann **Commit changes**.
5. Öffne **Settings → Pages**. Wähle bei „Branch“ **main** und **/ (root)**, dann **Save**.
6. Nach ein paar Minuten erscheint dort deine Adresse: `https://DEINNAME.github.io/forscherkiste/`

Jetzt kannst du die App schon ausprobieren. Sie speichert aber noch auf jedem Gerät getrennt.

## 2. Gemeinsamer Speicher (Supabase)

1. Lege auf https://supabase.com ein kostenloses Konto an und klicke auf **New project**. Wähle als Region Frankfurt (EU).
2. Öffne links den **SQL Editor**. Füge den ganzen Inhalt von `supabase-schema.sql` ein und klicke auf **Run**.
3. Öffne **Authentication → Users → Add user → Create new user**. Trage deine E-Mail und ein gutes Passwort ein und setze den Haken bei **Auto Confirm User**. Das ist euer Familienkonto. Die Kinder brauchen kein eigenes.
4. Öffne **Authentication → Sign In / Providers** und schalte **Allow new users to sign up** aus. So kann sich niemand sonst ein Konto anlegen.
5. Suche in den **Project Settings** unter „API Keys“ und „Data API“ (oder über den Knopf **Connect**) die **Project URL** und den **Publishable key** (älterer Name: `anon public`).
   Nimm **nie** den „secret“- oder „service_role“-Schlüssel.
6. Öffne bei GitHub die Datei `config.js`, klicke auf den Stift und trage beide Werte zwischen die Anführungszeichen ein:

       export const SUPABASE_URL = 'https://abcdefgh.supabase.co';
       export const SUPABASE_KEY = 'sb_publishable_...';

   Dann **Commit changes** und ein paar Minuten warten.

Der Publishable key darf öffentlich sein. Ohne euer Passwort kommt damit niemand an die Daten.

## 3. Auf die iPads

1. Öffne deine Adresse in **Safari**.
2. Tippe auf **Teilen → Zum Home-Bildschirm**.
3. Starte die App über das **neue Symbol** und melde dich erst dort mit dem Familienkonto an. Die Anmeldung aus Safari gilt dort nicht.
4. Auf dem ersten Gerät legst du deine Papa-PIN und die Kinder an. Auf dem zweiten ist nach der Anmeldung alles schon da.

Auf deinem Handy oder Computer geht es genauso. So siehst du den Fortschritt von überall.

Eine schönere Vorlesestimme lädst du in den iPad-Einstellungen unter **Bedienungshilfen → Gesprochene Inhalte → Stimmen → Deutsch**.

## Neue Themen

**Papa-Bereich → Themen → Mit KI erstellen**: Thema eintippen, Vorlage kopieren, in Claude einfügen, die Antwort zurückkopieren, prüfen, speichern. Oder **Selbst schreiben**.
Das Thema erscheint auf beiden iPads, sobald sie das nächste Mal online sind.

## So funktionieren die Punkte

- Thema zum ersten Mal gelesen: 5 Punkte
- Frage sofort richtig: 10 Punkte, im zweiten Versuch: 5 Punkte
- Alles sofort richtig: 20 Punkte extra und 3 Sterne
- Beim Wiederholen zählt nur die Verbesserung. An einem anderen Tag gibt es 5 Punkte dazu.
- Alle 100 gesammelten Punkte gibt es ein neues Level und eine Figur. Eingelöste Wünsche ändern daran nichts.

## Eigenes Bild

Die Kinder tippen oben links auf ihr Bild. Dort gibt es viele Bilder zur Auswahl oder ein eigenes Foto.
Fotos werden stark verkleinert und nur in eurem Familienspeicher bei Supabase abgelegt, nie bei GitHub.

## Gut zu wissen

- **Offline:** Lernen geht auch ohne Internet. Der Abgleich folgt, sobald die App wieder online ist.
- **Pause bei Supabase:** Kostenlose Projekte werden nach etwa einer Woche ohne Nutzung angehalten. Dann im Supabase-Dashboard auf **Restore** klicken. Auf den iPads geht nichts verloren.
- **PIN:** Sie hält Kinder fern, ist aber kein Tresor. Wichtig ist das Passwort des Familienkontos.
- **App ändern:** Datei bei GitHub ersetzen. Die iPads holen sich die neue Version beim nächsten Start.
