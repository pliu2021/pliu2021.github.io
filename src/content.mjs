const jluTV = 'http://tv.jlu.edu.cn';
const enactus = 'https://enactus.org/home-2/';
const bjmun = 'https://www.yuque.com/bjmun-public';

export const locales = {
  'zh-CN': {
    path: '', name: '刘鹏飞', localeName: '简体中文',
    title: '刘鹏飞｜辅助驾驶研发与项目管理',
    description: '刘鹏飞的个人履历。曾由 ARRK 派驻宝马集团北京研发中心，参与 BMW–Momenta L2 级辅助驾驶研发，负责实车测试与功能交付。',
    skip: '跳到正文', navLabel: '主导航', languageLabel: '网站语言',
    nav: ['首页', '工作经历', '教育背景', '驾驶资质', '联系我'],
    menu: '菜单', mode: '感知模式', simulation: '车辆检测模拟',
    role: '辅助驾驶研发 / 项目管理',
    intro: '我曾在宝马集团北京研发中心负责实车测试，推动 L2 级辅助驾驶功能交付。',
    workAction: '查看工作经历', contactAction: '联系我',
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
            ['需求规格与团队管理', '担任需求规格团队主管，主持编写测试设计规格和测试用例规格。另负责宝马中国驾驶体验部门 20 名第三方人员的任务分配、资源调度及日常管理。'],
            ['驾驶与高压作业资质', '取得宝马内部驾驶执照（E0/E1、B0/B1）及高压作业许可（ELF）。']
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
            detail: [
              '本科期间，我曾赴法国交换学习一年。我担任过班长和', { label: '吉林大学电视台', href: jluTV },
              '记者团团长，还制作并公开放映了两部短片。在', { label: '创行（Enactus）', href: enactus },
              '，我积累了最初的创业和商业运营经验。'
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
        '宝马内部驾驶资质 E0/E1、B0/B1，覆盖紧急避险、金卡纳、漂移及赛道驾驶。',
        '电动车高压作业资质 ELF / HV-1。',
        '曾获宝马集团研发中心内部卡丁车赛冠军。'
      ],
      languagesTitle: '工作语言',
      languages: [['中文', '母语'], ['英语', '高级，工作语言'], ['法语', 'B2']]
    },
    contact: {title: '联系我', body: '如果你正在招聘辅助驾驶工程师或项目负责人，或有合适的项目想与我合作，欢迎通过邮件或微信联系我。', email: '发送邮件'},
    back: '回到顶部'
  },
  en: {
    path: 'en', name: 'Pengfei Liu', localeName: 'English',
    title: 'Pengfei Liu | ADAS Development & Project Management',
    description: 'Pengfei Liu’s experience in vehicle testing and feature delivery, including work on the BMW–Momenta Level 2 program while on assignment with BMW Group in Beijing through ARRK.',
    skip: 'Skip to content', navLabel: 'Main navigation', languageLabel: 'Site language',
    nav: ['Home', 'Experience', 'Education', 'Driving', 'Contact'],
    menu: 'Menu', mode: 'Perception mode', simulation: 'Vehicle detection demo',
    role: 'ADAS R&D / Project Management',
    intro: 'At BMW Group’s Beijing R&D center, I led vehicle testing and helped deliver a Level 2 driver assistance feature.',
    workAction: 'View experience', contactAction: 'Get in touch',
    stats: [['25', 'countries driven in'], ['113+', 'models driven'], ['≈200,000', 'kilometers driven']],
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS Project Lead & Vehicle Test Engineer', period: 'Jan 2025 — Nov 2026',
          place: 'Beijing · BMW Group R&D Center',
          body: 'Munich-based engineering consultancy ARRK assigned me to BMW Group’s Beijing R&D center to lead ADAS feature delivery and vehicle validation in China.',
          points: [
            ['BMW–Momenta Level 2 driver assistance', 'Worked across the full development cycle of the L2 system for BMW’s Neue Klasse, built on an end-to-end model. Managed requirements for one driving feature and coordinated development, validation and issue resolution through delivery.'],
            ['China testing for BMW’s in-house ADAS stack', 'Led all testing in China, including validation for selected 2027–2030 BMW M and Rolls-Royce models. Planned and ran winter, summer and endurance road tests. Managed data compliance, analysis and defect resolution against BMW standards and Chinese regulations. The project team reported directly to a BMW China vice president.'],
            ['Requirements and team leadership', 'Led the requirements team in writing test design specifications and test case specifications. Managed 20 contractors in BMW China’s Driving Experience department, allocating staff across projects and overseeing daily work.'],
            ['BMW qualifications', 'Earned internal driving licenses (E0/E1 and B0/B1) and authorization for high-voltage work (ELF).']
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
            detail: [
              'I served as class representative and spent a year studying in France on exchange. Through ', { label: 'Enactus', href: enactus },
              ', I gained my first hands-on experience in entrepreneurship and business operations. I also led the reporting team at ', { label: 'Jilin University TV', href: jluTV },
              ' and produced two short films that I screened publicly.'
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
        'Internal BMW E0/E1 and B0/B1 driving qualifications for emergency maneuvers, gymkhana, drifting and track driving.',
        'ELF / HV-1 high-voltage qualification for EVs.',
        'Won an internal karting race at the BMW Group R&D center.'
      ],
      languagesTitle: 'Languages',
      languages: [['Mandarin Chinese', 'Native'], ['English', 'Advanced, working language'], ['French', 'B2']]
    },
    contact: {title: 'Get in touch', body: 'If you’re hiring an ADAS engineer or project lead, or have a project we could work on together, I’d love to hear from you.', email: 'Email me'},
    back: 'Back to top'
  },
  fr: {
    path: 'fr', name: 'Pengfei Liu', localeName: 'Français',
    title: 'Pengfei Liu | Développement ADAS et gestion de projet',
    description: 'Parcours de Pengfei Liu en essais sur véhicule et en gestion de projet. En mission pour ARRK chez BMW à Pékin, il a participé au développement du système BMW–Momenta de niveau 2.',
    skip: 'Aller au contenu', navLabel: 'Navigation principale', languageLabel: 'Langue du site',
    nav: ['Accueil', 'Expérience', 'Formation', 'Conduite', 'Contact'],
    menu: 'Menu', mode: 'Mode perception', simulation: 'Simulation de détection',
    role: 'R&D ADAS / Gestion de projet',
    intro: 'Chez BMW à Pékin, j’ai piloté les essais sur véhicule et la livraison d’une fonction d’aide à la conduite de niveau 2.',
    workAction: 'Mon parcours', contactAction: 'Me contacter',
    stats: [['25', 'pays parcourus'], ['113+', 'modèles conduits'], ['≈200 000', 'kilomètres parcourus']],
    experience: {
      title: 'Expérience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Chef de projet ADAS et ingénieur essais véhicule', period: 'Janv. 2025 — nov. 2026',
          place: 'Pékin · Centre R&D de BMW Group',
          body: 'ARRK, société de conseil en ingénierie basée à Munich, m’a détaché au centre R&D de BMW Group à Pékin pour piloter la livraison de fonctions ADAS et les essais sur véhicule en Chine.',
          points: [
            ['Aide à la conduite BMW–Momenta', 'J’ai participé à tout le cycle de développement du système de niveau 2 (L2) fondé sur un modèle de bout en bout pour la Neue Klasse de BMW. Pour l’une des fonctions de conduite, j’ai géré les exigences et coordonné le développement, la validation et la résolution des anomalies jusqu’à la livraison.'],
            ['Essais en Chine du système ADAS développé par BMW', 'J’ai piloté tous les essais en Chine, notamment pour certains modèles BMW M et Rolls-Royce de 2027 à 2030. J’ai organisé et réalisé les essais routiers d’hiver, d’été et d’endurance, assuré la conformité et l’analyse des données et suivi les anomalies pour vérifier le respect des normes BMW et de la réglementation chinoise. L’équipe projet rendait directement compte à un vice-président de BMW Chine.'],
            ['Spécifications et encadrement', 'J’ai dirigé l’équipe chargée des exigences et supervisé la rédaction des spécifications de conception des tests et des cas de test. J’ai aussi réparti les missions et encadré au quotidien 20 prestataires du département Expérience de conduite de BMW Chine.'],
            ['Habilitations BMW', 'J’ai obtenu les permis de conduite internes (E0/E1 et B0/B1) et l’habilitation électrique pour les travaux en haute tension (ELF).']
          ]
        },
        {
          company: 'Renault', role: 'Stagiaire R&D ADAS', period: 'Avr. 2024 — sept. 2024',
          place: 'Guyancourt, France',
          body: 'Pendant six mois au centre R&D de Renault, j’ai optimisé les algorithmes de traitement et de fusion des signaux caméra et lidar, réalisé des essais routiers et calibré les paramètres avec les fournisseurs. J’ai développé des outils pour faciliter la R&D et rédigé des guides pour les équipes du monde entier. J’ai travaillé en français et en anglais.'
        },
        {
          company: 'Orange', role: 'Projet académique de conseil en hébergement cloud', period: 'Sept. 2023 — mars 2024',
          place: 'France · Outre-mer · À distance',
          body: 'J’ai piloté une étude du marché de l’hébergement cloud à La Réunion et à Mayotte. J’ai comparé les taux de disponibilité, les performances, les infrastructures et les accords de niveau de service (SLA) des prestataires, puis remis à Orange un rapport de recommandations stratégiques. Projet mené en français.'
        },
        {
          company: 'Beijing Benz', role: 'Stagiaire en transformation numérique', period: 'Juin 2023 — août 2023',
          place: 'Usine de moteurs de Beijing Benz',
          body: 'J’ai piloté un projet d’innovation interne et assuré le développement full stack d’un outil de réponse rapide sur mesure basé sur SQL. L’intégration de données de production jusque-là dispersées a amélioré l’efficacité et la précision des opérations dans le cadre de la transition vers l’industrie 4.0.'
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
            detail: [
              'J’ai été délégué de classe et j’ai passé un an en France dans le cadre d’un échange universitaire. Avec ', { label: 'Enactus', href: enactus },
              ', j’ai fait mes premiers pas dans l’entrepreneuriat et la gestion opérationnelle d’une entreprise. J’ai aussi dirigé l’équipe de reporters de la ', { label: 'télévision de l’Université de Jilin', href: jluTV },
              ' et produit deux courts métrages que j’ai présentés en projection publique.'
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
        'Habilitations BMW E0/E1 et B0/B1 pour les manœuvres d’urgence, le gymkhana, le drift et la conduite sur circuit.',
        'Habilitation électrique ELF / HV-1 pour les véhicules électriques.',
        'Victoire à une course interne de karting du centre R&D de BMW Group.'
      ],
      languagesTitle: 'Langues',
      languages: [['Mandarin', 'Langue maternelle'], ['Anglais', 'Avancé, langue de travail'], ['Français', 'B2']]
    },
    contact: {title: 'Restons en contact', body: 'Si vous recherchez un ingénieur ADAS ou un chef de projet, ou si vous souhaitez collaborer avec moi, écrivez-moi.', email: 'M’écrire'},
    back: 'Retour en haut'
  }
};
