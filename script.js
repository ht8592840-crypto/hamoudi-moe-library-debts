const messages = {
  ar: {
    document_title: 'Dinar | حمودي مو ابتكار', meta_description: 'Dinar من حمودي مو ابتكار: تطبيق عملي لإدارة ديون العملاء وتسجيل التسديدات ومتابعة المبالغ المتبقية.',
    nav_home: 'الرئيسية', nav_apps: 'التطبيقات', download_now: 'تنزيل Dinar (APK)', nav_app: 'التطبيق', nav_features: 'المزايا', nav_security: 'الخصوصية والأمان', nav_updates: 'التحديثات', nav_install: 'التثبيت', nav_contact: 'تواصل', nav_about: 'من نحن', nav_services: 'الخدمات', language_label: 'اختيار اللغة', privacy_title: 'سياسة الخصوصية',
    download: 'تنزيل Dinar', explore: 'اكتشف المزايا', hero_badge: 'إدارة أبسط لأعمالك اليومية', hero_title: 'ديون عملائك واضحة، وتسديداتهم تحت السيطرة.', hero_text: 'Dinar دفتر رقمي يساعدك على تنظيم حسابات العملاء، وتسجيل الدفعات، ومعرفة المبلغ المتبقي بسرعة وسهولة.', hero_note: 'ملف APK مباشر لنظام Android · الإصدار ',
    mock_customer: 'حساب العميل', mock_remaining: 'المبلغ المتبقي', mock_due: 'موعد السداد · 24 نوفمبر', mock_payment: 'دفعة مسجلة', mock_debt: 'مبلغ مضاف', mock_greeting: 'مرحباً بك', mock_book: 'دفتر ديونك', mock_total: 'إجمالي المبالغ المتبقية', mock_updated: 'ملخص حساباتك', mock_recent: 'أحدث الحسابات', mock_all: 'عرض الكل', mock_customer_label: 'عميل · آخر تحديث اليوم', mock_recorded: 'تم تسجيل الدفعة', mock_recorded_note: 'تم تحديث المتبقي', visual_caption: 'تصميم توضيحي للواجهة · قد يختلف عن التطبيق',
    trust_debts: 'حسابات مرتبة', trust_debts_note: 'سجل لكل عميل', trust_payments: 'دفعات واضحة', trust_payments_note: 'تابع كل تسديد', trust_simple: 'خطوات بسيطة', trust_simple_note: 'مصمم للاستخدام اليومي',
    app_badge: 'تطبيقنا', app_title: 'دفتر الديون', app_description: 'نظّم ديون العملاء من مكان واحد. أضف الحسابات، سجّل التسديدات، وتابع الرصيد المتبقي بطريقة عملية وواضحة.', benefit_customers: 'إدارة سجلات العملاء وأرصدتهم', benefit_payments: 'تسجيل التسديدات ومراجعة سجلها', benefit_balance: 'معرفة المبالغ المتبقية بسهولة', benefit_easy: 'واجهة بسيطة للاستخدام اليومي',
    version_label: 'الإصدار', build_label: 'تاريخ إنشاء الملف', platform_label: 'النظام', ledger_customer: 'حساب العميل', ledger_outstanding: 'المتبقي', ledger_original: 'المبلغ الأصلي', ledger_paid: 'المسدّد', ledger_entry: 'دفعة نقدية', ledger_today: 'اليوم · 10:30 ص', ledger_purchase: 'مستلزمات متجر', ledger_yesterday: 'أمس · 4:15 م', ledger_action: '＋ إضافة سجل جديد', illustration_note: 'مثال بصري توضيحي، وليس لقطة شاشة فعلية',
    features_badge: 'مصمم لأعمالك', features_title: 'كل حساب أوضح. كل دفعة أسهل.', features_intro: 'الأدوات الأساسية التي تحتاجها لمتابعة ديون عملائك من دون تعقيد.', feature_customers: 'ملف لكل عميل', feature_customers_text: 'اجمع رصيد العميل وسجلاته في مكان منظم يسهل الرجوع إليه.', feature_payments: 'تسجيل التسديدات', feature_payments_text: 'سجّل الدفعة وارجع إلى سجل الحركات لمراجعة الحساب.', feature_balance: 'رصيد متبقٍ واضح', feature_balance_text: 'تابع ما تم تسديده وما يزال مستحقاً لكل عميل.', feature_simple: 'سهل الاستخدام', feature_simple_text: 'أضف السجلات وراجعها بخطوات واضحة مصممة لروتين العمل.',
    security_badge: 'الخصوصية والأمان', security_title: 'معلوماتك تستحق الوضوح.', security_text: 'وفق المعلومات المتاحة عن التطبيق، تُستخدم خدمات Firebase لتسجيل الدخول ومزامنة بيانات الدفتر مع حساب المستخدم. وقد تُحفظ بعض الإعدادات، مثل قفل PIN، على الجهاز. راجع سياسة الخصوصية للتفاصيل والحدود المعروفة.', privacy_link: 'اقرأ سياسة الخصوصية',
    updates_badge: 'الإصدار الحالي', updates_title: 'ابقَ على اطلاع بالإصدار المتاح.', updates_intro: 'تفاصيل النسخة تُقرأ من سجل الإصدار المنشور مع الموقع.', release_notes_pending: 'لا تتوفر تفاصيل تغييرات الإصدار حالياً.', download_latest: 'تنزيل أحدث نسخة', check_updates: 'تحديث معلومات الإصدار', update_ready: 'معلومات الإصدار جاهزة.', update_loading: 'جارٍ تحميل معلومات الإصدار…', update_loaded: 'تم تحميل معلومات الإصدار.', update_error: 'تعذّر تحديث المعلومات. تحقق من اتصالك وحاول مجدداً.',
    install_badge: 'دليل التثبيت', install_title: 'ابدأ باستخدام Dinar في خطوات قليلة.', install_intro: 'حمّل ملف APK وثبّته على جهاز Android الخاص بك.', step_download: 'نزّل ملف التطبيق', step_download_text: 'اضغط على زر التنزيل وانتظر اكتمال ملف Dinar.apk.', step_allow: 'اسمح بالتثبيت', step_allow_text: 'إذا طلب Android ذلك، اسمح للمتصفح أو مدير الملفات بتثبيت هذا الملف.', step_open: 'افتح الملف', step_open_text: 'افتح الملف من التنزيلات واتبع تعليمات التثبيت على الشاشة.', step_start: 'ابدأ التنظيم', step_start_text: 'افتح التطبيق واتبع خطواته لبدء إدارة حسابات العملاء.',
    faq_badge: 'الأسئلة الشائعة', faq_title: 'إجابات سريعة قبل التنزيل.', faq_intro: 'للمزيد من التفاصيل، تواصل معنا أو راجع سياسة الخصوصية.', faq_q1: 'ما وظيفة Dinar؟', faq_a1: 'يساعدك على إدارة حسابات العملاء، تسجيل الديون والتسديدات، ومتابعة الرصيد المتبقي.', faq_q2: 'هل البيانات محلية أم تتم مزامنتها؟', faq_a2: 'المعلومات المتاحة تشير إلى استخدام Firebase Authentication وCloud Firestore للحسابات ومزامنة بيانات الدفتر. راجع سياسة الخصوصية للتفاصيل.', faq_q3: 'كيف أثبّت ملف APK؟', faq_a3: 'نزّل الملف، وافتحه من التنزيلات، ثم اسمح بالتثبيت عند طلب Android واتبع التعليمات.', faq_q4: 'هل التطبيق متاح على Google Play؟', faq_a4: 'ليس حالياً. يمكن تنزيل نسخة APK من هذا الموقع، وسيُعلن عن توفر Google Play عند نشره هناك.',
    contact_badge: 'نحن هنا للمساعدة', contact_title: 'هل لديك سؤال عن التطبيق؟', contact_text: 'تواصل معنا عبر البريد الإلكتروني أو واتساب.', email_us: 'راسلنا بالبريد', whatsapp_us: 'تواصل عبر واتساب', footer_note: 'أدوات عملية لأعمال يومية أسهل.', play_soon: 'قريباً على Google Play', rights: 'جميع الحقوق محفوظة'
  },
  en: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar by Hamoudi Mo Ibtikar helps you manage customer debts, record payments, and track outstanding balances.',
    nav_home: 'Home', nav_apps: 'Apps', download_now: 'Download Dinar (APK)', nav_app: 'The app', nav_features: 'Features', nav_security: 'Privacy & security', nav_updates: 'Updates', nav_install: 'Install', nav_contact: 'Contact', nav_about: 'About', nav_services: 'Services', language_label: 'Choose language', privacy_title: 'Privacy policy',
    download: 'Download Dinar', explore: 'Explore features', hero_badge: 'Simpler tools for your everyday business', hero_title: 'Know what customers owe. Keep every payment in view.', hero_text: 'Dinar is a digital ledger for organizing customer accounts, recording payments, and quickly checking outstanding balances.', hero_note: 'Direct Android APK · Version ',
    mock_customer: 'Customer account', mock_remaining: 'Outstanding balance', mock_due: 'Due date · 24 November', mock_payment: 'Payment recorded', mock_debt: 'Amount added', mock_greeting: 'Welcome back', mock_book: 'Your ledger', mock_total: 'Total outstanding', mock_updated: 'Account overview', mock_recent: 'Recent accounts', mock_all: 'View all', mock_customer_label: 'Customer · Updated today', mock_recorded: 'Payment recorded', mock_recorded_note: 'Balance updated', visual_caption: 'Illustrative interface · May differ from the app',
    trust_debts: 'Organized accounts', trust_debts_note: 'A record for each customer', trust_payments: 'Clear payments', trust_payments_note: 'Track every payment', trust_simple: 'Simple steps', trust_simple_note: 'Made for everyday use',
    app_badge: 'Our app', app_title: 'Debt ledger', app_description: 'Manage customer debts in one place. Add accounts, record payments, and track remaining balances in a practical, clear way.', benefit_customers: 'Manage customer records and balances', benefit_payments: 'Record payments and review their history', benefit_balance: 'See outstanding amounts at a glance', benefit_easy: 'A simple interface for everyday use',
    version_label: 'Version', build_label: 'File build date', platform_label: 'Platform', ledger_customer: 'Customer account', ledger_outstanding: 'Outstanding', ledger_original: 'Original amount', ledger_paid: 'Paid', ledger_entry: 'Cash payment', ledger_today: 'Today · 10:30 AM', ledger_purchase: 'Store supplies', ledger_yesterday: 'Yesterday · 4:15 PM', ledger_action: '＋ Add a new record', illustration_note: 'Illustrative example, not an actual screenshot',
    features_badge: 'Made for your business', features_title: 'Clearer accounts. Easier payments.', features_intro: 'The essentials to keep track of customer debts without the complexity.', feature_customers: 'A profile for each customer', feature_customers_text: 'Keep a customer’s balance and records organized and easy to find.', feature_payments: 'Record payments', feature_payments_text: 'Add payments and review the transaction history.', feature_balance: 'Clear remaining balance', feature_balance_text: 'See what each customer has paid and what is still due.', feature_simple: 'Easy to use', feature_simple_text: 'Add and review records in clear steps designed for daily work.',
    security_badge: 'Privacy & security', security_title: 'Your information deserves clarity.', security_text: 'Based on the information available about the app, Firebase services are used for sign-in and to sync ledger data with a user account. Some settings, such as a PIN lock, may be stored on the device. See the privacy policy for details and known limitations.', privacy_link: 'Read the privacy policy',
    updates_badge: 'Current version', updates_title: 'Stay informed about the available release.', updates_intro: 'Version details are read from the release record published with this site.', release_notes_pending: 'Change details for this version have not been provided.', download_latest: 'Download latest version', check_updates: 'Refresh version details', update_ready: 'Version information is ready.', update_loading: 'Loading version information…', update_loaded: 'Version information loaded.', update_error: 'Could not refresh version information. Check your connection and try again.',
    install_badge: 'Installation guide', install_title: 'Get started with Dinar in a few steps.', install_intro: 'Download the APK and install it on your Android device.', step_download: 'Download the app', step_download_text: 'Tap the download button and wait for Dinar.apk to finish downloading.', step_allow: 'Allow installation', step_allow_text: 'If Android asks, allow your browser or file manager to install this file.', step_open: 'Open the file', step_open_text: 'Open it from Downloads and follow the on-screen installation steps.', step_start: 'Start organizing', step_start_text: 'Open the app and follow its steps to start managing customer accounts.',
    faq_badge: 'Frequently asked questions', faq_title: 'Quick answers before you download.', faq_intro: 'For more details, contact us or read the privacy policy.', faq_q1: 'What does Dinar do?', faq_a1: 'It helps you manage customer accounts, record debts and payments, and track outstanding balances.', faq_q2: 'Is data stored locally or synced?', faq_a2: 'Available information indicates Firebase Authentication and Cloud Firestore are used for accounts and ledger data sync. See the privacy policy for details.', faq_q3: 'How do I install the APK?', faq_a3: 'Download the file, open it from Downloads, allow installation if Android asks, and follow the prompts.', faq_q4: 'Is the app on Google Play?', faq_a4: 'Not yet. You can download the APK from this website. Google Play availability will be announced if it is published there.',
    contact_badge: 'We are here to help', contact_title: 'Have a question about the app?', contact_text: 'Contact us by email or WhatsApp.', email_us: 'Email us', whatsapp_us: 'Contact on WhatsApp', footer_note: 'Practical tools for easier everyday work.', play_soon: 'Coming soon on Google Play', rights: 'All rights reserved'
  },
  fr: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar aide à gérer les dettes des clients, enregistrer les paiements et suivre les soldes restants.',
    nav_home: 'Accueil', nav_apps: 'Applications', download_now: 'Télécharger Dinar (APK)', nav_app: 'Application', nav_features: 'Fonctionnalités', nav_security: 'Confidentialité', nav_updates: 'Mises à jour', nav_install: 'Installation', nav_contact: 'Contact', nav_about: 'À propos', nav_services: 'Services', language_label: 'Choisir la langue', privacy_title: 'Politique de confidentialité',
    download: 'Télécharger Dinar', explore: 'Découvrir', hero_badge: 'Des outils plus simples au quotidien', hero_title: 'Les dettes de vos clients clairement suivies.', hero_text: 'Dinar est un registre numérique pour organiser les comptes clients, enregistrer les paiements et consulter rapidement les soldes dus.', hero_note: 'APK Android direct · Version ',
    mock_customer: 'Compte client', mock_remaining: 'Solde restant', mock_due: 'Échéance · 24 novembre', mock_payment: 'Paiement enregistré', mock_debt: 'Montant ajouté', mock_greeting: 'Bienvenue', mock_book: 'Votre registre', mock_total: 'Total restant dû', mock_updated: 'Vue des comptes', mock_recent: 'Comptes récents', mock_all: 'Tout voir', mock_customer_label: 'Client · Mis à jour aujourd’hui', mock_recorded: 'Paiement enregistré', mock_recorded_note: 'Solde mis à jour', visual_caption: 'Interface illustrative · Peut différer de l’application',
    trust_debts: 'Comptes organisés', trust_debts_note: 'Un dossier par client', trust_payments: 'Paiements clairs', trust_payments_note: 'Suivez chaque règlement', trust_simple: 'Étapes simples', trust_simple_note: 'Conçu pour le quotidien',
    app_badge: 'Notre application', app_title: 'Registre des dettes', app_description: 'Gérez les dettes de vos clients au même endroit. Ajoutez des comptes, enregistrez les paiements et suivez le solde restant.', benefit_customers: 'Gérer les dossiers et soldes clients', benefit_payments: 'Enregistrer et consulter les paiements', benefit_balance: 'Voir facilement les montants dus', benefit_easy: 'Interface simple au quotidien',
    version_label: 'Version', build_label: 'Date de création du fichier', platform_label: 'Système', ledger_customer: 'Compte client', ledger_outstanding: 'Restant dû', ledger_original: 'Montant initial', ledger_paid: 'Payé', ledger_entry: 'Paiement comptant', ledger_today: 'Aujourd’hui · 10 h 30', ledger_purchase: 'Fournitures du magasin', ledger_yesterday: 'Hier · 16 h 15', ledger_action: '＋ Ajouter une écriture', illustration_note: 'Exemple illustratif, pas une capture réelle',
    features_badge: 'Pour votre activité', features_title: 'Des comptes plus clairs. Des paiements simplifiés.', features_intro: 'L’essentiel pour suivre les dettes clients sans complication.', feature_customers: 'Un dossier par client', feature_customers_text: 'Retrouvez facilement le solde et les écritures de chaque client.', feature_payments: 'Enregistrer les règlements', feature_payments_text: 'Ajoutez un paiement et consultez l’historique des mouvements.', feature_balance: 'Solde restant clair', feature_balance_text: 'Suivez les montants payés et encore dus par client.', feature_simple: 'Facile à utiliser', feature_simple_text: 'Ajoutez et consultez les écritures avec des étapes simples.',
    security_badge: 'Confidentialité et sécurité', security_title: 'Vos informations méritent de la clarté.', security_text: 'Selon les informations disponibles sur l’application, les services Firebase servent à la connexion et à la synchronisation du registre avec un compte utilisateur. Certains réglages, comme le verrouillage PIN, peuvent être stockés sur l’appareil. Consultez la politique de confidentialité.', privacy_link: 'Lire la politique de confidentialité',
    updates_badge: 'Version actuelle', updates_title: 'Restez informé de la version disponible.', updates_intro: 'Les détails proviennent du fichier de version publié avec le site.', release_notes_pending: 'Aucun détail de modification n’a été communiqué pour cette version.', download_latest: 'Télécharger la dernière version', check_updates: 'Actualiser les informations', update_ready: 'Les informations de version sont prêtes.', update_loading: 'Chargement des informations…', update_loaded: 'Informations de version chargées.', update_error: 'Impossible d’actualiser les informations. Vérifiez votre connexion.',
    install_badge: 'Guide d’installation', install_title: 'Démarrez avec Dinar en quelques étapes.', install_intro: 'Téléchargez l’APK et installez-le sur votre appareil Android.', step_download: 'Télécharger l’application', step_download_text: 'Appuyez sur le bouton et attendez la fin du téléchargement de Dinar.apk.', step_allow: 'Autoriser l’installation', step_allow_text: 'Si Android le demande, autorisez le navigateur ou le gestionnaire de fichiers.', step_open: 'Ouvrir le fichier', step_open_text: 'Ouvrez-le depuis les téléchargements et suivez les instructions.', step_start: 'Commencer', step_start_text: 'Ouvrez l’application et suivez ses étapes pour gérer vos comptes clients.',
    faq_badge: 'Questions fréquentes', faq_title: 'Réponses avant le téléchargement.', faq_intro: 'Contactez-nous ou consultez la politique de confidentialité.', faq_q1: 'À quoi sert Dinar ?', faq_a1: 'L’application aide à gérer les comptes clients, saisir les dettes et paiements et suivre les soldes dus.', faq_q2: 'Les données sont-elles locales ou synchronisées ?', faq_a2: 'Les informations disponibles indiquent que Firebase Authentication et Cloud Firestore gèrent les comptes et la synchronisation du registre. Voir la politique.', faq_q3: 'Comment installer l’APK ?', faq_a3: 'Téléchargez le fichier, ouvrez-le depuis les téléchargements et suivez les instructions d’Android.', faq_q4: 'L’application est-elle sur Google Play ?', faq_a4: 'Pas encore. L’APK est disponible sur ce site. La disponibilité sur Google Play sera annoncée après publication.',
    contact_badge: 'Nous sommes là pour vous aider', contact_title: 'Une question sur l’application ?', contact_text: 'Contactez-nous par e-mail ou WhatsApp.', email_us: 'Nous écrire', whatsapp_us: 'Contacter sur WhatsApp', footer_note: 'Des outils pratiques pour le quotidien.', play_soon: 'Bientôt sur Google Play', rights: 'Tous droits réservés'
  },
  sw: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar husaidia kusimamia madeni ya wateja, kurekodi malipo na kufuatilia salio.',
    nav_home: 'Mwanzo', nav_apps: 'Programu', download_now: 'Pakua Dinar (APK)', nav_app: 'Programu', nav_features: 'Vipengele', nav_security: 'Faragha na usalama', nav_updates: 'Masasisho', nav_install: 'Usakinishaji', nav_contact: 'Wasiliana', nav_about: 'Kuhusu', nav_services: 'Huduma', language_label: 'Chagua lugha', privacy_title: 'Sera ya faragha',
    download: 'Pakua Dinar', explore: 'Tazama vipengele', hero_badge: 'Zana rahisi kwa biashara yako ya kila siku', hero_title: 'Deni la kila mteja liko wazi. Fuatilia malipo kwa urahisi.', hero_text: 'Dinar ni daftari la kidijitali la kupanga akaunti za wateja, kurekodi malipo na kuona salio linalodaiwa.', hero_note: 'APK ya Android · Toleo ',
    mock_customer: 'Akaunti ya mteja', mock_remaining: 'Salio lililobaki', mock_due: 'Tarehe ya malipo · 24 Novemba', mock_payment: 'Malipo yamerekodiwa', mock_debt: 'Kiasi kimeongezwa', mock_greeting: 'Karibu', mock_book: 'Daftari lako', mock_total: 'Jumla ya salio', mock_updated: 'Muhtasari wa akaunti', mock_recent: 'Akaunti za hivi karibuni', mock_all: 'Tazama zote', mock_customer_label: 'Mteja · Imesasishwa leo', mock_recorded: 'Malipo yamerekodiwa', mock_recorded_note: 'Salio limesasishwa', visual_caption: 'Muonekano wa mfano · Huenda ukatofautiana na programu',
    trust_debts: 'Akaunti zimepangwa', trust_debts_note: 'Rekodi kwa kila mteja', trust_payments: 'Malipo yako wazi', trust_payments_note: 'Fuatilia kila malipo', trust_simple: 'Hatua rahisi', trust_simple_note: 'Imetengenezwa kwa matumizi ya kila siku',
    app_badge: 'Programu yetu', app_title: 'Daftari la madeni', app_description: 'Simamia madeni ya wateja sehemu moja. Ongeza akaunti, rekodi malipo na fuatilia salio lililobaki kwa urahisi.', benefit_customers: 'Simamia rekodi na salio za wateja', benefit_payments: 'Rekodi malipo na kagua historia', benefit_balance: 'Angalia kiasi kilichobaki kwa urahisi', benefit_easy: 'Muonekano rahisi kwa matumizi ya kila siku',
    version_label: 'Toleo', build_label: 'Tarehe ya faili kutengenezwa', platform_label: 'Mfumo', ledger_customer: 'Akaunti ya mteja', ledger_outstanding: 'Salio', ledger_original: 'Kiasi cha awali', ledger_paid: 'Kilicholipwa', ledger_entry: 'Malipo ya fedha', ledger_today: 'Leo · 10:30 asubuhi', ledger_purchase: 'Bidhaa za duka', ledger_yesterday: 'Jana · 4:15 jioni', ledger_action: '＋ Ongeza rekodi', illustration_note: 'Mfano wa picha, si picha halisi ya skrini',
    features_badge: 'Kwa biashara yako', features_title: 'Akaunti zilizo wazi. Malipo rahisi.', features_intro: 'Zana muhimu za kufuatilia madeni ya wateja bila ugumu.', feature_customers: 'Rekodi ya kila mteja', feature_customers_text: 'Panga salio na rekodi za mteja mahali panapopatikana kwa urahisi.', feature_payments: 'Rekodi malipo', feature_payments_text: 'Ongeza malipo na kagua historia ya miamala.', feature_balance: 'Salio lililobaki wazi', feature_balance_text: 'Fuatilia kiasi kilicholipwa na kinachodaiwa kwa kila mteja.', feature_simple: 'Rahisi kutumia', feature_simple_text: 'Ongeza na kagua rekodi kwa hatua rahisi za kazi za kila siku.',
    security_badge: 'Faragha na usalama', security_title: 'Taarifa zako zinahitaji maelezo wazi.', security_text: 'Kulingana na taarifa zilizopo kuhusu programu, huduma za Firebase hutumika kuingia na kusawazisha daftari na akaunti ya mtumiaji. Mipangilio fulani kama kufuli la PIN inaweza kuhifadhiwa kwenye kifaa. Soma sera ya faragha kwa maelezo.', privacy_link: 'Soma sera ya faragha',
    updates_badge: 'Toleo la sasa', updates_title: 'Pata taarifa kuhusu toleo linalopatikana.', updates_intro: 'Maelezo ya toleo yanasomwa kutoka kwenye faili ya toleo ya tovuti.', release_notes_pending: 'Maelezo ya mabadiliko ya toleo hili hayajatolewa.', download_latest: 'Pakua toleo jipya zaidi', check_updates: 'Sasisha maelezo ya toleo', update_ready: 'Maelezo ya toleo yako tayari.', update_loading: 'Inapakia maelezo ya toleo…', update_loaded: 'Maelezo ya toleo yamepakiwa.', update_error: 'Imeshindikana kusasisha maelezo. Angalia mtandao ujaribu tena.',
    install_badge: 'Mwongozo wa usakinishaji', install_title: 'Anza kutumia Dinar kwa hatua chache.', install_intro: 'Pakua APK na uisakinishe kwenye kifaa chako cha Android.', step_download: 'Pakua programu', step_download_text: 'Bonyeza kitufe cha kupakua na usubiri Dinar.apk imalize kupakuliwa.', step_allow: 'Ruhusu usakinishaji', step_allow_text: 'Android ikiomba, ruhusu kivinjari au msimamizi wa faili kusakinisha faili hii.', step_open: 'Fungua faili', step_open_text: 'Ifungue kwenye sehemu ya vipakuliwa na ufuate maagizo ya skrini.', step_start: 'Anza kupanga', step_start_text: 'Fungua programu na ufuate hatua zake kusimamia akaunti za wateja.',
    faq_badge: 'Maswali yanayoulizwa mara kwa mara', faq_title: 'Majibu kabla ya kupakua.', faq_intro: 'Wasiliana nasi au soma sera ya faragha kwa maelezo zaidi.', faq_q1: 'Dinar hufanya nini?', faq_a1: 'Husaidia kusimamia akaunti za wateja, kurekodi madeni na malipo na kufuatilia salio.', faq_q2: 'Data huhifadhiwa kwenye kifaa au husawazishwa?', faq_a2: 'Taarifa zilizopo zinaonyesha Firebase Authentication na Cloud Firestore hutumika kwa akaunti na kusawazisha daftari. Soma sera ya faragha.', faq_q3: 'Ninawekaje APK?', faq_a3: 'Pakua faili, ifungue kwenye vipakuliwa na uruhusu usakinishaji Android ikiomba.', faq_q4: 'Programu inapatikana Google Play?', faq_a4: 'Bado. Unaweza kupakua APK kwenye tovuti hii. Upatikanaji wa Google Play utatangazwa ikichapishwa huko.',
    contact_badge: 'Tuko tayari kusaidia', contact_title: 'Una swali kuhusu programu?', contact_text: 'Wasiliana nasi kwa barua pepe au WhatsApp.', email_us: 'Tutumie barua pepe', whatsapp_us: 'Wasiliana kwa WhatsApp', footer_note: 'Zana za vitendo kwa kazi rahisi za kila siku.', play_soon: 'Inakuja hivi karibuni Google Play', rights: 'Haki zote zimehifadhiwa'
  },
  lg: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar ekuyamba okulabirira amabanja ga bakasitoma, okuwandiika ensasula n’okulaba ssente ezisigaddeyo.',
    nav_home: 'Awaka', nav_apps: 'App', download_now: 'Wanula Dinar (APK)', nav_app: 'App', nav_features: 'Ebikola', nav_security: 'Ebyama n’obukuumi', nav_updates: 'Ebipya', nav_install: 'Okuteeka', nav_contact: 'Tutuukirire', nav_about: 'Ebitukwatako', nav_services: 'Emirimu', language_label: 'Londa olulimi', privacy_title: 'Enkola y’ebyama',
    download: 'Wanula Dinar', explore: 'Laba ebikola', hero_badge: 'Ebikozesebwa ebyangu mu mirimu gyo egya bulijjo', hero_title: 'Amabanja ga bakasitoma galabika bulungi. Funa ensasula mu ngeri ennyangu.', hero_text: 'Dinar ye daftari ya digito ey’okutegeka akawunti za bakasitoma, okuwandiika ensasula n’okulaba ssente ezisigaddeyo.', hero_note: 'APK ya Android · Version ',
    mock_customer: 'Akawunti ya kasitoma', mock_remaining: 'Ssente ezisigaddeyo', mock_due: 'Olunaku lw’okusasula · 24 Novemba', mock_payment: 'Okusasula kuwandiikiddwa', mock_debt: 'Ssente zongereddwako', mock_greeting: 'Tukwanirizza', mock_book: 'Daftari yo', mock_total: 'Ssente zonna ezisigaddeyo', mock_updated: 'Ebikwata ku akawunti', mock_recent: 'Akawunti ezisembyeyo', mock_all: 'Laba zonna', mock_customer_label: 'Kasitoma · Ezziddwa obuggya leero', mock_recorded: 'Okusasula kuwandiikiddwa', mock_recorded_note: 'Ssente ezisigaddeyo zitereezeddwa', visual_caption: 'Ekifaananyi eky’okulaga · Kiyinza okwawukana ku app',
    trust_debts: 'Akawunti zitegekeddwa', trust_debts_note: 'Wandiika buli kasitoma', trust_payments: 'Ensasula zirabika', trust_payments_note: 'Londoola buli kusasula', trust_simple: 'Emitendera egyangu', trust_simple_note: 'Yakolebwa okukozesebwa buli lunaku',
    app_badge: 'App yaffe', app_title: 'Daftari y’amabanja', app_description: 'Tegeka amabanja ga bakasitoma mu kifo kimu. Yongerako akawunti, wandiika ensasula era londoola ssente ezisigaddeyo.', benefit_customers: 'Tegeka ebikwata ku bakasitoma ne ssente zaabwe', benefit_payments: 'Wandiika ensasula era weetegereze ebyafaayo', benefit_balance: 'Laba ssente ezisigaddeyo mu bwangu', benefit_easy: 'Enkozesa ennyangu eya buli lunaku',
    version_label: 'Version', build_label: 'Olunaku fayiro lwe yakolebwa', platform_label: 'Sisitimu', ledger_customer: 'Akawunti ya kasitoma', ledger_outstanding: 'Ezisigaddeyo', ledger_original: 'Ssente ezasooka', ledger_paid: 'Ezasasulwa', ledger_entry: 'Okusasula mu ssente', ledger_today: 'Leero · 10:30 ku makya', ledger_purchase: 'Ebintu bya dduuka', ledger_yesterday: 'Jjo · 4:15 akawungeezi', ledger_action: '＋ Yongerako ekiwandiiko', illustration_note: 'Ekyokulabirako, si kifaananyi kya app ekituufu',
    features_badge: 'Yakolebwa ku bizinensi yo', features_title: 'Akawunti ennyangu okutegeera. Ensasula ennyangu.', features_intro: 'Ebikozesebwa ebikulu okulondoola amabanja ga bakasitoma awatali buzibu.', feature_customers: 'Ekiwandiiko kya buli kasitoma', feature_customers_text: 'Teeka ssente n’ebyawandiikibwa bya kasitoma mu kifo ekyangu okuzuula.', feature_payments: 'Wandiika ensasula', feature_payments_text: 'Yongerako okusasula era weetegereze ebyafaayo by’ebikolwa.', feature_balance: 'Ssente ezisigaddeyo zirabika', feature_balance_text: 'Londoola ezaasasulwa n’ezeetaaga okusasulwa ku buli kasitoma.', feature_simple: 'Kyangu okukozesa', feature_simple_text: 'Yongerako n’okukebera ebyawandiikibwa mu mitendera egyangu.',
    security_badge: 'Ebyama n’obukuumi', security_title: 'Ebikwata ku ggwe byetaaga okunnyonnyolwa bulungi.', security_text: 'Okusinziira ku mawulire agaliwo ku app, empeereza za Firebase zikozesebwa okuyingira n’okutabisa daftari ku akawunti ya bakozesa. Ensengeka ezimu nga PIN ziyinza okuterekebwa ku kyuma. Soma enkola y’ebyama okumanya ebisingawo.', privacy_link: 'Soma enkola y’ebyama',
    updates_badge: 'Version eriwo kati', updates_title: 'Manya ku version eriwo.', updates_intro: 'Ebikwata ku version bisomebwa mu fayiro ya version eri ku mukutu guno.', release_notes_pending: 'Ebikwata ku nkyukakyuka za version eno tebinnaba kuweebwa.', download_latest: 'Wanula version esembyeyo', check_updates: 'Zza obuggya ebikwata ku version', update_ready: 'Ebikwata ku version byetegefu.', update_loading: 'Ebikwata ku version biteekebwa…', update_loaded: 'Ebikwata ku version biteekeddwa.', update_error: 'Tekisobose kuzza buggya mawulire. Kebera omukutu ogezeeko nate.',
    install_badge: 'Ekiragiro ky’okuteeka', install_title: 'Tandika okukozesa Dinar mu mitendera mitono.', install_intro: 'Wanula APK ogiteeke ku kyuma kyo ekya Android.', step_download: 'Wanula app', step_download_text: 'Nyiga akabonero k’okuwanula olinde Dinar.apk okumaliriza.', step_allow: 'Kkiriza okuteeka', step_allow_text: 'Android bw’ekubuuza, kkiriza browser oba file manager okuteeka fayiro eno.', step_open: 'Bikkula fayiro', step_open_text: 'Gibikkule mu Downloads ogoberere ebiragiro ebiri ku screen.', step_start: 'Tandika okutegeka', step_start_text: 'Bikkula app ogoberere emitendera okutandika okulabirira akawunti za bakasitoma.',
    faq_badge: 'Ebibuuzo ebitera okubuzibwa', faq_title: 'Eby’okuddamu nga tonnawanula.', faq_intro: 'Tutuukirire oba soma enkola y’ebyama okumanya ebisingawo.', faq_q1: 'Dinar ekola ki?', faq_a1: 'Eyamba okulabirira akawunti za bakasitoma, okuwandiika amabanja n’ensasula n’okulondoola ssente ezisigaddeyo.', faq_q2: 'Data eterekebwa ku kyuma oba etabizibwa?', faq_a2: 'Amawulire agaliwo galaga nti Firebase Authentication ne Cloud Firestore zikozesebwa ku akawunti n’okutabisa daftari. Soma enkola y’ebyama.', faq_q3: 'Nteeka ntya APK?', faq_a3: 'Wanula fayiro, gibikkule mu Downloads era kkiriza okuteeka Android bw’ekubuuza.', faq_q4: 'App eri ku Google Play?', faq_a4: 'Nedda. Osobola okuwanula APK ku mukutu guno. Tujja kulangirira nga efulumiziddwa ku Google Play.',
    contact_badge: 'Tuli wano okuyamba', contact_title: 'Oli n’ekibuuzo ku app?', contact_text: 'Tutuukirire ku email oba WhatsApp.', email_us: 'Tuwandiikire email', whatsapp_us: 'Tutuukirire ku WhatsApp', footer_note: 'Ebikozesebwa eby’omugaso mu mirimu egya bulijjo.', play_soon: 'Ejja kutuuka ku Google Play', rights: 'Eddembe lyonna liri ku bannannyini lyo'
  },
  es: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar ayuda a gestionar deudas de clientes, registrar pagos y consultar saldos pendientes.',
    nav_home: 'Inicio', nav_apps: 'Aplicaciones', download_now: 'Descargar Dinar (APK)', nav_app: 'Aplicación', nav_features: 'Funciones', nav_security: 'Privacidad y seguridad', nav_updates: 'Actualizaciones', nav_install: 'Instalación', nav_contact: 'Contacto', nav_about: 'Nosotros', nav_services: 'Servicios', language_label: 'Elegir idioma', privacy_title: 'Política de privacidad',
    download: 'Descargar Dinar', explore: 'Ver funciones', hero_badge: 'Herramientas sencillas para tu negocio diario', hero_title: 'Controla las deudas de tus clientes y cada pago.', hero_text: 'Dinar es un registro digital para organizar cuentas de clientes, anotar pagos y consultar rápidamente los saldos pendientes.', hero_note: 'APK directo para Android · Versión ',
    mock_customer: 'Cuenta del cliente', mock_remaining: 'Saldo pendiente', mock_due: 'Vencimiento · 24 de noviembre', mock_payment: 'Pago registrado', mock_debt: 'Importe añadido', mock_greeting: 'Te damos la bienvenida', mock_book: 'Tu registro', mock_total: 'Total pendiente', mock_updated: 'Resumen de cuentas', mock_recent: 'Cuentas recientes', mock_all: 'Ver todas', mock_customer_label: 'Cliente · Actualizado hoy', mock_recorded: 'Pago registrado', mock_recorded_note: 'Saldo actualizado', visual_caption: 'Interfaz ilustrativa · Puede diferir de la aplicación',
    trust_debts: 'Cuentas organizadas', trust_debts_note: 'Un registro por cliente', trust_payments: 'Pagos claros', trust_payments_note: 'Controla cada pago', trust_simple: 'Pasos sencillos', trust_simple_note: 'Diseñada para el uso diario',
    app_badge: 'Nuestra aplicación', app_title: 'Registro de deudas', app_description: 'Gestiona las deudas de tus clientes en un solo lugar. Añade cuentas, registra pagos y controla los saldos pendientes de forma clara.', benefit_customers: 'Gestiona registros y saldos de clientes', benefit_payments: 'Registra pagos y consulta su historial', benefit_balance: 'Consulta fácilmente los importes pendientes', benefit_easy: 'Interfaz sencilla para el uso diario',
    version_label: 'Versión', build_label: 'Fecha de creación del archivo', platform_label: 'Sistema', ledger_customer: 'Cuenta del cliente', ledger_outstanding: 'Pendiente', ledger_original: 'Importe original', ledger_paid: 'Pagado', ledger_entry: 'Pago en efectivo', ledger_today: 'Hoy · 10:30', ledger_purchase: 'Materiales de tienda', ledger_yesterday: 'Ayer · 16:15', ledger_action: '＋ Añadir un registro', illustration_note: 'Ejemplo ilustrativo, no es una captura real',
    features_badge: 'Para tu negocio', features_title: 'Cuentas más claras. Pagos más sencillos.', features_intro: 'Lo esencial para controlar las deudas de tus clientes sin complicaciones.', feature_customers: 'Un perfil por cliente', feature_customers_text: 'Mantén organizado y accesible el saldo y el historial de cada cliente.', feature_payments: 'Registra pagos', feature_payments_text: 'Añade pagos y consulta el historial de movimientos.', feature_balance: 'Saldo pendiente claro', feature_balance_text: 'Controla lo pagado y lo que aún debe cada cliente.', feature_simple: 'Fácil de usar', feature_simple_text: 'Añade y consulta registros con pasos claros para el trabajo diario.',
    security_badge: 'Privacidad y seguridad', security_title: 'Tu información merece claridad.', security_text: 'Según la información disponible sobre la aplicación, los servicios de Firebase se utilizan para iniciar sesión y sincronizar el registro con una cuenta. Algunos ajustes, como el bloqueo PIN, pueden guardarse en el dispositivo. Consulta la política de privacidad.', privacy_link: 'Leer la política de privacidad',
    updates_badge: 'Versión actual', updates_title: 'Consulta la versión disponible.', updates_intro: 'Los datos de la versión se leen del archivo publicado con el sitio.', release_notes_pending: 'No se han proporcionado detalles de cambios para esta versión.', download_latest: 'Descargar última versión', check_updates: 'Actualizar información', update_ready: 'La información de versión está lista.', update_loading: 'Cargando información de versión…', update_loaded: 'Información de versión cargada.', update_error: 'No se pudo actualizar la información. Comprueba tu conexión e inténtalo de nuevo.',
    install_badge: 'Guía de instalación', install_title: 'Empieza a usar Dinar en pocos pasos.', install_intro: 'Descarga el APK e instálalo en tu dispositivo Android.', step_download: 'Descarga la aplicación', step_download_text: 'Pulsa el botón y espera a que termine la descarga de Dinar.apk.', step_allow: 'Permite la instalación', step_allow_text: 'Si Android lo solicita, permite que el navegador o gestor de archivos instale este archivo.', step_open: 'Abre el archivo', step_open_text: 'Ábrelo desde Descargas y sigue las instrucciones en pantalla.', step_start: 'Empieza a organizarte', step_start_text: 'Abre la aplicación y sigue sus pasos para gestionar las cuentas de clientes.',
    faq_badge: 'Preguntas frecuentes', faq_title: 'Respuestas rápidas antes de descargar.', faq_intro: 'Contáctanos o consulta la política de privacidad para más detalles.', faq_q1: '¿Para qué sirve Dinar?', faq_a1: 'Ayuda a gestionar las cuentas de clientes, registrar deudas y pagos, y controlar los saldos pendientes.', faq_q2: '¿Los datos son locales o se sincronizan?', faq_a2: 'La información disponible indica que Firebase Authentication y Cloud Firestore se usan para las cuentas y la sincronización del registro. Consulta la política.', faq_q3: '¿Cómo instalo el APK?', faq_a3: 'Descarga el archivo, ábrelo desde Descargas y sigue las indicaciones de Android.', faq_q4: '¿Está disponible en Google Play?', faq_a4: 'Todavía no. Puedes descargar el APK desde este sitio. Se anunciará su disponibilidad en Google Play si se publica allí.',
    contact_badge: 'Estamos para ayudarte', contact_title: '¿Tienes alguna pregunta sobre la aplicación?', contact_text: 'Escríbenos por correo electrónico o WhatsApp.', email_us: 'Enviar correo', whatsapp_us: 'Contactar por WhatsApp', footer_note: 'Herramientas prácticas para el día a día.', play_soon: 'Próximamente en Google Play', rights: 'Todos los derechos reservados'
  },
  pt: {
    document_title: 'Dinar | Hamoudi Mo Ibtikar', meta_description: 'Dinar ajuda a gerir dívidas de clientes, registar pagamentos e acompanhar saldos pendentes.',
    nav_home: 'Início', nav_apps: 'Aplicativos', download_now: 'Baixar Dinar (APK)', nav_app: 'Aplicativo', nav_features: 'Recursos', nav_security: 'Privacidade e segurança', nav_updates: 'Atualizações', nav_install: 'Instalação', nav_contact: 'Contato', nav_about: 'Sobre', nav_services: 'Serviços', language_label: 'Escolher idioma', privacy_title: 'Política de privacidade',
    download: 'Baixar Dinar', explore: 'Ver recursos', hero_badge: 'Ferramentas simples para o seu negócio diário', hero_title: 'Saiba o que cada cliente deve e acompanhe os pagamentos.', hero_text: 'Dinar é um livro-caixa digital para organizar contas de clientes, registar pagamentos e consultar rapidamente os saldos pendentes.', hero_note: 'APK direto para Android · Versão ',
    mock_customer: 'Conta do cliente', mock_remaining: 'Saldo pendente', mock_due: 'Vencimento · 24 de novembro', mock_payment: 'Pagamento registado', mock_debt: 'Valor adicionado', mock_greeting: 'Boas-vindas', mock_book: 'O seu livro-caixa', mock_total: 'Total pendente', mock_updated: 'Resumo das contas', mock_recent: 'Contas recentes', mock_all: 'Ver todas', mock_customer_label: 'Cliente · Atualizado hoje', mock_recorded: 'Pagamento registado', mock_recorded_note: 'Saldo atualizado', visual_caption: 'Interface ilustrativa · Pode diferir do aplicativo',
    trust_debts: 'Contas organizadas', trust_debts_note: 'Um registo por cliente', trust_payments: 'Pagamentos claros', trust_payments_note: 'Acompanhe cada pagamento', trust_simple: 'Passos simples', trust_simple_note: 'Feito para o uso diário',
    app_badge: 'Nosso aplicativo', app_title: 'Livro de dívidas', app_description: 'Gira as dívidas dos clientes num só lugar. Adicione contas, registe pagamentos e acompanhe os saldos restantes com clareza.', benefit_customers: 'Gira registos e saldos dos clientes', benefit_payments: 'Registe pagamentos e consulte o histórico', benefit_balance: 'Veja facilmente os valores pendentes', benefit_easy: 'Interface simples para o dia a dia',
    version_label: 'Versão', build_label: 'Data de criação do ficheiro', platform_label: 'Sistema', ledger_customer: 'Conta do cliente', ledger_outstanding: 'Pendente', ledger_original: 'Valor original', ledger_paid: 'Pago', ledger_entry: 'Pagamento em dinheiro', ledger_today: 'Hoje · 10:30', ledger_purchase: 'Materiais da loja', ledger_yesterday: 'Ontem · 16:15', ledger_action: '＋ Adicionar registo', illustration_note: 'Exemplo ilustrativo, não é uma captura real',
    features_badge: 'Feito para o seu negócio', features_title: 'Contas mais claras. Pagamentos mais simples.', features_intro: 'O essencial para acompanhar dívidas de clientes sem complicações.', feature_customers: 'Um perfil por cliente', feature_customers_text: 'Mantenha o saldo e o histórico de cada cliente organizados e acessíveis.', feature_payments: 'Registe pagamentos', feature_payments_text: 'Adicione pagamentos e consulte o histórico de movimentos.', feature_balance: 'Saldo restante claro', feature_balance_text: 'Acompanhe o que cada cliente pagou e ainda deve.', feature_simple: 'Fácil de usar', feature_simple_text: 'Adicione e consulte registos com etapas claras para o trabalho diário.',
    security_badge: 'Privacidade e segurança', security_title: 'As suas informações merecem clareza.', security_text: 'De acordo com as informações disponíveis sobre o aplicativo, os serviços Firebase são usados para iniciar sessão e sincronizar o livro-caixa com uma conta de utilizador. Algumas definições, como o bloqueio por PIN, podem ser guardadas no dispositivo. Consulte a política de privacidade.', privacy_link: 'Ler a política de privacidade',
    updates_badge: 'Versão atual', updates_title: 'Consulte a versão disponível.', updates_intro: 'Os detalhes da versão são lidos do ficheiro publicado com o site.', release_notes_pending: 'Não foram fornecidos detalhes das alterações desta versão.', download_latest: 'Baixar versão mais recente', check_updates: 'Atualizar informações', update_ready: 'As informações da versão estão prontas.', update_loading: 'A carregar informações da versão…', update_loaded: 'Informações da versão carregadas.', update_error: 'Não foi possível atualizar as informações. Verifique a ligação e tente novamente.',
    install_badge: 'Guia de instalação', install_title: 'Comece a usar o Dinar em poucos passos.', install_intro: 'Baixe o APK e instale-o no seu dispositivo Android.', step_download: 'Baixe o aplicativo', step_download_text: 'Toque no botão e aguarde a conclusão do download do Dinar.apk.', step_allow: 'Permita a instalação', step_allow_text: 'Se o Android solicitar, permita que o navegador ou gestor de ficheiros instale este ficheiro.', step_open: 'Abra o ficheiro', step_open_text: 'Abra-o em Transferências e siga as instruções no ecrã.', step_start: 'Comece a organizar', step_start_text: 'Abra o aplicativo e siga as etapas para gerir as contas dos clientes.',
    faq_badge: 'Perguntas frequentes', faq_title: 'Respostas rápidas antes de baixar.', faq_intro: 'Contacte-nos ou consulte a política de privacidade para mais detalhes.', faq_q1: 'O que faz o Dinar?', faq_a1: 'Ajuda a gerir contas de clientes, registar dívidas e pagamentos e acompanhar saldos pendentes.', faq_q2: 'Os dados são locais ou sincronizados?', faq_a2: 'As informações disponíveis indicam o uso do Firebase Authentication e Cloud Firestore para contas e sincronização do livro-caixa. Consulte a política.', faq_q3: 'Como instalo o APK?', faq_a3: 'Baixe o ficheiro, abra-o em Transferências e siga as instruções do Android.', faq_q4: 'O aplicativo está no Google Play?', faq_a4: 'Ainda não. Pode baixar o APK neste site. A disponibilidade no Google Play será anunciada se for publicado lá.',
    contact_badge: 'Estamos aqui para ajudar', contact_title: 'Tem uma pergunta sobre o aplicativo?', contact_text: 'Fale connosco por e-mail ou WhatsApp.', email_us: 'Enviar e-mail', whatsapp_us: 'Contactar pelo WhatsApp', footer_note: 'Ferramentas práticas para o dia a dia.', play_soon: 'Em breve no Google Play', rights: 'Todos os direitos reservados'
  }
};

const secondaryPageMessages = {
  en: {
    about_document_title: 'About | Hamoudi Mo Ibtikar', about_meta: 'Learn about Hamoudi Mo Ibtikar and its digital products and services.',
    about_hero_title: 'We build practical, secure digital solutions for today’s businesses.', about_hero_text: 'We create lightweight, capable apps and software services based on customer needs, with a focus on security, speed, and value.',
    about_mission: 'Our mission', about_mission_title: 'What sets us apart?', about_real_title: 'Practical solutions', about_real_text: 'We design systems for real-world work, not just attractive screens. Each idea becomes a useful way to solve a real problem.',
    about_security_title: 'Security-minded', about_security_text: 'We consider how data and processes work both on-device and in the cloud, choosing an approach that fits each product.',
    about_flexible_title: 'Flexible development', about_flexible_text: 'We build for ongoing improvements and expansion as customer needs change.',
    about_values: 'Our values', about_values_title: 'Principles that guide our work', about_innovation_title: 'Innovation', about_innovation_text: 'We look for ways to simplify work and turn ideas into effective tools.',
    about_trust_title: 'Trust', about_trust_text: 'We work transparently with customers throughout delivery and updates.', about_results_title: 'Results', about_results_text: 'We focus on real value: saving time, reducing errors, and improving the user experience.',
    about_metrics: 'Our approach', about_metrics_title: 'How we work', about_fast_title: 'Fast', about_fast_text: 'Lightweight apps designed with performance in mind.',
    about_local_title: 'Fit for context', about_local_text: 'We choose technologies and infrastructure to suit the product’s needs.', about_smart_title: 'Thoughtful', about_smart_text: 'We understand customer needs before development begins.',
    about_reliable_title: 'Dependable', about_reliable_text: 'Solutions are maintained and improved over time.', about_cta_title: 'Ready to develop your next project?',
    about_cta_text: 'Whether you run a shop, restaurant, or have a new idea, we can help shape it into a useful digital product.',
    about_cta_contact: 'Contact us', about_cta_services: 'Explore services',
    services_document_title: 'Services | Hamoudi Mo Ibtikar', services_meta: 'Software development and digital solutions for shops, restaurants, and small businesses.',
    services_title: 'Services', services_hero_title: 'Digital solutions for small and medium-sized businesses.',
    services_hero_text: 'We build custom apps and digital tools for shops, restaurants, and other businesses, focusing on usability and performance.',
    services_section: 'What we do', services_section_title: 'Technology that helps work flow better',
    service_menu_title: 'Digital menus', service_menu_text: 'Turn paper menus into digital experiences customers can browse using a QR code.',
    service_ledger_title: 'Ledgers and shop tools', service_ledger_text: 'Tools for recording debts, sales, and purchases with clear summaries.',
    service_offline_title: 'Offline-ready apps', service_offline_text: 'Solutions designed around connectivity and hosting needs, with performance and data handling considered.',
    service_retail_title: 'Retail tools', service_retail_text: 'Systems for organizing products, sales, and everyday records.',
    service_custom_title: 'Custom apps', service_custom_text: 'Apps shaped around your idea and field instead of a one-size-fits-all template.',
    service_support_title: 'Support and updates', service_support_text: 'Ongoing assistance and improvements after delivery.',
    services_why: 'Why it matters', services_why_title: 'Why choose a solution built for your needs?',
    service_cost_title: 'Cost-aware', service_cost_text: 'Choose tools and services that fit your budget and requirements.',
    service_usability_title: 'Easy to use', service_usability_text: 'Clear, responsive interfaces for people with different levels of technical experience.',
    service_independence_title: 'Control', service_independence_text: 'Make informed choices about how your product works and which providers it relies on.',
    services_cta_title: 'Start your project with confidence', services_cta_text: 'Looking for a practical, fast solution suited to your needs? Let’s discuss your project.',
    services_cta_contact: 'Book a consultation',
    contact_document_title: 'Contact | Hamoudi Mo Ibtikar', contact_meta: 'Contact Hamoudi Mo Ibtikar about websites, apps, or custom software.',
    contact_hero_title: 'Let’s start your next project with a focused, reliable team.',
    contact_hero_text: 'Need an app, online shop, digital menu, or management system? Send us a message and we’ll get back to you.',
    contact_info_title: 'Contact information', contact_hours: '⏰ Response hours: 9:00 AM–9:00 PM', contact_coverage: '🌍 Service: Local and international',
    contact_form_title: 'Send a request', contact_name: 'Name', contact_name_placeholder: 'Enter your name',
    contact_email: 'Email address', contact_message: 'Project description', contact_message_placeholder: 'Describe the project or service you need',
    contact_submit: 'Send request', contact_cta_title: 'Need help right away?', contact_cta_text: 'Reach us on WhatsApp for a quick conversation about your project.'
  },
  fr: {
    about_document_title: 'À propos | Hamoudi Mo Ibtikar', about_meta: 'Découvrez Hamoudi Mo Ibtikar et ses produits et services numériques.',
    about_hero_title: 'Nous créons des solutions numériques pratiques et sûres pour les entreprises.', about_hero_text: 'Nous développons des applications légères et des services logiciels adaptés aux besoins des clients, en privilégiant sécurité, rapidité et valeur.',
    about_mission: 'Notre mission', about_mission_title: 'Ce qui nous distingue', about_real_title: 'Solutions concrètes', about_real_text: 'Nous concevons des systèmes pour les usages réels, pas seulement de belles interfaces. Chaque idée vise à résoudre un vrai problème.',
    about_security_title: 'Sécurité réfléchie', about_security_text: 'Nous étudions le traitement des données sur l’appareil et dans le cloud afin de choisir une approche adaptée à chaque produit.',
    about_flexible_title: 'Développement flexible', about_flexible_text: 'Nos produits peuvent évoluer selon les besoins des clients.',
    about_values: 'Nos valeurs', about_values_title: 'Nos principes de travail', about_innovation_title: 'Innovation', about_innovation_text: 'Nous cherchons à simplifier le travail et à transformer les idées en outils utiles.',
    about_trust_title: 'Confiance', about_trust_text: 'Nous travaillons avec transparence pendant la réalisation et les mises à jour.',
    about_results_title: 'Résultats', about_results_text: 'Nous visons une valeur concrète : gagner du temps, réduire les erreurs et améliorer l’expérience.',
    about_metrics: 'Notre approche', about_metrics_title: 'Notre façon de travailler', about_fast_title: 'Rapide', about_fast_text: 'Des applications légères pensées pour de bonnes performances.',
    about_local_title: 'Adapté au contexte', about_local_text: 'Nous choisissons les technologies selon les besoins du produit.',
    about_smart_title: 'Réfléchi', about_smart_text: 'Nous comprenons les besoins avant de commencer le développement.',
    about_reliable_title: 'Fiable', about_reliable_text: 'Les solutions sont entretenues et améliorées dans le temps.',
    about_cta_title: 'Prêt à développer votre prochain projet ?', about_cta_text: 'Commerce, restaurant ou nouvelle idée : nous pouvons vous aider à créer un produit numérique utile.',
    about_cta_contact: 'Nous contacter', about_cta_services: 'Découvrir les services',
    services_document_title: 'Services | Hamoudi Mo Ibtikar', services_meta: 'Développement logiciel et solutions numériques pour commerces et petites entreprises.',
    services_title: 'Services', services_hero_title: 'Des solutions numériques pour les petites et moyennes entreprises.',
    services_hero_text: 'Nous créons des applications et outils adaptés aux commerces et restaurants, en privilégiant simplicité et performance.',
    services_section: 'Nos activités', services_section_title: 'La technologie au service du travail',
    service_menu_title: 'Menus numériques', service_menu_text: 'Transformez un menu papier en expérience numérique consultable avec un QR code.',
    service_ledger_title: 'Registres et outils de commerce', service_ledger_text: 'Des outils pour suivre dettes, ventes et achats avec des résumés clairs.',
    service_offline_title: 'Applications adaptées au hors-ligne', service_offline_text: 'Des solutions conçues selon les besoins de connexion et d’hébergement.',
    service_retail_title: 'Outils de vente', service_retail_text: 'Des systèmes pour organiser produits, ventes et écritures quotidiennes.',
    service_custom_title: 'Applications personnalisées', service_custom_text: 'Des applications adaptées à votre idée et à votre activité.',
    service_support_title: 'Assistance et mises à jour', service_support_text: 'Un accompagnement et des améliorations après livraison.',
    services_why: 'Les avantages', services_why_title: 'Une solution adaptée à vos besoins',
    service_cost_title: 'Maîtrise des coûts', service_cost_text: 'Choisissez des outils et services adaptés à votre budget.',
    service_usability_title: 'Facile à utiliser', service_usability_text: 'Des interfaces claires pour tous les niveaux techniques.',
    service_independence_title: 'Maîtrise', service_independence_text: 'Choisissez en connaissance de cause le fonctionnement et les services tiers de votre produit.',
    services_cta_title: 'Lancez votre projet en confiance', services_cta_text: 'Vous cherchez une solution pratique et adaptée ? Parlons de votre projet.',
    services_cta_contact: 'Demander un conseil',
    contact_document_title: 'Contact | Hamoudi Mo Ibtikar', contact_meta: 'Contactez Hamoudi Mo Ibtikar pour un site, une application ou un logiciel sur mesure.',
    contact_hero_title: 'Démarrons votre prochain projet avec une équipe attentive et fiable.',
    contact_hero_text: 'Besoin d’une application, d’une boutique en ligne, d’un menu numérique ou d’un outil de gestion ? Écrivez-nous.',
    contact_info_title: 'Coordonnées', contact_hours: '⏰ Disponibilité : de 9 h à 21 h', contact_coverage: '🌍 Service : local et international',
    contact_form_title: 'Envoyer une demande', contact_name: 'Nom', contact_name_placeholder: 'Saisissez votre nom',
    contact_email: 'Adresse e-mail', contact_message: 'Description du projet', contact_message_placeholder: 'Décrivez le projet ou le service souhaité',
    contact_submit: 'Envoyer la demande', contact_cta_title: 'Besoin d’aide rapidement ?', contact_cta_text: 'Écrivez-nous sur WhatsApp pour parler de votre projet.'
  },
  sw: {
    about_document_title: 'Kuhusu | Hamoudi Mo Ibtikar', about_meta: 'Fahamu Hamoudi Mo Ibtikar na bidhaa na huduma zake za kidijitali.',
    about_hero_title: 'Tunatengeneza suluhisho za kidijitali zinazofaa na salama kwa biashara.', about_hero_text: 'Tunaunda programu nyepesi na huduma za kompyuta kulingana na mahitaji ya wateja, tukizingatia usalama, kasi na thamani.',
    about_mission: 'Dhamira yetu', about_mission_title: 'Tunatofautianaje?', about_real_title: 'Suluhisho za vitendo', about_real_text: 'Tunatengeneza mifumo ya matumizi halisi, si mwonekano mzuri pekee. Kila wazo hulenga kutatua tatizo halisi.',
    about_security_title: 'Usalama unaozingatiwa', about_security_text: 'Tunazingatia data inavyotumika kwenye kifaa na kwenye wingu, kisha kuchagua njia inayofaa kwa kila bidhaa.',
    about_flexible_title: 'Uendelezaji unaobadilika', about_flexible_text: 'Tunaboresha bidhaa na kuzikuza kulingana na mahitaji ya wateja.',
    about_values: 'Thamani zetu', about_values_title: 'Kanuni zetu za kazi', about_innovation_title: 'Ubunifu', about_innovation_text: 'Tunatafuta njia za kurahisisha kazi na kubadilisha mawazo kuwa zana zenye manufaa.',
    about_trust_title: 'Uaminifu', about_trust_text: 'Tunafanya kazi kwa uwazi wakati wa uwasilishaji na masasisho.',
    about_results_title: 'Matokeo', about_results_text: 'Tunalenga thamani halisi: kuokoa muda, kupunguza makosa na kuboresha matumizi.',
    about_metrics: 'Njia yetu', about_metrics_title: 'Jinsi tunavyofanya kazi', about_fast_title: 'Haraka', about_fast_text: 'Programu nyepesi zinazozingatia utendaji.',
    about_local_title: 'Inayofaa mazingira', about_local_text: 'Tunachagua teknolojia kulingana na mahitaji ya bidhaa.',
    about_smart_title: 'Kwa umakini', about_smart_text: 'Tunaelewa mahitaji ya mteja kabla ya kuanza kutengeneza.',
    about_reliable_title: 'Ya kutegemewa', about_reliable_text: 'Suluhisho hutunzwa na kuboreshwa kadri muda unavyopita.',
    about_cta_title: 'Uko tayari kuendeleza mradi wako unaofuata?', about_cta_text: 'Duka, mgahawa au wazo jipya—tunaweza kusaidia kuligeuza kuwa bidhaa ya kidijitali.',
    about_cta_contact: 'Wasiliana nasi', about_cta_services: 'Tazama huduma',
    services_document_title: 'Huduma | Hamoudi Mo Ibtikar', services_meta: 'Utengenezaji wa programu na suluhisho za kidijitali kwa biashara ndogo.',
    services_title: 'Huduma', services_hero_title: 'Suluhisho za kidijitali kwa biashara ndogo na za kati.',
    services_hero_text: 'Tunatengeneza programu na zana za biashara, tukizingatia urahisi na utendaji.',
    services_section: 'Tunachofanya', services_section_title: 'Teknolojia inayorahisisha kazi',
    service_menu_title: 'Menyu za kidijitali', service_menu_text: 'Badilisha menyu ya karatasi kuwa menyu ya kidijitali inayofunguliwa kwa QR code.',
    service_ledger_title: 'Daftari na zana za maduka', service_ledger_text: 'Zana za kurekodi madeni, mauzo na manunuzi kwa muhtasari ulio wazi.',
    service_offline_title: 'Programu zinazoweza kufanya kazi bila mtandao', service_offline_text: 'Suluhisho zinazopangwa kulingana na mahitaji ya mtandao na hifadhi.',
    service_retail_title: 'Zana za biashara', service_retail_text: 'Mifumo ya kupanga bidhaa, mauzo na rekodi za kila siku.',
    service_custom_title: 'Programu maalum', service_custom_text: 'Programu zinazolingana na wazo na kazi yako.',
    service_support_title: 'Msaada na masasisho', service_support_text: 'Msaada na maboresho baada ya kukabidhi bidhaa.',
    services_why: 'Faida', services_why_title: 'Chagua suluhisho linalokufaa',
    service_cost_title: 'Gharama zinazofaa', service_cost_text: 'Chagua zana na huduma zinazolingana na bajeti yako.',
    service_usability_title: 'Rahisi kutumia', service_usability_text: 'Muonekano ulio wazi kwa watu wenye ujuzi tofauti wa teknolojia.',
    service_independence_title: 'Udhibiti', service_independence_text: 'Chagua jinsi bidhaa yako inavyofanya kazi na huduma inazotegemea.',
    services_cta_title: 'Anza mradi wako kwa uhakika', services_cta_text: 'Unatafuta suluhisho la vitendo linalokufaa? Tuongee kuhusu mradi wako.',
    services_cta_contact: 'Omba ushauri',
    contact_document_title: 'Mawasiliano | Hamoudi Mo Ibtikar', contact_meta: 'Wasiliana na Hamoudi Mo Ibtikar kuhusu tovuti, programu au huduma maalum.',
    contact_hero_title: 'Tuanze mradi wako unaofuata pamoja na timu makini na ya kutegemewa.',
    contact_hero_text: 'Unahitaji programu, duka la mtandaoni, menyu ya kidijitali au mfumo wa usimamizi? Tuandikie.',
    contact_info_title: 'Taarifa za mawasiliano', contact_hours: '⏰ Saa za majibu: 9:00 asubuhi–9:00 jioni', contact_coverage: '🌍 Huduma: ndani na nje ya nchi',
    contact_form_title: 'Tuma ombi', contact_name: 'Jina', contact_name_placeholder: 'Andika jina lako',
    contact_email: 'Barua pepe', contact_message: 'Maelezo ya mradi', contact_message_placeholder: 'Eleza mradi au huduma unayohitaji',
    contact_submit: 'Tuma ombi', contact_cta_title: 'Unahitaji msaada sasa?', contact_cta_text: 'Wasiliana nasi WhatsApp ili tuzungumzie mradi wako.'
  },
  lg: {
    about_document_title: 'Ebitukwatako | Hamoudi Mo Ibtikar', about_meta: 'Manya Hamoudi Mo Ibtikar n’ebintu n’empeereza za digito.',
    about_hero_title: 'Tukola eby’okugonjoola ebyetaago bya bizinensi mu ngeri ey’omulembe era ey’obukuumi.', about_hero_text: 'Tukola app n’empeereza za software ezangu okusinziira ku byetaago bya bakasitoma, nga tulowooza ku bukuumi, obwangu n’omugaso.',
    about_mission: 'Ekigendererwa kyaffe', about_mission_title: 'Kiki ekitwawula?', about_real_title: 'Ebigonjoola ebikola', about_real_text: 'Tuteekateeka sisitemu ezikola mu mirimu egy’ennaku zino, so si bifaananyi birungi byokka. Buli kirowoozo kigenderera okugonjoola obuzibu obuliwo.',
    about_security_title: 'Okulowooza ku bukuumi', about_security_text: 'Twetegereza engeri data gy’ekozesebwamu ku kyuma ne mu cloud, ne tulonda ekituufu eri buli kintu.',
    about_flexible_title: 'Okukola mu ngeri ekyuka', about_flexible_text: 'Tukola ebintu ebisobola okulongoosebwa n’okugaziwa ng’ebyetaago bikyuka.',
    about_values: 'Empisa zaffe', about_values_title: 'Emisingi gy’emirimu gyaffe', about_innovation_title: 'Obuyiiya', about_innovation_text: 'Tunoonya engeri y’okwanguyiza emirimu n’okufuula ebirowoozo ebikozesebwa.',
    about_trust_title: 'Obwesige', about_trust_text: 'Tukola mu lwatu n’abakiliya mu kutuusa n’okulongoosa.',
    about_results_title: 'Ebivaamu', about_results_text: 'Tussa essira ku mugaso: okukekkereza obudde, okukendeeza ensobi n’okulongoosa enkozesa.',
    about_metrics: 'Engeri yaffe', about_metrics_title: 'Engeri gye tukolamu', about_fast_title: 'Bwangu', about_fast_text: 'App ennyangu eziteekebwa ku bwangu bw’emirimu.',
    about_local_title: 'Etuukana n’embeera', about_local_text: 'Tulonda tekinologiya okusinziira ku byetaago by’ekintu.',
    about_smart_title: 'Okutegeera', about_smart_text: 'Tutegeera ebyetaago bya kasitoma nga tetunnatandika kukola.',
    about_reliable_title: 'Eyesigika', about_reliable_text: 'Ebigonjoola biterekebwa bulungi era birongoosebwa.',
    about_cta_title: 'Oli mwetegefu okutandika omulimu gwo oguddako?', about_cta_text: 'Dduuka, wooteeri oba ekirowoozo ekipya—tuyinza okukifuula ekintu kya digito ekikuyamba.',
    about_cta_contact: 'Tutuukirire', about_cta_services: 'Laba empeereza',
    services_document_title: 'Empeereza | Hamoudi Mo Ibtikar', services_meta: 'Okukola software n’ebigonjoola bya digito eri amaduuka n’obusuubuzi obutono.',
    services_title: 'Empeereza', services_hero_title: 'Ebigonjoola bya digito eri obusuubuzi obutono n’obwa wakati.',
    services_hero_text: 'Tukola app n’ebikozesebwa eby’obusuubuzi, nga tulowooza ku bwangu n’enkozesa ennyangu.',
    services_section: 'Emirimu gyaffe', services_section_title: 'Tekinologiya ayamba emirimu okutambula',
    service_menu_title: 'Menu za digito', service_menu_text: 'Fuula menu ey’empapula okuba menu ya digito esomebwa ne QR code.',
    service_ledger_title: 'Daftari n’ebikozesebwa bya dduuka', service_ledger_text: 'Ebikozesebwa okuwandiika amabanja, okutunda n’okugula mu bufunze obutegeerekeka.',
    service_offline_title: 'App ezikola awatali mutimbagano', service_offline_text: 'Ebigonjoola biteekateekwa okusinziira ku mutimbagano n’entereka eyeetaagisa.',
    service_retail_title: 'Ebikozesebwa mu kutunda', service_retail_text: 'Sisitemu ezitegeka ebintu, okutunda n’ebiwandiiko eby’olunaku.',
    service_custom_title: 'App ez’enjawulo', service_custom_text: 'App ezikolebwa okusinziira ku kirowoozo n’omulimu gwo.',
    service_support_title: 'Obuyambi n’ebipya', service_support_text: 'Obuyambi n’okulongoosa oluvannyuma lw’okukukwasa omulimu.',
    services_why: 'Emigaso', services_why_title: 'Londa ekigonjoola ekikutuukana',
    service_cost_title: 'Ebisale ebitegekeddwa', service_cost_text: 'Londa ebikozesebwa n’empeereza ezituukana ne mbalirira yo.',
    service_usability_title: 'Kyangu okukozesa', service_usability_text: 'Enteekateeka ennyangu eri abantu abalina obumanyirivu obwenjawulo.',
    service_independence_title: 'Okufuga', service_independence_text: 'Londa engeri ekintu kyo gye kikolamu n’empeereza gye kyetaaga.',
    services_cta_title: 'Tandika omulimu gwo n’obwesige', services_cta_text: 'Ononya ekigonjoola ekikola era ekikutuukana? Tuteese ku mulimu gwo.',
    services_cta_contact: 'Saba okwebuuza',
    contact_document_title: 'Tutuukirire | Hamoudi Mo Ibtikar', contact_meta: 'Tutuukirire ku bya website, app oba software ey’enjawulo.',
    contact_hero_title: 'Tukolere wamu omulimu gwo oguddako n’ekibinja ekyesigika.',
    contact_hero_text: 'Wetaaga app, dduuka lya ku mutimbagano, menu ya digito oba sisitemu y’okuddukanya? Tuwandiikire.',
    contact_info_title: 'Amawulire g’okutuukirira', contact_hours: '⏰ Obudde bw’okuddamu: 9:00 ku makya–9:00 akawungeezi', contact_coverage: '🌍 Empeereza: mu kitundu n’ebweru',
    contact_form_title: 'Weereza okusaba', contact_name: 'Erinnya', contact_name_placeholder: 'Wandiika erinnya lyo',
    contact_email: 'Email', contact_message: 'Ennyonnyola y’omulimu', contact_message_placeholder: 'Nyonyola omulimu oba empeereza gy’oyagala',
    contact_submit: 'Weereza okusaba', contact_cta_title: 'Wetaaga obuyambi amangu?', contact_cta_text: 'Tutuukirire ku WhatsApp twogere ku mulimu gwo.'
  },
  es: {
    about_document_title: 'Nosotros | Hamoudi Mo Ibtikar', about_meta: 'Conoce Hamoudi Mo Ibtikar y sus productos y servicios digitales.',
    about_hero_title: 'Creamos soluciones digitales prácticas y seguras para los negocios.', about_hero_text: 'Desarrollamos aplicaciones ligeras y servicios de software según las necesidades de los clientes, con atención a la seguridad, la velocidad y el valor.',
    about_mission: 'Nuestra misión', about_mission_title: '¿Qué nos distingue?', about_real_title: 'Soluciones prácticas', about_real_text: 'Diseñamos sistemas para el trabajo real, no solo pantallas atractivas. Cada idea busca resolver un problema concreto.',
    about_security_title: 'Seguridad consciente', about_security_text: 'Consideramos cómo se manejan los datos en el dispositivo y en la nube para elegir el enfoque adecuado.',
    about_flexible_title: 'Desarrollo flexible', about_flexible_text: 'Mejoramos y ampliamos los productos cuando cambian las necesidades.',
    about_values: 'Nuestros valores', about_values_title: 'Principios de trabajo', about_innovation_title: 'Innovación', about_innovation_text: 'Buscamos simplificar el trabajo y convertir ideas en herramientas útiles.',
    about_trust_title: 'Confianza', about_trust_text: 'Trabajamos con transparencia durante la entrega y las actualizaciones.',
    about_results_title: 'Resultados', about_results_text: 'Nos centramos en aportar valor: ahorrar tiempo, reducir errores y mejorar la experiencia.',
    about_metrics: 'Nuestro enfoque', about_metrics_title: 'Cómo trabajamos', about_fast_title: 'Rápido', about_fast_text: 'Aplicaciones ligeras pensadas para rendir bien.',
    about_local_title: 'Adecuado al contexto', about_local_text: 'Elegimos la tecnología según las necesidades del producto.',
    about_smart_title: 'Con criterio', about_smart_text: 'Entendemos las necesidades antes de empezar a desarrollar.',
    about_reliable_title: 'Fiable', about_reliable_text: 'Mantenemos y mejoramos las soluciones con el tiempo.',
    about_cta_title: '¿Listo para desarrollar tu próximo proyecto?', about_cta_text: 'Tienda, restaurante o idea nueva: podemos ayudarte a convertirla en un producto digital útil.',
    about_cta_contact: 'Contáctanos', about_cta_services: 'Ver servicios',
    services_document_title: 'Servicios | Hamoudi Mo Ibtikar', services_meta: 'Desarrollo de software y soluciones digitales para comercios y pequeñas empresas.',
    services_title: 'Servicios', services_hero_title: 'Soluciones digitales para pequeñas y medianas empresas.',
    services_hero_text: 'Creamos aplicaciones y herramientas para comercios y restaurantes, con atención a la facilidad de uso y el rendimiento.',
    services_section: 'Qué hacemos', services_section_title: 'Tecnología que facilita el trabajo',
    service_menu_title: 'Menús digitales', service_menu_text: 'Convierte un menú en papel en una experiencia digital accesible mediante un código QR.',
    service_ledger_title: 'Registros y herramientas de tienda', service_ledger_text: 'Herramientas para registrar deudas, ventas y compras con resúmenes claros.',
    service_offline_title: 'Aplicaciones adaptadas sin conexión', service_offline_text: 'Soluciones diseñadas según las necesidades de conexión y alojamiento.',
    service_retail_title: 'Herramientas de venta', service_retail_text: 'Sistemas para organizar productos, ventas y registros diarios.',
    service_custom_title: 'Aplicaciones a medida', service_custom_text: 'Aplicaciones diseñadas para tu idea y actividad.',
    service_support_title: 'Soporte y actualizaciones', service_support_text: 'Asistencia y mejoras después de la entrega.',
    services_why: 'Ventajas', services_why_title: 'Elige una solución adecuada para ti',
    service_cost_title: 'Costes razonables', service_cost_text: 'Elige herramientas y servicios acordes con tu presupuesto.',
    service_usability_title: 'Fácil de usar', service_usability_text: 'Interfaces claras para distintos niveles de experiencia técnica.',
    service_independence_title: 'Control', service_independence_text: 'Decide cómo funciona tu producto y de qué servicios depende.',
    services_cta_title: 'Empieza tu proyecto con confianza', services_cta_text: '¿Buscas una solución práctica y adecuada? Hablemos de tu proyecto.',
    services_cta_contact: 'Solicitar asesoría',
    contact_document_title: 'Contacto | Hamoudi Mo Ibtikar', contact_meta: 'Contacta con Hamoudi Mo Ibtikar sobre sitios web, aplicaciones o software a medida.',
    contact_hero_title: 'Empecemos tu próximo proyecto con un equipo atento y fiable.',
    contact_hero_text: '¿Necesitas una aplicación, tienda en línea, menú digital o sistema de gestión? Escríbenos.',
    contact_info_title: 'Información de contacto', contact_hours: '⏰ Horario de respuesta: 9:00–21:00', contact_coverage: '🌍 Servicio: local e internacional',
    contact_form_title: 'Enviar una solicitud', contact_name: 'Nombre', contact_name_placeholder: 'Escribe tu nombre',
    contact_email: 'Correo electrónico', contact_message: 'Descripción del proyecto', contact_message_placeholder: 'Describe el proyecto o servicio que necesitas',
    contact_submit: 'Enviar solicitud', contact_cta_title: '¿Necesitas ayuda ahora?', contact_cta_text: 'Escríbenos por WhatsApp para hablar rápidamente de tu proyecto.'
  },
  pt: {
    about_document_title: 'Sobre | Hamoudi Mo Ibtikar', about_meta: 'Conheça a Hamoudi Mo Ibtikar e os seus produtos e serviços digitais.',
    about_hero_title: 'Criamos soluções digitais práticas e seguras para empresas.', about_hero_text: 'Desenvolvemos aplicações leves e serviços de software conforme as necessidades dos clientes, com foco na segurança, rapidez e valor.',
    about_mission: 'A nossa missão', about_mission_title: 'O que nos distingue?', about_real_title: 'Soluções práticas', about_real_text: 'Criamos sistemas para o trabalho real, não apenas ecrãs bonitos. Cada ideia procura resolver um problema concreto.',
    about_security_title: 'Segurança consciente', about_security_text: 'Consideramos o uso dos dados no dispositivo e na nuvem para escolher a abordagem adequada.',
    about_flexible_title: 'Desenvolvimento flexível', about_flexible_text: 'Melhoramos e expandimos os produtos conforme as necessidades mudam.',
    about_values: 'Os nossos valores', about_values_title: 'Princípios de trabalho', about_innovation_title: 'Inovação', about_innovation_text: 'Procuramos simplificar o trabalho e transformar ideias em ferramentas úteis.',
    about_trust_title: 'Confiança', about_trust_text: 'Trabalhamos com transparência durante a entrega e as atualizações.',
    about_results_title: 'Resultados', about_results_text: 'Focamo-nos em valor real: poupar tempo, reduzir erros e melhorar a experiência.',
    about_metrics: 'A nossa abordagem', about_metrics_title: 'Como trabalhamos', about_fast_title: 'Rápido', about_fast_text: 'Aplicações leves pensadas para bom desempenho.',
    about_local_title: 'Adequado ao contexto', about_local_text: 'Escolhemos tecnologias conforme as necessidades do produto.',
    about_smart_title: 'Com atenção', about_smart_text: 'Compreendemos as necessidades antes de iniciar o desenvolvimento.',
    about_reliable_title: 'Fiável', about_reliable_text: 'Mantemos e melhoramos as soluções ao longo do tempo.',
    about_cta_title: 'Pronto para desenvolver o seu próximo projeto?', about_cta_text: 'Loja, restaurante ou nova ideia: podemos ajudar a transformá-la num produto digital útil.',
    about_cta_contact: 'Contacte-nos', about_cta_services: 'Ver serviços',
    services_document_title: 'Serviços | Hamoudi Mo Ibtikar', services_meta: 'Desenvolvimento de software e soluções digitais para lojas e pequenas empresas.',
    services_title: 'Serviços', services_hero_title: 'Soluções digitais para pequenas e médias empresas.',
    services_hero_text: 'Criamos aplicações e ferramentas para lojas e restaurantes, com foco na facilidade de uso e no desempenho.',
    services_section: 'O que fazemos', services_section_title: 'Tecnologia que facilita o trabalho',
    service_menu_title: 'Menus digitais', service_menu_text: 'Transforme um menu em papel numa experiência digital acessível por código QR.',
    service_ledger_title: 'Registos e ferramentas para lojas', service_ledger_text: 'Ferramentas para registar dívidas, vendas e compras com resumos claros.',
    service_offline_title: 'Aplicações preparadas para uso offline', service_offline_text: 'Soluções planeadas conforme as necessidades de ligação e alojamento.',
    service_retail_title: 'Ferramentas de venda', service_retail_text: 'Sistemas para organizar produtos, vendas e registos diários.',
    service_custom_title: 'Aplicações personalizadas', service_custom_text: 'Aplicações adaptadas à sua ideia e atividade.',
    service_support_title: 'Suporte e atualizações', service_support_text: 'Assistência e melhorias após a entrega.',
    services_why: 'Vantagens', services_why_title: 'Escolha uma solução adequada às suas necessidades',
    service_cost_title: 'Custos controlados', service_cost_text: 'Escolha ferramentas e serviços adequados ao seu orçamento.',
    service_usability_title: 'Fácil de usar', service_usability_text: 'Interfaces claras para diferentes níveis de experiência técnica.',
    service_independence_title: 'Controlo', service_independence_text: 'Escolha como o seu produto funciona e de que serviços depende.',
    services_cta_title: 'Comece o seu projeto com confiança', services_cta_text: 'Procura uma solução prática e adequada? Vamos conversar sobre o seu projeto.',
    services_cta_contact: 'Pedir aconselhamento',
    contact_document_title: 'Contacto | Hamoudi Mo Ibtikar', contact_meta: 'Contacte a Hamoudi Mo Ibtikar sobre sites, aplicações ou software personalizado.',
    contact_hero_title: 'Vamos começar o seu próximo projeto com uma equipa atenta e fiável.',
    contact_hero_text: 'Precisa de uma aplicação, loja online, menu digital ou sistema de gestão? Escreva-nos.',
    contact_info_title: 'Informações de contacto', contact_hours: '⏰ Horário de resposta: 9:00–21:00', contact_coverage: '🌍 Serviço: local e internacional',
    contact_form_title: 'Enviar um pedido', contact_name: 'Nome', contact_name_placeholder: 'Escreva o seu nome',
    contact_email: 'E-mail', contact_message: 'Descrição do projeto', contact_message_placeholder: 'Descreva o projeto ou serviço de que precisa',
    contact_submit: 'Enviar pedido', contact_cta_title: 'Precisa de ajuda imediata?', contact_cta_text: 'Fale connosco pelo WhatsApp para conversar sobre o seu projeto.'
  }
};

Object.entries(secondaryPageMessages).forEach(([language, dictionary]) => {
  Object.assign(messages[language], dictionary);
});

const secondaryPageTitles = {
  en: { about_title: 'About' },
  fr: { about_title: 'À propos' },
  sw: { about_title: 'Kuhusu' },
  lg: { about_title: 'Ebitukwatako' },
  es: { about_title: 'Nosotros' },
  pt: { about_title: 'Sobre' }
};

Object.entries(secondaryPageTitles).forEach(([language, dictionary]) => {
  Object.assign(messages[language], dictionary);
});

const productPageMessages = {
  en: {
    product_heading: 'Track customer debts and payments with ease', product_features_title: 'Everything you need to manage customer balances',
    product_customer_title: 'A page for each customer', product_customer_text: 'Save a customer’s details once and keep later records together.',
    product_status_title: 'Clear payment status', product_status_text: 'See unpaid and paid records at a glance.',
    product_partial_title: 'Partial and full payments', product_partial_text: 'Record what a customer pays and keep the remaining balance clear.',
    product_due_title: 'Due dates and reminders', product_due_text: 'Set payment dates and review due or overdue records.',
    product_statement_title: 'Statements and WhatsApp', product_statement_text: 'Share a customer statement and send a prepared reminder through WhatsApp.',
    product_security_title: 'Account, lock, and backup', product_security_text: 'The available app information describes an account, PIN or fingerprint lock, exports, and backups; see the privacy policy for data handling details.',
    product_how_title: 'How it works', product_step1_title: 'Set up your account', product_step1_text: 'Create or sign in to your account using the app’s available sign-in options.',
    product_step2_title: 'Add a customer', product_step2_text: 'Enter the customer details and start an account record.',
    product_step3_title: 'Record and review', product_step3_text: 'Add amounts and payments, then review the updated balance.',
    product_languages_title: 'App interface languages', product_languages_text: 'The app information currently lists Arabic, English, and Luganda. Website language options are separate.',
    product_start_title: 'Start organizing customer accounts', product_start_text: 'Download Dinar directly from this website. Read the privacy policy before use.'
  },
  fr: {
    product_heading: 'Suivez facilement les dettes et paiements de vos clients', product_features_title: 'Tout le nécessaire pour suivre les comptes clients',
    product_customer_title: 'Un dossier par client', product_customer_text: 'Saisissez les coordonnées une fois et regroupez les écritures suivantes.',
    product_status_title: 'État des paiements clair', product_status_text: 'Repérez rapidement les écritures payées ou impayées.',
    product_partial_title: 'Paiements partiels ou complets', product_partial_text: 'Enregistrez les règlements et suivez le solde restant.',
    product_due_title: 'Échéances et rappels', product_due_text: 'Définissez des dates et consultez les échéances ou retards.',
    product_statement_title: 'Relevés et WhatsApp', product_statement_text: 'Partagez un relevé client et envoyez un rappel préparé sur WhatsApp.',
    product_security_title: 'Compte, verrouillage et sauvegarde', product_security_text: 'Les informations disponibles mentionnent un compte, un verrouillage PIN ou biométrique, des exports et des sauvegardes. Consultez la politique de confidentialité.',
    product_how_title: 'Comment ça marche', product_step1_title: 'Configurer votre compte', product_step1_text: 'Créez un compte ou connectez-vous avec les options proposées dans l’application.',
    product_step2_title: 'Ajouter un client', product_step2_text: 'Saisissez les informations du client pour ouvrir son compte.',
    product_step3_title: 'Saisir et vérifier', product_step3_text: 'Ajoutez les montants et paiements, puis consultez le solde actualisé.',
    product_languages_title: 'Langues de l’application', product_languages_text: 'Les informations disponibles indiquent l’arabe, l’anglais et le luganda. Les langues du site sont distinctes.',
    product_start_title: 'Organisez les comptes clients', product_start_text: 'Téléchargez Dinar sur ce site et consultez la politique de confidentialité avant utilisation.'
  },
  sw: {
    product_heading: 'Fuatilia madeni na malipo ya wateja kwa urahisi', product_features_title: 'Unachohitaji kusimamia salio za wateja',
    product_customer_title: 'Ukurasa kwa kila mteja', product_customer_text: 'Andika taarifa za mteja mara moja na uweke rekodi zake pamoja.',
    product_status_title: 'Hali ya malipo iliyo wazi', product_status_text: 'Angalia rekodi zilizolipwa na zisizolipwa kwa urahisi.',
    product_partial_title: 'Malipo ya sehemu au kamili', product_partial_text: 'Rekodi malipo na ufuatilie salio lililobaki.',
    product_due_title: 'Tarehe za malipo na vikumbusho', product_due_text: 'Weka tarehe za malipo na kagua yanayokaribia au yaliyochelewa.',
    product_statement_title: 'Taarifa za akaunti na WhatsApp', product_statement_text: 'Shiriki taarifa ya mteja na utume ukumbusho kupitia WhatsApp.',
    product_security_title: 'Akaunti, kufuli na nakala rudufu', product_security_text: 'Taarifa zilizopo zinataja akaunti, kufuli la PIN au alama ya kidole, uhamishaji na nakala rudufu. Soma sera ya faragha.',
    product_how_title: 'Jinsi inavyofanya kazi', product_step1_title: 'Sanidi akaunti yako', product_step1_text: 'Fungua au ingia kwenye akaunti kwa njia zinazopatikana kwenye programu.',
    product_step2_title: 'Ongeza mteja', product_step2_text: 'Weka taarifa za mteja uanze rekodi ya akaunti.',
    product_step3_title: 'Rekodi na kagua', product_step3_text: 'Ongeza kiasi na malipo kisha kagua salio jipya.',
    product_languages_title: 'Lugha za programu', product_languages_text: 'Taarifa za programu zinataja Kiarabu, Kiingereza na Luganda. Lugha za tovuti ni tofauti.',
    product_start_title: 'Anza kupanga akaunti za wateja', product_start_text: 'Pakua Dinar kwenye tovuti hii na usome sera ya faragha kabla ya kuitumia.'
  },
  lg: {
    product_heading: 'Londoola amabanja ne nsasula za bakasitoma mu ngeri ennyangu', product_features_title: 'Byonna ebyetaagisa okulabirira akawunti za bakasitoma',
    product_customer_title: 'Omuko gwa buli kasitoma', product_customer_text: 'Wandiika ebikwata ku kasitoma omulundi gumu era oteeke ebiwandiiko bye wamu.',
    product_status_title: 'Embeera y’ensasula erabika', product_status_text: 'Laba ebiwandiiko ebisasuddwa n’ebitannasasulwa mu bwangu.',
    product_partial_title: 'Okusasula ekitundu oba byonna', product_partial_text: 'Wandiika ensasula era londoola ssente ezisigaddeyo.',
    product_due_title: 'Ennaku z’okusasula n’okujjukiza', product_due_text: 'Teekawo ennaku z’okusasula era weetegereze ezeetera oba ezisukka.',
    product_statement_title: 'Lipoota ne WhatsApp', product_statement_text: 'Gabana lipoota ya kasitoma era weereza okujjukiza ku WhatsApp.',
    product_security_title: 'Akawunti, ekisumuluzo ne backup', product_security_text: 'Amawulire agaliwo galaga akawunti, PIN oba fingerprint, okufulumya data ne backup. Soma enkola y’ebyama.',
    product_how_title: 'Engeri gye kikolamu', product_step1_title: 'Tegeka akawunti yo', product_step1_text: 'Kola akawunti oba yingira ng’okozesa engeri app z’ekkiriza.',
    product_step2_title: 'Yongerako kasitoma', product_step2_text: 'Yingiza ebikwata ku kasitoma otandike okuwandiika akawunti.',
    product_step3_title: 'Wandiika era weetegereze', product_step3_text: 'Yongerako ssente n’ensasula, oluvannyuma laba ssente ezisigaddeyo.',
    product_languages_title: 'Ennimi za app', product_languages_text: 'Amawulire agaliwo galaga Olulimi, English ne Luganda. Ennimi z’omukutu za njawulo.',
    product_start_title: 'Tandika okutegeka akawunti za bakasitoma', product_start_text: 'Wanula Dinar ku mukutu guno era soma enkola y’ebyama nga tonnagitandika.'
  },
  es: {
    product_heading: 'Controla fácilmente las deudas y pagos de tus clientes', product_features_title: 'Lo necesario para gestionar los saldos de clientes',
    product_customer_title: 'Una página por cliente', product_customer_text: 'Guarda los datos una vez y reúne los registros posteriores.',
    product_status_title: 'Estado de pago claro', product_status_text: 'Consulta de un vistazo los registros pagados y pendientes.',
    product_partial_title: 'Pagos parciales o completos', product_partial_text: 'Registra los pagos y controla el saldo restante.',
    product_due_title: 'Vencimientos y recordatorios', product_due_text: 'Define fechas de pago y revisa los vencimientos y retrasos.',
    product_statement_title: 'Extractos y WhatsApp', product_statement_text: 'Comparte el extracto de un cliente y envía un recordatorio por WhatsApp.',
    product_security_title: 'Cuenta, bloqueo y copia de seguridad', product_security_text: 'La información disponible menciona cuenta, bloqueo por PIN o huella, exportaciones y copias. Consulta la política de privacidad.',
    product_how_title: 'Cómo funciona', product_step1_title: 'Configura tu cuenta', product_step1_text: 'Crea una cuenta o inicia sesión con las opciones de la aplicación.',
    product_step2_title: 'Añade un cliente', product_step2_text: 'Introduce sus datos y empieza el registro de su cuenta.',
    product_step3_title: 'Registra y consulta', product_step3_text: 'Añade importes y pagos y revisa el saldo actualizado.',
    product_languages_title: 'Idiomas de la aplicación', product_languages_text: 'La información disponible indica árabe, inglés y luganda. Los idiomas del sitio son distintos.',
    product_start_title: 'Empieza a organizar las cuentas', product_start_text: 'Descarga Dinar desde este sitio y lee la política de privacidad antes de usarlo.'
  },
  pt: {
    product_heading: 'Acompanhe facilmente as dívidas e pagamentos dos clientes', product_features_title: 'O essencial para gerir saldos de clientes',
    product_customer_title: 'Uma página por cliente', product_customer_text: 'Guarde os dados uma vez e mantenha os registos seguintes juntos.',
    product_status_title: 'Estado dos pagamentos claro', product_status_text: 'Veja rapidamente os registos pagos e pendentes.',
    product_partial_title: 'Pagamentos parciais ou completos', product_partial_text: 'Registe pagamentos e acompanhe o saldo restante.',
    product_due_title: 'Vencimentos e lembretes', product_due_text: 'Defina datas de pagamento e consulte vencimentos ou atrasos.',
    product_statement_title: 'Extratos e WhatsApp', product_statement_text: 'Partilhe o extrato do cliente e envie um lembrete pelo WhatsApp.',
    product_security_title: 'Conta, bloqueio e cópia de segurança', product_security_text: 'As informações disponíveis mencionam conta, bloqueio por PIN ou impressão digital, exportações e cópias. Consulte a política de privacidade.',
    product_how_title: 'Como funciona', product_step1_title: 'Configure a sua conta', product_step1_text: 'Crie uma conta ou inicie sessão com as opções disponíveis no aplicativo.',
    product_step2_title: 'Adicione um cliente', product_step2_text: 'Introduza os dados do cliente e comece o registo da conta.',
    product_step3_title: 'Registe e consulte', product_step3_text: 'Adicione valores e pagamentos e consulte o saldo atualizado.',
    product_languages_title: 'Idiomas do aplicativo', product_languages_text: 'As informações disponíveis listam árabe, inglês e luganda. Os idiomas do site são diferentes.',
    product_start_title: 'Comece a organizar as contas dos clientes', product_start_text: 'Baixe o Dinar neste site e leia a política de privacidade antes de usar.'
  }
};

Object.entries(productPageMessages).forEach(([language, dictionary]) => {
  Object.assign(messages[language], dictionary);
});

const privacyContent = {
  ar: `<p>آخر تحديث: <time datetime="2026-11-23">23 نوفمبر 2026</time></p><p>تشرح هذه السياسة ممارسات الخصوصية المعروفة لتطبيق Dinar (دفتر الديون) وموقع حمودي مو ابتكار. توضح ما نعرفه عن البيانات والخدمات المستخدمة، ولا تعتبر ضماناً بأن التطبيق لا يجمع أي بيانات.</p><div class="doc-note"><b>ملاحظة مهمة:</b> تستند تفاصيل الخدمات أدناه إلى المعلومات المتاحة عن التطبيق. قد تختلف الممارسات الفعلية حسب إعدادات الإصدار. لا توجد معلومات مؤكدة لدينا عن تكامل خدمة إعلانات داخل التطبيق.</div><h2>1. البيانات التي تُدخلها</h2><p>قد تتضمن بيانات الدفتر أسماء العملاء وأرقام هواتفهم، ومبالغ الديون والدفعات والتواريخ والملاحظات التي تدخلها. تعامل مع هذه المعلومات باعتبارها بيانات شخصية أو تجارية، وأدخل فقط ما تحتاجه لإدارة حساباتك.</p><h2>2. الحساب والتخزين والمزامنة</h2><p>وفق المعلومات المتاحة، يستخدم التطبيق Firebase Authentication لتسجيل الدخول وCloud Firestore لتخزين بيانات الدفتر المرتبطة بحساب المستخدم. لذلك لا يصح وصف بيانات الدفتر بأنها محلية فقط أو الادعاء بأنها لا تُرسل إلى خوادم خارجية. قد تُحفظ بعض الإعدادات، مثل PIN، على الجهاز؛ وتفاصيل التشفير والاحتفاظ والنسخ الاحتياطي لم يتم التحقق منها بصورة مستقلة هنا.</p><h2>3. الخدمات الخارجية والإعلانات</h2><p>قد تعالج Google/Firebase بيانات لازمة لتقديم المصادقة وقاعدة البيانات والمزامنة، وفق إعدادات التطبيق وسياسات مزوّد الخدمة. لا تتوفر حالياً معلومات موثوقة تؤكد وجود مزوّد إعلانات أو SDK إعلاني في التطبيق؛ لذلك لا نحدد أنواع بيانات إعلانية على أنها تجمع فعلاً. إذا أُضيفت إعلانات أو تحليلات من طرف ثالث، ينبغي تحديث هذه السياسة لتسمية المزوّد والبيانات والغرض وخيارات المستخدم.</p><p>لا يستخدم هذا الموقع معرّفات الإعلانات الخاصة بالتطبيق لتشغيل إعلانات على الموقع.</p><h2>4. استخدام البيانات</h2><p>تُستخدم بيانات الدفتر لتشغيل وظائف الحساب وإظهار السجلات وحساب الأرصدة، بحسب الوظائف المتاحة في التطبيق. قد تُعالج بيانات تقنية لازمة لتشغيل خدمات Firebase وفق إعداداتها وسياساتها.</p><h2>5. حماية البيانات</h2><p>استخدم كلمة مرور قوية، واحمِ جهازك، ولا تشارك بيانات الدخول. قد يوفّر التطبيق قفل PIN أو البصمة بحسب إعدادك. لا يمكن ضمان أمن مطلق، كما لم يتم التحقق المستقل من تفاصيل التشفير أو قواعد صلاحيات الخادم في هذه المراجعة.</p><h2>6. حقوقك وخياراتك</h2><p>يمكنك تعديل أو حذف السجلات من داخل التطبيق حيثما تتيح وظائفه ذلك. وللاستفسار عن الوصول إلى بيانات الحساب أو حذفها، راسلنا من البريد المرتبط بحسابك. قد تحتاج أيضاً إلى مراجعة إعدادات أو سياسات Google/Firebase ذات الصلة.</p><h2>7. الأطفال والتغييرات</h2><p>التطبيق موجّه لإدارة حسابات المتاجر والعملاء، وليس موجهاً للأطفال. سنحدّث هذه الصفحة عند تغيّر المعلومات المعروفة عن الخدمات أو ممارسات البيانات، مع تعديل تاريخ التحديث.</p><h2>8. التواصل</h2><p class="privacy-contact">للاستفسارات أو طلبات الخصوصية: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · واتساب: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  en: `<p>Last updated: <time datetime="2026-11-23">November 23, 2026</time></p><p>This policy describes the known privacy practices for Dinar (Debt Ledger) and the Hamoudi Mo Ibtikar website. It explains what is known about data and services; it is not a claim that the app collects no data.</p><div class="doc-note"><b>Important:</b> The service details below are based on information currently available about the app. Actual practices can depend on release configuration. We do not have confirmed information about an advertising service integrated in the app.</div><h2>1. Information you enter</h2><p>Ledger records may include customer names and phone numbers, debt and payment amounts, dates, and notes you provide. Treat these as personal or business data and enter only what you need to manage your accounts.</p><h2>2. Account, storage, and synchronization</h2><p>Based on available information, the app uses Firebase Authentication for sign-in and Cloud Firestore to store ledger data associated with a user account. Therefore, it would not be accurate to say ledger data is stored only locally or never sent to external servers. Some settings, such as a PIN, may be stored on the device; encryption, retention, and backup details have not been independently verified here.</p><h2>3. Third-party services and advertising</h2><p>Google/Firebase may process data needed to provide authentication, database, and synchronization services, subject to app configuration and provider policies. We currently lack reliable information confirming an advertising provider or ad SDK in the app, so we do not claim specific advertising data is collected. If third-party ads or analytics are added, this policy should be updated to identify the provider, data, purpose, and user choices.</p><p>This website does not use the app’s advertising identifiers to serve ads on the website.</p><h2>4. How information is used</h2><p>Ledger information is used to provide account features, display records, and calculate balances, according to the app’s available functions. Firebase may process technical data needed to provide its services under its configuration and policies.</p><h2>5. Data protection</h2><p>Use a strong password, protect your device, and do not share sign-in details. The app may offer a PIN or fingerprint lock depending on your settings. No system can guarantee absolute security, and encryption details or server access rules have not been independently verified as part of this review.</p><h2>6. Your rights and choices</h2><p>You can edit or delete records in the app where its features allow. To ask about access to or deletion of account data, contact us from the email associated with your account. You may also need to review relevant Google/Firebase settings or policies.</p><h2>7. Children and changes</h2><p>The app is intended for managing shop and customer accounts, not for children. We will update this page when known services or data practices change and revise the update date.</p><h2>8. Contact</h2><p class="privacy-contact">Privacy questions or requests: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  fr: `<p>Dernière mise à jour : <time datetime="2026-11-23">23 novembre 2026</time></p><p>Cette politique décrit les pratiques connues de Dinar (registre des dettes) et du site Hamoudi Mo Ibtikar. Elle présente les informations disponibles et ne signifie pas que l’application ne collecte aucune donnée.</p><div class="doc-note"><b>Important :</b> Les détails ci-dessous reposent sur les informations disponibles sur l’application. Les pratiques peuvent dépendre de la configuration de la version. Nous ne disposons pas d’informations confirmées sur un service publicitaire intégré à l’application.</div><h2>1. Informations saisies</h2><p>Les données du registre peuvent inclure les noms et numéros de téléphone des clients, les montants dus et payés, les dates et les notes que vous saisissez. Traitez-les comme des données personnelles ou commerciales et ne saisissez que le nécessaire.</p><h2>2. Compte, stockage et synchronisation</h2><p>Selon les informations disponibles, l’application utilise Firebase Authentication pour la connexion et Cloud Firestore pour stocker les données du registre associées à un compte utilisateur. Il serait donc inexact d’affirmer que ces données restent uniquement sur l’appareil ou ne sont jamais envoyées à des serveurs externes. Certains réglages, comme le PIN, peuvent être stockés sur l’appareil ; le chiffrement, la conservation et les sauvegardes n’ont pas été vérifiés indépendamment.</p><h2>3. Services tiers et publicité</h2><p>Google/Firebase peut traiter les données nécessaires à l’authentification, à la base de données et à la synchronisation, selon la configuration et les politiques du fournisseur. Aucune information fiable ne confirme actuellement un fournisseur publicitaire ou un SDK publicitaire dans l’application ; nous ne prétendons donc pas que des données publicitaires précises sont collectées. En cas d’ajout de publicité ou d’analyse tierce, cette politique devra nommer le fournisseur, les données, la finalité et les choix disponibles.</p><p>Ce site n’utilise pas les identifiants publicitaires de l’application pour diffuser des annonces sur le site.</p><h2>4. Utilisation des informations</h2><p>Les données du registre servent aux fonctions du compte, à l’affichage des écritures et au calcul des soldes, selon les fonctions disponibles. Firebase peut traiter les données techniques nécessaires à ses services conformément à sa configuration et à ses politiques.</p><h2>5. Protection des données</h2><p>Utilisez un mot de passe robuste, protégez votre appareil et ne partagez pas vos identifiants. L’application peut proposer un verrouillage PIN ou biométrique selon vos réglages. La sécurité absolue n’existe pas et les détails du chiffrement ou des règles d’accès serveur n’ont pas été vérifiés indépendamment.</p><h2>6. Vos droits et choix</h2><p>Vous pouvez modifier ou supprimer les écritures dans l’application lorsque ses fonctions le permettent. Pour toute demande d’accès ou de suppression des données du compte, contactez-nous depuis l’adresse e-mail associée au compte. Consultez également les paramètres et politiques Google/Firebase concernés.</p><h2>7. Enfants et modifications</h2><p>L’application est destinée à la gestion des comptes d’un commerce et de ses clients, et non aux enfants. Nous mettrons cette page à jour si les services ou pratiques connus changent.</p><h2>8. Contact</h2><p class="privacy-contact">Questions ou demandes relatives à la confidentialité : <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp : <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  sw: `<p>Ilisasishwa mwisho: <time datetime="2026-11-23">23 Novemba 2026</time></p><p>Sera hii inaeleza desturi zinazojulikana za faragha za Dinar (Daftari la Madeni) na tovuti ya Hamoudi Mo Ibtikar. Inaeleza taarifa zilizopo; haimaanishi kuwa programu haikusanyi data yoyote.</p><div class="doc-note"><b>Muhimu:</b> Maelezo yafuatayo yanatokana na taarifa zilizopo kuhusu programu. Desturi halisi zinaweza kutegemea mipangilio ya toleo. Hatuna taarifa zilizothibitishwa kuhusu huduma ya matangazo ndani ya programu.</div><h2>1. Taarifa unazoingiza</h2><p>Rekodi za daftari zinaweza kuwa na majina na nambari za simu za wateja, kiasi cha deni na malipo, tarehe na maelezo unayoingiza. Zichukulie kama data binafsi au ya biashara na ingiza tu zinazohitajika.</p><h2>2. Akaunti, hifadhi na usawazishaji</h2><p>Kulingana na taarifa zilizopo, programu hutumia Firebase Authentication kuingia na Cloud Firestore kuhifadhi data ya daftari inayohusishwa na akaunti ya mtumiaji. Kwa hiyo si sahihi kusema data ya daftari huhifadhiwa kwenye kifaa pekee au haitumwi kwa seva za nje. Mipangilio fulani kama PIN inaweza kuhifadhiwa kwenye kifaa; maelezo ya usimbaji fiche, muda wa kuhifadhi na nakala rudufu hayajathibitishwa kwa kujitegemea.</p><h2>3. Huduma za watu wengine na matangazo</h2><p>Google/Firebase inaweza kuchakata data inayohitajika kwa kuingia, hifadhidata na usawazishaji kulingana na mipangilio ya programu na sera za mtoa huduma. Kwa sasa hatuna taarifa za kuaminika zinazothibitisha mtoa matangazo au SDK ya matangazo ndani ya programu, kwa hiyo hatudai kuwa aina maalum za data za matangazo hukusanywa. Matangazo au uchanganuzi wa watu wengine ukiongezwa, sera hii inapaswa kutaja mtoa huduma, data, madhumuni na chaguo za mtumiaji.</p><p>Tovuti hii haitumii vitambulisho vya matangazo vya programu kuonyesha matangazo kwenye tovuti.</p><h2>4. Matumizi ya taarifa</h2><p>Data ya daftari hutumika kuendesha vipengele vya akaunti, kuonyesha rekodi na kuhesabu salio kulingana na kazi za programu. Firebase inaweza kuchakata data ya kiufundi inayohitajika kwa huduma zake kulingana na mipangilio na sera zake.</p><h2>5. Kulinda data</h2><p>Tumia nenosiri imara, linda kifaa chako na usishiriki maelezo ya kuingia. Programu inaweza kutoa kufuli la PIN au alama ya kidole kulingana na mipangilio yako. Hakuna mfumo unaohakikisha usalama kamili; maelezo ya usimbaji fiche na kanuni za ufikiaji wa seva hayajathibitishwa kwa kujitegemea.</p><h2>6. Haki na chaguo zako</h2><p>Unaweza kurekebisha au kufuta rekodi ndani ya programu pale vipengele vinaporuhusu. Kuuliza kuhusu kufikia au kufuta data ya akaunti, wasiliana nasi kwa barua pepe inayohusishwa na akaunti. Pia kagua mipangilio au sera husika za Google/Firebase.</p><h2>7. Watoto na mabadiliko</h2><p>Programu inalenga kusimamia akaunti za maduka na wateja, si watoto. Tutasasisha ukurasa huu huduma au desturi za data zinazojulikana zikibadilika.</p><h2>8. Mawasiliano</h2><p class="privacy-contact">Maswali au maombi ya faragha: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  lg: `<p>Yalongoosebwa oluvannyuma: <time datetime="2026-11-23">23 Novemba 2026</time></p><p>Enkola eno ennyonnyola ebyama ebimanyiddwa ebya Dinar (Daftari y’Amabanja) n’omukutu gwa Hamoudi Mo Ibtikar. Ewa amawulire agaliwo; tekitegeeza nti app tekung’aanya data yonna.</p><div class="doc-note"><b>Ekikulu:</b> Ebikwata ku mpeereza wansi byesigamiziddwa ku mawulire agaliwo ku app. Enkozesa eyennyini eyinza okusinziira ku ntegeka ya version. Tetulina mawulire amakakasiddwa ku mpeereza y’okulanga mu app.</div><h2>1. Amawulire g’oyingiza</h2><p>Ebiwandiiko bya daftari biyinza okubaamu amannya ne nnamba za bakasitoma, ssente ezibanjibwa n’ezisasulwa, ennaku n’ebiteeso by’owandiika. Bitwale ng’amawulire ag’omuntu oba ag’obusuubuzi era oyingize ebyetaagisa byokka.</p><h2>2. Akawunti, okutereka n’okutabisa</h2><p>Okusinziira ku mawulire agaliwo, app ekozesa Firebase Authentication okuyingira ne Cloud Firestore okutereka data ya daftari ekwatagana n’akawunti y’omukozesa. N’olwekyo si kituufu okugamba nti data ya daftari eterekebwa ku kyuma kyokka oba tetumibwa ku seva ez’ebweru. Ensengeka ezimu nga PIN ziyinza okuterekebwa ku kyuma; eby’okukozesa encryption, okukuuma data n’backup tebikebereddwa mu ngeri eyetongodde.</p><h2>3. Empeereza z’abantu abalala n’okulanga</h2><p>Google/Firebase eyinza okukola ku data eyeetaagisa mu kuyingira, database n’okutabisa okusinziira ku ntegeka ya app n’enkola z’omuweereza. Tewali mawulire ga kwesigika gakulaga omuweereza w’okulanga oba SDK y’okulanga mu app; tetugamba nti data ey’okulanga etwalibwa. Singa eby’okulanga oba analytics eby’abantu abalala byongerwako, enkola eno erina okutegeeza omuweereza, data, ekigendererwa n’eby’okulondako by’omukozesa.</p><p>Omukutu guno tegukozesa identifiers z’okulanga eza app okulaga ebirango ku mukutu.</p><h2>4. Enkozesa y’amawulire</h2><p>Data ya daftari ekozesa okutambuza emirimu gy’akawunti, okulaga ebiwandiiko n’okubalirira ssente ezisigaddeyo. Firebase eyinza okukola ku data ey’ekikugu eyeetaagisa mu mpeereza zaayo okusinziira ku ntegeka n’enkola zaayo.</p><h2>5. Okukuuma data</h2><p>Kozesa password ey’amaanyi, kuuma ekyuma kyo era togabana bikwata ku kuyingira. App eyinza okubaamu PIN oba fingerprint okusinziira ku ntegeka yo. Tewali nkola ekakasa obukuumi obutaggwaawo, era eby’okukozesa encryption n’amateeka ga seva tebikebereddwa mu ngeri eyetongodde.</p><h2>6. Eddembe n’eby’okulondako</h2><p>Osobola okukyusa oba okusangula ebiwandiiko mu app ng’emirimu gyayo bwe gikukkiriza. Okubuuza ku kufuna oba okusangula data y’akawunti, tuwandiikire okuva ku email ekwatagana n’akawunti yo. Kebera n’ensengeka oba enkola za Google/Firebase ezikwatagana.</p><h2>7. Abaana n’enkyukakyuka</h2><p>App yakolebwa okulabirira akawunti z’amaduuka ne bakasitoma, si baana. Tujja kulongoosa omuko guno empeereza oba enkozesa ya data emanyiddwa bwe bikyuka.</p><h2>8. Okutuukirira</h2><p class="privacy-contact">Ebibuuzo oba okusaba ku byama: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  es: `<p>Última actualización: <time datetime="2026-11-23">23 de noviembre de 2026</time></p><p>Esta política describe las prácticas de privacidad conocidas de Dinar (Registro de deudas) y del sitio Hamoudi Mo Ibtikar. Resume la información disponible y no afirma que la aplicación no recopile ningún dato.</p><div class="doc-note"><b>Importante:</b> Los detalles se basan en la información disponible sobre la aplicación. Las prácticas pueden depender de la configuración de cada versión. No tenemos información confirmada sobre un servicio publicitario integrado en la aplicación.</div><h2>1. Información que introduces</h2><p>Los registros pueden incluir nombres y teléfonos de clientes, importes de deudas y pagos, fechas y notas que introduzcas. Trátalos como datos personales o comerciales e introduce solo lo necesario.</p><h2>2. Cuenta, almacenamiento y sincronización</h2><p>Según la información disponible, la aplicación utiliza Firebase Authentication para iniciar sesión y Cloud Firestore para almacenar datos del registro asociados a una cuenta. Por tanto, no sería correcto afirmar que los datos se guardan solo localmente o que nunca se envían a servidores externos. Algunos ajustes, como el PIN, pueden guardarse en el dispositivo; el cifrado, la conservación y las copias de seguridad no se han verificado de forma independiente.</p><h2>3. Servicios de terceros y publicidad</h2><p>Google/Firebase puede procesar datos necesarios para autenticación, base de datos y sincronización según la configuración y las políticas del proveedor. Actualmente no disponemos de información fiable que confirme un proveedor o SDK publicitario en la aplicación, por lo que no afirmamos que se recopilen datos publicitarios específicos. Si se añaden anuncios o analítica de terceros, esta política deberá identificar proveedor, datos, finalidad y opciones del usuario.</p><p>Este sitio no utiliza los identificadores publicitarios de la aplicación para mostrar anuncios en el sitio.</p><h2>4. Uso de la información</h2><p>Los datos del registro se usan para las funciones de cuenta, mostrar registros y calcular saldos según las funciones disponibles. Firebase puede procesar datos técnicos necesarios para sus servicios conforme a su configuración y políticas.</p><h2>5. Protección de datos</h2><p>Usa una contraseña segura, protege tu dispositivo y no compartas tus credenciales. La aplicación puede ofrecer bloqueo por PIN o huella según tu configuración. Ningún sistema garantiza seguridad absoluta y no se han verificado independientemente los detalles de cifrado ni las reglas de acceso al servidor.</p><h2>6. Tus derechos y opciones</h2><p>Puedes editar o eliminar registros en la aplicación cuando sus funciones lo permitan. Para consultar el acceso o eliminación de datos de cuenta, escríbenos desde el correo asociado a tu cuenta. También puedes revisar los ajustes o políticas pertinentes de Google/Firebase.</p><h2>7. Menores y cambios</h2><p>La aplicación está destinada a gestionar cuentas de tiendas y clientes, no a menores. Actualizaremos esta página cuando cambien los servicios o prácticas de datos conocidos.</p><h2>8. Contacto</h2><p class="privacy-contact">Consultas o solicitudes de privacidad: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`,
  pt: `<p>Última atualização: <time datetime="2026-11-23">23 de novembro de 2026</time></p><p>Esta política descreve as práticas de privacidade conhecidas do Dinar (Livro de Dívidas) e do site Hamoudi Mo Ibtikar. Resume as informações disponíveis e não afirma que o aplicativo não recolhe dados.</p><div class="doc-note"><b>Importante:</b> Os detalhes baseiam-se nas informações disponíveis sobre o aplicativo. As práticas podem depender da configuração da versão. Não temos informações confirmadas sobre um serviço de publicidade integrado no aplicativo.</div><h2>1. Informações introduzidas</h2><p>Os registos podem incluir nomes e telefones de clientes, valores de dívidas e pagamentos, datas e notas que introduzir. Trate-os como dados pessoais ou comerciais e introduza apenas o necessário.</p><h2>2. Conta, armazenamento e sincronização</h2><p>Segundo as informações disponíveis, o aplicativo usa Firebase Authentication para iniciar sessão e Cloud Firestore para armazenar dados do livro associados a uma conta. Portanto, não seria correto afirmar que os dados ficam apenas no dispositivo ou nunca são enviados a servidores externos. Algumas definições, como o PIN, podem ser guardadas no dispositivo; os detalhes de encriptação, retenção e cópias de segurança não foram verificados de forma independente.</p><h2>3. Serviços de terceiros e publicidade</h2><p>Google/Firebase pode processar dados necessários para autenticação, base de dados e sincronização, conforme a configuração e as políticas do fornecedor. Atualmente não temos informações fiáveis que confirmem um fornecedor ou SDK de publicidade no aplicativo; por isso, não afirmamos que dados publicitários específicos sejam recolhidos. Se forem adicionados anúncios ou análise de terceiros, esta política deverá identificar o fornecedor, dados, finalidade e opções do utilizador.</p><p>Este site não utiliza identificadores publicitários do aplicativo para apresentar anúncios no site.</p><h2>4. Utilização das informações</h2><p>Os dados do livro são usados nas funções da conta, para apresentar registos e calcular saldos, conforme as funções disponíveis. Firebase pode processar dados técnicos necessários aos seus serviços conforme a configuração e as políticas.</p><h2>5. Proteção de dados</h2><p>Use uma palavra-passe forte, proteja o dispositivo e não partilhe os dados de acesso. O aplicativo pode oferecer bloqueio por PIN ou impressão digital conforme as definições. Nenhum sistema garante segurança absoluta, e os detalhes da encriptação ou regras de acesso ao servidor não foram verificados de forma independente.</p><h2>6. Os seus direitos e opções</h2><p>Pode editar ou eliminar registos no aplicativo quando as funções permitirem. Para perguntar sobre acesso ou eliminação dos dados da conta, contacte-nos pelo e-mail associado à conta. Consulte também as definições ou políticas relevantes da Google/Firebase.</p><h2>7. Crianças e alterações</h2><p>O aplicativo destina-se à gestão de contas de lojas e clientes, não a crianças. Atualizaremos esta página se os serviços ou práticas de dados conhecidos mudarem.</p><h2>8. Contacto</h2><p class="privacy-contact">Dúvidas ou pedidos de privacidade: <a href="mailto:ht8592840@gmail.com">ht8592840@gmail.com</a> · WhatsApp: <a href="https://wa.me/256749961480">+256 749 961 480</a></p>`
};

const supportedLanguages = Object.keys(messages);
const languageSelect = document.getElementById('languageSelect');
let currentLanguage = 'ar';
let releaseData = null;
let updateStatusKey = 'update_ready';

function readPreference(key) {
  try {
    return localStorage.getItem(key);
  } catch (error) {
    console.warn(`Could not read saved preference "${key}".`, error);
    return null;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch (error) {
    console.warn(`Could not save preference "${key}".`, error);
  }
}

function detectLanguage() {
  const saved = readPreference('appLanguage');
  if (supportedLanguages.includes(saved)) return saved;
  const browserLanguage = (navigator.language || 'ar').toLowerCase();
  if (browserLanguage.startsWith('fr')) return 'fr';
  if (browserLanguage.startsWith('sw')) return 'sw';
  if (browserLanguage.startsWith('lg')) return 'lg';
  if (browserLanguage.startsWith('es')) return 'es';
  if (browserLanguage.startsWith('pt')) return 'pt';
  if (browserLanguage.startsWith('en')) return 'en';
  return 'ar';
}

function applyLanguage(language) {
  currentLanguage = supportedLanguages.includes(language) ? language : 'ar';
  const dictionary = messages[currentLanguage];
  document.documentElement.lang = currentLanguage;
  document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';
  if (languageSelect) languageSelect.value = currentLanguage;

  document.querySelectorAll('[data-i18n]').forEach((element) => {
    const key = element.dataset.i18n;
    if (Object.hasOwn(dictionary, key)) element.textContent = dictionary[key];
  });
  document.querySelectorAll('[data-i18n-content]').forEach((element) => {
    const key = element.dataset.i18nContent;
    if (Object.hasOwn(dictionary, key)) element.setAttribute('content', dictionary[key]);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach((element) => {
    const key = element.dataset.i18nPlaceholder;
    if (Object.hasOwn(dictionary, key)) element.setAttribute('placeholder', dictionary[key]);
  });
  document.querySelectorAll('a[href^="https://wa.me/"]').forEach((link) => {
    const whatsappUrl = new URL(link.href);
    if (whatsappUrl.searchParams.has('text')) {
      whatsappUrl.searchParams.delete('text');
      link.href = whatsappUrl.href;
    }
    if (link.classList.contains('button')) link.textContent = dictionary.whatsapp_us;
  });
  document.querySelectorAll('[data-version-name]').forEach((element) => {
    if (element.textContent.trim() === '' || !element.dataset.versionLoaded) element.textContent = '1.0.1';
  });
  const privacyBody = document.getElementById('privacyContent');
  if (privacyBody && privacyContent[currentLanguage]) privacyBody.innerHTML = privacyContent[currentLanguage];
  const statusElement = document.getElementById('updateStatus');
  if (statusElement) statusElement.textContent = messages[currentLanguage][updateStatusKey];
  if (releaseData) applyReleaseData(releaseData);
}

if (languageSelect) {
  languageSelect.addEventListener('change', () => {
    const selected = languageSelect.value;
    savePreference('appLanguage', selected);
    applyLanguage(selected);
  });
}

function initTheme() {
  const saved = readPreference('themeMode');
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const activeTheme = saved || (prefersDark ? 'dark' : 'light');
  document.body.classList.toggle('dark', activeTheme === 'dark');
  const toggle = document.querySelector('.theme-toggle');
  if (!toggle) return;
  const updateIcon = () => {
    const darkMode = document.body.classList.contains('dark');
    toggle.innerHTML = `<span class="theme-icon">${darkMode ? '☼' : '☾'}</span>`;
    toggle.setAttribute('aria-pressed', String(darkMode));
  };
  updateIcon();
  toggle.addEventListener('click', () => {
    const darkMode = !document.body.classList.contains('dark');
    document.body.classList.toggle('dark', darkMode);
    savePreference('themeMode', darkMode ? 'dark' : 'light');
    updateIcon();
  });
}

function applyReleaseData(data) {
  const versionName = typeof data.versionName === 'string' ? data.versionName : '';
  const buildDate = typeof data.buildDate === 'string' ? data.buildDate : '';
  if (versionName) {
    document.querySelectorAll('[data-version-name]').forEach((element) => {
      element.textContent = versionName;
      element.dataset.versionLoaded = 'true';
    });
  }
  if (buildDate) {
    document.querySelectorAll('[data-build-date]').forEach((element) => {
      element.textContent = buildDate;
    });
  }
  const notes = data.releaseNotes && typeof data.releaseNotes === 'object'
    ? data.releaseNotes[currentLanguage]
    : data.releaseNotes;
  const notesElement = document.getElementById('releaseNotes');
  if (notesElement && typeof notes === 'string' && notes.trim()) notesElement.textContent = notes;

  const downloadUrl = typeof data.downloadUrl === 'string' ? data.downloadUrl : '';
  const downloadRoot = document.body.dataset.downloadRoot || '';
  if (downloadUrl) {
    document.querySelectorAll('.download-link').forEach((link) => {
      link.href = new URL(`${downloadRoot}${downloadUrl}`, document.baseURI).href;
      link.setAttribute('download', 'Dinar.apk');
    });
  }
}

async function checkForUpdates() {
  const statusElement = document.getElementById('updateStatus');
  if (!statusElement) return;
  updateStatusKey = 'update_loading';
  statusElement.textContent = messages[currentLanguage][updateStatusKey];
  statusElement.className = 'status status-default';
  try {
    const versionUrl = document.body.dataset.versionUrl || 'version.json';
    const response = await fetch(`${new URL(versionUrl, document.baseURI).href}?_=${Date.now()}`, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Version file returned HTTP ${response.status}`);
    const data = await response.json();
    if (!data || typeof data !== 'object') throw new Error('Version file did not contain an object');
    releaseData = data;
    applyReleaseData(data);
    updateStatusKey = 'update_loaded';
    statusElement.textContent = messages[currentLanguage][updateStatusKey];
    statusElement.className = 'status status-success';
  } catch (error) {
    console.error('Unable to load version information.', error);
    updateStatusKey = 'update_error';
    statusElement.textContent = messages[currentLanguage][updateStatusKey];
    statusElement.className = 'status status-default';
  }
}

const yearElement = document.getElementById('year');
if (yearElement) yearElement.textContent = new Date().getFullYear();

const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const name = document.getElementById('name')?.value.trim();
    const email = document.getElementById('email')?.value.trim();
    const message = document.getElementById('message')?.value.trim();
    if (!name || !message) {
      contactForm.querySelector(':invalid')?.reportValidity();
      return;
    }
    const request = [
      'السلام عليكم، أريد الاستفسار عن خدمة برمجية.',
      `الاسم: ${name}`,
      email ? `البريد: ${email}` : '',
      `تفاصيل المشروع: ${message}`
    ].filter(Boolean).join('\n');
    window.open(`https://wa.me/256749961480?text=${encodeURIComponent(request)}`, '_blank', 'noopener,noreferrer');
  });
}

const updateButton = document.getElementById('checkUpdateBtn');
if (updateButton) updateButton.addEventListener('click', checkForUpdates);

applyLanguage(detectLanguage());
initTheme();
checkForUpdates();
