const jluTV = 'http://tv.jlu.edu.cn';
const enactus = 'https://enactus.org/home-2/';
const bjmun = 'https://www.yuque.com/bjmun-public';

export const locales = {
  'zh-CN': {
    path: '', name: '刘鹏飞', localeName: '简体中文',
    title: '刘鹏飞｜自动驾驶项目主管与实车测试工程师',
    description: '刘鹏飞，中法工程教育背景，具备宝马与雷诺辅助驾驶研发经验。参与 BMW–Momenta L2 级辅助驾驶全周期开发，累计驾驶约 20 万公里，覆盖 25 个国家。',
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
      title: '联系方式', body: '欢迎通过邮件或微信洽谈辅助驾驶研发、实车测试及项目管理相关岗位与合作机会。', email: '发送邮件',
      address: '邮箱地址', copy: '复制邮箱', copied: '已复制', manual: '请手动复制', openMail: '打开邮件应用', close: '关闭'
    },
    back: '回到顶部'
  },
  en: {
    path: 'en', name: 'Pengfei Liu', localeName: 'English',
    title: 'Pengfei Liu | ADAS Project Lead & Vehicle Test Engineer',
    description: 'Pengfei Liu, ADAS project lead and vehicle test engineer. Engineering education in China and France, ADAS development at BMW and Renault, and nearly 200,000 km driven across 25 countries.',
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
      title: 'Get in touch', body: 'For job opportunities or collaborations in ADAS development, vehicle testing or project management, please get in touch by email.', email: 'Send email',
      address: 'Email address', copy: 'Copy address', copied: 'Copied', manual: 'Copy manually', openMail: 'Open email app', close: 'Close'
    },
    back: 'Back to top'
  },
  fr: {
    path: 'fr', name: 'Pengfei Liu', localeName: 'Français',
    title: 'Pengfei Liu | Chef de projet ADAS et ingénieur essais véhicule',
    description: 'Pengfei Liu, chef de projet ADAS et ingénieur essais véhicule. Formation en Chine et en France, R&D chez BMW et Renault et près de 200 000 km parcourus dans 25 pays.',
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
      title: 'Contact', body: 'Pour toute offre d’emploi ou proposition de collaboration en développement ADAS, essais sur véhicule ou gestion de projet, privilégiez le courriel.', email: 'Envoyer un e-mail',
      address: 'Adresse e-mail', copy: 'Copier l’adresse', copied: 'Adresse copiée', manual: 'Copier manuellement', openMail: 'Ouvrir la messagerie', close: 'Fermer'
    },
    back: 'Retour en haut'
  }
};
