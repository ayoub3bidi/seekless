import type { ReactNode } from 'react'
import { CONTACT_EMAIL, REPO_URL } from '../i18n'
import type { Lang } from '../i18n/types'

const nb = '\u202f'

export type PrivacyCopy = {
  title: string
  updated: string
  shortTitle: string
  short: string
  storedTitle: string
  stored: string
  leavesTitle: string
  leaves: string
  permsTitle: string
  perms: { storage: string; youtube: string }
  youtubeLabel: string
  deleteTitle: string
  deleteBody: string
  contactTitle: string
  contactBody: ReactNode
}

const repo = (label: string) => (
  <a href={REPO_URL} className="text-ink underline">
    {label}
  </a>
)
const mail = (
  <a href={`mailto:${CONTACT_EMAIL}`} className="text-ink underline" dir="ltr">
    {CONTACT_EMAIL}
  </a>
)

export const privacyCopy: Record<Lang, PrivacyCopy> = {
  en: {
    title: 'Privacy policy',
    updated: 'Last updated: 28 November 2026',
    shortTitle: 'The short version',
    short:
      'SeekLess collects nothing. It stores whether the lock is on, in your own browser, and never sends anything anywhere.',
    storedTitle: 'What is stored',
    stored:
      'Two values in the browser’s extension storage on your device: whether the lock is on, and the label of your keyboard shortcut (for the button’s tooltip). Nothing about the videos you watch, your account or your history is read or stored.',
    leavesTitle: 'What leaves your device',
    leaves:
      'Nothing. SeekLess has no servers, makes no network requests and includes no analytics, crash reporting or third-party code.',
    permsTitle: 'Permissions',
    perms: {
      storage: 'Remembers whether the lock is on.',
      youtube:
        'Needed to add the lock button to the player and block seek keys and clicks. SeekLess runs on no other site.',
    },
    youtubeLabel: 'Access to www.youtube.com',
    deleteTitle: 'Deleting your data',
    deleteBody: 'Uninstalling SeekLess removes everything it stored.',
    contactTitle: 'Changes and contact',
    contactBody: (
      <>
        If this policy changes, the new version is published here and in the{' '}
        {repo('GitHub repository')}, where you can see every change. Questions: {mail}.
      </>
    ),
  },
  fr: {
    title: 'Politique de confidentialité',
    updated: `Dernière mise à jour${nb}: 28 novembre 2026`,
    shortTitle: 'En bref',
    short:
      'SeekLess ne collecte rien. Il retient seulement si le verrou est activé, dans votre propre navigateur, et n’envoie jamais rien nulle part.',
    storedTitle: 'Ce qui est enregistré',
    stored: `Deux valeurs dans le stockage d’extension du navigateur, sur votre appareil${nb}: si le verrou est activé, et le libellé de votre raccourci clavier (pour l’infobulle du bouton). Rien sur les vidéos que vous regardez, votre compte ou votre historique n’est lu ni enregistré.`,
    leavesTitle: 'Ce qui quitte votre appareil',
    leaves:
      'Rien. SeekLess n’a pas de serveur, n’effectue aucune requête réseau et n’inclut ni statistiques, ni rapports de plantage, ni code tiers.',
    permsTitle: 'Permissions',
    perms: {
      storage: 'Retient si le verrou est activé.',
      youtube:
        'Nécessaire pour ajouter le bouton cadenas au lecteur et bloquer les touches et clics de navigation. SeekLess ne fonctionne sur aucun autre site.',
    },
    youtubeLabel: 'Accès à www.youtube.com',
    deleteTitle: 'Supprimer vos données',
    deleteBody: 'Désinstaller SeekLess supprime tout ce qu’il a enregistré.',
    contactTitle: 'Modifications et contact',
    contactBody: (
      <>
        Si cette politique change, la nouvelle version est publiée ici et dans le{' '}
        {repo('dépôt GitHub')}, où chaque modification est visible. Questions{nb}: {mail}.
      </>
    ),
  },
  ar: {
    title: 'سياسة الخصوصية',
    updated: 'آخر تحديث: 28 نوفمبر 2026',
    shortTitle: 'باختصار',
    short:
      'لا يجمع SeekLess أي شيء. يحفظ فقط ما إذا كان القفل مفعّلًا، داخل متصفحك، ولا يرسل أي شيء إلى أي مكان.',
    storedTitle: 'ما الذي يُحفظ',
    stored:
      'قيمتان في مساحة تخزين الإضافات في متصفحك على جهازك: هل القفل مفعّل، واسم اختصار لوحة المفاتيح الخاص بك (لتلميح الزر). لا يُقرأ ولا يُحفظ أي شيء عن الفيديوهات التي تشاهدها أو حسابك أو سجلّك.',
    leavesTitle: 'ما الذي يغادر جهازك',
    leaves:
      'لا شيء. ليس لدى SeekLess أي خوادم، ولا يرسل أي طلبات عبر الشبكة، ولا يتضمّن إحصائيات أو تقارير أعطال أو شيفرة من أطراف أخرى.',
    permsTitle: 'الأذونات',
    perms: {
      storage: 'ليتذكّر ما إذا كان القفل مفعّلًا.',
      youtube:
        'لازم لإضافة زر القفل إلى المشغّل ومنع مفاتيح التنقّل والنقرات. لا يعمل SeekLess على أي موقع آخر.',
    },
    youtubeLabel: 'الوصول إلى www.youtube.com',
    deleteTitle: 'حذف بياناتك',
    deleteBody: 'إلغاء تثبيت SeekLess يحذف كل ما حفظه.',
    contactTitle: 'التغييرات والتواصل',
    contactBody: (
      <>
        إذا تغيّرت هذه السياسة، تُنشر النسخة الجديدة هنا وفي {repo('مستودع GitHub')}، حيث يمكنك رؤية
        كل تغيير. للأسئلة: {mail}.
      </>
    ),
  },
}
