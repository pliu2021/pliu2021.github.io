const jluTV = 'http://tv.jlu.edu.cn';
const enactus = 'https://enactus.org/home-2/';
const bjmun = 'https://www.yuque.com/bjmun-public';

export const locales = {
  'zh-CN': {
    path: '', name: '刘鹏飞', localeName: '简体中文',
    title: '刘鹏飞 Pengfei Liu｜ADAS 自动驾驶项目主管与实车测试工程师',
    description: '刘鹏飞（Pengfei Liu），自动驾驶项目主管与实车测试工程师。曾参与宝马与雷诺的 ADAS 研发，负责 BMW–Momenta L2 辅助驾驶项目中一项行车功能的需求管理，协调开发与验证。',
    skip: '跳到正文', navLabel: '主导航', languageLabel: '网站语言',
    nav: ['首页', '工作经历', '教育背景', '驾驶资质', '联系方式'],
    menu: '菜单', mode: '感知模式', simulation: '车辆检测模拟',
    role: '自动驾驶项目主管 / 实车测试工程师',
    intro: '中法工程背景，参与宝马与雷诺 ADAS 研发。具备原型车路测与赛道驾驶经验。',
    workAction: '查看工作经历', contactAction: '联系方式',
    stats: [['25', '驾驶国家'], ['113+', '驾驶车型'], ['≈200,000', '累计里程 (km)']],
    experience: {
      title: '工作经历',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS 项目主管兼实车测试工程师', period: '2025.01 — 2026.11',
          place: '宝马集团北京研发中心',
          body: '由总部位于德国慕尼黑的工程咨询公司 ARRK 派驻宝马集团北京研发中心，负责辅助驾驶功能交付与中国市场实车验证。',
          points: [
            ['BMW–Momenta L2 级端到端辅助驾驶', '参与宝马新世代（Neue Klasse）辅助驾驶项目的完整开发周期。围绕端到端模型，负责一项行车功能的需求管理，协调开发、验证与缺陷修复，推动功能交付。'],
            ['宝马自研栈在华测试', '统筹中国区全部测试工作，覆盖 2027–2030 年部分 BMW M 和劳斯莱斯车型。组织并执行冬测、夏测和耐久路试，负责数据合规、数据分析和缺陷管理，验证功能是否符合宝马标准与中国法规。项目团队直接向宝马中国副总裁汇报。'],
            ['需求规格', '担任需求规格团队主管，主持编写测试设计规格和测试用例规格。'],
            ['团队管理', '负责宝马中国驾驶体验部门 20 名第三方人员的资源调配、任务分配与日常管理。'],
            ['驾驶与高压作业资质', '取得宝马内部驾驶资质（B0/B1、E0/E1）及电动车高压作业资质（ELF / HV-1）。']
          ]
        },
        {
          company: 'Renault', role: 'ADAS 研发实习生', period: '2024.04 — 2024.09',
          place: '法国 · 巴黎',
          body: '在雷诺巴黎研发总部实习 6 个月，优化摄像头与激光雷达的信号处理及融合算法，开展实车路测并与供应商协作标定参数。开发工具提升研发效率，为全球研发团队编写操作手册。工作语言为法语和英语。'
        },
        {
          company: 'Orange', role: '课程设计 · 云托管市场咨询', period: '2023.09 — 2024.03',
          place: '法国 · 海外领地 · 远程',
          body: '主导留尼汪和马约特的云托管市场调研，基于可用率和性能数据对标当地服务商，比较基础设施方案及服务等级协议（SLA）。向 Orange 提交咨询报告，提出区域市场策略建议。工作语言为法语。'
        },
        {
          company: '北京奔驰', role: '数字化实习生', period: '2023.06 — 2023.08',
          place: '北京奔驰发动机工厂',
          body: '主导工厂内部创新项目，负责定制化快速响应工具的全栈开发。通过 SQL 整合分散的生产数据，提升生产效率与准确性，支持工厂向工业 4.0 转型。'
        }
      ]
    },
    education: {
      title: '教育背景',
      schools: [
        {
          name: '南特中央理工大学', place: '法国 · 南特',
          programs: [
            {
              degree: '通用工程师文凭', date: '2022.09 — 2024.12',
              tracks: [
                ['动力系统专业', '学习内燃机、氢燃料汽车、纯电动汽车、混合动力汽车与零排放汽车技术，涵盖电池、电机及热管理。研究飞机、船舶和火箭的推进系统，课程包括航空航天发动机、涡轮与喷管、流体力学模拟及机器学习。'],
                ['国际商务专业', '创业、企业管理、市场营销、金融、法律、商务谈判与销售。']
              ]
            },
            { degree: '基础硕士（预科）', date: '2021.09 — 2022.06', detail: '编程、大数据、数据库、建筑结构设计、工业建模与商科基础。' }
          ],
          projectsTitle: '在校项目',
          projects: [
            ['bus', '氢燃料电池公交', '评估 18 米铰接式公交车的燃料全生命周期（WTW）碳排放。'],
            ['truck', '合成燃料重卡', '分析混动重卡使用 e-fuel 在鹿特丹至马赛线路上的运输成本和碳排放。'],
            ['car', '标致 208 动力性能', '使用 GT-Suite 和 Simcenter Amesim 模拟并优化车辆动力性能。']
          ]
        },
        {
          name: '吉林大学', place: '中国 · 长春',
          programs: [{
            degree: '工学学士', date: '2018.09 — 2022.06',
            detail: '赴法国交换学习一年。',
            activities: [
              '担任班长',
              ['担任', { label: '吉林大学电视台', href: jluTV }, '记者团团长'],
              ['参与', { label: '创行（Enactus）', href: enactus }, '项目，初步接触创业与商业运营'],
              '制作并公开放映两部艺术短片'
            ]
          }]
        }
      ],
      earlier: {
        title: '早期教育',
        schools: [
          ['高中', '中国人民大学附属中学', ['担任', { label: '北京市高中生模拟联合国协会', href: bjmun }, '组委成员、技术总监。']],
          ['初中', '北京航空航天大学附属中学'],
          ['小学', '北京航空航天大学附属小学']
        ]
      }
    },
    qualifications: {
      title: '驾驶资质与语言',
      drivingTitle: '驾驶与实车测试',
      driving: [
        '中国 C1D 驾照，拥有多国道路、原型车及赛道驾驶经历。',
        '宝马内部驾驶资质 B0/B1、E0/E1。驾驶训练经历包括紧急避险、金卡纳、漂移及赛道驾驶。',
        '电动车高压作业资质（ELF / HV-1）。',
        '曾获宝马集团研发中心内部卡丁车赛冠军。'
      ],
      languagesTitle: '工作语言',
      languages: [['中文', '母语'], ['英语', '高级，工作语言'], ['法语', 'B2']]
    },
    contact: {
      title: '联系方式', body: '欢迎通过邮件或微信洽谈辅助驾驶研发、实车测试及项目管理相关岗位与合作机会。', email: '发送邮件', resume: '查看简历',
      address: '邮箱地址', copy: '复制邮箱', copied: '已复制', manual: '请手动复制', openMail: '打开邮件应用', close: '关闭'
    },
    back: '回到顶部'
  },
  en: {
    path: 'en', name: 'Pengfei Liu', localeName: 'English',
    title: 'Pengfei Liu | ADAS Project Lead & Vehicle Test Engineer',
    description: 'Pengfei Liu is an ADAS project lead and vehicle test engineer with experience at BMW and Renault, including work on BMW–Momenta Level 2 driver assistance.',
    skip: 'Skip to content', navLabel: 'Main navigation', languageLabel: 'Site language',
    nav: ['Home', 'Experience', 'Education', 'Driving', 'Contact'],
    menu: 'Menu', mode: 'Perception mode', simulation: 'Vehicle detection demo',
    role: 'ADAS Project Lead / Vehicle Test Engineer',
    intro: 'Engineering training in China and France. ADAS R&D at BMW and Renault, prototype road testing and track driving.',
    workAction: 'View experience', contactAction: 'Get in touch',
    stats: [['25', 'countries driven in'], ['113+', 'models driven'], ['≈200,000', 'kilometers driven']],
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS Project Lead & Vehicle Test Engineer', period: 'Jan 2025 — Nov 2026',
          place: 'Beijing · BMW Group R&D Center',
          body: 'Seconded by Munich-based engineering consultancy ARRK to BMW Group’s Beijing R&D center to lead ADAS feature delivery and vehicle validation in China.',
          points: [
            ['BMW–Momenta Level 2 driver assistance', 'Worked across the full development cycle of the L2 system for BMW’s Neue Klasse, built on an end-to-end model. Managed requirements for one driving feature and coordinated development, validation and issue resolution through delivery.'],
            ['China testing for BMW’s in-house ADAS stack', 'Led all testing in China, including validation for selected 2027–2030 BMW M and Rolls-Royce models. Planned and ran winter, summer and endurance road tests. Managed data compliance, analysis and defect resolution against BMW standards and Chinese regulations. The project team reported directly to a BMW China vice president.'],
            ['Requirements specification', 'Led the requirements team in writing test design specifications and test case specifications.'],
            ['Team management', 'Managed 20 contractors in BMW China’s Driving Experience department, allocating staff across projects and overseeing daily work.'],
            ['BMW qualifications', 'Earned BMW test driver qualifications (B0/B1 and E0/E1) and high-voltage work qualifications (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'ADAS R&D Intern', period: 'Apr 2024 — Sep 2024',
          place: 'Paris, France',
          body: 'During a six-month internship at Renault’s Paris R&D headquarters, improved camera and lidar signal processing and sensor fusion algorithms. Ran road tests, calibrated parameters with suppliers, built tools to streamline development and wrote manuals for global R&D teams. Worked in French and English.'
        },
        {
          company: 'Orange', role: 'Cloud Hosting Consulting Project · Coursework', period: 'Sep 2023 — Mar 2024',
          place: 'France · Overseas territories · Remote',
          body: 'Led a market study of cloud hosting in Réunion and Mayotte. Benchmarked providers on uptime and performance, compared infrastructure options and service-level agreements (SLAs), and delivered a report with strategic recommendations for Orange. Worked in French.'
        },
        {
          company: 'Beijing Benz', role: 'Digitalization Intern', period: 'Jun 2023 — Aug 2023',
          place: 'Beijing Benz Engine Plant',
          body: 'Led an internal innovation project and developed a custom SQL-based rapid response tool across the full stack. Connected previously separate production data sources to improve efficiency and accuracy as part of the plant’s Industry 4.0 initiative.'
        }
      ]
    },
    education: {
      title: 'Education',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, France',
          programs: [
            {
              degree: 'Diplôme d’ingénieur in General Engineering', date: 'Sep 2022 — Dec 2024',
              tracks: [
                ['Propulsion systems', 'Studied internal combustion engines, hydrogen, battery electric and hybrid vehicles, and zero-emission technologies. Covered batteries, electric motors and thermal management, as well as aircraft, ship and rocket propulsion. Additional coursework included aerospace engines, turbines and nozzles, computational fluid dynamics and machine learning.'],
                ['International business', 'Entrepreneurship, management, marketing, finance, law, negotiation and sales.']
              ]
            },
            { degree: 'Master’s Preparatory Year', date: 'Sep 2021 — Jun 2022', detail: 'Programming, big data, databases, structural design of buildings, industrial modeling and business fundamentals.' }
          ],
          projectsTitle: 'Academic projects',
          projects: [
            ['bus', 'Hydrogen fuel-cell bus', 'Assessed well-to-wheel carbon emissions for an 18-meter articulated city bus.'],
            ['truck', 'E-fuel hybrid truck', 'Analyzed freight costs and carbon emissions for a hybrid heavy truck using e-fuel between Rotterdam and Marseille.'],
            ['car', 'Peugeot 208 powertrain', 'Simulated and optimized vehicle performance using GT-Suite and Simcenter Amesim.']
          ]
        },
        {
          name: 'Jilin University', place: 'Changchun, China',
          programs: [{
            degree: 'Bachelor of Engineering', date: 'Sep 2018 — Jun 2022',
            detail: 'Completed a one-year exchange in France.',
            activities: [
              'Served as class representative',
              ['Led the reporting team at ', { label: 'Jilin University TV', href: jluTV }],
              ['Gained initial experience in entrepreneurship and business operations through ', { label: 'Enactus', href: enactus }, ' projects'],
              'Produced and publicly screened two short art films'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Driving & languages',
      drivingTitle: 'Driving and vehicle testing',
      driving: [
        'Chinese C1D license, with road, prototype and track driving experience across multiple countries.',
        'BMW internal driving qualifications B0/B1 and E0/E1. Training experience includes emergency maneuvers, gymkhana, drifting and track driving.',
        'High-voltage work qualifications for electric vehicles (ELF / HV-1).',
        'Won an internal karting race at the BMW Group R&D center.'
      ],
      languagesTitle: 'Languages',
      languages: [['Mandarin Chinese', 'Native'], ['English', 'Advanced, working language'], ['French', 'B2']]
    },
    contact: {
      title: 'Get in touch', body: 'For job opportunities or collaborations in ADAS development, vehicle testing or project management, please get in touch by email.', email: 'Send email', resume: 'View CV',
      address: 'Email address', copy: 'Copy address', copied: 'Copied', manual: 'Copy manually', openMail: 'Open email app', close: 'Close'
    },
    back: 'Back to top'
  },
  fr: {
    path: 'fr', name: 'Pengfei Liu', localeName: 'Français',
    title: 'Pengfei Liu | Chef de projet ADAS et ingénieur d’essais automobiles',
    description: 'Pengfei Liu, chef de projet ADAS et ingénieur d’essais, a travaillé chez BMW et Renault, notamment sur l’aide à la conduite de niveau 2 de BMW et Momenta.',
    skip: 'Aller au contenu', navLabel: 'Navigation principale', languageLabel: 'Langue du site',
    nav: ['Accueil', 'Expérience', 'Formation', 'Conduite', 'Contact'],
    menu: 'Menu', mode: 'Mode perception', simulation: 'Simulation de détection',
    role: 'Chef de projet ADAS / Ingénieur essais véhicule',
    intro: 'Formation en Chine et en France. R&D ADAS chez BMW et Renault, essais de prototypes sur route et conduite sur circuit.',
    workAction: 'Voir le parcours', contactAction: 'Contact',
    stats: [['25', 'pays parcourus'], ['113+', 'modèles conduits'], ['≈200 000', 'kilomètres parcourus']],
    experience: {
      title: 'Expérience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Chef de projet ADAS et ingénieur essais véhicule', period: 'Janv. 2025 — nov. 2026',
          place: 'Pékin · Centre R&D de BMW Group',
          body: 'Mission pour ARRK, société de conseil en ingénierie basée à Munich, au centre R&D de BMW Group à Pékin. Pilotage de la livraison de fonctions ADAS et des essais sur véhicule en Chine.',
          points: [
            ['Aide à la conduite BMW–Momenta', 'Participation à tout le cycle de développement du système de niveau 2 (L2) fondé sur un modèle de bout en bout pour la Neue Klasse de BMW. Pour une fonction de conduite, gestion des exigences et coordination du développement, de la validation et de la résolution des anomalies jusqu’à la livraison.'],
            ['Essais en Chine du système ADAS développé par BMW', 'Pilotage de l’ensemble des essais en Chine, notamment pour certains modèles BMW M et Rolls-Royce de 2027 à 2030. Organisation et réalisation des essais routiers d’hiver, d’été et d’endurance. Contrôle de la conformité des données, analyse des résultats et suivi des anomalies au regard des normes BMW et de la réglementation chinoise. L’équipe projet rendait directement compte à un vice-président de BMW Chine.'],
            ['Spécification des exigences', 'Direction de l’équipe chargée des exigences et supervision de la rédaction des spécifications de conception des tests et des cas de test.'],
            ['Encadrement de l’équipe', 'Répartition des missions et encadrement quotidien de 20 prestataires du département Expérience de conduite de BMW Chine.'],
            ['Qualifications BMW', 'Qualifications internes de conduite (B0/B1 et E0/E1) et de travail en haute tension (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'Stagiaire R&D ADAS', period: 'Avr. 2024 — sept. 2024',
          place: 'Guyancourt, France',
          body: 'Stage de six mois en français et en anglais au centre R&D de Renault. Optimisation des algorithmes de traitement et de fusion des signaux caméra et lidar, essais routiers et calibrage avec les fournisseurs. Développement d’outils et rédaction de guides pour les équipes R&D du monde entier.'
        },
        {
          company: 'Orange', role: 'Projet académique de conseil en hébergement cloud', period: 'Sept. 2023 — mars 2024',
          place: 'France · Outre-mer · À distance',
          body: 'Pilotage d’une étude du marché de l’hébergement cloud à La Réunion et à Mayotte. Comparaison des taux de disponibilité, des performances, des infrastructures et des accords de niveau de service (SLA). Remise à Orange d’un rapport de recommandations stratégiques. Projet mené en français.'
        },
        {
          company: 'Beijing Benz', role: 'Stagiaire en transformation numérique', period: 'Juin 2023 — août 2023',
          place: 'Usine de moteurs de Beijing Benz',
          body: 'Pilotage d’un projet d’innovation interne et développement full stack d’un outil de réponse rapide sur mesure basé sur SQL. L’intégration de données de production jusque-là dispersées a amélioré l’efficacité et la précision des opérations dans le cadre de la transition vers l’industrie 4.0.'
        }
      ]
    },
    education: {
      title: 'Formation',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, France',
          programs: [
            {
              degree: 'Diplôme d’ingénieur généraliste', date: 'Sept. 2022 — déc. 2024',
              tracks: [
                ['Systèmes de propulsion', 'Moteurs à combustion interne, véhicules à hydrogène, électriques à batterie et hybrides, technologies zéro émission. Batteries, moteurs électriques et gestion thermique. Propulsion des avions, des navires et des fusées, moteurs aéronautiques et spatiaux, turbines et tuyères. Simulation numérique en mécanique des fluides et apprentissage automatique.'],
                ['Commerce international', 'Entrepreneuriat, gestion, marketing, finance, droit, négociation commerciale et vente.']
              ]
            },
            { degree: 'Année préparatoire au master', date: 'Sept. 2021 — juin 2022', detail: 'Programmation, données massives, bases de données, conception des structures de bâtiment, modélisation industrielle et bases de la gestion.' }
          ],
          projectsTitle: 'Projets universitaires',
          projects: [
            ['bus', 'Bus à pile à combustible', 'Évaluation des émissions de carbone du puits à la roue pour un bus urbain articulé de 18 mètres.'],
            ['truck', 'Poids lourd hybride à e-fuel', 'Analyse des coûts de transport et des émissions de carbone d’un poids lourd hybride roulant à l’e-fuel entre Rotterdam et Marseille.'],
            ['car', 'Groupe motopropulseur de la Peugeot 208', 'Simulation et optimisation des performances avec GT-Suite et Simcenter Amesim.']
          ]
        },
        {
          name: 'Université de Jilin', place: 'Changchun, Chine',
          programs: [{
            degree: 'Bachelor en ingénierie', date: 'Sept. 2018 — juin 2022',
            detail: 'Un an d’échange universitaire en France.',
            activities: [
              'Délégué de classe',
              ['Responsable de l’équipe de reporters de la ', { label: 'télévision de l’Université de Jilin', href: jluTV }],
              ['Initiation à l’entrepreneuriat et à la gestion opérationnelle à travers les projets d’', { label: 'Enactus', href: enactus }],
              'Réalisation et projection publique de deux courts métrages artistiques'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Conduite et langues',
      drivingTitle: 'Conduite et essais sur véhicule',
      driving: [
        'Permis chinois C1D. Expérience sur route, sur piste et au volant de prototypes dans plusieurs pays.',
        [
          'Échange possible contre un permis français de ',
          { label: 'catégories B et A2', href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1460' },
          ' dès l’établissement de la résidence normale en France, sous réserve des conditions de l’',
          { label: 'accord franco-chinois', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFSCTA000043944879' }, '.'
        ],
        'Qualifications internes BMW B0/B1 et E0/E1. Entraînement aux manœuvres d’urgence, au gymkhana, au drift et à la conduite sur circuit.',
        'Qualification pour les travaux en haute tension sur véhicules électriques (ELF / HV-1).',
        'Victoire à une course interne de karting du centre R&D de BMW Group.'
      ],
      languagesTitle: 'Langues',
      languages: [['Mandarin', 'Langue maternelle'], ['Anglais', 'Avancé, langue de travail'], ['Français', 'B2']]
    },
    contact: {
      title: 'Contact', body: 'Pour toute offre d’emploi ou proposition de collaboration en développement ADAS, essais sur véhicule ou gestion de projet, privilégiez le courriel.', email: 'Envoyer un e-mail', resume: 'Voir le CV',
      address: 'Adresse e-mail', copy: 'Copier l’adresse', copied: 'Adresse copiée', manual: 'Copier manuellement', openMail: 'Ouvrir la messagerie', close: 'Fermer'
    },
    back: 'Retour en haut'
  },
  ja: {
    path: 'ja', name: 'Pengfei Liu', localeName: '日本語',
    title: 'Pengfei Liu｜ADASプロジェクトリーダー・車両試験エンジニア',
    description: 'ADASプロジェクトリーダー兼車両試験エンジニアのPengfei Liu。BMWとルノーで運転支援システムの開発に携わり、BMWとMomentaのレベル2運転支援プロジェクトで機能の要件管理と検証の調整を担当。',
    skip: '本文へ', navLabel: 'メインナビゲーション', languageLabel: '表示言語',
    nav: ['ホーム', '職歴', '学歴', '運転経験', 'お問い合わせ'],
    menu: 'メニュー', mode: '認識モード', simulation: '車両検出デモ',
    role: 'ADASプロジェクトリーダー / 車両試験エンジニア',
    intro: '中国とフランスで工学を学び、BMWとルノーでADASの研究開発に従事。試作車の公道試験やサーキット走行を経験。',
    workAction: '職歴を見る', contactAction: 'お問い合わせ',
    stats: [['25', '運転した国の数'], ['113+', '運転した車種数'], ['≈200,000', '総走行距離（km）']],
    experience: {
      title: '職歴',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADASプロジェクトリーダー兼車両試験エンジニア', period: '2025年1月 — 2026年11月',
          place: '北京 · BMWグループ研究開発センター',
          body: 'ミュンヘンに本社を置く技術コンサルティング会社ARRKからBMWグループの北京研究開発センターに出向。中国でのADAS機能の開発・納入と実車検証を統括。',
          points: [
            ['BMWとMomentaのレベル2運転支援システム', 'BMWのノイエ・クラッセ向けに、エンドツーエンドモデルを採用したL2システムの開発全工程に参加。運転支援機能の一つで要件管理を担当し、納入まで開発・検証・不具合対応を調整。'],
            ['BMW自社開発ADASの中国国内試験', '2027～2030年モデルのBMW Mとロールス・ロイスの一部車種の検証を含め、中国での全試験を統括。冬季・夏季の公道試験と耐久走行試験を計画・実施し、BMWの社内基準と中国の法規に沿ってデータ管理の適合性確認、分析、不具合対応を指揮。プロジェクトチームはBMW中国の副総裁に直接報告。'],
            ['要件の仕様化', '要件チームを率いてテスト設計仕様書とテストケース仕様書を作成。'],
            ['チーム運営', 'BMW中国のDriving Experience部門で外部スタッフ20名を管理し、各プロジェクトへの人員配置と日常業務の監督を担当。'],
            ['BMW社内資格', '試験ドライバー資格（B0/B1、E0/E1）と高電圧作業資格（ELF / HV-1）を取得。']
          ]
        },
        {
          company: 'Renault', role: 'ADAS研究開発インターン', period: '2024年4月 — 2024年9月',
          place: 'フランス・パリ',
          body: 'ルノーのパリ研究開発本部で6か月間、カメラとLiDARの信号処理およびセンサーフュージョンのアルゴリズムを改良。公道試験、サプライヤーとのパラメーター調整、開発効率化ツールの作成、世界各地の研究開発チーム向けマニュアルの執筆を担当。業務ではフランス語と英語を使用。'
        },
        {
          company: 'Orange', role: 'クラウドホスティングのコンサルティングプロジェクト（授業課題）', period: '2023年9月 — 2024年3月',
          place: 'フランス海外領土 · リモート',
          body: 'レユニオン島とマヨット島のクラウドホスティング市場調査を主導。各社の稼働率と性能を評価し、インフラ構成案とサービスレベル契約（SLA）を比較。戦略提言をまとめた報告書をOrangeに提出。業務言語はフランス語。'
        },
        {
          company: 'Beijing Benz', role: 'デジタル化推進インターン', period: '2023年6月 — 2023年8月',
          place: '北京ベンツ エンジン工場',
          body: '社内の技術革新プロジェクトを率い、SQLを用いた独自の迅速対応ツールをフロントエンドからバックエンドまで開発。工場のインダストリー4.0施策の一環として、分散していた生産データを連携させ、業務効率と精度を向上。'
        }
      ]
    },
    education: {
      title: '学歴',
      schools: [
        {
          name: 'Centrale Nantes', place: 'フランス・ナント',
          programs: [
            {
              degree: 'フランス国家認定技師号（総合工学）', date: '2022年9月 — 2024年12月',
              tracks: [
                ['推進システム', '内燃機関、水素自動車、電気自動車、ハイブリッド車、ゼロエミッション技術を専攻。バッテリー、電動モーター、熱管理のほか、航空機・船舶・ロケットの推進技術を学習。航空宇宙エンジン、タービンとノズル、数値流体力学、機械学習も履修。'],
                ['国際ビジネス', '起業、経営、マーケティング、財務、法律、交渉、営業を履修。']
              ]
            },
            { degree: '修士課程準備コース', date: '2021年9月 — 2022年6月', detail: 'プログラミング、ビッグデータ、データベース、建築構造設計、産業モデリング、ビジネスの基礎を履修。' }
          ],
          projectsTitle: '在学中のプロジェクト',
          projects: [
            ['bus', '水素燃料電池バス', '全長18mの連節路線バスについて、燃料の製造から走行までのCO₂排出量を評価。'],
            ['truck', '合成燃料ハイブリッドトラック', 'ロッテルダムとマルセイユ間で合成燃料を使用する大型ハイブリッドトラックの輸送費とCO₂排出量を分析。'],
            ['car', 'プジョー208のパワートレイン', 'GT-SuiteとSimcenter Amesimを用いて車両性能をシミュレーションし、最適化。']
          ]
        },
        {
          name: '吉林大学', place: '中国・長春',
          programs: [{
            degree: '工学学士', date: '2018年9月 — 2022年6月',
            detail: 'フランスに1年間交換留学。',
            activities: [
              'クラス代表を務める',
              [{ label: '吉林大学テレビ局', href: jluTV }, 'で取材チームを率いる'],
              [{ label: 'Enactus', href: enactus }, 'のプロジェクトで起業と事業運営を初めて経験'],
              '短編アート映画2作品を制作し、一般公開'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: '運転経験と言語',
      drivingTitle: '運転・車両試験',
      driving: [
        '中国のC1D運転免許を保有。複数の国で公道走行、試作車の運転、サーキット走行を経験。',
        'BMW社内運転資格B0/B1、E0/E1を保有。緊急回避、ジムカーナ、ドリフト、サーキット走行の訓練を受講。',
        '電気自動車の高電圧作業資格（ELF / HV-1）を保有。',
        'BMWグループ研究開発センターの社内カートレースで優勝。'
      ],
      languagesTitle: '言語',
      languages: [['中国語（普通話）', '母語'], ['英語', '上級・業務で使用'], ['フランス語', 'B2']]
    },
    contact: {
      title: 'お問い合わせ', body: 'ADAS開発、車両試験、プロジェクト管理に関する採用や協業のご相談は、メールでご連絡ください。', email: 'メールを送る', resume: '履歴書を見る',
      address: 'メールアドレス', copy: 'アドレスをコピー', copied: 'コピーしました', manual: '手動でコピー', openMail: 'メールアプリを開く', close: '閉じる'
    },
    back: 'ページ上部へ'
  },
  de: {
    path: 'de', name: 'Pengfei Liu', localeName: 'Deutsch',
    title: 'Pengfei Liu – ADAS-Projektleiter und Versuchsingenieur',
    description: 'Pengfei Liu, ADAS-Projektleiter und Versuchsingenieur, war bei BMW und Renault tätig und arbeitete an der Level-2-Fahrerassistenz von BMW und Momenta mit.',
    skip: 'Zum Inhalt', navLabel: 'Hauptnavigation', languageLabel: 'Sprache der Website',
    nav: ['Start', 'Beruf', 'Studium', 'Fahrpraxis', 'Kontakt'],
    menu: 'Menü', mode: 'Sensormodus', simulation: 'Demo zur Fahrzeugerkennung',
    role: 'ADAS-Projektleiter / Versuchsingenieur für Fahrzeuge',
    intro: 'Ingenieurstudium in China und Frankreich. ADAS-Forschung und -Entwicklung bei BMW und Renault, Straßenerprobung von Prototypen und Fahrpraxis auf Rennstrecken.',
    workAction: 'Berufserfahrung', contactAction: 'Kontakt',
    stats: [['25', 'Länder am Steuer'], ['113+', 'gefahrene Modelle'], ['≈200.000', 'gefahrene Kilometer']],
    experience: {
      title: 'Berufspraxis',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS-Projektleiter und Versuchsingenieur für Fahrzeuge', period: 'Jan. 2025 — Nov. 2026',
          place: 'Peking · Forschungs- und Entwicklungszentrum der BMW Group',
          body: 'Vom Münchner Ingenieurdienstleister ARRK an das Pekinger Entwicklungszentrum der BMW Group entsandt. Dort verantwortete ich die Umsetzung und Auslieferung von ADAS-Funktionen sowie die Fahrzeugvalidierung in China.',
          points: [
            ['Level-2-Fahrerassistenz von BMW und Momenta', 'Ich begleitete den gesamten Entwicklungszyklus des L2-Systems für die Neue Klasse von BMW auf Basis eines End-to-End-Modells. Für eine Fahrfunktion verantwortete ich das Anforderungsmanagement und koordinierte Entwicklung, Validierung und Fehlerbehebung bis zur Auslieferung.'],
            ['Erprobung des BMW-eigenen ADAS-Systems in China', 'Ich leitete sämtliche Tests in China, darunter die Validierung ausgewählter Modelle von BMW M und Rolls-Royce der Modelljahre 2027 bis 2030. Ich plante und leitete Winter-, Sommer- und Dauerlauferprobungen auf der Straße und verantwortete Datenkonformität, Analyse und Fehlerbehebung nach BMW-Standards und chinesischen Vorschriften. Das Projektteam berichtete direkt an einen Vizepräsidenten von BMW China.'],
            ['Anforderungsspezifikation', 'Ich leitete das Anforderungsteam bei der Erstellung von Testdesign- und Testfallspezifikationen.'],
            ['Teamleitung', 'In der Abteilung Driving Experience von BMW China führte ich 20 externe Mitarbeitende, plante ihren Einsatz in den Projekten und betreute das Tagesgeschäft.'],
            ['BMW-Qualifikationen', 'Ich erwarb die BMW-Fahrerqualifikationen für die Erprobung (B0/B1 und E0/E1) sowie die Qualifikationen für Hochvoltarbeiten (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'Praktikum in der ADAS-Forschung und -Entwicklung', period: 'Apr. 2024 — Sept. 2024',
          place: 'Paris, Frankreich',
          body: 'Während meines sechsmonatigen Praktikums in der Pariser Forschungs- und Entwicklungszentrale von Renault verbesserte ich die Verarbeitung von Kamera- und Lidarsignalen sowie Algorithmen zur Sensorfusion. Ich führte Straßenversuche durch, stimmte Parameter mit Zulieferern ab, entwickelte Werkzeuge für effizientere Abläufe und schrieb Handbücher für die weltweiten Entwicklungsteams. Arbeitssprachen waren Französisch und Englisch.'
        },
        {
          company: 'Orange', role: 'Beratungsprojekt zum Cloud-Hosting · Studienprojekt', period: 'Sept. 2023 — März 2024',
          place: 'Französische Überseegebiete · Remote',
          body: 'Ich leitete eine Marktstudie zum Cloud-Hosting auf La Réunion und Mayotte. Ich verglich Verfügbarkeit und Leistung der Anbieter, bewertete Infrastrukturoptionen und Service-Level-Agreements (SLAs) und legte Orange einen Bericht mit strategischen Empfehlungen vor. Arbeitssprache war Französisch.'
        },
        {
          company: 'Beijing Benz', role: 'Praktikum im Bereich Digitalisierung', period: 'Juni 2023 — Aug. 2023',
          place: 'Motorenwerk von Beijing Benz',
          body: 'Ich leitete ein internes Innovationsprojekt und entwickelte eine maßgeschneiderte SQL-Anwendung für schnelle Reaktionen im Betrieb, vom Backend bis zum Frontend. Im Rahmen der Industrie-4.0-Initiative des Werks verknüpfte ich zuvor getrennte Produktionsdatenquellen und verbesserte so Effizienz und Genauigkeit.'
        }
      ]
    },
    education: {
      title: 'Studium',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, Frankreich',
          programs: [
            {
              degree: 'Diplôme d’ingénieur im allgemeinen Ingenieurwesen', date: 'Sept. 2022 — Dez. 2024',
              tracks: [
                ['Antriebssysteme', 'Schwerpunkte waren Verbrennungsmotoren, Wasserstoff-, Batterie- und Hybridfahrzeuge sowie emissionsfreie Technologien. Das Studium umfasste Batterien, Elektromotoren und Thermomanagement sowie Flugzeug-, Schiffs- und Raketenantriebe. Weitere Fächer waren Luft- und Raumfahrttriebwerke, Turbinen und Düsen, numerische Strömungsmechanik und maschinelles Lernen.'],
                ['Internationale Betriebswirtschaft', 'Unternehmensgründung, Management, Marketing, Finanzen, Recht, Verhandlungsführung und Vertrieb.']
              ]
            },
            { degree: 'Vorbereitungsjahr für das Masterstudium', date: 'Sept. 2021 — Juni 2022', detail: 'Programmierung, Big Data, Datenbanken, Tragwerksplanung im Hochbau, industrielle Modellierung und betriebswirtschaftliche Grundlagen.' }
          ],
          projectsTitle: 'Studienprojekte',
          projects: [
            ['bus', 'Wasserstoffbus mit Brennstoffzelle', 'Ich bilanzierte die CO₂-Emissionen eines 18 Meter langen Stadtgelenkbusses von der Energiebereitstellung bis zum Fahrbetrieb.'],
            ['truck', 'Hybrid-Lkw mit E-Fuels', 'Ich analysierte Transportkosten und CO₂-Emissionen eines schweren Hybrid-Lkw mit synthetischem Kraftstoff auf der Strecke Rotterdam–Marseille.'],
            ['car', 'Antriebsstrang des Peugeot 208', 'Ich simulierte und optimierte die Fahrleistungen mit GT-Suite und Simcenter Amesim.']
          ]
        },
        {
          name: 'Jilin-Universität', place: 'Changchun, China',
          programs: [{
            degree: 'Bachelor of Engineering', date: 'Sept. 2018 — Juni 2022',
            detail: 'Einjähriger Studienaufenthalt in Frankreich im Rahmen eines Austauschprogramms.',
            activities: [
              'Klassensprecher',
              ['Leitung des Reporterteams bei ', { label: 'Jilin University TV', href: jluTV }],
              ['Erste Erfahrungen in Unternehmensgründung und Betriebsführung durch Projekte von ', { label: 'Enactus', href: enactus }],
              'Produktion und öffentliche Vorführung zweier künstlerischer Kurzfilme'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Fahrpraxis und Sprachen',
      drivingTitle: 'Fahrpraxis und Fahrzeugerprobung',
      driving: [
        'Chinesischer Führerschein der Klasse C1D, Fahrpraxis auf öffentlichen Straßen, mit Prototypen und auf Rennstrecken in mehreren Ländern.',
        'BMW-interne Fahrerqualifikationen B0/B1 und E0/E1. Training in Notmanövern, Gymkhana, Driften und Fahren auf Rennstrecken.',
        'Qualifikationen für Hochvoltarbeiten an Elektrofahrzeugen (ELF / HV-1).',
        'Sieger eines internen Kartrennens im Forschungs- und Entwicklungszentrum der BMW Group.'
      ],
      languagesTitle: 'Sprachen',
      languages: [['Mandarin', 'Muttersprache'], ['Englisch', 'Fortgeschritten, Arbeitssprache'], ['Französisch', 'B2']]
    },
    contact: {
      title: 'Kontakt', body: 'Für Stellenangebote oder eine Zusammenarbeit in der ADAS-Entwicklung, der Fahrzeugerprobung oder im Projektmanagement erreichen Sie mich per E-Mail.', email: 'E-Mail senden', resume: 'Lebenslauf ansehen',
      address: 'E-Mail-Adresse', copy: 'Adresse kopieren', copied: 'Kopiert', manual: 'Manuell kopieren', openMail: 'E-Mail-App öffnen', close: 'Schließen'
    },
    back: 'Nach oben'
  },
  es: {
    path: 'es', name: 'Pengfei Liu', localeName: 'Español',
    title: 'Pengfei Liu – Responsable de proyectos ADAS e ingeniero de pruebas',
    description: 'Pengfei Liu, responsable de proyectos ADAS e ingeniero de pruebas, trabajó en BMW y Renault y participó en el desarrollo del sistema de nivel 2 de BMW y Momenta.',
    skip: 'Saltar al contenido', navLabel: 'Navegación principal', languageLabel: 'Idioma del sitio',
    nav: ['Inicio', 'Experiencia', 'Formación', 'Conducción', 'Contacto'],
    menu: 'Menú', mode: 'Modo de percepción', simulation: 'Demostración de detección de vehículos',
    role: 'Responsable de proyectos ADAS / Ingeniero de pruebas de vehículos',
    intro: 'Formación en ingeniería en China y Francia. I+D de ADAS en BMW y Renault, pruebas de prototipos en carretera y conducción en circuito.',
    workAction: 'Experiencia', contactAction: 'Contacto',
    stats: [['25', 'países al volante'], ['113+', 'modelos conducidos'], ['≈200.000', 'kilómetros recorridos']],
    experience: {
      title: 'Experiencia',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Responsable de proyectos ADAS e ingeniero de pruebas de vehículos', period: 'Ene 2025 — Nov 2026',
          place: 'Pekín · Centro de I+D de BMW Group',
          body: 'La consultora de ingeniería ARRK, con sede en Múnich, me destinó al centro de I+D de BMW Group en Pekín para dirigir la entrega de funciones ADAS y la validación de vehículos en China.',
          points: [
            ['Asistencia a la conducción de nivel 2 de BMW y Momenta', 'Participé en todo el ciclo de desarrollo del sistema L2 de la Neue Klasse de BMW, basado en un modelo de extremo a extremo. Gestioné los requisitos de una función de conducción y coordiné su desarrollo, validación y resolución de incidencias hasta la entrega.'],
            ['Pruebas en China del sistema ADAS propio de BMW', 'Dirigí todas las pruebas en China, incluida la validación de determinados modelos de BMW M y Rolls-Royce de los años 2027 a 2030. Planifiqué y ejecuté pruebas en carretera de invierno, verano y resistencia. Supervisé el cumplimiento normativo en materia de datos, el análisis y la resolución de defectos conforme a los estándares de BMW y la normativa china. El equipo del proyecto respondía directamente ante un vicepresidente de BMW China.'],
            ['Especificación de requisitos', 'Dirigí al equipo de requisitos en la redacción de las especificaciones de diseño de pruebas y de casos de prueba.'],
            ['Gestión de equipos', 'Dirigí a 20 profesionales externos en el departamento Driving Experience de BMW China, asigné personal a los proyectos y supervisé el trabajo diario.'],
            ['Acreditaciones de BMW', 'Obtuve las acreditaciones de BMW para pilotos de pruebas (B0/B1 y E0/E1) y para trabajos de alta tensión (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'Prácticas en I+D de ADAS', period: 'Abr 2024 — Sep 2024',
          place: 'París, Francia',
          body: 'Durante seis meses de prácticas en la sede de I+D de Renault en París, mejoré el procesamiento de señales de cámaras y lidar y los algoritmos de fusión de sensores. Realicé pruebas en carretera, calibré parámetros con proveedores, desarrollé herramientas para agilizar el desarrollo y redacté manuales para los equipos de I+D de todo el mundo. Trabajé en francés e inglés.'
        },
        {
          company: 'Orange', role: 'Consultoría sobre alojamiento en la nube · Proyecto académico', period: 'Sep 2023 — Mar 2024',
          place: 'Territorios franceses de ultramar · En remoto',
          body: 'Dirigí un estudio de mercado sobre alojamiento en la nube en Reunión y Mayotte. Evalué la disponibilidad y el rendimiento de los proveedores, comparé opciones de infraestructura y acuerdos de nivel de servicio (SLA) y entregué a Orange un informe con recomendaciones estratégicas. Trabajé en francés.'
        },
        {
          company: 'Beijing Benz', role: 'Prácticas en digitalización', period: 'Jun 2023 — Ago 2023',
          place: 'Planta de motores de Beijing Benz',
          body: 'Dirigí un proyecto interno de innovación y desarrollé tanto la interfaz como el servidor de una herramienta de respuesta rápida a medida basada en SQL. Integré fuentes de datos de producción antes aisladas para mejorar la eficiencia y la precisión dentro de la iniciativa de Industria 4.0 de la planta.'
        }
      ]
    },
    education: {
      title: 'Formación',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, Francia',
          programs: [
            {
              degree: 'Diplôme d’ingénieur en Ingeniería General', date: 'Sep 2022 — Dic 2024',
              tracks: [
                ['Sistemas de propulsión', 'Estudié motores de combustión interna, vehículos de hidrógeno, eléctricos de batería e híbridos y tecnologías de cero emisiones. La formación abarcó baterías, motores eléctricos, gestión térmica y propulsión de aviones, barcos y cohetes. También cursé asignaturas de motores aeroespaciales, turbinas y toberas, dinámica de fluidos computacional y aprendizaje automático.'],
                ['Negocios internacionales', 'Emprendimiento, gestión, marketing, finanzas, derecho, negociación y ventas.']
              ]
            },
            { degree: 'Curso preparatorio para el máster', date: 'Sep 2021 — Jun 2022', detail: 'Programación, macrodatos, bases de datos, diseño estructural de edificios, modelado industrial y fundamentos de gestión empresarial.' }
          ],
          projectsTitle: 'Proyectos académicos',
          projects: [
            ['bus', 'Autobús de pila de combustible de hidrógeno', 'Evalué las emisiones de carbono de un autobús urbano articulado de 18 metros desde la producción del combustible hasta su uso en el vehículo.'],
            ['truck', 'Camión híbrido con combustible sintético', 'Analicé los costes de transporte y las emisiones de carbono de un camión pesado híbrido con combustible sintético entre Róterdam y Marsella.'],
            ['car', 'Grupo motopropulsor del Peugeot 208', 'Simulé y optimicé las prestaciones del vehículo con GT-Suite y Simcenter Amesim.']
          ]
        },
        {
          name: 'Universidad de Jilin', place: 'Changchun, China',
          programs: [{
            degree: 'Grado en Ingeniería', date: 'Sep 2018 — Jun 2022',
            detail: 'Completé un año de intercambio en Francia.',
            activities: [
              'Fui delegado de clase',
              ['Dirigí el equipo de reporteros de ', { label: 'Jilin University TV', href: jluTV }],
              ['Adquirí mi primera experiencia en emprendimiento y gestión empresarial a través de proyectos de ', { label: 'Enactus', href: enactus }],
              'Produje dos cortometrajes artísticos y los proyecté en público'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Conducción e idiomas',
      drivingTitle: 'Conducción y pruebas de vehículos',
      driving: [
        'Permiso de conducir chino C1D y experiencia de conducción en carretera, con prototipos y en circuito en varios países.',
        'Acreditaciones internas de conducción de BMW B0/B1 y E0/E1. Formación en maniobras de emergencia, gymkhana, derrape controlado y conducción en circuito.',
        'Acreditaciones para trabajos de alta tensión en vehículos eléctricos (ELF / HV-1).',
        'Gané una carrera interna de karting en el centro de I+D de BMW Group.'
      ],
      languagesTitle: 'Idiomas',
      languages: [['Chino mandarín', 'Lengua materna'], ['Inglés', 'Avanzado, idioma de trabajo'], ['Francés', 'B2']]
    },
    contact: {
      title: 'Contacto', body: 'Para ofertas de empleo o propuestas de colaboración en desarrollo de ADAS, pruebas de vehículos o gestión de proyectos, escríbeme por correo electrónico.', email: 'Enviar correo', resume: 'Ver currículum',
      address: 'Correo electrónico', copy: 'Copiar dirección', copied: 'Copiada', manual: 'Copiar manualmente', openMail: 'Abrir aplicación de correo', close: 'Cerrar'
    },
    back: 'Volver arriba'
  },
  'zh-Hant': {
    path: 'zh-hant', name: '劉鵬飛', localeName: '繁體中文',
    title: '劉鵬飛 Pengfei Liu｜ADAS 專案主管與實車測試工程師',
    description: '劉鵬飛（Pengfei Liu），ADAS 專案主管兼實車測試工程師。曾參與 BMW 與雷諾的駕駛輔助系統研發，在 BMW–Momenta L2 專案中負責一項行車功能的需求管理，協調開發與驗證。',
    skip: '跳至主要內容', navLabel: '主導覽列', languageLabel: '網站語言',
    nav: ['首頁', '工作經歷', '教育背景', '駕駛資格', '聯絡方式'],
    menu: '選單', mode: '感知模式', simulation: '車輛偵測示範',
    role: 'ADAS 專案主管 / 實車測試工程師',
    intro: '曾在中國與法國研習工程，參與 BMW 與雷諾的 ADAS 研發，具備原型車道路測試與賽道駕駛經驗。',
    workAction: '查看工作經歷', contactAction: '聯絡我',
    stats: [['25', '駕駛過的國家'], ['113+', '駕駛過的車型'], ['≈200,000', '累計里程（公里）']],
    experience: {
      title: '工作經歷',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS 專案主管兼實車測試工程師', period: '2025.01 — 2026.11',
          place: '北京 · BMW 集團研發中心',
          body: '由總部位於慕尼黑的工程顧問公司 ARRK 派駐 BMW 集團北京研發中心，負責中國市場的 ADAS 功能交付與實車驗證。',
          points: [
            ['BMW 與 Momenta 的 L2 級駕駛輔助系統', '參與 BMW 新世代（Neue Klasse）車款搭載的 L2 系統從開發到交付的完整流程。該系統採用端到端模型。我負責其中一項行車功能的需求管理，協調開發、驗證與問題排除，直至交付。'],
            ['BMW 自研 ADAS 系統在中國的測試', '統籌中國境內所有測試，涵蓋 BMW M 與 Rolls-Royce 部分 2027 至 2030 年式車款的驗證。規劃並執行冬季、夏季及耐久道路測試，依據 BMW 標準與中國法規管理資料合規、分析與缺陷修復工作。專案團隊直接向 BMW 中國副總裁彙報。'],
            ['需求規格', '帶領需求團隊撰寫測試設計規格書與測試案例規格書。'],
            ['團隊管理', '管理 BMW 中國 Driving Experience 部門的 20 名外包人員，負責跨專案人力調度與日常工作督導。'],
            ['BMW 資格認證', '取得 BMW 測試駕駛資格（B0/B1、E0/E1）與高壓電作業資格（ELF / HV-1）。']
          ]
        },
        {
          company: '雷諾', role: 'ADAS 研發實習生', period: '2024.04 — 2024.09',
          place: '法國巴黎',
          body: '在雷諾巴黎研發總部實習六個月，改良攝影機與光達的訊號處理及感測器融合演算法。執行道路測試，與供應商共同校準參數，開發工具以提升研發效率，並為全球研發團隊撰寫操作手冊。工作語言為法語與英語。'
        },
        {
          company: 'Orange', role: '雲端代管顧問專案 · 課程作業', period: '2023.09 — 2024.03',
          place: '法國海外領地 · 遠端',
          body: '主導留尼旺島與馬約特島的雲端代管市場調查。評比服務供應商的正常運作時間與效能，比較基礎設施方案及服務水準協議（SLA），向 Orange 提交包含策略建議的報告。工作語言為法語。'
        },
        {
          company: '北京奔馳', role: '數位轉型實習生', period: '2023.06 — 2023.08',
          place: '北京奔馳引擎廠',
          body: '主導內部創新專案，以 SQL 為基礎，從前端到後端開發客製化的快速回應工具。配合工廠的工業 4.0 計畫，整合原本分散的生產資料來源，提升效率與準確性。'
        }
      ]
    },
    education: {
      title: '教育背景',
      schools: [
        {
          name: '南特中央理工學院', place: '法國南特',
          programs: [
            {
              degree: '法國工程師文憑（綜合工程）', date: '2022.09 — 2024.12',
              tracks: [
                ['動力系統', '研習內燃機、氫能車、純電動車、油電混合車及零排放技術。課程涵蓋電池、電動馬達、熱管理，以及飛機、船舶與火箭的推進系統。另修習航太引擎、渦輪機與噴嘴、計算流體力學及機器學習。'],
                ['國際商務', '創業、管理、行銷、財務、法律、談判與銷售。']
              ]
            },
            { degree: '碩士預備課程', date: '2021.09 — 2022.06', detail: '程式設計、大數據、資料庫、建築結構設計、工業建模與商業基礎。' }
          ],
          projectsTitle: '在校專案',
          projects: [
            ['bus', '氫燃料電池公車', '評估全長 18 公尺的雙節市區公車從燃料生產到車輛行駛的碳排放量。'],
            ['truck', '合成燃料混合動力卡車', '分析使用合成燃料的混合動力重型卡車往返鹿特丹與馬賽的貨運成本與碳排放量。'],
            ['car', 'Peugeot 208 動力系統', '使用 GT-Suite 與 Simcenter Amesim 模擬並最佳化車輛性能。']
          ]
        },
        {
          name: '吉林大學', place: '中國長春',
          programs: [{
            degree: '工學學士', date: '2018.09 — 2022.06',
            detail: '赴法國交換學習一年。',
            activities: [
              '擔任班級代表',
              ['帶領', { label: '吉林大學電視臺', href: jluTV }, '的採訪團隊'],
              ['透過', { label: 'Enactus', href: enactus }, '專案初次接觸創業與企業營運'],
              '製作兩部藝術短片並公開放映'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: '駕駛資格與語言',
      drivingTitle: '駕駛與實車測試',
      driving: [
        '持有中國 C1D 駕照，具備多國道路、原型車及賽道駕駛經驗。',
        '取得 BMW 內部駕駛資格 B0/B1、E0/E1，曾接受緊急避險、金卡納、甩尾及賽道駕駛訓練。',
        '具備電動車高壓電作業資格（ELF / HV-1）。',
        '曾獲 BMW 集團研發中心內部卡丁車賽冠軍。'
      ],
      languagesTitle: '語言',
      languages: [['華語', '母語'], ['英語', '進階，工作語言'], ['法語', 'B2']]
    },
    contact: {
      title: '聯絡方式', body: '如有 ADAS 研發、實車測試或專案管理方面的職缺或合作機會，歡迎透過電子郵件與我聯絡。', email: '傳送郵件', resume: '查看履歷',
      address: '電子郵件地址', copy: '複製地址', copied: '已複製', manual: '請手動複製', openMail: '開啟郵件應用程式', close: '關閉'
    },
    back: '回到頂端'
  },
  it: {
    path: 'it', name: 'Pengfei Liu', localeName: 'Italiano',
    title: 'Pengfei Liu – Responsabile di progetti ADAS e ingegnere di collaudo',
    description: 'Pengfei Liu, responsabile di progetti ADAS e ingegnere di collaudo, ha lavorato in BMW e Renault e ha contribuito al sistema di livello 2 di BMW e Momenta.',
    skip: 'Vai al contenuto', navLabel: 'Navigazione principale', languageLabel: 'Lingua del sito',
    nav: ['Home', 'Esperienza', 'Formazione', 'Guida', 'Contatti'],
    menu: 'Menu', mode: 'Modalità percezione', simulation: 'Dimostrazione del rilevamento dei veicoli',
    role: 'Responsabile di progetti ADAS / Ingegnere di collaudo veicoli',
    intro: 'Studi di ingegneria in Cina e Francia. Ricerca e sviluppo ADAS in BMW e Renault, collaudo di prototipi su strada e guida in pista.',
    workAction: 'Esperienza', contactAction: 'Contattami',
    stats: [['25', 'paesi in cui ho guidato'], ['113+', 'modelli guidati'], ['≈200.000', 'chilometri percorsi']],
    experience: {
      title: 'Esperienza',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Responsabile di progetti ADAS e ingegnere di collaudo veicoli', period: 'Gen 2025 — Nov 2026',
          place: 'Pechino · Centro R&S di BMW Group',
          body: 'ARRK, società di consulenza ingegneristica con sede a Monaco di Baviera, mi ha distaccato presso il centro R&S di BMW Group a Pechino per dirigere il rilascio delle funzioni ADAS e la validazione dei veicoli in Cina.',
          points: [
            ['Assistenza alla guida di livello 2 di BMW e Momenta', 'Ho partecipato all’intero ciclo di sviluppo del sistema L2 per la Neue Klasse di BMW, basato su un modello end-to-end. Ho gestito i requisiti di una funzione di guida e coordinato sviluppo, validazione e risoluzione dei problemi fino al rilascio.'],
            ['Collaudo in Cina della piattaforma ADAS sviluppata da BMW', 'Ho diretto tutte le prove in Cina, inclusa la validazione di alcuni modelli BMW M e Rolls-Royce degli anni modello 2027–2030. Ho pianificato e condotto prove su strada invernali, estive e di durata. Ho gestito la conformità dei dati, l’analisi e la risoluzione dei difetti secondo gli standard BMW e le normative cinesi. Il gruppo di progetto rispondeva direttamente a un vicepresidente di BMW Cina.'],
            ['Specifica dei requisiti', 'Ho guidato il gruppo responsabile dei requisiti nella stesura delle specifiche di progettazione delle prove e dei casi di test.'],
            ['Gestione del personale', 'Ho gestito 20 collaboratori esterni del reparto Driving Experience di BMW Cina, assegnandoli ai vari progetti e supervisionando le attività quotidiane.'],
            ['Qualifiche BMW', 'Ho conseguito le qualifiche BMW per collaudatori (B0/B1 ed E0/E1) e per lavori ad alta tensione (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'Tirocinio in ricerca e sviluppo ADAS', period: 'Apr 2024 — Set 2024',
          place: 'Parigi, Francia',
          body: 'Durante un tirocinio di sei mesi presso la sede R&S di Renault a Parigi, ho migliorato l’elaborazione dei segnali di telecamere e lidar e gli algoritmi di fusione dei dati dei sensori. Ho eseguito prove su strada, calibrato i parametri con i fornitori, creato strumenti per velocizzare lo sviluppo e scritto manuali per i gruppi R&S di tutto il mondo. Ho lavorato in francese e inglese.'
        },
        {
          company: 'Orange', role: 'Consulenza sull’hosting cloud · Progetto universitario', period: 'Set 2023 — Mar 2024',
          place: 'Territori francesi d’oltremare · Da remoto',
          body: 'Ho diretto uno studio di mercato sull’hosting cloud alla Riunione e a Mayotte. Ho confrontato disponibilità e prestazioni dei fornitori, opzioni infrastrutturali e accordi sui livelli di servizio (SLA). Ho presentato a Orange una relazione con raccomandazioni strategiche. Ho lavorato in francese.'
        },
        {
          company: 'Beijing Benz', role: 'Tirocinio in digitalizzazione', period: 'Giu 2023 — Ago 2023',
          place: 'Stabilimento motori di Beijing Benz',
          body: 'Ho diretto un progetto interno di innovazione e sviluppato sia il front-end sia il back-end di uno strumento di risposta rapida su misura basato su SQL. Nell’ambito dell’iniziativa Industria 4.0 dello stabilimento, ho collegato fonti di dati di produzione prima separate per migliorare efficienza e precisione.'
        }
      ]
    },
    education: {
      title: 'Formazione',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, Francia',
          programs: [
            {
              degree: 'Diplôme d’ingénieur in ingegneria generale', date: 'Set 2022 — Dic 2024',
              tracks: [
                ['Sistemi di propulsione', 'Ho studiato motori a combustione interna, veicoli a idrogeno, elettrici a batteria e ibridi e tecnologie a emissioni zero. I corsi comprendevano batterie, motori elettrici, gestione termica e propulsione di aerei, navi e razzi. Ho seguito anche corsi su motori aerospaziali, turbine e ugelli, fluidodinamica computazionale e apprendimento automatico.'],
                ['Economia e gestione internazionale', 'Imprenditorialità, gestione aziendale, marketing, finanza, diritto, negoziazione e vendite.']
              ]
            },
            { degree: 'Anno preparatorio alla laurea magistrale', date: 'Set 2021 — Giu 2022', detail: 'Programmazione, big data, basi di dati, progettazione strutturale degli edifici, modellazione industriale e fondamenti di economia aziendale.' }
          ],
          projectsTitle: 'Progetti universitari',
          projects: [
            ['bus', 'Autobus a celle a combustibile a idrogeno', 'Ho valutato le emissioni di carbonio di un autobus urbano snodato di 18 metri, dalla produzione del combustibile alle ruote.'],
            ['truck', 'Autocarro ibrido a combustibile sintetico', 'Ho analizzato i costi di trasporto merci e le emissioni di carbonio di un mezzo pesante ibrido alimentato con e-fuel tra Rotterdam e Marsiglia.'],
            ['car', 'Gruppo motopropulsore della Peugeot 208', 'Ho simulato e ottimizzato le prestazioni del veicolo con GT-Suite e Simcenter Amesim.']
          ]
        },
        {
          name: 'Università di Jilin', place: 'Changchun, Cina',
          programs: [{
            degree: 'Laurea in ingegneria', date: 'Set 2018 — Giu 2022',
            detail: 'Ho svolto un anno di scambio in Francia.',
            activities: [
              'Sono stato rappresentante di classe',
              ['Ho coordinato la squadra di reporter di ', { label: 'Jilin University TV', href: jluTV }],
              ['Ho maturato le prime esperienze di imprenditorialità e gestione aziendale con i progetti di ', { label: 'Enactus', href: enactus }],
              'Ho prodotto due cortometraggi artistici e li ho proiettati in pubblico'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Guida e lingue',
      drivingTitle: 'Guida e collaudo di veicoli',
      driving: [
        'Patente cinese C1D ed esperienza di guida su strada, su prototipi e in pista in diversi paesi.',
        'Qualifiche di guida interne BMW B0/B1 ed E0/E1. Formazione in manovre di emergenza, gimkana, drifting e guida in pista.',
        'Qualifiche per lavori ad alta tensione sui veicoli elettrici (ELF / HV-1).',
        'Ho vinto una gara interna di kart presso il centro R&S di BMW Group.'
      ],
      languagesTitle: 'Lingue',
      languages: [['Cinese mandarino', 'Madrelingua'], ['Inglese', 'Avanzato, lingua di lavoro'], ['Francese', 'B2']]
    },
    contact: {
      title: 'Contatti', body: 'Per opportunità di lavoro o collaborazioni nello sviluppo di sistemi ADAS, nel collaudo di veicoli o nella gestione di progetti, contattami via email.', email: 'Invia email', resume: 'Vedi CV',
      address: 'Indirizzo email', copy: 'Copia indirizzo', copied: 'Copiato', manual: 'Copia manualmente', openMail: 'Apri l’app di posta', close: 'Chiudi'
    },
    back: 'Torna in alto'
  },
  sv: {
    path: 'sv', name: 'Pengfei Liu', localeName: 'Svenska',
    title: 'Pengfei Liu – Projektledare för ADAS och provningsingenjör för fordon',
    description: 'Pengfei Liu är projektledare inom ADAS och provningsingenjör med erfarenhet från BMW och Renault. Han har arbetat med BMW:s och Momentas förarstöd på nivå 2.',
    skip: 'Hoppa till innehållet', navLabel: 'Huvudmeny', languageLabel: 'Webbplatsens språk',
    nav: ['Start', 'Erfarenhet', 'Utbildning', 'Körning', 'Kontakt'],
    menu: 'Meny', mode: 'Perceptionsläge', simulation: 'Demonstration av fordonsdetektering',
    role: 'Projektledare för ADAS / Provningsingenjör för fordon',
    intro: 'Ingenjörsutbildning i Kina och Frankrike. Forskning och utveckling inom ADAS på BMW och Renault, vägprov med prototyper och bankörning.',
    workAction: 'Erfarenhet', contactAction: 'Kontakta mig',
    stats: [['25', 'länder jag kört i'], ['113+', 'körda bilmodeller'], ['≈200 000', 'körda kilometer']],
    experience: {
      title: 'Erfarenhet',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Projektledare för ADAS och provningsingenjör för fordon', period: 'Jan 2025 — Nov 2026',
          place: 'Peking · BMW Groups forsknings- och utvecklingscentrum',
          body: 'Teknikkonsultbolaget ARRK med huvudkontor i München placerade mig på BMW Groups utvecklingscentrum i Peking. Där ledde jag leveransen av förarstödsfunktioner och valideringen av fordon i Kina.',
          points: [
            ['Förarstöd på nivå 2 från BMW och Momenta', 'Jag deltog i hela utvecklingscykeln för L2-systemet i BMW:s Neue Klasse, som bygger på en end-to-end-modell. Jag ansvarade för kravhanteringen för en körfunktion och samordnade utveckling, validering och felavhjälpning fram till leverans.'],
            ['Provning i Kina av BMW:s egenutvecklade förarstödssystem', 'Jag ledde all provning i Kina, inklusive validering av utvalda modeller från BMW M och Rolls-Royce av årsmodell 2027–2030. Jag planerade och genomförde vinter-, sommar- och uthållighetsprov på väg. Jag ansvarade för att datahanteringen följde reglerna samt för analys och felavhjälpning enligt BMW:s standarder och kinesiska bestämmelser. Projektgruppen rapporterade direkt till en vice vd för BMW Kina.'],
            ['Kravspecifikation', 'Jag ledde kravgruppens arbete med att ta fram specifikationer för testdesign och testfall.'],
            ['Personalansvar', 'Jag ledde 20 konsulter på avdelningen Driving Experience på BMW Kina, fördelade dem mellan projekten och följde upp det dagliga arbetet.'],
            ['BMW-behörigheter', 'Jag fick BMW:s behörigheter för provförare (B0/B1 och E0/E1) och för arbete med högvoltssystem (ELF / HV-1).']
          ]
        },
        {
          company: 'Renault', role: 'Praktik inom forskning och utveckling av ADAS', period: 'Apr 2024 — Sep 2024',
          place: 'Paris, Frankrike',
          body: 'Under sex månaders praktik på Renaults huvudkontor för forskning och utveckling i Paris förbättrade jag signalbehandlingen för kameror och lidar samt algoritmerna för sensorfusion. Jag genomförde vägprov, kalibrerade parametrar med leverantörer, tog fram verktyg för att effektivisera utvecklingen och skrev handböcker för utvecklingsteam världen över. Jag arbetade på franska och engelska.'
        },
        {
          company: 'Orange', role: 'Konsultprojekt om molndrift · Kursarbete', period: 'Sep 2023 — Mars 2024',
          place: 'Franska utomeuropeiska territorier · På distans',
          body: 'Jag ledde en marknadsundersökning om molndrift på Réunion och Mayotte. Jag jämförde leverantörernas tillgänglighet och prestanda, olika infrastrukturlösningar och servicenivåavtal (SLA). Jag lämnade en rapport med strategiska rekommendationer till Orange. Arbetsspråket var franska.'
        },
        {
          company: 'Beijing Benz', role: 'Praktik inom digitalisering', period: 'Juni 2023 — Aug 2023',
          place: 'Beijing Benz motorfabrik',
          body: 'Jag ledde ett internt innovationsprojekt och utvecklade både gränssnittet och serversidan för ett skräddarsytt SQL-baserat verktyg för snabb respons. Inom fabrikens satsning på Industri 4.0 kopplade jag samman tidigare separata källor till produktionsdata för att öka effektiviteten och precisionen.'
        }
      ]
    },
    education: {
      title: 'Utbildning',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, Frankrike',
          programs: [
            {
              degree: 'Diplôme d’ingénieur i allmän ingenjörsvetenskap', date: 'Sep 2022 — Dec 2024',
              tracks: [
                ['Framdrivningssystem', 'Jag studerade förbränningsmotorer, vätgasfordon, batterielektriska fordon, hybridfordon och utsläppsfri teknik. Utbildningen omfattade batterier, elmotorer, värmehantering och framdrivning av flygplan, fartyg och raketer. Jag läste även kurser i flyg- och rymdmotorer, turbiner och munstycken, numerisk strömningsmekanik och maskininlärning.'],
                ['Internationella affärer', 'Entreprenörskap, ledarskap, marknadsföring, ekonomi, juridik, förhandling och försäljning.']
              ]
            },
            { degree: 'Förberedande år inför masterstudier', date: 'Sep 2021 — Juni 2022', detail: 'Programmering, stora datamängder, databaser, dimensionering av byggnadskonstruktioner, industriell modellering och grundläggande företagsekonomi.' }
          ],
          projectsTitle: 'Studentprojekt',
          projects: [
            ['bus', 'Vätgasbuss med bränsleceller', 'Jag beräknade koldioxidutsläppen för en 18 meter lång stadsledbuss från bränsleproduktion till körning.'],
            ['truck', 'Hybridlastbil med elektrobränsle', 'Jag analyserade fraktkostnader och koldioxidutsläpp för en tung hybridlastbil som kördes på elektrobränsle mellan Rotterdam och Marseille.'],
            ['car', 'Drivlinan i Peugeot 208', 'Jag simulerade och optimerade bilens prestanda med GT-Suite och Simcenter Amesim.']
          ]
        },
        {
          name: 'Jilinuniversitetet', place: 'Changchun, Kina',
          programs: [{
            degree: 'Kandidatexamen i teknik', date: 'Sep 2018 — Juni 2022',
            detail: 'Jag genomförde ett års utbytesstudier i Frankrike.',
            activities: [
              'Jag var klassrepresentant',
              ['Jag ledde reportergruppen på ', { label: 'Jilin University TV', href: jluTV }],
              ['Jag fick min första erfarenhet av entreprenörskap och företagsdrift genom projekt inom ', { label: 'Enactus', href: enactus }],
              'Jag producerade två konstnärliga kortfilmer och visade dem offentligt'
            ]
          }]
        }
      ]
    },
    qualifications: {
      title: 'Körning och språk',
      drivingTitle: 'Körning och fordonsprovning',
      driving: [
        'Kinesiskt körkort med behörighet C1D och erfarenhet av körning på väg, med prototyper och på bana i flera länder.',
        'BMW:s interna förarbehörigheter B0/B1 och E0/E1. Utbildning i undanmanövrer i nödsituationer, gymkhana, drifting och bankörning.',
        'Behörigheter för arbete med högvoltssystem i elfordon (ELF / HV-1).',
        'Jag vann en intern gokarttävling på BMW Groups forsknings- och utvecklingscentrum.'
      ],
      languagesTitle: 'Språk',
      languages: [['Mandarin', 'Modersmål'], ['Engelska', 'Avancerad nivå, arbetsspråk'], ['Franska', 'B2']]
    },
    contact: {
      title: 'Kontakt', body: 'Kontakta mig gärna via e-post om jobbmöjligheter eller samarbeten inom ADAS-utveckling, fordonsprovning eller projektledning.', email: 'Skicka e-post', resume: 'Visa CV',
      address: 'E-postadress', copy: 'Kopiera adress', copied: 'Kopierad', manual: 'Kopiera manuellt', openMail: 'Öppna e-postappen', close: 'Stäng'
    },
    back: 'Till sidans början'
  }
};
