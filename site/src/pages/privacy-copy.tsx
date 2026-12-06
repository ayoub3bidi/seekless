import type { ReactNode } from 'react'
import { CONTACT_EMAIL, REPO_URL } from '../i18n'
import type { Lang } from '../i18n/types'

const nb = '\u202f'
const CLOUDFLARE_PRIVACY = 'https://www.cloudflare.com/privacypolicy/'

export type PrivacyCopy = {
  title: string
  updated: string
  shortTitle: string
  short: string
  sections: { title: string; body: ReactNode }[]
}

const link = (url: string, label: string) => (
  <a href={url} className="text-ink underline">
    {label}
  </a>
)
const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline" dir="ltr">
    {CONTACT_EMAIL}
  </a>
)
/** Technical identifiers (permission names, hosts) stay as written, left to right. */
const Code = ({ children }: { children: string }) => (
  <code dir="ltr" className="rounded bg-surface px-1.5 py-0.5 text-[0.9em] text-ink">
    {children}
  </code>
)
const List = ({ children }: { children: ReactNode }) => (
  <ul className="flex list-disc flex-col gap-2 ps-5">{children}</ul>
)
const B = ({ children }: { children: ReactNode }) => (
  <strong className="font-semibold text-ink">{children}</strong>
)

export const privacyCopy: Record<Lang, PrivacyCopy> = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 6 December 2026',
    shortTitle: 'The short version',
    short:
      'SeekLess collects no personal data. It keeps three settings in your browser and sends nothing to the developer or to anyone else. The only page it ever opens is this website’s welcome page, once, right after you install it.',
    sections: [
      {
        title: 'Who this policy covers',
        body: (
          <p>
            This policy covers the SeekLess browser extension and this website,{' '}
            <Code>seekless.ayoub3bidi.me</Code>. Both are made and maintained by Ayoub Abidi, an
            independent developer, who is responsible for them. You can reach the developer at{' '}
            {mail}.
          </p>
        ),
      },
      {
        title: 'What the extension stores',
        body: (
          <>
            <p>
              SeekLess stores three values in your browser’s local extension storage, on your
              device:
            </p>
            <List>
              <li>
                <B>Lock state</B>: whether seeking is locked or not.
              </li>
              <li>
                <B>Shortcut label</B>: the keyboard shortcut you use for the lock (Alt+Shift+L by
                default), shown in the lock button’s tooltip.
              </li>
              <li>
                <B>First-run tip</B>: whether you have already seen the one-time tip that points out
                the lock button.
              </li>
            </List>
            <p>
              These values are not synced to your other devices, are never sent anywhere, and
              contain nothing about you, your account or what you watch.
            </p>
          </>
        ),
      },
      {
        title: 'What the extension sees on YouTube',
        body: (
          <>
            <p>
              To do its job, SeekLess runs on pages of <Code>www.youtube.com</Code> and nowhere
              else. While it runs, it:
            </p>
            <List>
              <li>
                checks each key press and click on the page to decide whether it would move the
                video, and blocks it if seeking is locked. What you type in search boxes and
                comments is left alone;
              </li>
              <li>
                reads the video’s current playback position, so that if something else moves it
                while seeking is locked, it can put it back.
              </li>
            </List>
            <p>
              This happens in your browser, in the moment. Nothing is logged, kept or sent. SeekLess
              does not read video titles, your watch history, comments, your account or any other
              website.
            </p>
          </>
        ),
      },
      {
        title: 'What leaves your device',
        body: (
          <>
            <p>
              Nothing. SeekLess has no servers and makes no network requests. It contains no
              analytics, advertising, crash reporting or third-party code, and it never loads code
              from the internet: everything it runs ships inside the extension and is published in
              its source code.
            </p>
            <p>
              Once, right after you install it, SeekLess opens this website’s welcome page in a new
              tab, to show you where the lock button is. Your browser loads that page like any page
              you open yourself, as described under “This website”; the extension adds nothing to
              it.
            </p>
          </>
        ),
      },
      {
        title: 'Sharing and sale of data',
        body: (
          <>
            <p>
              The developer receives no data from SeekLess, so there is nothing to sell, share, rent
              or transfer. No data is used for advertising, profiling or credit decisions, or for
              anything unrelated to locking seeking.
            </p>
            <p>
              The use of information by SeekLess complies with the Chrome Web Store User Data
              Policy, including its Limited Use requirements.
            </p>
          </>
        ),
      },
      {
        title: 'Permissions',
        body: (
          <List>
            <li>
              <Code>storage</Code>: to keep the two values described above.
            </li>
            <li>
              Access to <Code>www.youtube.com</Code>: to add the lock button to the player and block
              seek keys and clicks. Your browser shows it as “Read and change your data on
              www.youtube.com”. SeekLess uses it only as this policy describes.
            </li>
            <li>
              Keyboard shortcut: registered through the browser’s own shortcut system, which needs
              no permission. You can change it in your browser’s extension shortcut settings.
            </li>
          </List>
        ),
      },
      {
        title: 'This website',
        body: (
          <>
            <p>
              This website is a set of static pages. It sets no cookies, runs no analytics or
              trackers, and serves its own fonts. If you switch between light and dark mode, that
              choice is saved in your browser’s local storage and never sent anywhere.
            </p>
            <p>
              The site is hosted on Cloudflare. Like any host, Cloudflare processes technical data
              about each request, such as your IP address and browser type, to deliver the pages and
              protect them from abuse. That processing is covered by{' '}
              {link(CLOUDFLARE_PRIVACY, 'Cloudflare’s privacy policy')}. The developer does not use
              this data to identify or follow visitors.
            </p>
          </>
        ),
      },
      {
        title: 'How long data is kept, and how to delete it',
        body: (
          <>
            <p>
              The lock state, shortcut label and first-run tip stay in your browser until you change
              them or remove SeekLess. Removing the extension deletes them. The developer keeps no
              copy, so there is nothing else to delete.
            </p>
            <p>To clear this website’s theme choice, clear the site’s data in your browser.</p>
          </>
        ),
      },
      {
        title: 'Your rights',
        body: (
          <p>
            Data protection laws such as the GDPR give you the right to access, correct, export or
            delete personal data held about you, and to complain to a data protection authority. The
            developer holds no personal data from SeekLess or from this website, so there is nothing
            to hand over or erase. For any question or concern, write to {mail}.
          </p>
        ),
      },
      {
        title: 'Children',
        body: (
          <p>
            SeekLess is suitable for everyone and collects no data from anyone, including children
            under 13.
          </p>
        ),
      },
      {
        title: 'Security',
        body: (
          <p>
            Because SeekLess collects and transmits nothing, there is no store of data to protect or
            to leak. Its source code is public on GitHub, so anyone can check what it does, and
            updates reach you only through your browser’s official extension store.
          </p>
        ),
      },
      {
        title: 'Changes to this policy',
        body: (
          <p>
            If this policy changes, the date at the top changes too, and every edit is visible in
            the {link(REPO_URL, 'history on GitHub')}. Significant changes, such as a new permission
            or any data leaving your device, will be announced in the release notes before they take
            effect.
          </p>
        ),
      },
      {
        title: 'Contact',
        body: (
          <p>
            Questions about this policy or about SeekLess: write to {mail}, or open an issue on{' '}
            {link(REPO_URL, 'GitHub')}.
          </p>
        ),
      },
    ],
  },

  fr: {
    title: 'Politique de confidentialité',
    updated: `Dernière mise à jour${nb}: 6 décembre 2026`,
    shortTitle: 'En bref',
    short:
      'SeekLess ne collecte aucune donnée personnelle. Il conserve trois réglages dans votre navigateur et n’envoie rien, ni au développeur ni à personne d’autre. La seule page qu’il ouvre est la page d’accueil de ce site, une fois, juste après son installation.',
    sections: [
      {
        title: 'Champ d’application',
        body: (
          <p>
            Cette politique couvre l’extension de navigateur SeekLess et ce site,{' '}
            <Code>seekless.ayoub3bidi.me</Code>. Tous deux sont conçus et maintenus par Ayoub Abidi,
            développeur indépendant, qui en est responsable. Vous pouvez écrire au développeur à{' '}
            {mail}.
          </p>
        ),
      },
      {
        title: 'Ce que l’extension enregistre',
        body: (
          <>
            <p>
              SeekLess enregistre trois valeurs dans le stockage local d’extension de votre
              navigateur, sur votre appareil{nb}:
            </p>
            <List>
              <li>
                <B>L’état du verrou</B>
                {nb}: si la navigation est verrouillée ou non.
              </li>
              <li>
                <B>Le libellé du raccourci</B>
                {nb}: le raccourci clavier que vous utilisez pour le verrou (Alt+Maj+L par défaut),
                affiché dans l’infobulle du bouton.
              </li>
              <li>
                <B>L’astuce de démarrage</B>
                {nb}: si vous avez déjà vu l’astuce, affichée une seule fois, qui vous montre le
                bouton cadenas.
              </li>
            </List>
            <p>
              Ces valeurs ne sont pas synchronisées avec vos autres appareils, ne sont jamais
              envoyées nulle part et ne contiennent rien sur vous, votre compte ou ce que vous
              regardez.
            </p>
          </>
        ),
      },
      {
        title: 'Ce que l’extension voit sur YouTube',
        body: (
          <>
            <p>
              Pour fonctionner, SeekLess s’exécute sur les pages de <Code>www.youtube.com</Code> et
              nulle part ailleurs. Pendant qu’il s’exécute, il{nb}:
            </p>
            <List>
              <li>
                examine chaque frappe et chaque clic sur la page pour savoir s’ils déplaceraient la
                vidéo, et les bloque si la navigation est verrouillée. Ce que vous tapez dans la
                recherche et les commentaires n’est pas touché{`${nb};`}
              </li>
              <li>
                lit la position de lecture actuelle de la vidéo, afin de la rétablir si quelque
                chose d’autre la déplace pendant que la navigation est verrouillée.
              </li>
            </List>
            <p>
              Tout cela se passe dans votre navigateur, sur le moment. Rien n’est journalisé,
              conservé ni envoyé. SeekLess ne lit ni les titres des vidéos, ni votre historique, ni
              les commentaires, ni votre compte, ni aucun autre site.
            </p>
          </>
        ),
      },
      {
        title: 'Ce qui quitte votre appareil',
        body: (
          <>
            <p>
              Rien. SeekLess n’a pas de serveur et n’effectue aucune requête réseau. Il ne contient
              ni statistiques, ni publicité, ni rapports de plantage, ni code tiers, et ne charge
              jamais de code depuis Internet{nb}: tout ce qu’il exécute est livré dans l’extension
              et publié dans son code source.
            </p>
            <p>
              Une seule fois, juste après l’installation, SeekLess ouvre la page d’accueil de ce
              site dans un nouvel onglet, pour vous montrer où se trouve le bouton cadenas. Votre
              navigateur charge cette page comme n’importe quelle page que vous ouvrez vous-même,
              comme décrit dans «{nb}Ce site{nb}»{nb}; l’extension n’y ajoute rien.
            </p>
          </>
        ),
      },
      {
        title: 'Partage et vente de données',
        body: (
          <>
            <p>
              Le développeur ne reçoit aucune donnée de SeekLess{nb}: il n’y a donc rien à vendre,
              partager, louer ou transférer. Aucune donnée n’est utilisée à des fins publicitaires,
              de profilage ou d’évaluation de solvabilité, ni pour quoi que ce soit d’autre que le
              verrouillage de la navigation.
            </p>
            <p>
              L’utilisation des informations par SeekLess est conforme au Règlement sur les données
              des utilisateurs du Chrome Web Store, y compris aux exigences d’utilisation limitée.
            </p>
          </>
        ),
      },
      {
        title: 'Autorisations',
        body: (
          <List>
            <li>
              <Code>storage</Code>
              {nb}: pour conserver les deux valeurs décrites plus haut.
            </li>
            <li>
              Accès à <Code>www.youtube.com</Code>
              {nb}: pour ajouter le bouton cadenas au lecteur et bloquer les touches et clics de
              navigation. Votre navigateur l’affiche comme «{nb}Lire et modifier vos données sur
              www.youtube.com{nb}». SeekLess ne s’en sert que comme le décrit cette politique.
            </li>
            <li>
              Raccourci clavier{nb}: enregistré via le système de raccourcis du navigateur, qui ne
              demande aucune autorisation. Vous pouvez le modifier dans les réglages de raccourcis
              d’extensions de votre navigateur.
            </li>
          </List>
        ),
      },
      {
        title: 'Ce site',
        body: (
          <>
            <p>
              Ce site est un ensemble de pages statiques. Il ne dépose aucun cookie, n’utilise ni
              statistiques ni traceurs et sert lui-même ses polices. Si vous passez du mode clair au
              mode sombre, ce choix est enregistré dans le stockage local de votre navigateur et
              n’est jamais envoyé.
            </p>
            <p>
              Le site est hébergé par Cloudflare. Comme tout hébergeur, Cloudflare traite des
              données techniques sur chaque requête, comme votre adresse IP et votre type de
              navigateur, pour servir les pages et les protéger des abus. Ce traitement relève de la{' '}
              {link(CLOUDFLARE_PRIVACY, 'politique de confidentialité de Cloudflare')}. Le
              développeur n’utilise pas ces données pour identifier ou suivre les visiteurs.
            </p>
          </>
        ),
      },
      {
        title: 'Durée de conservation et suppression',
        body: (
          <>
            <p>
              L’état du verrou, le libellé du raccourci et l’astuce de démarrage restent dans votre
              navigateur jusqu’à ce que vous les changiez ou que vous retiriez SeekLess. Retirer
              l’extension les supprime. Le développeur n’en garde aucune copie{nb}: il n’y a rien
              d’autre à supprimer.
            </p>
            <p>
              Pour effacer le choix de thème de ce site, supprimez les données du site dans votre
              navigateur.
            </p>
          </>
        ),
      },
      {
        title: 'Vos droits',
        body: (
          <p>
            Les lois sur la protection des données, comme le RGPD, vous donnent le droit d’accéder à
            vos données personnelles, de les rectifier, de les exporter ou de les effacer, ainsi que
            d’introduire une réclamation auprès d’une autorité de protection des données. Le
            développeur ne détient aucune donnée personnelle issue de SeekLess ou de ce site{nb}: il
            n’y a donc rien à transmettre ni à effacer. Pour toute question, écrivez à {mail}.
          </p>
        ),
      },
      {
        title: 'Enfants',
        body: (
          <p>
            SeekLess convient à tous et ne collecte aucune donnée auprès de quiconque, y compris les
            enfants de moins de 13 ans.
          </p>
        ),
      },
      {
        title: 'Sécurité',
        body: (
          <p>
            Comme SeekLess ne collecte et ne transmet rien, il n’existe aucune base de données à
            protéger ni à divulguer. Son code source est public sur GitHub, chacun peut donc
            vérifier ce qu’il fait, et les mises à jour ne vous parviennent que par la boutique
            d’extensions officielle de votre navigateur.
          </p>
        ),
      },
      {
        title: 'Modifications de cette politique',
        body: (
          <p>
            Si cette politique change, la date en haut de page change aussi, et chaque modification
            est visible dans l’{link(REPO_URL, 'historique sur GitHub')}. Les changements
            importants, comme une nouvelle autorisation ou toute donnée quittant votre appareil,
            seront annoncés dans les notes de version avant de prendre effet.
          </p>
        ),
      },
      {
        title: 'Contact',
        body: (
          <p>
            Pour toute question sur cette politique ou sur SeekLess{nb}: écrivez à {mail} ou ouvrez
            un ticket sur {link(REPO_URL, 'GitHub')}.
          </p>
        ),
      },
    ],
  },

  // Arabic: the product is "الإضافة" and names are written in Arabic; only technical
  // identifiers (permission, host, email) keep their Latin form, in LTR code/links.
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: 6 ديسمبر 2026',
    shortTitle: 'باختصار',
    short:
      'لا تجمع الإضافة أي بيانات شخصية. تحتفظ بثلاثة إعدادات داخل متصفحك، ولا ترسل شيئًا إلى المطوّر ولا إلى أي جهة أخرى. والصفحة الوحيدة التي تفتحها هي صفحة الترحيب في هذا الموقع، مرة واحدة، بعد تثبيتها مباشرة.',
    sections: [
      {
        title: 'نطاق هذه السياسة',
        body: (
          <p>
            تشمل هذه السياسة إضافة المتصفح وهذا الموقع، <Code>seekless.ayoub3bidi.me</Code>. يطوّرهما
            ويصونهما أيوب عبيدي، وهو مطوّر مستقل ومسؤول عنهما. يمكنك مراسلة المطوّر على {mail}.
          </p>
        ),
      },
      {
        title: 'ما الذي تحفظه الإضافة',
        body: (
          <>
            <p>تحفظ الإضافة ثلاث قيم في مساحة تخزين الإضافات المحلية في متصفحك، على جهازك:</p>
            <List>
              <li>
                <B>حالة القفل</B>: هل التنقّل مقفل أم لا.
              </li>
              <li>
                <B>اسم الاختصار</B>: اختصار لوحة المفاتيح الذي تستخدمه للقفل، ويظهر في تلميح زر
                القفل.
              </li>
              <li>
                <B>تلميح البداية</B>: هل رأيت من قبل التلميح الذي يظهر مرة واحدة ليدلّك على زر القفل.
              </li>
            </List>
            <p>
              لا تُزامَن هذه القيم مع أجهزتك الأخرى، ولا تُرسل إلى أي مكان، ولا تتضمّن أي شيء عنك أو عن
              حسابك أو عمّا تشاهده.
            </p>
          </>
        ),
      },
      {
        title: 'ما الذي تراه الإضافة على يوتيوب',
        body: (
          <>
            <p>
              لتؤدّي عملها، تعمل الإضافة على صفحات <Code>www.youtube.com</Code> وحدها. وأثناء عملها:
            </p>
            <List>
              <li>
                تفحص كل ضغطة مفتاح ونقرة على الصفحة لتعرف هل ستحرّك الفيديو، وتمنعها إن كان التنقّل
                مقفلًا. أما ما تكتبه في البحث والتعليقات فلا تمسّه؛
              </li>
              <li>
                تقرأ موضع التشغيل الحالي للفيديو، لتعيده إلى مكانه إن حرّكه شيء آخر أثناء القفل.
              </li>
            </List>
            <p>
              يجري كل ذلك داخل متصفحك وفي لحظته. لا يُسجَّل شيء ولا يُحفظ ولا يُرسل. ولا تقرأ الإضافة
              عناوين الفيديوهات ولا سجلّ مشاهدتك ولا التعليقات ولا حسابك ولا أي موقع آخر.
            </p>
          </>
        ),
      },
      {
        title: 'ما الذي يغادر جهازك',
        body: (
          <>
            <p>
              لا شيء. ليس للإضافة أي خوادم، ولا ترسل أي طلب عبر الشبكة. لا تتضمّن إحصائيات ولا
              إعلانات ولا تقارير أعطال ولا شيفرة من أطراف أخرى، ولا تحمّل أي شيفرة من الإنترنت: كل ما
              تشغّله موجود داخلها ومنشور في شيفرتها المصدرية.
            </p>
            <p>
              مرة واحدة فقط، بعد التثبيت مباشرة، تفتح الإضافة صفحة الترحيب في هذا الموقع في تبويب
              جديد لتريك مكان زر القفل. يحمّل متصفحك هذه الصفحة كأي صفحة تفتحها بنفسك، كما هو موضّح في
              قسم «هذا الموقع»، ولا تضيف الإضافة إليها شيئًا.
            </p>
          </>
        ),
      },
      {
        title: 'مشاركة البيانات وبيعها',
        body: (
          <>
            <p>
              لا يتلقّى المطوّر أي بيانات من الإضافة، فلا يوجد ما يُباع أو يُشارك أو يُؤجَّر أو يُنقل. ولا
              تُستخدم أي بيانات للإعلانات أو بناء الملفات الشخصية أو تقييم الجدارة الائتمانية، ولا
              لأي غرض غير قفل التنقّل.
            </p>
            <p>
              يتوافق استخدام الإضافة للمعلومات مع سياسة بيانات المستخدمين في سوق كروم الإلكتروني،
              بما في ذلك متطلبات الاستخدام المحدود.
            </p>
          </>
        ),
      },
      {
        title: 'الأذونات',
        body: (
          <List>
            <li>
              إذن التخزين (<Code>storage</Code>): لحفظ القيمتين المذكورتين أعلاه.
            </li>
            <li>
              الوصول إلى موقع يوتيوب (<Code>www.youtube.com</Code>): لإضافة زر القفل إلى المشغّل ومنع
              مفاتيح التنقّل ونقراته. يعرضه متصفحك بعبارة «قراءة بياناتك وتغييرها على موقع يوتيوب».
              ولا تستخدمه الإضافة إلا كما تصف هذه السياسة.
            </li>
            <li>
              اختصار لوحة المفاتيح: يُسجَّل عبر نظام الاختصارات في المتصفح نفسه، ولا يحتاج إلى أي إذن.
              يمكنك تغييره من إعدادات اختصارات الإضافات في متصفحك.
            </li>
          </List>
        ),
      },
      {
        title: 'هذا الموقع',
        body: (
          <>
            <p>
              هذا الموقع مجموعة من الصفحات الثابتة. لا يضع أي ملفات تعريف ارتباط، ولا يشغّل أي
              إحصائيات أو أدوات تتبّع، ويقدّم خطوطه بنفسه. وإذا بدّلت بين الوضع الفاتح والداكن، يُحفظ
              اختيارك في التخزين المحلي لمتصفحك ولا يُرسل إلى أي مكان.
            </p>
            <p>
              يستضيف الموقعَ كلاودفلير. وككل مستضيف، يعالج كلاودفلير بيانات تقنية عن كل طلب، مثل
              عنوان الإنترنت ونوع المتصفح، لتقديم الصفحات وحمايتها من إساءة الاستخدام. وتخضع هذه
              المعالجة {link(CLOUDFLARE_PRIVACY, 'لسياسة الخصوصية لدى كلاودفلير')}. ولا يستخدم
              المطوّر هذه البيانات لتحديد هوية الزوّار أو تتبّعهم.
            </p>
          </>
        ),
      },
      {
        title: 'مدّة الاحتفاظ بالبيانات وطريقة حذفها',
        body: (
          <>
            <p>
              تبقى حالة القفل واسم الاختصار وتلميح البداية في متصفحك حتى تغيّرها أو تزيل الإضافة.
              وإزالة الإضافة تحذفها. لا يحتفظ المطوّر بأي نسخة، فلا يوجد شيء آخر يُحذف.
            </p>
            <p>لمسح اختيار الوضع في هذا الموقع، احذف بيانات الموقع من إعدادات متصفحك.</p>
          </>
        ),
      },
      {
        title: 'حقوقك',
        body: (
          <p>
            تمنحك قوانين حماية البيانات، مثل اللائحة الأوروبية العامة لحماية البيانات، الحقّ في
            الاطّلاع على بياناتك الشخصية وتصحيحها ونقلها وحذفها، وفي تقديم شكوى إلى سلطة حماية
            البيانات. لا يحتفظ المطوّر بأي بيانات شخصية من الإضافة أو من هذا الموقع، فلا يوجد ما يُسلَّم
            أو يُمحى. لأي سؤال أو استفسار، راسل {mail}.
          </p>
        ),
      },
      {
        title: 'الأطفال',
        body: (
          <p>الإضافة مناسبة للجميع، ولا تجمع أي بيانات من أي شخص، بمن فيهم الأطفال دون 13 عامًا.</p>
        ),
      },
      {
        title: 'الأمان',
        body: (
          <p>
            لأن الإضافة لا تجمع شيئًا ولا ترسل شيئًا، لا توجد بيانات مخزّنة تحتاج إلى حماية أو يمكن أن
            تتسرّب. شيفرتها المصدرية منشورة على غيت هب ليتحقّق أي شخص مما تفعله، ولا تصلك التحديثات
            إلا عبر متجر الإضافات الرسمي لمتصفحك.
          </p>
        ),
      },
      {
        title: 'التغييرات على هذه السياسة',
        body: (
          <p>
            إذا تغيّرت هذه السياسة، يتغيّر التاريخ في أعلى الصفحة أيضًا، ويظهر كل تعديل في{' '}
            {link(REPO_URL, 'سجلّ التغييرات على غيت هب')}. وسيُعلن عن التغييرات المهمّة، كإذن جديد أو
            خروج أي بيانات من جهازك، في ملاحظات الإصدار قبل سريانها.
          </p>
        ),
      },
      {
        title: 'التواصل',
        body: (
          <p>
            للأسئلة عن هذه السياسة أو عن الإضافة: راسل {mail}، أو افتح بلاغًا على{' '}
            {link(REPO_URL, 'غيت هب')}.
          </p>
        ),
      },
    ],
  },
}
