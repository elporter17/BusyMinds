import { Component, OnInit } from '@angular/core';
import { LanguageService } from '../../services/language.service';

@Component({
  selector: 'app-privacy-policy',
  templateUrl: './privacy-policy.page.html',
  styleUrls: ['./privacy-policy.page.scss'],
  standalone: false
})
export class PrivacyPolicyPage implements OnInit {
  language: 'es' | 'en' = 'es';
  /** Correo de contacto público (también va en la ficha de Google Play) */
  readonly contactEmail = 'elporter17@gmail.com';

  translations = {
    title: {
      es: 'Política de Privacidad',
      en: 'Privacy Policy'
    },
    mainTitle: {
      es: 'Política de Privacidad de BusyMinds',
      en: 'BusyMinds Privacy Policy'
    },
    lastUpdated: {
      es: 'Última actualización',
      en: 'Last updated'
    },
    introTitle: {
      es: '1. Introducción',
      en: '1. Introduction'
    },
    introText: {
      es: 'BusyMinds es una aplicación educativa diseñada para ayudar a los niños a aprender letras, números, colores, animales y más. Nos tomamos muy en serio la privacidad de nuestros usuarios, especialmente la de los niños. Esta política de privacidad explica cómo manejamos la información cuando usa nuestra aplicación.',
      en: 'BusyMinds is an educational app designed to help children learn letters, numbers, colors, animals, and more. We take the privacy of our users very seriously, especially that of children. This privacy policy explains how we handle information when you use our application.'
    },
    noDataTitle: {
      es: '2. NO Recopilamos Información Personal',
      en: '2. We DO NOT Collect Personal Information'
    },
    noDataText: {
      es: 'BusyMinds está diseñada con la privacidad en mente. NO recopilamos, almacenamos ni compartimos ninguna información personal de nuestros usuarios. La aplicación funciona completamente de forma local en su dispositivo.',
      en: 'BusyMinds is designed with privacy in mind. We DO NOT collect, store, or share any personal information from our users. The app works completely locally on your device.'
    },
    dontCollectTitle: {
      es: '3. Información que NO Recopilamos',
      en: '3. Information We DO NOT Collect'
    },
    dontCollect1: {
      es: 'Nombres o información de identificación personal',
      en: 'Names or personally identifiable information'
    },
    dontCollect2: {
      es: 'Direcciones de correo electrónico',
      en: 'Email addresses'
    },
    dontCollect3: {
      es: 'Números de teléfono o direcciones',
      en: 'Phone numbers or addresses'
    },
    dontCollect4: {
      es: 'Ubicación geográfica',
      en: 'Geographic location'
    },
    dontCollect5: {
      es: 'Ningún dato de comportamiento o uso de la aplicación',
      en: 'No behavioral or app usage data'
    },
    localStorageTitle: {
      es: '4. Almacenamiento Local',
      en: '4. Local Storage'
    },
    localStorageText: {
      es: 'La aplicación guarda cierta información localmente en su dispositivo únicamente para mejorar la experiencia del usuario. Esta información NUNCA se envía a ningún servidor ni se comparte con terceros:',
      en: 'The app saves certain information locally on your device only to improve user experience. This information is NEVER sent to any server or shared with third parties:'
    },
    localStorage1: {
      es: 'Preferencias de idioma (español o inglés)',
      en: 'Language preferences (Spanish or English)'
    },
    localStorage2: {
      es: 'Configuraciones de estilo de imagen (emojis, fotos reales o dibujos)',
      en: 'Image style settings (emojis, real photos, or drawings)'
    },
    localStorage3: {
      es: 'Imágenes descargadas de Pixabay (almacenadas localmente en el dispositivo)',
      en: 'Downloaded images from Pixabay (stored locally on device)'
    },
    internetTitle: {
      es: '5. Uso de Conexión a Internet',
      en: '5. Internet Connection Use'
    },
    internetText: {
      es: 'La aplicación solo requiere conexión a internet cuando el usuario elige descargar imágenes reales desde Pixabay. Esta es una acción completamente opcional y controlada por el usuario. Las imágenes se descargan directamente desde la API de Pixabay y se almacenan localmente en su dispositivo.',
      en: 'The app only requires an internet connection when the user chooses to download real images from Pixabay. This is a completely optional and user-controlled action. Images are downloaded directly from the Pixabay API and stored locally on your device.'
    },
    thirdPartyTitle: {
      es: '6. Servicios de Terceros',
      en: '6. Third-Party Services'
    },
    thirdPartyText: {
      es: 'La única integración de terceros en BusyMinds es la API de Pixabay, utilizada exclusivamente para descargar imágenes educativas cuando el usuario lo solicita. Pixabay tiene su propia política de privacidad que puede consultar en su sitio web.',
      en: 'The only third-party integration in BusyMinds is the Pixabay API, used exclusively to download educational images when requested by the user. Pixabay has its own privacy policy that you can review on their website.'
    },
    pixabayNote: {
      es: 'Nota: Las imágenes de Pixabay se descargan directamente desde sus servidores. BusyMinds no actúa como intermediario ni almacena estas imágenes en nuestros servidores.',
      en: 'Note: Pixabay images are downloaded directly from their servers. BusyMinds does not act as an intermediary or store these images on our servers.'
    },
    childrenTitle: {
      es: '7. Privacidad de los Niños',
      en: "7. Children's Privacy"
    },
    childrenText: {
      es: 'BusyMinds está diseñada específicamente para niños. Cumplimos con todas las regulaciones de protección de datos infantiles, incluida COPPA (Children\'s Online Privacy Protection Act) y GDPR. No recopilamos ninguna información personal de niños ni de ningún usuario.',
      en: 'BusyMinds is specifically designed for children. We comply with all child data protection regulations, including COPPA (Children\'s Online Privacy Protection Act) and GDPR. We do not collect any personal information from children or any users.'
    },
    noAdsTitle: {
      es: '8. Sin Publicidad ni Rastreo',
      en: '8. No Ads or Tracking'
    },
    noAds1: {
      es: 'No mostramos anuncios publicitarios',
      en: 'We do not display advertisements'
    },
    noAds2: {
      es: 'No utilizamos cookies de rastreo',
      en: 'We do not use tracking cookies'
    },
    noAds3: {
      es: 'No integramos servicios de análisis de terceros',
      en: 'We do not integrate third-party analytics services'
    },
    noAds4: {
      es: 'No compartimos datos con redes publicitarias',
      en: 'We do not share data with advertising networks'
    },
    rightsTitle: {
      es: '9. Sus Derechos',
      en: '9. Your Rights'
    },
    rightsText: {
      es: 'Dado que no recopilamos ninguna información personal, no hay datos que solicitar, modificar o eliminar. Toda la información de la aplicación está almacenada localmente en su dispositivo y puede eliminarla en cualquier momento desinstalando la aplicación o limpiando el caché desde la configuración de la app.',
      en: 'Since we do not collect any personal information, there is no data to request, modify, or delete. All app information is stored locally on your device and can be deleted at any time by uninstalling the app or clearing the cache from the app settings.'
    },
    changesTitle: {
      es: '10. Cambios a esta Política',
      en: '10. Changes to This Policy'
    },
    changesText: {
      es: 'Podemos actualizar esta política de privacidad ocasionalmente. Cualquier cambio se notificará dentro de la aplicación y se publicará la versión actualizada. Le recomendamos revisar esta política periódicamente.',
      en: 'We may update this privacy policy occasionally. Any changes will be notified within the app and the updated version will be published. We recommend reviewing this policy periodically.'
    },
    contactTitle: {
      es: '11. Contacto',
      en: '11. Contact'
    },
    contactText: {
      es: 'Si tiene alguna pregunta sobre esta política de privacidad, puede contactarnos en:',
      en: 'If you have any questions about this privacy policy, you can contact us at:'
    },
    summaryTitle: {
      es: 'Resumen en Pocas Palabras',
      en: 'Summary in Brief'
    },
    summary1: {
      es: 'NO recopilamos información personal',
      en: 'We DO NOT collect personal information'
    },
    summary2: {
      es: 'Los datos se guardan solo localmente en su dispositivo',
      en: 'Data is saved only locally on your device'
    },
    summary3: {
      es: 'NO compartimos información con terceros',
      en: 'We DO NOT share information with third parties'
    },
    summary4: {
      es: 'Sin publicidad ni rastreo',
      en: 'No ads or tracking'
    },
    summary5: {
      es: 'Segura para niños y cumple con COPPA/GDPR',
      en: 'Safe for children and COPPA/GDPR compliant'
    }
  };

  constructor(private languageService: LanguageService) { }

  ngOnInit() {
    this.languageService.currentLanguage$.subscribe(lang => {
      this.language = lang;
    });
  }

  getText(key: string): string {
    return this.translations[key as keyof typeof this.translations][this.language];
  }
}
