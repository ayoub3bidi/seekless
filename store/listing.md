# Store listing

Copy-paste source for the Chrome Web Store and Firefox Add-ons (AMO) dashboards. Each block
below is one dashboard field. Keep it in step with the privacy policy
(`site/src/pages/privacy-copy.tsx`) and with the key rules (`lib/keys.ts`): when a permission, a
data flow or a blocked key changes, both change in the same commit.

The name and the short summary come from the manifest (`name` in `wxt.config.ts`,
`extDescription` in `public/_locales/*/messages.json`), so neither store asks for them again on
Chrome, and AMO pre-fills them. The name stays **SeekLess** on purpose: "YouTube" never goes in
the name field, only in descriptions, to say what the extension works on.

## Shared

- Homepage: `https://seekless.ayoub3bidi.me`
- Support: `https://github.com/ayoub3bidi/seekless/issues`
- Support email: `contact@ayoub3bidi.me`
- Privacy policy: `https://seekless.ayoub3bidi.me/privacy`
- License: MIT
- Price: free. No in-app purchases, no ads.

Screenshots and the promo tile are in `store/images/`. They show only the YouTube player, cropped,
playing one of my own videos: no other channel's video, thumbnail, title or comment is visible.

## Descriptions

### English

```text
SeekLess locks YouTube's seek bar and seek keys so you never lose your place in a long video, lecture or podcast. Play, pause and volume keep working.

Click the lock button in the player, or press Alt+Shift+L. The progress bar turns amber, and nothing can move your position in the video until you unlock it.

Blocked while locked:
• ← → J L: skip back and forward, including Ctrl+← → chapter jumps
• 0–9, Home, End: jump to a percentage, the start or the end (top row and numpad, any keyboard layout)
• , and . frame steps
• Shift+N and Shift+P: next and previous video
• Clicks and drags on the progress bar, and the next and previous buttons
• Timestamp links, chapters and media keys, put back the moment they fire

Still works:
• Space and K to play and pause
• M, ↑ and ↓ for mute and volume
• F and C for fullscreen and captions
• < and > for playback speed
• Typing in search and comments, and your browser's shortcuts

The lock stays on across videos and tabs until you turn it off. A short "Seeking locked" hint shows in the player whenever something is blocked. You can change the shortcut in your browser's extension shortcut settings.

Privacy: SeekLess collects nothing. It asks for one permission, storage, to remember whether the lock is on, and runs only on www.youtube.com. No servers, no analytics, no account. Full policy: https://seekless.ayoub3bidi.me/privacy

Free and open source (MIT): https://github.com/ayoub3bidi/seekless

Not affiliated with YouTube or Google.
```

### French

```text
SeekLess verrouille la barre de progression et les touches de navigation de YouTube pour ne plus perdre le fil d'une longue vidéo, d'un cours ou d'un podcast. Lecture, pause et volume restent actifs.

Cliquez sur le bouton de verrou dans le lecteur, ou appuyez sur Alt+Maj+L. La barre de progression devient ambre, et plus rien ne peut déplacer votre position dans la vidéo jusqu'à ce que vous déverrouilliez.

Bloqué quand c'est verrouillé :
• ← → J L : reculer et avancer, y compris les sauts de chapitre Ctrl+← →
• 0–9, Début, Fin : sauter à un pourcentage, au début ou à la fin (rangée du haut et pavé numérique, quelle que soit la disposition du clavier)
• , et . : image par image
• Maj+N et Maj+P : vidéo suivante et précédente
• Clics et glissés sur la barre de progression, et les boutons suivant et précédent
• Liens d'horodatage, chapitres et touches multimédias, annulés dès qu'ils agissent

Toujours actif :
• Espace et K : lecture et pause
• M, ↑ et ↓ : muet et volume
• F et C : plein écran et sous-titres
• < et > : vitesse de lecture
• La saisie dans la recherche et les commentaires, et les raccourcis de votre navigateur

Le verrou reste actif d'une vidéo et d'un onglet à l'autre jusqu'à ce que vous le désactiviez. Un court message « Navigation verrouillée » s'affiche dans le lecteur chaque fois que quelque chose est bloqué. Vous pouvez changer le raccourci dans les réglages de raccourcis des extensions de votre navigateur.

Confidentialité : SeekLess ne collecte rien. Il demande une seule permission, storage, pour se souvenir si le verrou est activé, et ne fonctionne que sur www.youtube.com. Pas de serveur, pas de statistiques, pas de compte. Politique complète : https://seekless.ayoub3bidi.me/fr/privacy

Gratuit et open source (MIT) : https://github.com/ayoub3bidi/seekless

Non affilié à YouTube ni à Google.
```

### Arabic

```text
تقفل SeekLess شريط التقدّم ومفاتيح التنقّل في يوتيوب حتى لا تفقد موضعك في فيديو طويل أو محاضرة أو بودكاست. التشغيل والإيقاف والصوت تبقى تعمل.

انقر زر القفل في المشغّل، أو اضغط Alt+Shift+L. يتحوّل شريط التقدّم إلى اللون الكهرماني، ولا شيء يستطيع تحريك موضعك في الفيديو حتى تلغي القفل.

ممنوع أثناء القفل:
• ← → J L: الرجوع والتقديم، بما في ذلك القفز بين الفصول بـ Ctrl+← →
• 0–9 وHome وEnd: القفز إلى نسبة معيّنة أو إلى البداية أو النهاية (الصف العلوي ولوحة الأرقام، مع أي تخطيط للوحة المفاتيح)
• , و. : التنقّل إطارًا بإطار
• Shift+N وShift+P: الفيديو التالي والسابق
• النقر والسحب على شريط التقدّم، وزرّا التالي والسابق
• روابط التوقيت والفصول ومفاتيح الوسائط، تُلغى لحظة حدوثها

يبقى يعمل:
• Space وK: التشغيل والإيقاف
• M و↑ و↓: كتم الصوت ومستواه
• F وC: ملء الشاشة والترجمة
• < و>: سرعة التشغيل
• الكتابة في البحث والتعليقات، واختصارات متصفّحك

يبقى القفل مفعّلًا عبر الفيديوهات وعلامات التبويب حتى توقفه. وتظهر في المشغّل رسالة قصيرة «التنقّل مقفل» كلما مُنع شيء. يمكنك تغيير الاختصار من إعدادات اختصارات الإضافات في متصفّحك.

الخصوصية: لا تجمع SeekLess أي بيانات. تطلب إذنًا واحدًا فقط، هو إذن التخزين، لتتذكّر ما إذا كان القفل مفعّلًا، وتعمل على www.youtube.com وحده. بلا خوادم ولا إحصائيات ولا حساب. السياسة كاملة: https://seekless.ayoub3bidi.me/ar/privacy

مجانية ومفتوحة المصدر (MIT): https://github.com/ayoub3bidi/seekless

غير تابعة ليوتيوب ولا لغوغل.
```

## Chrome Web Store

### Store listing tab

- Category: Productivity › Tools
- Language: English (default); add French and Arabic under "Localized listings" with the
  descriptions above.
- Store icon: `public/icon/128.png`
- Screenshots: `store/images/screenshot-*.png` (1280×800)
- Small promo tile: `store/images/promo-440x280.png`
- YouTube video: add the trailer link once it's up.
- Homepage URL and support URL: see Shared.
- Mature content: no.

### Privacy tab

Single purpose:

```text
Locks seeking in the YouTube player so accidental keys or clicks can't change your position in the video.
```

Permission justifications:

| Field                                                       | Text                                                                                                                                                                                                                                                                                                                                                                                                      |
| ----------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `storage`                                                   | `Stores three values on the user's device: whether seeking is locked, the label of the lock's keyboard shortcut (shown in the button's tooltip), and whether the one-time tip pointing at the lock button has been seen. Nothing is synced or sent anywhere.`                                                                                                                                             |
| Host permission (content script on `*://www.youtube.com/*`) | `The extension has to run in YouTube's player to do its single purpose: it checks key presses and clicks to block the ones that would move the video, and puts the playback position back if something else moves it while seeking is locked. It runs on www.youtube.com only, from document start, because YouTube is a single-page app and going from the home page to a video never reloads the page.` |

Remote code: **No, I am not using remote code.**

Data usage: leave every category unchecked. SeekLess collects nothing.

Check all three certifications (not sold, not used for unrelated purposes, not used for
creditworthiness).

Privacy policy URL: see Shared.

### Distribution tab

- Free, all regions, Public.
- Submit with deferred publishing, to pick the launch moment.

## Firefox Add-ons (AMO)

- Add-on URL: `https://addons.mozilla.org/firefox/addon/seekless/`
- Summary: use the English manifest description (AMO pre-fills it, 250 characters max).
- Description: the English and French descriptions above, using the "Localize for" menu on
  Edit Product Page. AMO has no Arabic listing locale, so there's no Arabic description there;
  the add-on itself is still fully in Arabic.
- Compatibility: Firefox only. Leave Firefox for Android unchecked: the content script matches
  `www.youtube.com`, not `m.youtube.com`, so it does nothing there.
- Categories: Photos, Music & Videos
- Tags: youtube (from AMO's fixed list).
- Homepage: `https://seekless.ayoub3bidi.me` (Additional Details). Contributions URL:
  `https://github.com/sponsors/ayoub3bidi`.
- Icon and screenshots: upload `public/icon/128.png` and `store/images/screenshot-*.png` under
  Images. AMO doesn't take the manifest icon, so without this it shows a puzzle piece.
- Support email and website: see Shared.
- License: MIT
- Privacy policy (AMO wants the text itself): paste the short version and the link:

```text
SeekLess collects no personal data. It keeps three settings in your browser's local extension storage (whether the lock is on, the shortcut label, and whether you've seen the first-run tip) and sends nothing to the developer or to anyone else. It runs only on www.youtube.com, has no servers and makes no network requests. The only page it ever opens is the SeekLess website's welcome page, once, right after you install it. Full policy: https://seekless.ayoub3bidi.me/privacy
```

- Source code: **Yes**. Upload `seekless-<version>-sources.zip` from the same GitHub release. If
  the submission flow doesn't ask, upload it afterwards under Manage Status & Versions › the
  version › Source code.
- Notes to reviewer:

```text
Build (Node 24, pnpm 10, any OS):
  corepack enable
  pnpm install --frozen-lockfile
  pnpm zip:firefox
The result is .output/seekless-<version>-firefox.zip; its files are the same as in the uploaded zip.

The bundle is WXT (Vite) + TypeScript, no framework. No remote code, no network requests, no data collection (data_collection_permissions: none).

The lock button's icon is built with DOMParser from a constant SVG string in lib/button.ts; no page or user data reaches it.

To test: open any YouTube video, press Alt+Shift+L (or click the bracket icon in the player controls), then press → or a digit key: the video does not move and a "Seeking locked" hint appears in the player.
```
