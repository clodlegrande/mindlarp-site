import { pageMetadata } from '@/app/siteMetadata';
import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';

type Locale = 'ru' | 'en';
type DocumentKind = 'offer' | 'privacy';

type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
type LegalDocument = {
  title: string;
  published: string;
  intro: string;
  sections: Section[];
  operatorNote: string;
};

const PRICES = [
  {
    plan: 'Free',
    usd: '$0',
    rub: '0 ₽',
    quotaRu: '200 000 / 20 000 (до 30% за неделю на Agent и Coding)',
    quotaEn: '200,000 / 20,000 (30% weekly cap for Agent and Coding)',
    periodRu: 'бесплатно',
    periodEn: 'free',
  },
  {
    plan: 'Pro',
    usd: '$19',
    rub: '1 600 ₽',
    quotaRu: '3 000 000 / 300 000',
    quotaEn: '3,000,000 / 300,000',
    periodRu: 'в месяц',
    periodEn: 'per month',
  },
  {
    plan: 'Plus',
    usd: '$79',
    rub: '6 600 ₽',
    quotaRu: '12 000 000 / 1 200 000',
    quotaEn: '12,000,000 / 1,200,000',
    periodRu: 'в месяц',
    periodEn: 'per month',
  },
  {
    plan: 'Studio',
    usd: '$120',
    rub: '10 000 ₽',
    quotaRu: '25 000 000 / 2 500 000',
    quotaEn: '25,000,000 / 2,500,000',
    periodRu: 'в месяц',
    periodEn: 'per month',
  },
];

const DOCUMENTS: Record<Locale, Record<DocumentKind, LegalDocument>> = {
  ru: {
    offer: {
      title: 'Публичная оферта',
      published: 'Дата публикации: 22.11.2026',
      intro: 'Настоящая публичная оферта MindLarp регулирует предоставление цифровых товаров и услуг через онлайн-сервис MindLarp.',
      sections: [
        { heading: 'Пользовательское соглашение', paragraphs: [] },
        { heading: '1. Общие положения', paragraphs: [
          '1.1. Настоящая оферта (далее — «Договор») регулирует отношения между MindLarp (далее — «Исполнитель») и Заказчиком в связи с предоставлением Исполнителем цифровых товаров и/или услуг посредством онлайн-сервиса MindLarp (далее — «Сервис»).',
          '1.2. Использование Сервиса, регистрация, оформление заказа, оплата услуг или получение доступа к цифровым материалам означают полное и безоговорочное принятие Заказчиком условий настоящего Договора.',
          '1.3. В случае несогласия с условиями Договора Заказчик обязан прекратить использование Сервиса.',
        ]},
        { heading: '2. Предмет договора', paragraphs: [
          '2.1. В соответствии с условиями настоящего Договора Исполнитель принимает на себя обязательство по предоставлению Заказчику цифровых товаров и/или услуг, а Заказчик обязуется принять указанные товары и услуги и произвести их оплату в порядке и на условиях, определённых настоящей офертой.',
          '2.2. Доступ к услугам и цифровым товарам обеспечивается посредством программных, технических и информационных средств Сервиса.',
          '2.3. Конкретный состав, стоимость, срок действия и условия предоставления соответствующего товара или услуги указываются в Сервисе до момента оплаты.',
        ]},
        { heading: '3. Порядок предоставления услуг', paragraphs: [
          '3.1. После успешной оплаты Заказчику предоставляется доступ к приобретённому товару или услуге в порядке, предусмотренном Сервисом.',
          '3.2. Заказчик самостоятельно обеспечивает наличие необходимых технических средств и доступа к сети Интернет.',
          '3.3. Срок предоставления доступа определяется условиями соответствующего тарифа или заказа.',
        ]},
        { heading: '4. Оплата и возвраты', paragraphs: [
          '4.1. Стоимость товаров и услуг определяется тарифами, опубликованными в Сервисе на момент оформления заказа.',
          '4.2. Оплата производится через платёжного агента RollyPay (rollypay.io) посредством доступных в Сервисе платёжных инструментов.',
          '4.3. Возврат денежных средств осуществляется в соответствии с применимым законодательством и условиями соответствующего товара или услуги.',
          '4.4. При возникновении технической проблемы Заказчик вправе обратиться в службу поддержки для проверки обстоятельств и решения вопроса о восстановлении доступа или возврате денежных средств в предусмотренных случаях.',
        ]},
        { heading: '5. Права и обязанности Заказчика', paragraphs: [
          '5.1. Заказчик обязуется использовать Сервис исключительно законным способом и соблюдать условия настоящего Договора.',
          '5.2. Запрещается использовать Сервис для мошенничества, нарушения законодательства, распространения вредоносного программного обеспечения, нарушения прав третьих лиц или иных противоправных действий.',
          '5.3. Заказчик несёт ответственность за достоверность предоставляемой им информации и законность своих действий при использовании Сервиса.',
        ]},
        { heading: '6. Интеллектуальная собственность', paragraphs: [
          '6.1. Материалы, размещённые в Сервисе, охраняются законодательством об интеллектуальной собственности.',
          '6.2. Приобретение товара или услуги не означает передачу Заказчику исключительных прав на соответствующие материалы.',
          '6.3. Копирование, перепродажа, распространение, публикация и передача материалов третьим лицам запрещены, если иное прямо не предусмотрено условиями конкретного товара или законодательством.',
        ]},
        { heading: '7. Права Исполнителя', paragraphs: [
          '7.1. Исполнитель вправе временно ограничить работу Сервиса для проведения технических работ, обновлений или устранения неисправностей.',
          '7.2. Исполнитель вправе ограничить или прекратить доступ Заказчика к Сервису при нарушении настоящего Договора или применимого законодательства.',
          '7.3. Исполнитель вправе изменять функциональность Сервиса, условия тарифов и настоящий Договор с публикацией актуальной редакции в Сервисе.',
        ]},
        { heading: '8. Ответственность', paragraphs: [
          '8.1. Исполнитель не гарантирует бесперебойную работу Сервиса и достижение Заказчиком какого-либо конкретного результата, если такой результат прямо не предусмотрен условиями приобретённой услуги.',
          '8.2. Исполнитель не несёт ответственности за сбои, вызванные действиями третьих лиц, операторов связи, платёжных систем, техническими неисправностями или иными обстоятельствами, находящимися вне разумного контроля Исполнителя.',
          '8.3. Заказчик самостоятельно несёт ответственность за использование предоставленных товаров, материалов и услуг.',
        ]},
        { heading: '9. Конфиденциальность', paragraphs: [
          '9.1. Обработка персональных данных осуществляется в соответствии с отдельной Политикой конфиденциальности MindLarp.',
          '9.2. Исполнитель принимает разумные технические и организационные меры для защиты информации Пользователей.',
        ]},
        { heading: '10. Заключительные положения', paragraphs: [
          '10.1. Актуальная редакция настоящего Договора публикуется в Сервисе.',
          '10.2. Продолжение использования Сервиса после публикации новой редакции означает принятие её условий в той мере, в какой это допускается применимым законодательством.',
          '10.3. По вопросам использования Сервиса Заказчик может обратиться в службу поддержки по адресу mindlarp.contact@mindlarp.com.',
        ]},
      ],
      operatorNote: 'В исходном тексте оферты не указаны полное юридическое наименование Исполнителя, регистрационные сведения и адрес. Эти данные необходимо добавить перед юридическим использованием документа.',
    },
    privacy: {
      title: 'Политика конфиденциальности',
      published: 'Дата публикации: 22.11.2026',
      intro: 'Настоящая Политика конфиденциальности MindLarp определяет порядок сбора, обработки, хранения и защиты персональных данных пользователей Сервиса.',
      sections: [
        { heading: '1. Общие положения', paragraphs: [
          '1.1. Настоящая Политика конфиденциальности определяет порядок сбора, обработки, хранения и защиты персональных данных Пользователей онлайн-сервиса MindLarp (далее — «Сервис»).',
          '1.2. Обработка персональных данных Пользователей осуществляется в соответствии с настоящей Политикой и применимым законодательством.',
          '1.3. Используя Сервис, Пользователь подтверждает, что ознакомился с настоящей Политикой.',
        ]},
        { heading: '2. Обрабатываемые данные', paragraphs: [
          '2.1. В зависимости от используемого функционала Оператор может обрабатывать:',
        ], bullets: [
          'имя и контактные данные;',
          'идентификаторы учётной записи;',
          'адрес электронной почты и номер телефона, если они предоставлены;',
          'сведения о заказах и подписках;',
          'сведения о платежах и их статусе;',
          'технические данные устройства и подключения;',
          'информацию, предоставленную Пользователем при обращении в поддержку.',
          '2.2. Оператор не запрашивает пароли, платёжные коды и иные конфиденциальные данные, если их предоставление не требуется соответствующим официальным сервисом.',
        ]},
        { heading: '3. Цели обработки', paragraphs: [
          '3.1. Персональные данные обрабатываются для:',
        ], bullets: [
          'предоставления товаров и услуг;',
          'регистрации и идентификации Пользователя;',
          'обработки платежей;',
          'управления заказами и подписками;',
          'предоставления технической поддержки;',
          'обеспечения безопасности Сервиса;',
          'предотвращения мошенничества и злоупотреблений;',
          'улучшения работы Сервиса;',
          'выполнения требований законодательства.',
        ]},
        { heading: '4. Основания обработки', paragraphs: [
          '4.1. Обработка персональных данных осуществляется на основании согласия Пользователя, необходимости исполнения договора, выполнения требований законодательства, а также иных законных оснований, предусмотренных применимым законодательством.',
        ]},
        { heading: '5. Передача данных третьим лицам', paragraphs: [
          '5.1. Оператор не продаёт персональные данные Пользователей третьим лицам.',
          '5.2. Данные могут передаваться поставщикам услуг в объёме, необходимом для функционирования Сервиса: RollyPay (rollypay.io) — обработка платежей и сведений о заказах; Supabase — аутентификация и хранение данных учётных записей; Vercel — хостинг Сервиса и техническая доставка контента.',
          '5.3. Передача данных государственным органам осуществляется исключительно в случаях и порядке, предусмотренных применимым законодательством.',
        ]},
        { heading: '6. Платёжные данные', paragraphs: [
          '6.1. Оплата заказов осуществляется через платёжного агента RollyPay (rollypay.io). Обработка банковских карт и иных платёжных реквизитов производится непосредственно RollyPay и платёжными системами.',
          '6.2. Если иное не предусмотрено используемой платёжной инфраструктурой, Оператор не хранит полные реквизиты банковских карт Пользователей.',
        ]},
        { heading: '7. Хранение и защита данных', paragraphs: [
          '7.1. Персональные данные хранятся только в течение периода, необходимого для достижения целей обработки, либо в течение срока, установленного законодательством.',
          '7.2. Оператор принимает разумные технические и организационные меры для защиты данных от утраты, изменения, раскрытия и несанкционированного доступа.',
          '7.3. После достижения целей обработки данные могут быть удалены или обезличены, если их дальнейшее хранение не требуется законодательством.',
        ]},
        { heading: '8. Файлы cookie и аналогичные технологии', paragraphs: [
          '8.1. Сервис использует обязательные файлы cookie для обеспечения безопасности и корректной работы, а также для сохранения вашего выбора в баннере согласия на использование файлов cookie (срок хранения — 180 дней).',
          '8.2. Аналитические файлы cookie используются только с вашего согласия. Вы можете принять все файлы cookie или ограничиться обязательными; чтобы изменить выбор, очистите файлы cookie браузера для сайта Сервиса.',
          '8.3. Технические поставщики услуг (Supabase — аутентификация и хранение данных, Vercel — хостинг) могут обрабатывать технические данные устройства и подключения в объёме, необходимом для работы Сервиса.',
        ]},
        { heading: '9. Права Пользователя', paragraphs: [
          '9.1. В предусмотренных законом случаях Пользователь вправе запросить доступ к своим персональным данным, их изменение или удаление, а также воспользоваться иными предусмотренными законодательством правами.',
          '9.2. Для реализации своих прав Пользователь может обратиться к Оператору по адресу mindlarp.contact@mindlarp.com.',
        ]},
        { heading: '10. Изменение Политики', paragraphs: [
          '10.1. Оператор вправе изменять настоящую Политику в связи с изменением законодательства, функциональности Сервиса или порядка обработки данных.',
          '10.2. Актуальная редакция Политики публикуется в Сервисе.',
        ]},
        { heading: '11. Контактная информация', paragraphs: [
          '11.1. По вопросам использования Сервиса Заказчик может обратиться в службу поддержки по адресу mindlarp.contact@mindlarp.com.',
        ]},
      ],
      operatorNote: 'В исходном тексте политики не указаны полное юридическое наименование оператора, регистрационные сведения и адрес. Эти данные и сведения о фактических поставщиках обработки данных следует проверить и добавить перед юридическим использованием.',
    },
  },
  en: {
    offer: {
      title: 'Public Offer',
      published: 'Publication date: 22 November 2026',
      intro: 'This MindLarp public offer governs the provision of digital products and services through the MindLarp online service.',
      sections: [
        { heading: 'User Agreement', paragraphs: [] },
        { heading: '1. General provisions', paragraphs: [
          '1.1. This public offer (the “Agreement”) governs the relationship between MindLarp (the “Provider”) and the Customer in connection with the provision of digital products and/or services through the MindLarp online service (the “Service”).',
          '1.2. Use of the Service, registration, placing an order, payment for services, or access to digital materials constitutes the Customer’s full and unconditional acceptance of this Agreement.',
          '1.3. If the Customer does not agree with the terms of this Agreement, the Customer must stop using the Service.',
        ]},
        { heading: '2. Subject of the Agreement', paragraphs: [
          '2.1. Under this Agreement, the Provider undertakes to provide the Customer with digital products and/or services, and the Customer undertakes to accept and pay for those products and services in accordance with the terms of this offer.',
          '2.2. Access to services and digital products is provided through the software, technical, and information resources of the Service.',
          '2.3. The specific scope, price, term, and conditions for providing a product or service are stated in the Service before payment.',
        ]},
        { heading: '3. Service delivery procedure', paragraphs: [
          '3.1. After successful payment, the Customer is granted access to the purchased product or service in the manner provided by the Service.',
          '3.2. The Customer is responsible for having the necessary technical equipment and Internet access.',
          '3.3. The access period is determined by the terms of the relevant plan or order.',
        ]},
        { heading: '4. Payment and refunds', paragraphs: [
          '4.1. The price of products and services is determined by the plans published in the Service at the time the order is placed.',
          '4.2. Payment is made through the payment agent RollyPay (rollypay.io) using the payment instruments available in the Service.',
          '4.3. Refunds are made in accordance with applicable law and the terms of the relevant product or service.',
          '4.4. If a technical issue occurs, the Customer may contact support to have the circumstances reviewed and to discuss restoration of access or a refund where applicable.',
        ]},
        { heading: '5. Customer rights and obligations', paragraphs: [
          '5.1. The Customer must use the Service lawfully and comply with this Agreement.',
          '5.2. The Service must not be used for fraud, violations of law, distribution of malware, infringement of third-party rights, or other unlawful acts.',
          '5.3. The Customer is responsible for the accuracy of the information they provide and the legality of their actions when using the Service.',
        ]},
        { heading: '6. Intellectual property', paragraphs: [
          '6.1. Materials made available through the Service are protected by intellectual-property laws.',
          '6.2. Purchasing a product or service does not transfer exclusive rights to the relevant materials to the Customer.',
          '6.3. Copying, reselling, distributing, publishing, or transferring materials to third parties is prohibited unless expressly permitted by the terms of a specific product or by law.',
        ]},
        { heading: '7. Provider rights', paragraphs: [
          '7.1. The Provider may temporarily restrict the operation of the Service for maintenance, updates, or troubleshooting.',
          '7.2. The Provider may restrict or terminate the Customer’s access to the Service if this Agreement or applicable law is breached.',
          '7.3. The Provider may change the Service functionality, plan terms, and this Agreement by publishing the current version in the Service.',
        ]},
        { heading: '8. Liability', paragraphs: [
          '8.1. The Provider does not guarantee uninterrupted operation of the Service or any specific result for the Customer unless that result is expressly included in the purchased service.',
          '8.2. The Provider is not liable for failures caused by third parties, telecommunications operators, payment systems, technical faults, or other circumstances beyond the Provider’s reasonable control.',
          '8.3. The Customer is solely responsible for their use of the products, materials, and services provided.',
        ]},
        { heading: '9. Privacy', paragraphs: [
          '9.1. Personal data is processed in accordance with the separate MindLarp Privacy Policy.',
          '9.2. The Provider takes reasonable technical and organisational measures to protect Users’ information.',
        ]},
        { heading: '10. Final provisions', paragraphs: [
          '10.1. The current version of this Agreement is published in the Service.',
          '10.2. Continued use of the Service after a new version is published constitutes acceptance of its terms to the extent permitted by applicable law.',
          '10.3. For questions about the Service, the Customer may contact support at mindlarp.contact@mindlarp.com.',
        ]},
      ],
      operatorNote: 'The source offer does not specify the Provider’s full legal name, registration details, or address. Add these details before using this document as a final legal instrument.',
    },
    privacy: {
      title: 'Privacy Policy',
      published: 'Publication date: 22 November 2026',
      intro: 'This MindLarp Privacy Policy describes how users’ personal data is collected, processed, stored, and protected.',
      sections: [
        { heading: '1. General provisions', paragraphs: [
          '1.1. This Privacy Policy defines the procedure for collecting, processing, storing, and protecting the personal data of users of the MindLarp online service (the “Service”).',
          '1.2. Users’ personal data is processed in accordance with this Policy and applicable law.',
          '1.3. By using the Service, the User confirms that they have read this Policy.',
        ]},
        { heading: '2. Data processed', paragraphs: [
          '2.1. Depending on the features used, the Operator may process:',
        ], bullets: [
          'name and contact details;',
          'account identifiers;',
          'email address and phone number, if provided;',
          'information about orders and subscriptions;',
          'payment information and payment status;',
          'technical data about the device and connection;',
          'information provided by the User when contacting support.',
          '2.2. The Operator does not request passwords, payment codes, or other confidential data unless they are required by the relevant official service.',
        ]},
        { heading: '3. Purposes of processing', paragraphs: [
          '3.1. Personal data is processed for the following purposes:',
        ], bullets: [
          'providing products and services;',
          'registering and identifying the User;',
          'processing payments;',
          'managing orders and subscriptions;',
          'providing technical support;',
          'ensuring the security of the Service;',
          'preventing fraud and abuse;',
          'improving the Service;',
          'complying with legal requirements.',
        ]},
        { heading: '4. Legal grounds for processing', paragraphs: [
          '4.1. Personal data is processed on the basis of the User’s consent, the need to perform a contract, compliance with legal requirements, and other lawful grounds provided by applicable law.',
        ]},
        { heading: '5. Disclosure to third parties', paragraphs: [
          '5.1. The Operator does not sell Users’ personal data to third parties.',
          '5.2. Data may be transferred to service providers to the extent necessary for the operation of the Service: RollyPay (rollypay.io) — payment processing and order information; Supabase — authentication and account data storage; Vercel — Service hosting and technical content delivery.',
          '5.3. Data is transferred to government authorities only in the cases and manner provided by applicable law.',
        ]},
        { heading: '6. Payment data', paragraphs: [
          '6.1. Orders are paid through the payment agent RollyPay (rollypay.io). Bank cards and other payment details are processed directly by RollyPay and the payment systems.',
          '6.2. Unless otherwise required by the payment infrastructure in use, the Operator does not store Users’ full bank-card details.',
        ]},
        { heading: '7. Data storage and protection', paragraphs: [
          '7.1. Personal data is stored only for the period necessary to achieve the purposes of processing or for the period established by law.',
          '7.2. The Operator takes reasonable technical and organisational measures to protect data against loss, alteration, disclosure, and unauthorised access.',
          '7.3. Once the purposes of processing have been achieved, data may be deleted or anonymised unless further storage is required by law.',
        ]},
        { heading: '8. Cookies and similar technologies', paragraphs: [
          '8.1. The Service uses essential cookies to keep it secure and working, and to remember your choice in the cookie consent banner (stored for 180 days).',
          '8.2. Optional analytics cookies are used only with your consent. You may accept all cookies or limit yourself to essential ones; to change your choice, clear the Service’s cookies in your browser.',
          '8.3. Technical service providers (Supabase — authentication and data storage; Vercel — hosting) may process technical device and connection data to the extent necessary for the operation of the Service.',
        ]},
        { heading: '9. User rights', paragraphs: [
          '9.1. Where provided by law, the User may request access to their personal data, its correction or deletion, and may exercise other rights provided by law.',
          '9.2. To exercise these rights, the User may contact the Operator at mindlarp.contact@mindlarp.com.',
        ]},
        { heading: '10. Changes to the Policy', paragraphs: [
          '10.1. The Operator may amend this Policy in response to changes in legislation, Service functionality, or data-processing procedures.',
          '10.2. The current version of the Policy is published in the Service.',
        ]},
        { heading: '11. Contact information', paragraphs: [
          '11.1. For questions about the Service, the Customer may contact support at mindlarp.contact@mindlarp.com.',
        ]},
      ],
      operatorNote: 'The source policy does not specify the Operator’s full legal name, registration details, or address. These details and information about actual data-processing providers should be verified and added before using this document as a final legal instrument.',
    },
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return [
    { locale: 'ru', document: 'offer' },
    { locale: 'ru', document: 'privacy' },
    { locale: 'en', document: 'offer' },
    { locale: 'en', document: 'privacy' },
  ];
}

function resolveDocument(locale: string, document: string): { lang: Locale; kind: DocumentKind } | null {
  if (locale !== 'ru' && locale !== 'en') return null;
  if (document !== 'offer' && document !== 'privacy') return null;
  return { lang: locale, kind: document };
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; document: string }>;
}): Promise<Metadata> {
  const { locale, document } = await params;
  const resolved = resolveDocument(locale, document);
  if (!resolved) return {};
  const { lang, kind } = resolved;
  const doc = DOCUMENTS[lang][kind];
  return pageMetadata(`/legal/${lang}/${kind}`, doc.title, doc.intro, {
    ru: `/legal/ru/${kind}`,
    en: `/legal/en/${kind}`,
  });
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ locale: string; document: string }>;
}) {
  const { locale, document } = await params;
  const resolved = resolveDocument(locale, document);
  if (!resolved) notFound();
  const { lang, kind } = resolved;
  const doc = DOCUMENTS[lang][kind];
  const isRu = lang === 'ru';

  return (
    <div className="content-sheet">
      <main className="subpage-main">
        <article lang={lang} className="mx-auto w-full max-w-4xl">
          <div className="subpage-hero">
            <span className="eyebrow">MindLarp · Legal</span>
            <h1 className="subpage-title">{doc.title}</h1>
            <p className="font-mono text-xs text-[#96969e] mt-3">{doc.published}</p>
            <p className="lede max-w-3xl">{doc.intro}</p>
            <nav className="flex flex-wrap gap-5 mt-5 text-sm text-[#96969e]" aria-label="Language and document versions">
              <Link href={`/legal/${lang}/${kind === 'offer' ? 'privacy' : 'offer'}`} className="hover:text-white transition-colors">
                {isRu ? (kind === 'offer' ? 'Политика конфиденциальности →' : 'Публичная оферта →') : (kind === 'offer' ? 'Privacy Policy →' : 'Public Offer →')}
              </Link>
              <Link href={`/legal/${lang === 'ru' ? 'en' : 'ru'}/${kind}`} className="hover:text-white transition-colors">
                {isRu ? 'English version →' : 'Русская версия →'}
              </Link>
            </nav>
          </div>

          {kind === 'offer' && (
            <section className="surface-card p-6 sm:p-8 mb-6">
              <h2 className="text-lg font-medium text-white mb-4">{isRu ? 'Тарифы подписки' : 'Subscription plans'}</h2>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead><tr className="border-b border-white/12 font-mono text-[11px] uppercase tracking-wider text-[#96969e]">
                    <th className="py-3 pr-4 font-normal">{isRu ? 'Тариф' : 'Plan'}</th>
                    <th className="py-3 px-4 font-normal">USD</th>
                    <th className="py-3 px-4 font-normal">RUB</th>
                    <th className="py-3 px-4 font-normal">{isRu ? 'Токены за неделю / за 5 часов' : 'Tokens per week / per 5 hours'}</th>
                    <th className="py-3 pl-4 font-normal">{isRu ? 'Период' : 'Billing period'}</th>
                  </tr></thead>
                  <tbody className="divide-y divide-white/[0.08] text-[#d4d4dc]">
                    {PRICES.map((price) => (
                      <tr key={price.plan}>
                        <td className="py-3 pr-4 font-medium text-white">{price.plan}</td>
                        <td className="py-3 px-4 tabular-nums font-mono text-xs">{price.usd}</td>
                        <td className="py-3 px-4 tabular-nums font-mono text-xs">{price.rub}</td>
                        <td className="py-3 px-4 tabular-nums">{isRu ? price.quotaRu : price.quotaEn}</td>
                        <td className="py-3 pl-4">{isRu ? price.periodRu : price.periodEn}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              <p className="mt-4 text-sm">
                {isRu
                  ? 'Входные и выходные токены учитываются одинаково. Недельный лимит обновляется каждый понедельник в 00:00 UTC. За любые 5 часов можно использовать до 10% недельного лимита. Каждый запрос перестаёт учитываться в этом окне через 5 часов, в том числе при смене недели.'
                  : 'Input and output tokens count equally. Weekly limits reset every Monday at 00:00 UTC. Up to 10% of the weekly budget may be used in any rolling 5 hours. Each request leaves this window after 5 hours, including across the weekly reset.'}
              </p>
              </div>
            </section>
          )}

          <div className="space-y-5">
            {doc.sections.map((section) => (
              <section key={section.heading} className="surface-card p-6 sm:p-8">
                <h2 className="text-lg font-medium text-white mb-3">{section.heading}</h2>
                <div className="space-y-3 text-sm leading-relaxed text-[#d4d4dc]">
                  {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  {section.bullets && (
                    <ul className="list-disc space-y-2 pl-5">
                      {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                    </ul>
                  )}
                </div>
              </section>
            ))}
          </div>

          <aside className="mt-6 rounded-xl border border-amber-500/25 bg-amber-500/[0.05] p-6 text-sm leading-relaxed text-[#d4d4dc]">
            <p className="font-medium text-white mb-1">{isRu ? 'Информация для завершения документа' : 'Information required to finalise this document'}</p>
            <p>{doc.operatorNote}</p>
          </aside>

          <p className="mt-6 text-sm text-[#96969e]">
            {isRu ? 'Контакт: ' : 'Contact: '}
            <a href="mailto:mindlarp.contact@mindlarp.com" className="text-white hover:underline">mindlarp.contact@mindlarp.com</a>
          </p>
        </article>
      </main>
    </div>
  );
}
