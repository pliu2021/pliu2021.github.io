const jluTV = 'http://tv.jlu.edu.cn';
const enactus = 'https://enactus.org/home-2/';
const bjmun = 'https://www.yuque.com/bjmun-public';

export const locales = {
  'zh-CN': {
    path: '', name: '刘鹏飞', localeName: '简体中文',
    title: '刘鹏飞 Pengfei Liu｜ADAS 研发 · 测试工程师 · 项目主管',
    description: '刘鹏飞（Pengfei Liu），南特中央理工学院工程师（动力系统方向），ADAS 研发、测试工程师与项目主管。具备端到端 ADAS 系统测试与交付经验，曾服务宝马北京研发中心，负责自研方案在华测试并推进 Momenta 项目 SGTL 交付与问题闭环。',
    skip: '跳到正文', navLabel: '主导航', languageLabel: '网站语言',
    nav: ['首页', '工作经历', '教育背景', '驾驶资质', '联系方式'],
    menu: '菜单', mode: '感知模式', simulation: '车辆检测模拟',
    role: 'ADAS 研发 · 测试工程师 / 项目主管',
    intro: '南特中央理工学院工程师（动力系统方向），专注端到端 ADAS 测试交付，熟悉 V-model 验证流程。',
    workAction: '查看工作经历', contactAction: '联系方式',
    stats: [['25', '驾驶国家'], ['113+', '驾驶车型'], ['≈200,000', '累计里程 (km)']],
    experience: {
      title: '工作经历',
      jobs: [
        {
          company: 'ARRK Engineering', role: '项目负责人', period: '2025.01 — 2026.11',
          place: '中国北京 · 服务客户：宝马集团北京研发中心',
          body: '任职于 ARRK Engineering（总部位于德国慕尼黑的工程咨询公司），服务客户为宝马集团北京研发中心，依托基于 V-model 的测试验证流程，承担端到端 ADAS 系统在华测试交付、问题闭环推进与团队管理。',
          points: [
            ['跨方案测试规模与季节性试验', '测试覆盖宝马自研与 Momenta 两类 ADAS 方案，合计涉及 12 款车型（含 2027–2030 年部分 BMW M 及劳斯莱斯车型），测试用例 1000 余条。组织夏测和耐久测试，并在黑河开展冬测，确保测试符合企业标准与法规要求。'],
            ['宝马自研方案在华测试', '负责宝马自研 ADAS 方案在华测试：制定并落实测试计划，跟进复杂路试执行，负责数据合规和测试数据分析，参与缺陷管理，保障测试任务按计划推进。'],
            ['Momenta 项目问题闭环', '参与 Momenta 项目的缺陷管理。团队累计闭环 2 万余个问题，推动多数问题在 3 天内完成根因定位、1 周内完成热修复（Hotfix）。'],
            ['SGTL 功能交付与测试规格', '在宝马新世代（Neue Klasse）车型的 Momenta 项目中，负责 SGTL（红绿灯启停）功能的需求管理、开发闭环与交付推进；主持编写测试设计规格与测试用例规格，并编写 SGTL 用户手册。'],
            ['20 人团队直接管理', '直接管理 20 人团队（10 人负责行车功能测试与开发、6 人负责集成测试、3 人负责软件部署、1 人负责行政支持），全面负责团队的任务分配、绩效考核、考勤管理与招聘工作。']
          ]
        },
        {
          company: 'Renault', role: 'ADAS 验证实习生', period: '2024.04 — 2024.09',
          place: '法国居扬库尔 · 雷诺技术中心',
          body: '围绕 SWEET420 等辅助驾驶软件版本开展工具链适配、实车路测与标定协作，工作语言为法语和英语。',
          points: [
            ['SWEET420 版本工具适配', '面向 SWEET420 辅助驾驶软件版本，完成配套工具接口与传感器信号显示逻辑的更新，支持研发团队开展信号监测、版本调试与实车问题排查。'],
            ['实车路测与参数标定', '参与 ADAS 实车道路测试，与供应商协作完成相关参数标定，支持实车验证工作推进。'],
            ['内部手册与全球协作', '撰写内部工作手册供全球研发团队使用，将版本适配与测试操作经验沉淀为标准化参考文档。']
          ]
        },
        {
          company: 'Orange', role: '课程设计 · 云托管咨询', period: '2023.09 — 2024.03',
          place: '法国南特（远程）',
          body: '面向法国海外省留尼汪岛与马约特开展云托管服务商评估与咨询研究，工作语言为法语。',
          points: [
            ['数据驱动可靠性评估', '主导针对法国海外省留尼汪岛与马约特云托管服务商的数据驱动评估，聚焦正常运行时间（uptime）可靠性与性能指标。'],
            ['竞争性基准与咨询报告', '开展竞争性基准测试，评估区域基础设施解决方案及服务等级协议（SLA）；运用市场研究方法撰写正式咨询报告，为项目委托方提供可落地的战略建议。']
          ]
        },
        {
          company: '北京奔驰', role: '生产制造实习生', period: '2023.06 — 2023.08',
          place: '北京亦庄 · 发动机工厂',
          body: '在北京亦庄发动机工厂参与生产制造相关的内部创新项目，聚焦生产数据追溯与产线质量问题定位。',
          points: [
            ['产线质量定位工具', '参与企业内部创新项目，开发协助工程师快速定位车间生产线质量问题的工具，服务一线生产排查场景。'],
            ['SQL 数据查询与分析', '基于 SQL 搭建数据查询与分析逻辑，帮助工程师快速追溯生产数据、定位产线质量异常原因，提升问题排查效率与准确性。']
          ]
        }
      ]
    },
    education: {
      title: '教育背景',
      schools: [
        {
          name: '南特中央理工学院', place: '法国 · 南特',
          programs: [
            {
              degree: '工程师文凭（Diplôme d’Ingénieur）｜动力系统方向', date: '2022.09 — 2024.12',
              tracks: [
                ['主要专业课程模块 · 动力系统', '内燃机、氢燃料汽车、纯电动汽车、混合动力汽车、飞机船舶和火箭、零排放汽车、航空航天发动机、流体力学模拟、涡轮和喷管、电池电机和热管理、机器学习。'],
                ['主要专业课程模块 · 国际商务', '创业、管理、市场、金融、法律、谈判、销售。']
              ]
            }
          ],
          projectsTitle: '在校项目',
          projects: [
            ['bus', '氢燃料电池公交', '计算氢燃料电池驱动的 18 米铰接式城市公交车的 WTW（Well-to-Wheel，从燃料生产到车辆使用）碳排放。'],
            ['truck', '合成燃料重卡', '计算使用 e-Fuel 的混合动力重型卡车从鹿特丹到马赛线路的货运经济性和碳排放。'],
            ['car', '标致 208 动力性能', '基于 GT-Suite 和 AMESim（Simcenter Amesim）平台完成标致 208 车型动力性能的优化和模拟。']
          ]
        },
        {
          name: '吉林大学', place: '中国 · 长春',
          programs: [
            {
              degree: '土木工程｜工学学士', date: '2018.09 — 2022.06',
              detail: '土木工程专业工学学士，其中一年在法国南特中央理工学院参加联合培养学习。',
              activities: [
                '担任班长',
                ['担任', { label: '吉林大学电视台', href: jluTV }, '记者团团长'],
                ['参与', { label: '创行（Enactus）', href: enactus }, '项目，初步接触创业与商业运营'],
                '制作并公开放映两部艺术短片'
              ]
            },
            {
              degree: '联合培养项目（吉林大学 × 南特中央理工学院）', date: '2021.09 — 2022.06',
              detail: '参加吉林大学与南特中央理工学院联合培养项目（相当于交换学习一年）。联合培养期间修读课程：编程、大数据、数据库、建筑结构设计、工业建模、商科。'
            }
          ]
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
        '中国 C1D 驾驶证，驾龄 8 年，累计行驶约 20 万公里。',
        '具备 25 个国家、113 款车型（含原型车与场地赛车）的驾驶经验。',
        '宝马内部驾驶资质：E0 / E1（紧急避险）、B0 / B1（金卡纳、漂移与赛道驾驶）。',
        '电动车高压作业许可：ELF / HV-1。',
        '曾获宝马集团研发中心内部卡丁车赛事冠军。'
      ],
      languagesTitle: '工作语言',
      languages: [['中文', '母语'], ['英语', '流利（可作为工作语言）'], ['法语', 'B2（可作为工作语言，全法语完成实习与课程项目）']]
    },
    contact: {
      title: '联系方式', body: '欢迎通过邮件或微信洽谈 ADAS 测试验证、实车测试交付及项目负责人相关岗位与合作机会。', email: '发送邮件', resume: '查看简历',
      address: '邮箱地址', copy: '复制邮箱', copied: '已复制', manual: '请手动复制', openMail: '打开邮件应用', close: '关闭'
    },
    back: '回到顶部'
  },
  en: {
    path: 'en', name: 'Pengfei Liu', localeName: 'English',
    title: 'Pengfei Liu | ADAS R&D · Test Engineer · Project Lead',
    description: 'Pengfei Liu is a Centrale Nantes engineering graduate working in ADAS R&D, test engineering and project leadership, with end-to-end ADAS testing and delivery experience serving BMW in Beijing and ADAS validation experience at Renault.',
    skip: 'Skip to content', navLabel: 'Main navigation', languageLabel: 'Site language',
    nav: ['Home', 'Experience', 'Education', 'Driving', 'Contact'],
    menu: 'Menu', mode: 'Perception mode', simulation: 'Vehicle detection demo',
    role: 'ADAS R&D · Test Engineer / Project Lead',
    intro: 'Engineer from Centrale Nantes (Propulsion) focused on end-to-end ADAS testing and delivery, with V-model validation experience.',
    workAction: 'View experience', contactAction: 'Get in touch',
    stats: [['25', 'countries driven in'], ['113+', 'models driven'], ['≈200,000', 'kilometers driven']],
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Project Lead', period: 'Jan 2025 — Nov 2026',
          place: 'Beijing, China · Client: BMW Group R&D Center Beijing',
          body: 'Employed by ARRK Engineering, a Munich-based engineering consultancy, serving BMW Group R&D Center Beijing as client. Following V-model validation practices, managed end-to-end ADAS testing and delivery in China, drove issue closure, and led the test team.',
          points: [
            ['Cross-solution scope and seasonal testing', 'Combined scope across BMW in-house and Momenta solutions covered 12 models (including selected 2027–2030 BMW M and Rolls-Royce models) and over 1,000 test cases. Organized summer and durability tests and winter testing in Heihe, ensuring compliance with corporate standards and regulatory requirements.'],
            ['BMW in-house ADAS testing in China', 'Developed and implemented test plans, monitored complex road tests, handled data compliance and test-data analysis, and supported defect management to keep China testing on schedule.'],
            ['Momenta issue closure', 'Supported defect management on the Momenta project and helped drive issue closure. The team closed over 20,000 issues in total, with most root causes identified within 3 days and hotfixes delivered within 1 week.'],
            ['SGTL delivery and test specifications', 'For SGTL (Stop & Go at Traffic Lights) on the Momenta program for BMW Neue Klasse, owned requirements management, development-to-validation closure, and delivery follow-through. Led drafting of test design and test case specifications and authored the SGTL user manual.'],
            ['Team management', 'Directly managed a 20-person team (10 on driving-function testing and development, 6 on integration testing, 3 on software deployment, and 1 on administrative support), with full responsibility for task allocation, performance reviews, time and attendance management, and recruiting.']
          ]
        },
        {
          company: 'Renault', role: 'ADAS Validation Intern', period: 'Apr 2024 — Sep 2024',
          place: 'Guyancourt, France · Renault Technocentre',
          body: 'At the Renault Technocentre in Guyancourt, supported tooling and signal-display updates for ADAS software alongside on-road vehicle testing, working in French and English.',
          points: [
            ['SWEET420 tooling update', 'Updated supporting tool interfaces and sensor-signal display logic for the SWEET420 ADAS software release to support R&D teams with signal monitoring, version debugging, and on-road issue diagnosis.'],
            ['Road testing and calibration', 'Participated in on-road ADAS testing and collaborated with suppliers on parameter calibration in support of vehicle validation.'],
            ['Internal manual for global teams', 'Authored an internal work manual for global R&D teams, documenting tooling workflows and test procedures for reuse across sites.']
          ]
        },
        {
          company: 'Orange', role: 'Course Project · Cloud Hosting Consulting', period: 'Sep 2023 — Mar 2024',
          place: 'Nantes, France (Remote)',
          body: 'Conducted a data-driven assessment of cloud hosting providers serving French overseas departments from Nantes, working in French.',
          points: [
            ['Service reliability evaluation', 'Led a data-driven evaluation of cloud hosting providers in La Réunion and Mayotte (French overseas departments), focusing on service uptime reliability and performance metrics.'],
            ['Benchmarking and recommendations', 'Conducted competitive benchmarking of regional infrastructure solutions and service level agreements (SLAs), applying market research methods to write a formal consulting report with actionable strategic recommendations for the client.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Manufacturing Intern', period: 'Jun 2023 — Aug 2023',
          place: 'Yizhuang, Beijing · Engine Plant',
          body: 'Manufacturing-focused internship at the engine plant in Yizhuang, Beijing, contributing to an internal project on production quality analysis.',
          points: [
            ['Quality diagnosis support', 'Contributed to an internal innovation project at the engine plant, developing a tool to help engineers quickly locate production-line quality issues.'],
            ['SQL queries and traceability', 'Built SQL query and analysis logic to trace production data and identify the causes of line quality anomalies faster and more accurately, improving troubleshooting efficiency.']
          ]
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
              degree: 'Diplôme d’Ingénieur | Propulsion Systems', date: 'Sep 2022 — Dec 2024',
              tracks: [
                ['Modules · Propulsion', 'Internal combustion engines, hydrogen-powered vehicles, battery electric vehicles, hybrid vehicles, aircraft, ships and rockets, zero-emission vehicles, aerospace engines, fluid dynamics simulation, turbines and nozzles, batteries, electric motors and thermal management, machine learning.'],
                ['Modules · International Business', 'Entrepreneurship, management, marketing, finance, law, negotiation, sales.']
              ]
            }
          ],
          projectsTitle: 'Academic projects',
          projects: [
            ['bus', 'Hydrogen fuel-cell bus', 'Well-to-Wheel (WTW) carbon calculation for an 18 m hydrogen fuel cell articulated city bus.'],
            ['truck', 'E-fuel hybrid truck', 'Rotterdam–Marseille e-Fuel hybrid heavy-duty truck economics and carbon calculation.'],
            ['car', 'Peugeot 208 powertrain', 'Peugeot 208 powertrain optimization and simulation on GT-Suite and AMESim.']
          ]
        },
        {
          name: 'Jilin University', place: 'Changchun, China',
          programs: [
            {
              degree: 'Bachelor of Engineering (B.Eng.) | Civil Engineering', date: 'Sep 2018 — Jun 2022',
              detail: 'Undergraduate degree in Civil Engineering, including one academic year of joint training at Centrale Nantes in France.',
              activities: [
                'Served as class representative',
                ['Led the reporting team at ', { label: 'Jilin University TV', href: jluTV }],
                ['Gained initial experience in entrepreneurship and business operations through ', { label: 'Enactus', href: enactus }, ' projects'],
                'Produced and publicly screened two short art films'
              ]
            },
            {
              degree: 'Joint Academic Program with Centrale Nantes', date: 'Sep 2021 — Jun 2022',
              detail: '2021.09–2022.06 joint academic program between Jilin University and Centrale Nantes (equivalent to a one-year study exchange). Courses taken during the joint program: programming, big data, databases, building structural design, industrial modeling, and business studies.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Driving & languages',
      drivingTitle: 'Driving and vehicle testing',
      driving: [
        'Chinese C1D Driver’s License: 8 years since issue, ~200,000 km.',
        'Driving experience in 25 countries and 113 vehicle models, including prototypes and circuit race cars.',
        'BMW driving qualifications: E0 / E1 (emergency avoidance) and B0 / B1 (gymkhana, drift, track).',
        'High-voltage work permit for electric vehicles: ELF / HV-1.',
        'BMW Group R&D internal karting champion.'
      ],
      languagesTitle: 'Languages',
      languages: [['Mandarin Chinese', 'Native'], ['English', 'Fluent (working language)'], ['French', 'B2']]
    },
    contact: {
      title: 'Get in touch', body: 'For opportunities or collaborations in ADAS testing and validation, test delivery, or project leadership, please get in touch by email.', email: 'Send email', resume: 'View CV',
      address: 'Email address', copy: 'Copy address', copied: 'Copied', manual: 'Copy manually', openMail: 'Open email app', close: 'Close'
    },
    back: 'Back to top'
  },
  fr: {
    path: 'fr', name: 'Pengfei Liu', localeName: 'Français',
    title: 'Pengfei Liu | R&D ADAS · Ingénieur d’essais · Chef de projet',
    description: 'Pengfei Liu, ingénieur diplômé de Centrale Nantes (propulsion), profil R&D ADAS, essais et conduite de projet. Expérience de bout en bout des essais et de la livraison ADAS au service de BMW à Pékin et en validation ADAS chez Renault.',
    skip: 'Aller au contenu', navLabel: 'Navigation principale', languageLabel: 'Langue du site',
    nav: ['Accueil', 'Expérience', 'Formation', 'Conduite', 'Contact'],
    menu: 'Menu', mode: 'Mode perception', simulation: 'Simulation de détection',
    role: 'R&D ADAS · Ingénieur d’essais / Chef de projet',
    intro: 'Ingénieur de Centrale Nantes (propulsion), orienté essais et livraison ADAS de bout en bout et cycle en V.',
    workAction: 'Voir le parcours', contactAction: 'Contact',
    stats: [['25', 'pays parcourus'], ['113+', 'modèles conduits'], ['≈200 000', 'kilomètres parcourus']],
    experience: {
      title: 'Expérience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Chef de projet', period: 'Janv. 2025 — nov. 2026',
          place: 'Pékin, Chine · Client : BMW Group, Centre de R&D de Pékin',
          body: 'Salarié d’ARRK Engineering, société de conseil en ingénierie basée à Munich, au service du client BMW Group, Centre de R&D de Pékin : application de la méthodologie du cycle en V, essais et livraison de bout en bout de systèmes ADAS en Chine, suivi de clôture des anomalies et encadrement de l’équipe de test.',
          points: [
            ['Périmètre global des deux solutions et essais saisonniers', 'Cumul des solutions interne BMW et Momenta : 12 modèles au total (dont certains BMW M et Rolls-Royce pour 2027–2030) et plus de 1 000 cas de test. Essais d’été et d’endurance organisés et essais d’hiver à Heihe, conformes aux normes du constructeur et à la réglementation.'],
            ['Solution ADAS interne BMW — essais en Chine', 'Responsable des essais en Chine de la solution ADAS interne BMW : plans d’essais élaborés et mis en œuvre, suivi des essais routiers complexes, conformité et analyse des données de test, participation à la gestion des anomalies pour assurer le respect du planning.'],
            ['Momenta — gestion et clôture des anomalies', 'Participation à la gestion des anomalies et au suivi de clôture sur le projet Momenta. L’équipe a clôturé plus de 20 000 anomalies, dont la majorité avec la cause racine identifiée sous 3 jours et un hotfix livré sous 1 semaine.'],
            ['SGTL — livraison et spécifications d’essais', 'Sur SGTL (Stop & Go aux feux) dans le projet Momenta pour BMW Neue Klasse : gestion des exigences, boucle développement-validation et avancement de la livraison ; animation de la rédaction des spécifications de conception des essais et des spécifications de cas de test, et rédaction du manuel utilisateur SGTL.'],
            ['Management d’équipe', 'Encadrement direct de 20 personnes (10 aux essais et au développement des fonctions de conduite, 6 aux essais d’intégration, 3 au déploiement logiciel et 1 à l’appui administratif) ; responsabilité complète de l’affectation des tâches, des évaluations de performance, du suivi des présences et du recrutement.']
          ]
        },
        {
          company: 'Renault', role: 'Stagiaire validation ADAS', period: 'Avr. 2024 — sept. 2024',
          place: 'Guyancourt, France · Technocentre Renault',
          body: 'Au Technocentre Renault de Guyancourt, adaptation des outils d’ingénierie et participation aux essais ADAS sur route, en français et en anglais.',
          points: [
            ['Outils pour la version SWEET420', 'Mise à jour au Technocentre Renault des interfaces d’outils et de la logique d’affichage des signaux capteurs pour la version ADAS SWEET420, afin de soutenir la surveillance des signaux, le débogage et le diagnostic des équipes R&D.'],
            ['Essais sur route et calibration', 'Participation aux essais ADAS sur route et calibration des paramètres avec les fournisseurs pour appuyer la validation sur véhicule.'],
            ['Manuel interne mondial', 'Rédaction d’un manuel interne pour les équipes R&D mondiales, partageant les procédures d’outillage et de test à l’échelle du groupe.']
          ]
        },
        {
          company: 'Orange', role: 'Projet académique · Conseil cloud', period: 'Sept. 2023 — mars 2024',
          place: 'Nantes (distanciel)',
          body: 'Étude de conseil menée en distanciel depuis Nantes sur les services d’hébergement cloud destinés aux départements d’outre-mer. Langue de travail : français.',
          points: [
            ['Évaluation de la disponibilité', 'Évaluation fondée sur les données des fournisseurs d’hébergement cloud à La Réunion et à Mayotte (départements d’outre-mer français), centrée sur la fiabilité de la disponibilité du service (uptime) et les indicateurs de performance.'],
            ['Benchmark et recommandations', 'Benchmarks concurrentiels des solutions d’infrastructure régionales et des accords de niveau de service (SLA) ; rédaction d’un rapport de conseil formel appuyé sur des méthodes d’étude de marché, assorti de recommandations stratégiques opérationnelles pour le commanditaire.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Stagiaire production', period: 'Juin 2023 — août 2023',
          place: 'Yizhuang, Pékin · Usine de moteurs',
          body: 'Stage à dominante production au sein de l’usine de moteurs de Yizhuang à Pékin, centré sur la traçabilité des données et la localisation des défauts qualité en ligne.',
          points: [
            ['Outil de localisation des défauts', 'Participation à un projet d’innovation interne au sein de l’usine de moteurs et développement d’un outil aidant les ingénieurs à localiser rapidement les problèmes de qualité sur les lignes de production.'],
            ['Requêtes SQL et traçabilité', 'Requêtes et analyses SQL permettant de retracer les données de fabrication et d’identifier l’origine des anomalies de production plus rapidement et plus précisément, améliorant l’efficacité des dépannages.']
          ]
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
              degree: 'Diplôme d’ingénieur | Spécialité Systèmes de propulsion', date: 'Sept. 2022 — déc. 2024',
              tracks: [
                ['Modules · Propulsion', 'Moteurs à combustion interne, véhicules à hydrogène, véhicules électriques à batterie, véhicules hybrides, avions, navires et fusées, véhicules zéro émission, moteurs aéronautiques et spatiaux, simulation en mécanique des fluides, turbines et tuyères, batteries, moteurs électriques et gestion thermique, machine learning.'],
                ['Modules · International Business', 'Entrepreneuriat, management, marketing, finance, droit, négociation, vente.']
              ]
            }
          ],
          projectsTitle: 'Projets universitaires',
          projects: [
            ['bus', 'Bus à pile à combustible', 'Bilan carbone Well-to-Wheel (WTW) d’un bus urbain articulé de 18 m à pile à combustible hydrogène.'],
            ['truck', 'Poids lourd hybride à e-fuel', 'Analyse économique et bilan carbone du fret Rotterdam–Marseille en poids lourd hybride à e-fuel.'],
            ['car', 'Groupe motopropulseur de la Peugeot 208', 'Optimisation et simulation des performances du groupe motopropulseur d’une Peugeot 208 sur GT-Suite et AMESim.']
          ]
        },
        {
          name: 'Université de Jilin', place: 'Changchun, Chine',
          programs: [
            {
              degree: 'Bachelor of Engineering (B.Eng.) | Génie civil', date: 'Sept. 2018 — juin 2022',
              detail: 'Diplôme de bachelor en génie civil, incluant une année de formation conjointe à Centrale Nantes en France.',
              activities: [
                'Délégué de classe',
                ['Responsable de l’équipe de reporters de la ', { label: 'télévision de l’Université de Jilin', href: jluTV }],
                ['Initiation à l’entrepreneuriat et à la gestion opérationnelle à travers les projets d’', { label: 'Enactus', href: enactus }],
                'Réalisation et projection publique de deux courts métrages artistiques'
              ]
            },
            {
              degree: 'Formation conjointe Université du Jilin – Centrale Nantes', date: 'Sept. 2021 — juin 2022',
              detail: 'Programme de formation conjointe entre l’Université du Jilin et Centrale Nantes (équivalent d’une année d’échange universitaire). Cours suivis pendant l’année conjointe : programmation, big data, bases de données, conception de structures bâtimentaires, modélisation industrielle, sciences de gestion.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Conduite et langues',
      drivingTitle: 'Conduite et essais sur véhicule',
      driving: [
        'Permis chinois C1D — 8 ans de permis, env. 200 000 km.',
        [
          'Échange possible contre un permis français de ',
          { label: 'catégories B et A2', href: 'https://www.service-public.gouv.fr/particuliers/vosdroits/F1460' },
          ' dès l’établissement de la résidence normale en France, sous réserve des conditions de l’',
          { label: 'accord franco-chinois', href: 'https://www.legifrance.gouv.fr/jorf/id/JORFSCTA000043944879' }, '.'
        ],
        'Expérience de conduite dans 25 pays et sur 113 modèles, dont des prototypes et des véhicules de course.',
        'Qualifications conduite BMW : E0 / E1 (évitement d’urgence) et B0 / B1 (gymkhana, drift, circuit).',
        'Habilitation haute tension pour véhicules électriques : ELF / HV-1.',
        'Victoire au karting — champion interne du centre R&D de BMW Group.'
      ],
      languagesTitle: 'Langues',
      languages: [['Mandarin', 'Langue maternelle'], ['Anglais', 'Courant (langue de travail)'], ['Français', 'B2']]
    },
    contact: {
      title: 'Contact', body: 'Pour toute opportunité ou collaboration en essais et validation ADAS, livraison de tests ou direction de projet, privilégiez le courriel.', email: 'Envoyer un e-mail', resume: 'Voir le CV',
      address: 'Adresse e-mail', copy: 'Copier l’adresse', copied: 'Adresse copiée', manual: 'Copier manuellement', openMail: 'Ouvrir la messagerie', close: 'Fermer'
    },
    back: 'Retour en haut'
  },
  ja: {
    path: 'ja', name: 'Pengfei Liu', localeName: '日本語',
    title: 'Pengfei Liu｜ADAS研究開発・テストエンジニア・プロジェクトリーダー',
    description: 'Pengfei LiuはCentrale Nantesのエンジニアリング学位（推進システム専攻）を持つADAS研究開発・テスト・プロジェクト管理の専門家。BMW向けのADAS試験・納品経験とルノーでのADAS検証経験を有する。',
    skip: '本文へ', navLabel: 'メインナビゲーション', languageLabel: '表示言語',
    nav: ['ホーム', '職歴', '学歴', '運転経験', 'お問い合わせ'],
    menu: 'メニュー', mode: '認識モード', simulation: '車両検出デモ',
    role: 'ADAS研究開発・テストエンジニア / プロジェクトリーダー',
    intro: 'Centrale Nantesの工学学位（推進システム）。ADASの試験・納品とVモデル検証に対応。',
    workAction: '職歴を見る', contactAction: 'お問い合わせ',
    stats: [['25', '運転した国の数'], ['113+', '運転した車種数'], ['≈200,000', '総走行距離（km）']],
    experience: {
      title: '職歴',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'プロジェクトリーダー', period: '2025年1月 — 2026年11月',
          place: '中国・北京 · 顧客：BMWグループ北京研究開発センター',
          body: 'エンジニアリングコンサルティング会社ARRK Engineering（本社：ドイツ・ミュンヘン）に所属し、顧客であるBMWグループ北京研究開発センターのために、ADASシステムの中国での試験・検証、機能納品の推進、テストチームの管理を行った。',
          points: [
            ['両ソリューションの試験規模と季節試験', 'BMW自社開発とMomentaの2つのADASソリューションにまたがる試験範囲は、合計12車種（2027～2030年の一部BMW Mおよびロールス・ロイス車を含む）と1,000件以上のテストケースに及んだ。夏期試験と耐久試験を組織し、黒河（ヘイホー）での冬期試験も実施して、企業標準と法規への適合を確保した。'],
            ['BMW自社開発ADASの中国国内試験', 'BMW自社開発ADASソリューションの中国でのテストを担当し、テスト計画の策定と実行、複雑な公道テストの進行管理、データのコンプライアンスとテストデータ分析を行い、不具合管理にも参画して計画どおりの遂行を支えた。'],
            ['Momentaプロジェクトの課題クローズ', 'Momentaプロジェクトの不具合管理に参画し、課題解決を推進した。チーム全体で累計2万件以上の課題をクローズし、その多くで3日以内の根本原因特定と1週間以内のホットフィックス適用を実現した。'],
            ['SGTL機能の納品とテスト仕様', 'BMWノイエ・クラッセ向けMomentaプロジェクトにおいて、SGTL（信号機での停車・発進）機能の要件管理、開発クローズ、納品推進を担当。テスト設計仕様書とテストケース仕様書の作成を主導し、SGTLユーザーマニュアルを執筆した。'],
            ['20名チームの直接管理', '20名のチームを直接管理した（走行機能のテスト・開発10名、統合テスト6名、ソフトウェアデプロイ3名、事務サポート1名）。タスク配分、人事考課、勤怠管理、採用活動を含め、チーム運営全体に責任を持った。']
          ]
        },
        {
          company: 'Renault', role: 'ADAS検証インターン', period: '2024年4月 — 2024年9月',
          place: 'フランス・ギヤンクール · ルノー・テクノセンター',
          body: 'ルノー・テクノセンター（ギヤンクール）にて、ADASソフトウェア向けの検証ツール更新と公道テストに従事。業務言語はフランス語と英語。',
          points: [
            ['SWEET420向けツール更新', 'SWEET420 ADASソフトウェアバージョンに向け、付属ツールのインターフェースとセンサー信号の表示ロジックを更新し、開発チームの信号モニタリング、バージョンデバッグ、実車問題の切り分けを支援した。'],
            ['実車路テストとパラメータ調整', 'ADASの実車公道テストに参加し、サプライヤーと協力して関連パラメータのキャリブレーションを行い、車両検証を支えた。'],
            ['社内マニュアルの作成', '世界中の研究開発チーム向けに社内業務マニュアルを作成し、ツール操作と試験手順をグローバルに共有できる形にまとめた。']
          ]
        },
        {
          company: 'Orange', role: '課程プロジェクト · クラウド調査', period: '2023年9月 — 2024年3月',
          place: 'フランス・ナント（リモート）',
          body: 'ナントからリモートで、フランス海外県向けのクラウドホスティング事業者評価を行うコンサルティング型の課程プロジェクト。業務言語はフランス語。',
          points: [
            ['稼働信頼性のデータ評価', 'フランス海外県レユニオン島とマヨットのクラウドホスティング事業者を対象に、稼働時間の信頼性（アップタイム）と性能指標に焦点を当てたデータ駆動の評価を主導した。'],
            ['競合ベンチマークと提案', '地域のインフラソリューションとサービスレベル契約（SLA）の競合ベンチマークを実施。市場調査の手法を用いて正式なコンサルティング報告書を作成し、依頼主に実行可能な戦略的提言を提示した。']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: '生産製造インターン', period: '2023年6月 — 2023年8月',
          place: '北京・亦荘 エンジン工場',
          body: '北京・亦荘のエンジン工場で生産製造分野のインターンとして、生産データの追跡とライン品質異常の特定を目的とする社内イノベーションプロジェクトに参加した。',
          points: [
            ['品質問題の特定ツール', '社内イノベーションプロジェクトに参加し、エンジニアが生産ラインの品質問題を迅速に特定できるようにするツールを開発した。'],
            ['SQLによるデータ分析', 'SQLを用いてデータクエリと分析ロジックを構築し、生産データの追跡とライン品質異常の原因特定を高速化・高精度化して、問題切り分けの効率を向上させた。']
          ]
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
              degree: 'Diplôme d’Ingénieur｜推進システム専攻', date: '2022年9月 — 2024年12月',
              tracks: [
                ['専門課程モジュール · 推進システム', '内燃機関、水素自動車、バッテリー電気自動車、ハイブリッド車、航空機・船舶・ロケット、ゼロエミッション車、航空宇宙エンジン、流体力学シミュレーション、タービンとノズル、バッテリー・電動モーター・熱管理、機械学習。'],
                ['専門課程モジュール · 国際ビジネス', '起業、マネジメント、市場、金融、法律、交渉、営業。']
              ]
            }
          ],
          projectsTitle: '在学中のプロジェクト',
          projects: [
            ['bus', '水素燃料電池バス', '水素燃料電池駆動の全長18mの連節式市街地バスについて、WTW（Well-to-Wheel）の炭素排出量を算出。'],
            ['truck', '合成燃料ハイブリッドトラック', 'e-Fuelを使用するハイブリッド大型トラックによるロッテルダム～マルセイユ間の貨物輸送の経済性と炭素排出量を算出。'],
            ['car', 'プジョー208のパワートレイン', 'GT-SuiteとAMESim（Simcenter Amesim）を用いて、プジョー208の動力性能の最適化とシミュレーションを実施。']
          ]
        },
        {
          name: '吉林大学', place: '中国・長春',
          programs: [
            {
              degree: '土木工学｜工学学士', date: '2018年9月 — 2022年6月',
              detail: '土木工学専攻の学士課程。在学中の1年間はフランスのCentrale Nantesで共同育成プログラムを履修。',
              activities: [
                'クラス代表を務める',
                [{ label: '吉林大学テレビ局', href: jluTV }, 'で取材チームを率いる'],
                [{ label: 'Enactus', href: enactus }, 'のプロジェクトで起業と事業運営を初めて経験'],
                '短編アート映画2作品を制作し、一般公開'
              ]
            },
            {
              degree: '共同育成プログラム（吉林大学・Centrale Nantes）', date: '2021年9月 — 2022年6月',
              detail: '吉林大学とCentrale Nantesの共同育成プログラムに参加（1年間の交換留学相当）。共同育成期間中の履修科目：プログラミング、ビッグデータ、データベース、建築構造設計、産業モデリング、商学。'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: '運転経験と言語',
      drivingTitle: '運転・車両試験',
      driving: [
        '中国C1D運転免許（取得から8年、累計走行距離約20万km）。',
        '25か国での運転経験と、計113車種（プロトタイプやサーキット用競技車両を含む）の運転実績。',
        'BMW社内運転資格：E0 / E1（緊急回避）、B0 / B1（ジムカーナ、ドリフト、サーキット走行）。',
        '電気自動車の高電圧作業許可：ELF / HV-1。',
        'BMWグループ研究開発センターの社内カート大会優勝。'
      ],
      languagesTitle: '言語',
      languages: [['中国語（普通話）', '母語'], ['英語', '流暢（業務で使用可能）'], ['フランス語', 'B2（業務で使用可能）']]
    },
    contact: {
      title: 'お問い合わせ', body: 'ADASのテスト検証、試験納品、プロジェクト管理に関する採用や協業のご相談は、メールでご連絡ください。', email: 'メールを送る', resume: '履歴書を見る',
      address: 'メールアドレス', copy: 'アドレスをコピー', copied: 'コピーしました', manual: '手動でコピー', openMail: 'メールアプリを開く', close: '閉じる'
    },
    back: 'ページ上部へ'
  },
  de: {
    path: 'de', name: 'Pengfei Liu', localeName: 'Deutsch',
    title: 'Pengfei Liu | ADAS-Entwicklung · Testingenieur · Projektleiter',
    description: 'Pengfei Liu, Absolvent von Centrale Nantes (Antriebssysteme), ist im Bereich ADAS-Entwicklung, Erprobung und Projektleitung tätig, mit durchgängiger ADAS-Testerfahrung im Kundenauftrag für BMW in Peking und ADAS-Validierung bei Renault.',
    skip: 'Zum Inhalt', navLabel: 'Hauptnavigation', languageLabel: 'Sprache der Website',
    nav: ['Start', 'Beruf', 'Studium', 'Fahrpraxis', 'Kontakt'],
    menu: 'Menü', mode: 'Sensormodus', simulation: 'Demo zur Fahrzeugerkennung',
    role: 'ADAS-Entwicklung · Testingenieur / Projektleiter',
    intro: 'Ingenieur von Centrale Nantes (Antrieb): durchgängige ADAS-Erprobung und Auslieferung, V-Modell-Praxis.',
    workAction: 'Berufserfahrung', contactAction: 'Kontakt',
    stats: [['25', 'Länder am Steuer'], ['113+', 'gefahrene Modelle'], ['≈200.000', 'gefahrene Kilometer']],
    experience: {
      title: 'Berufspraxis',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Projektleiter', period: 'Jan. 2025 — Nov. 2026',
          place: 'Peking, China · Kunde: BMW Group F&E-Zentrum Peking',
          body: 'Ich war bei ARRK Engineering, einem Ingenieurdienstleister mit Sitz in München, angestellt und arbeitete im Kundenauftrag für das BMW Group F&E-Zentrum Peking an der ADAS-Erprobung und -Auslieferung in China sowie an der Führung des Testteams.',
          points: [
            ['Gesamtumfang beider Lösungen und Saisonprüfungen', 'Der gemeinsame Umfang der BMW-eigenen und der Momenta-Lösungen umfasste 12 Modelle (darunter ausgewählte BMW M- und Rolls-Royce-Modelle für 2027–2030) und über 1.000 Testfälle. Ich organisierte Sommer- und Dauerlauferprobungen sowie Wintererprobungen in Heihe und stellte so die Einhaltung von Konzernstandards und gesetzlichen Vorgaben sicher.'],
            ['Erprobung des BMW-eigenen ADAS in China', 'Ich verantwortete die Erprobung des BMW-eigenen ADAS in China: Ich erstellte und setzte Testpläne um, begleitete komplexe Straßentests, verantwortete Datenkonformität und Testdatenanalyse und wirkte am Defektmanagement mit, damit die Tests planmäßig abliefen.'],
            ['Fehlerbehebung im Momenta-Projekt', 'Ich beteiligte mich am Defektmanagement und trieb die Fehlerbehebung im Momenta-Projekt voran. Das Team schloss insgesamt über 20.000 Fehler; bei den meisten gelang die Ursachenanalyse innerhalb von 3 Tagen und die Bereitstellung eines Hotfixes innerhalb von 1 Woche.'],
            ['SGTL-Auslieferung und Testdesign', 'Im Momenta-Projekt für BMW-Neue-Klasse-Modelle verantwortete ich das Anforderungsmanagement, den Entwicklungs- und Validierungsabschluss und die Lieferung von SGTL (Stop & Go an Ampeln). Ich leitete die Erstellung von Testdesign- und Testfallspezifikationen und verfasste das SGTL-Handbuch.'],
            ['Führung eines 20-köpfigen Teams', 'Ich führte ein Team von 20 Mitarbeitenden direkt (10 für Fahrfunktionstests und -entwicklung, 6 für Integrationstests, 3 für Software-Deployment und 1 für administrative Unterstützung) mit voller Verantwortung für Aufgabenverteilung, Leistungsbeurteilungen, Anwesenheitsverwaltung und Personalgewinnung.']
          ]
        },
        {
          company: 'Renault', role: 'Praktikant in der ADAS-Validierung', period: 'Apr. 2024 — Sept. 2024',
          place: 'Guyancourt, Frankreich · Renault Technocentre',
          body: 'Am Renault Technocentre in Guyancourt unterstützte ich die Anpassung von Entwicklungswerkzeugen für ADAS-Softwareversionen und die Durchführung von Straßentests. Arbeitssprachen waren Französisch und Englisch.',
          points: [
            ['Werkzeuganpassung für SWEET420', 'Für die ADAS-Softwareversion SWEET420 aktualisierte ich die Schnittstellen der zugehörigen Werkzeuge und die Anzeigelogik der Sensorsignale, um die Entwicklungsteams bei Signalmessung, Versions-Debugging und der Diagnose von Problemen im Fahrzeug zu unterstützen.'],
            ['Straßentests und Kalibrierung', 'Ich nahm an ADAS-Straßentests teil und stimmte Parameter gemeinsam mit Zulieferern ab, um die Erprobung im Fahrzeug zu unterstützen.'],
            ['Handbuch für globale Teams', 'Ich verfasste ein internes Handbuch für weltweite Entwicklungsteams, das Arbeitsabläufe mit den Werkzeugen und Testverfahren standortübergreifend dokumentierte.']
          ]
        },
        {
          company: 'Orange', role: 'Studienprojekt · Cloud-Beratung', period: 'Sept. 2023 — März 2024',
          place: 'Nantes, Frankreich (Remote)',
          body: 'Von Nantes aus führte ich remote eine datenbasierte Bewertung von Cloud-Hosting-Anbietern für französische Überseedépartements durch. Arbeitssprache war Französisch.',
          points: [
            ['Bewertung der Betriebszuverlässigkeit', 'Ich leitete die datenbasierte Bewertung von Cloud-Hosting-Anbietern auf La Réunion und Mayotte (französische Überseedépartements) mit Fokus auf die Zuverlässigkeit der Verfügbarkeit (Uptime) und Leistungskennzahlen.'],
            ['Benchmarking und Beratungsbericht', 'Ich führte Wettbewerbs-Benchmarkings regionaler Infrastrukturlösungen und Service-Level-Agreements (SLAs) durch und verfasste mit Methoden der Marktforschung einen formellen Beratungsbericht mit umsetzbaren strategischen Empfehlungen für den Auftraggeber.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Praktikant in der Fertigung', period: 'Juni 2023 — Aug. 2023',
          place: 'Yizhuang, Peking · Motorenwerk',
          body: 'Praktikum mit Fertigungsschwerpunkt im Motorenwerk in Yizhuang, Peking. Dort beteiligte ich mich an einem internen Projekt zur Analyse von Produktionsqualitätsdaten.',
          points: [
            ['Werkzeug zur Fehlerortung', 'Ich beteiligte mich an einem internen Innovationsprojekt im Motorenwerk und entwickelte ein Werkzeug, mit dem Ingenieure Qualitätsprobleme auf den Produktionslinien schneller lokalisieren konnten.'],
            ['SQL-Abfragen und Rückverfolgung', 'Ich baute SQL-Abfrage- und Analyselogik auf, um Produktionsdaten nachzuvollziehen und die Ursachen von Qualitätsanomalien auf den Linien schneller und präziser zu finden und so die Effizienz der Fehlerbehebung zu steigern.']
          ]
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
              degree: 'Diplôme d’Ingénieur | Antriebssysteme', date: 'Sept. 2022 — Dez. 2024',
              tracks: [
                ['Module · Antriebssysteme', 'Verbrennungsmotoren, wasserstoffbetriebene Fahrzeuge, batterieelektrische Fahrzeuge, Hybridfahrzeuge, Flugzeuge, Schiffe und Raketen, emissionsfreie Fahrzeuge, Luft- und Raumfahrtantriebe, Strömungssimulation, Turbinen und Düsen, Batterien, Elektromotoren und Thermomanagement, maschinelles Lernen.'],
                ['Module · Internationale Wirtschaft', 'Unternehmensgründung, Management, Marketing, Finanzen, Recht, Verhandlung, Vertrieb.']
              ]
            }
          ],
          projectsTitle: 'Studienprojekte',
          projects: [
            ['bus', 'Wasserstoffbus mit Brennstoffzelle', 'Well-to-Wheel (WTW)-Bilanz der CO₂-Emissionen eines 18 m langen Stadtgelenkbusses mit Wasserstoff-Brennstoffzelle.'],
            ['truck', 'Hybrid-Lkw mit e-Fuel', 'Analyse der Transportwirtschaftlichkeit und CO₂-Emissionen eines e-Fuel-betriebenen schweren Hybrid-Lkw auf der Strecke Rotterdam–Marseille.'],
            ['car', 'Antriebsstrang des Peugeot 208', 'Simulation und Optimierung der Antriebsleistung eines Peugeot 208 auf den Plattformen GT-Suite und AMESim.']
          ]
        },
        {
          name: 'Jilin-Universität', place: 'Changchun, China',
          programs: [
            {
              degree: 'Bachelor of Engineering (B.Eng.) | Bauingenieurwesen', date: 'Sept. 2018 — Juni 2022',
              detail: 'Bachelorstudium im Bauingenieurwesen mit einem einjährigen Studienaufenthalt bei Centrale Nantes in Frankreich.',
              activities: [
                'Klassensprecher',
                ['Leitung des Reporterteams bei ', { label: 'Jilin University TV', href: jluTV }],
                ['Erste Erfahrungen in Unternehmensgründung und Betriebsführung durch Projekte von ', { label: 'Enactus', href: enactus }],
                'Produktion und öffentliche Vorführung zweier künstlerischer Kurzfilme'
              ]
            },
            {
              degree: 'Gemeinsames Studienprogramm mit Centrale Nantes', date: 'Sept. 2021 — Juni 2022',
              detail: 'Gemeinsames Studienprogramm zwischen der Jilin-Universität und Centrale Nantes (09/2021–06/2022, entspricht einem einjährigen Austauschstudium). Im Rahmen des Programms belegte Kurse: Programmierung, Big Data, Datenbanken, Bauwerksplanung, industrielle Modellierung und Betriebswirtschaft.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Fahrpraxis und Sprachen',
      drivingTitle: 'Fahrpraxis und Fahrzeugerprobung',
      driving: [
        'Chinesischer Führerschein der Klasse C1D: 8 Jahre im Besitz, etwa 200.000 km gefahren.',
        'Fahrpraxis in 25 Ländern und auf 113 Fahrzeugmodellen, darunter Prototypen und Rennwagen für geschlossene Strecken.',
        'BMW-interne Fahrerqualifikationen: E0 / E1 (Notmanöver) und B0 / B1 (Gymkhana, Drift, Rennstrecke).',
        'Qualifikation für Hochvoltarbeiten an Elektrofahrzeugen: ELF / HV-1.',
        'Sieger eines internen Kartrennens im Forschungs- und Entwicklungszentrum der BMW Group.'
      ],
      languagesTitle: 'Sprachen',
      languages: [['Mandarin', 'Muttersprache'], ['Englisch', 'Fließend (Arbeitssprache)'], ['Französisch', 'B2 (Arbeitssprache)']]
    },
    contact: {
      title: 'Kontakt', body: 'Für Stellenangebote oder eine Zusammenarbeit in der ADAS-Erprobung und -Validierung, Testauslieferung oder im Projektmanagement erreichen Sie mich per E-Mail.', email: 'E-Mail senden', resume: 'Lebenslauf ansehen',
      address: 'E-Mail-Adresse', copy: 'Adresse kopieren', copied: 'Kopiert', manual: 'Manuell kopieren', openMail: 'E-Mail-App öffnen', close: 'Schließen'
    },
    back: 'Nach oben'
  },
  es: {
    path: 'es', name: 'Pengfei Liu', localeName: 'Español',
    title: 'Pengfei Liu | I+D ADAS · Ingeniero de pruebas · Jefe de proyecto',
    description: 'Pengfei Liu, ingeniero graduado de Centrale Nantes (Sistemas de propulsión), dedicado a I+D ADAS, pruebas y dirección de proyectos, con experiencia integral de pruebas y entrega ADAS para BMW en Pekín y en validación ADAS en Renault.',
    skip: 'Saltar al contenido', navLabel: 'Navegación principal', languageLabel: 'Idioma del sitio',
    nav: ['Inicio', 'Experiencia', 'Formación', 'Conducción', 'Contacto'],
    menu: 'Menú', mode: 'Modo de percepción', simulation: 'Demostración de detección de vehículos',
    role: 'I+D ADAS · Ingeniero de pruebas / Jefe de proyecto',
    intro: 'Ingeniero de Centrale Nantes (propulsión): pruebas y entrega ADAS de extremo a extremo, método V-model.',
    workAction: 'Experiencia', contactAction: 'Contacto',
    stats: [['25', 'países al volante'], ['113+', 'modelos conducidos'], ['≈200.000', 'kilómetros recorridos']],
    experience: {
      title: 'Experiencia',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Jefe de proyecto', period: 'Ene 2025 — Nov 2026',
          place: 'Pekín, China · Cliente: Centro de I+D de BMW Group en Pekín',
          body: 'Trabajé en plantilla de ARRK Engineering, consultora de ingeniería con sede en Múnich, prestando servicio a nuestro cliente BMW Group, Centro de I+D de Pekín, en las pruebas y la entrega de sistemas ADAS en China y en la gestión del equipo de pruebas.',
          points: [
            ['Alcance conjunto y pruebas estacionales', 'El alcance combinado de las soluciones ADAS propias de BMW y de Momenta abarcó 12 modelos (incluidos algunos BMW M y Rolls-Royce de 2027 a 2030) y más de 1.000 casos de prueba. Organicé pruebas de verano y de durabilidad, además de pruebas de invierno en Heihe, garantizando el cumplimiento de las normas corporativas y de la normativa vigente.'],
            ['Pruebas en China del ADAS propio de BMW', 'Me encargué de las pruebas en China de la solución ADAS propia de BMW: elaboré y ejecuté planes de prueba, seguí pruebas en carretera complejas, gestioné la conformidad normativa de los datos y el análisis de datos de ensayo, y participé en la gestión de defectos para avanzar según el plan.'],
            ['Cierre de incidencias Momenta', 'Participé en la gestión de defectos e impulsé el cierre de problemas en el proyecto Momenta. El equipo cerró más de 20.000 incidencias en total, logrando en la mayoría identificar la causa raíz en 3 días y entregar un hotfix en 1 semana.'],
            ['Entrega de SGTL y especificaciones', 'En el proyecto Momenta para los modelos BMW Neue Klasse, me responsabilicé de la gestión de requisitos, el cierre del ciclo desarrollo-validación y el seguimiento de entrega de SGTL (parada y arranque en semáforos). Dirigí la redacción de las especificaciones de diseño de pruebas y de casos de prueba, y elaboré el manual de usuario de SGTL.'],
            ['Gestión directa de 20 personas', 'Dirigí directamente a un equipo de 20 personas (10 en pruebas y desarrollo de funciones de conducción, 6 en pruebas de integración, 3 en despliegue de software y 1 en apoyo administrativo), con plena responsabilidad sobre la asignación de tareas, las evaluaciones de desempeño, el control de asistencia y la selección de personal.']
          ]
        },
        {
          company: 'Renault', role: 'Becario de validación ADAS', period: 'Abr 2024 — Sep 2024',
          place: 'Guyancourt, Francia · Centro técnico Renault (Technocentre)',
          body: 'En el Technocentre de Renault en Guyancourt, apoyé la actualización de herramientas para versiones de software ADAS y las pruebas en carretera. Las lenguas de trabajo eran el francés y el inglés.',
          points: [
            ['Actualización de herramientas para SWEET420', 'Actualicé las interfaces de las herramientas de apoyo y la lógica de visualización de señales de los sensores para la versión de software ADAS SWEET420, facilitando a los equipos de I+D la supervisión de señales, la depuración de versiones y el diagnóstico de incidencias en carretera.'],
            ['Pruebas en carretera y calibración', 'Participé en pruebas ADAS en carretera y colaboré con proveedores en la calibración de parámetros para apoyar la validación en vehículo.'],
            ['Manual interno global', 'Redacté un manual interno de trabajo para los equipos de I+D de todo el mundo, documentando los procedimientos de herramientas y pruebas para su uso compartido.']
          ]
        },
        {
          company: 'Orange', role: 'Proyecto académico · Consultoría cloud', period: 'Sep 2023 — Mar 2024',
          place: 'Nantes, Francia (en remoto)',
          body: 'Realicé en remoto desde Nantes un estudio de consultoría sobre proveedores de alojamiento en la nube para los departamentos franceses de ultramar. Lengua de trabajo: francés.',
          points: [
            ['Evaluación de fiabilidad del servicio', 'Lideré una evaluación basada en datos de proveedores de alojamiento en la nube en La Reunión y Mayotte (departamentos franceses de ultramar), centrada en la fiabilidad del tiempo de actividad (uptime) y en indicadores de rendimiento.'],
            ['Benchmarking e informe de consultoría', 'Realicé análisis comparativos competitivos de soluciones de infraestructura regionales y acuerdos de nivel de servicio (SLA), aplicando métodos de investigación de mercados para redactar un informe formal con recomendaciones estratégicas aplicables para el cliente del proyecto.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Becario de producción', period: 'Jun 2023 — Ago 2023',
          place: 'Yizhuang, Pekín · Planta de motores',
          body: 'Prácticas orientadas a producción en la planta de motores de Yizhuang (Pekín), participando en un proyecto interno de análisis de calidad productiva.',
          points: [
            ['Herramienta de localización de defectos', 'Contribuí a un proyecto interno de innovación en la planta desarrollando una herramienta que ayuda a los ingenieros a localizar con rapidez los problemas de calidad en las líneas de producción.'],
            ['Consultas SQL y trazabilidad', 'Construí lógica de consulta y análisis en SQL para rastrear los datos de producción e identificar las causas de anomalías de calidad en la línea con mayor rapidez y precisión, mejorando la eficiencia de diagnóstico.']
          ]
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
              degree: 'Diplôme d’Ingénieur | Sistemas de propulsión', date: 'Sep 2022 — Dic 2024',
              tracks: [
                ['Módulos · Propulsión', 'Motores de combustión interna, vehículos de hidrógeno, vehículos eléctricos de batería, vehículos híbridos, aviones, barcos y cohetes, vehículos de cero emisiones, motores aeroespaciales, simulación de dinámica de fluidos, turbinas y toberas, baterías, motores eléctricos y gestión térmica, aprendizaje automático.'],
                ['Módulos · Negocios internacionales', 'Emprendimiento, gestión, marketing, finanzas, derecho, negociación, ventas.']
              ]
            }
          ],
          projectsTitle: 'Proyectos académicos',
          projects: [
            ['bus', 'Autobús de pila de combustible de hidrógeno', 'Cálculo de emisiones de carbono WTW (Well-to-Wheel) para un autobús urbano articulado de 18 m propulsado por pilas de combustible de hidrógeno.'],
            ['truck', 'Camión híbrido con e-Fuel', 'Cálculo de la economía del transporte y de las emisiones de carbono de un camión pesado híbrido que utiliza e-Fuel entre Róterdam y Marsella.'],
            ['car', 'Grupo motopropulsor del Peugeot 208', 'Optimización y simulación del rendimiento dinámico del Peugeot 208 sobre las plataformas GT-Suite y AMESim.']
          ]
        },
        {
          name: 'Universidad de Jilin', place: 'Changchun, China',
          programs: [
            {
              degree: 'Grado en Ingeniería (B.Eng.) | Ingeniería Civil', date: 'Sep 2018 — Jun 2022',
              detail: 'Grado en ingeniería civil que incluyó un año de formación conjunta en Francia, en Centrale Nantes.',
              activities: [
                'Fui delegado de clase',
                ['Dirigí el equipo de reporteros de ', { label: 'Jilin University TV', href: jluTV }],
                ['Adquirí mi primera experiencia en emprendimiento y gestión empresarial a través de proyectos de ', { label: 'Enactus', href: enactus }],
                'Produje dos cortometrajes artísticos y los proyecté en público'
              ]
            },
            {
              degree: 'Programa académico conjunto con Centrale Nantes', date: 'Sep 2021 — Jun 2022',
              detail: 'Programa académico conjunto entre la Universidad de Jilin y Centrale Nantes (equivalente a un año de intercambio). Asignaturas cursadas durante el programa: programación, macrodatos, bases de datos, diseño estructural de edificios, modelado industrial y estudios empresariales.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Conducción e idiomas',
      drivingTitle: 'Conducción y pruebas de vehículos',
      driving: [
        'Permiso de conducir chino C1D: 8 años de antigüedad y unos 200.000 km recorridos.',
        'Experiencia de conducción en 25 países y 113 modelos de vehículo, incluidos prototipos y coches de competición de circuito.',
        'Acreditaciones de conducción BMW: E0 / E1 (maniobras de emergencia) y B0 / B1 (gymkhana, derrape y circuito).',
        'Permiso de trabajo en alta tensión para vehículos eléctricos: ELF / HV-1.',
        'Campeón interno de karting del centro de I+D de BMW Group.'
      ],
      languagesTitle: 'Idiomas',
      languages: [['Chino mandarín', 'Lengua materna'], ['Inglés', 'Fluido (idioma de trabajo)'], ['Francés', 'B2 (idioma de trabajo)']]
    },
    contact: {
      title: 'Contacto', body: 'Para ofertas de empleo o propuestas de colaboración en pruebas y validación ADAS, entrega de ensayos o dirección de proyectos, escríbeme por correo electrónico.', email: 'Enviar correo', resume: 'Ver currículum',
      address: 'Correo electrónico', copy: 'Copiar dirección', copied: 'Copiada', manual: 'Copiar manualmente', openMail: 'Abrir aplicación de correo', close: 'Cerrar'
    },
    back: 'Volver arriba'
  },
  'zh-Hant': {
    path: 'zh-hant', name: '劉鵬飛', localeName: '繁體中文',
    title: '劉鵬飛 Pengfei Liu｜ADAS 研發 · 測試工程師 · 專案主管',
    description: '劉鵬飛（Pengfei Liu），南特中央理工學院工程師（動力系統方向），從事 ADAS 研發、測試工程與專案管理。具備端到端 ADAS 系統測試交付經驗，曾服務 BMW 北京研發中心並在雷諾從事 ADAS 驗證。',
    skip: '跳至主要內容', navLabel: '主導覽列', languageLabel: '網站語言',
    nav: ['首頁', '工作經歷', '教育背景', '駕駛資格', '聯絡方式'],
    menu: '選單', mode: '感知模式', simulation: '車輛偵測示範',
    role: 'ADAS 研發 · 測試工程師 / 專案主管',
    intro: '南特中央理工學院工程師（動力系統方向），專注端到端 ADAS 測試交付，熟悉 V-model 驗證流程。',
    workAction: '查看工作經歷', contactAction: '聯絡我',
    stats: [['25', '駕駛過的國家'], ['113+', '駕駛過的車型'], ['≈200,000', '累計里程（公里）']],
    experience: {
      title: '工作經歷',
      jobs: [
        {
          company: 'ARRK Engineering', role: '專案負責人', period: '2025.01 — 2026.11',
          place: '中國北京 · 服務客戶：BMW 集團北京研發中心',
          body: '任職於 ARRK Engineering（總部位於德國慕尼黑的工程顧問公司），服務客戶為 BMW 集團北京研發中心，負責 ADAS 系統在華測試驗證、功能交付推進與測試團隊管理。',
          points: [
            ['跨方案測試規模與季節性試驗', '測試範圍涵蓋 BMW 自研與 Momenta 兩類 ADAS 方案，合計涉及 12 款車型（含 2027–2030 年部分 BMW M 及 Rolls-Royce 車款），測試用例 1,000 餘條。組織夏測與耐久測試，並在黑河開展冬測，確保測試符合企業標準與法規要求。'],
            ['BMW 自研方案在華測試', '負責 BMW 自研 ADAS 方案在華測試：制定並落實測試計畫，跟進複雜路試執行，負責資料合規與測試資料分析，參與缺陷管理，確保測試任務按計畫推進。'],
            ['Momenta 專案問題閉環', '參與 Momenta 專案的缺陷管理與問題閉環推進。團隊累計閉環 2 萬餘個問題，推動多數問題在 3 天內完成根因定位、1 週內完成熱修復（Hotfix）。'],
            ['SGTL 功能交付與測試規格', '在 BMW 新世代（Neue Klasse）車款的 Momenta 專案中，負責 SGTL（紅綠燈啟停）功能的需求管理、開發閉環與交付推進；主持編寫測試設計規格與測試用例規格，並編寫 SGTL 使用者手冊。'],
            ['20 人團隊直接管理', '直接管理 20 人團隊（10 人負責行車功能測試與開發、6 人負責整合測試、3 人負責軟體部署、1 人負責行政支援），全面負責團隊的任務分配、績效考核、考勤管理與招聘工作。']
          ]
        },
        {
          company: '雷諾', role: 'ADAS 驗證實習生', period: '2024.04 — 2024.09',
          place: '法國居揚庫爾 · 雷諾技術中心',
          body: '在雷諾居揚庫爾技術中心參與輔助駕駛軟體版本的工具介面適配與實車路試協作，工作語言為法語與英語。',
          points: [
            ['SWEET420 版本工具介面更新', '面向 SWEET420 輔助駕駛軟體版本，完成配套工具介面與感測器訊號顯示邏輯的更新，支援研發團隊進行訊號監測、版本偵錯與實車問題排查。'],
            ['實車路試與參數標定', '參與 ADAS 實車道路測試，與供應商協作完成相關參數標定，支援實車驗證工作推進。'],
            ['全球研發手冊撰寫', '撰寫內部工作手冊供全球研發團隊使用，將工具操作流程與測試步驟整理為可跨團隊共用的文件。']
          ]
        },
        {
          company: 'Orange', role: '課程設計 · 雲端託管諮詢', period: '2023.09 — 2024.03',
          place: '法國南特（遠端）',
          body: '在南特以遠端方式針對法國海外省雲端代管服務商進行評估研究，工作語言為法語。',
          points: [
            ['可靠性數據評估', '主導針對法國海外省留尼旺島與馬約特雲端代管服務商的數據驅動評估，聚焦正常運作時間（uptime）可靠性與效能指標。'],
            ['競爭基準與諮詢報告', '開展競爭性基準測試，評估區域基礎設施解決方案及服務水準協議（SLA）；運用市場研究方法撰寫正式諮詢報告，為專案委託方提供可落地的策略建議。']
          ]
        },
        {
          company: '北京奔馳', role: '生產製造實習生', period: '2023.06 — 2023.08',
          place: '北京亦莊 · 引擎工廠',
          body: '在北京亦莊引擎工廠參與生產製造相關的內部創新專案，聚焦生產資料追溯與產線品質異常定位。',
          points: [
            ['產線品質定位工具', '參與企業內部創新專案，開發協助工程師快速定位車間生產線品質問題的工具。'],
            ['SQL 查詢與追溯分析', '基於 SQL 建立資料查詢與分析邏輯，協助工程師快速追溯生產資料、定位產線品質異常原因，提升問題排查效率與準確性。']
          ]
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
              degree: '工程師文憑（Diplôme d’Ingénieur）｜動力系統方向', date: '2022.09 — 2024.12',
              tracks: [
                ['主要專業課程模組 · 動力系統', '內燃機、氫燃料汽車、純電動車、混合動力汽車、飛機船舶與火箭、零排放汽車、航空太空引擎、流體力學模擬、渦輪與噴管、電池馬達與熱管理、機器學習。'],
                ['主要專業課程模組 · 國際商務', '創業、管理、市場、金融、法律、談判、銷售。']
              ]
            }
          ],
          projectsTitle: '在校專案',
          projects: [
            ['bus', '氫燃料電池公車', '計算氫燃料電池驅動的 18 公尺鉸接式市區公車的 WTW（Well-to-Wheel）碳排放。'],
            ['truck', '合成燃料重卡', '計算使用 e-Fuel 的混合動力重型卡車從鹿特丹到馬賽路線的貨運經濟性與碳排放。'],
            ['car', 'Peugeot 208 動力系統', '基於 GT-Suite 與 AMESim（Simcenter Amesim）平台完成 Peugeot 208 動力性能的優化與模擬。']
          ]
        },
        {
          name: '吉林大學', place: '中國長春',
          programs: [
            {
              degree: '土木工程｜工學學士', date: '2018.09 — 2022.06',
              detail: '土木工程專業工學學士，其中一年在法國南特中央理工學院參加聯合培養學習。',
                activities: [
                '擔任班級代表',
                ['帶領', { label: '吉林大學電視臺', href: jluTV }, '的採訪團隊'],
                ['透過', { label: 'Enactus', href: enactus }, '專案初次接觸創業與企業營運'],
                '製作兩部藝術短片並公開放映'
              ]
            },
            {
              degree: '聯合培養項目（吉林大學 × 南特中央理工學院）', date: '2021.09 — 2022.06',
              detail: '參加吉林大學與南特中央理工學院聯合培養項目（相當於交換學習一年）。聯合培養期間修讀課程：程式設計、大數據、資料庫、建築結構設計、工業建模、商科。'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: '駕駛資格與語言',
      drivingTitle: '駕駛與實車測試',
      driving: [
        '持有中國 C1D 駕照，駕齡 8 年，累計行駛約 20 萬公里。',
        '具備 25 個國家、113 款車型（含原型車與場地賽車）的駕駛經驗。',
        'BMW 內部駕駛資格：E0 / E1（緊急避險）、B0 / B1（金卡納、甩尾與賽道駕駛）。',
        '電動車高壓作業許可：ELF / HV-1。',
        '曾獲 BMW 集團研發中心內部卡丁車賽事冠軍。'
      ],
      languagesTitle: '語言',
      languages: [['華語', '母語'], ['英語', '流利（可作工作語言）'], ['法語', 'B2（可作工作語言，全法語完成實習與課程專案）']]
    },
    contact: {
      title: '聯絡方式', body: '如有 ADAS 測試驗證、實車測試交付或專案負責人方面的職缺或合作機會，歡迎透過電子郵件與我聯絡。', email: '傳送郵件', resume: '查看履歷',
      address: '電子郵件地址', copy: '複製地址', copied: '已複製', manual: '請手動複製', openMail: '開啟郵件應用程式', close: '關閉'
    },
    back: '回到頂端'
  },
  it: {
    path: 'it', name: 'Pengfei Liu', localeName: 'Italiano',
    title: 'Pengfei Liu | R&S ADAS · Ingegnere dei test · Responsabile di progetto',
    description: 'Pengfei Liu, ingegnere laureato presso Centrale Nantes (Sistemi di propulsione), opera in R&S ADAS, collaudo e direzione di progetto, con esperienza completa di test e consegna ADAS per BMW a Pechino e di validazione ADAS in Renault.',
    skip: 'Vai al contenuto', navLabel: 'Navigazione principale', languageLabel: 'Lingua del sito',
    nav: ['Home', 'Esperienza', 'Formazione', 'Guida', 'Contatti'],
    menu: 'Menu', mode: 'Modalità percezione', simulation: 'Dimostrazione del rilevamento dei veicoli',
    role: 'R&S ADAS · Ingegnere dei test / Responsabile di progetto',
    intro: 'Ingegnere di Centrale Nantes (propulsione): test e consegna ADAS end-to-end, validazione V-model.',
    workAction: 'Esperienza', contactAction: 'Contattami',
    stats: [['25', 'paesi in cui ho guidato'], ['113+', 'modelli guidati'], ['≈200.000', 'chilometri percorsi']],
    experience: {
      title: 'Esperienza',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Responsabile di progetto', period: 'Gen 2025 — Nov 2026',
          place: 'Pechino, Cina · Cliente: Centro R&S di BMW Group a Pechino',
          body: 'Sono stato dipendente di ARRK Engineering, società di consulenza ingegneristica con sede a Monaco di Baviera, al servizio del cliente BMW Group, Centro R&S di Pechino, per i test e la consegna di sistemi ADAS in Cina e per la gestione del team di collaudo.',
          points: [
            ['Ambito complessivo delle due soluzioni e prove stagionali', 'L’ambito combinato delle soluzioni ADAS interne BMW e di Momenta comprendeva 12 modelli (tra cui alcuni BMW M e Rolls-Royce del periodo 2027–2030) e oltre 1.000 casi di test. Ho organizzato prove estive e di durata e prove invernali a Heihe, garantendo il rispetto degli standard aziendali e delle normative vigenti.'],
            ['Collaudo in Cina della soluzione ADAS interna BMW', 'Ho diretto i test in Cina della soluzione ADAS interna BMW: ho elaborato e attuato piani di prova, seguito prove su strada complesse, gestito la conformità dei dati e l’analisi dei dati di collaudo e partecipato alla gestione dei difetti per mantenere i test secondo programma.'],
            ['Chiusura dei problemi nel progetto Momenta', 'Ho partecipato alla gestione dei difetti e contribuito a promuovere la chiusura dei problemi nel progetto Momenta. Il team ha chiuso complessivamente oltre 20.000 problemi, con la maggior parte risolta con identificazione della causa radice entro 3 giorni e rilascio di un hotfix entro 1 settimana.'],
            ['Consegna della funzione SGTL e specifiche di test', 'Nel progetto Momenta per i modelli BMW Neue Klasse mi sono occupato di gestione dei requisiti, chiusura del ciclo sviluppo-validazione e avanzamento della consegna della funzione SGTL (Stop & Go ai semafori). Ho coordinato la stesura delle specifiche di progettazione dei test e delle specifiche dei casi di prova e ho redatto il manuale utente SGTL.'],
            ['Gestione diretta di un team di 20 persone', 'Ho gestito direttamente un team di 20 persone (10 dedicati a test e sviluppo delle funzioni di guida, 6 ai test di integrazione, 3 al deployment del software e 1 al supporto amministrativo), con piena responsabilità su assegnazione dei compiti, valutazioni delle prestazioni, gestione delle presenze e selezione del personale.']
          ]
        },
        {
          company: 'Renault', role: 'Tirocinante in validazione ADAS', period: 'Apr 2024 — Set 2024',
          place: 'Guyancourt, Francia · Centro tecnico Renault (Technocentre)',
          body: 'Presso il Technocentre di Renault a Guyancourt, ho lavorato all’aggiornamento degli strumenti per versioni software ADAS e alle prove su strada. Ho lavorato in francese e inglese.',
          points: [
            ['Aggiornamento strumenti per SWEET420', 'Per la versione software ADAS SWEET420 ho aggiornato le interfacce degli strumenti di supporto e la logica di visualizzazione dei segnali dei sensori, supportando i team R&S nel monitoraggio dei segnali, nel debug delle versioni e nella diagnosi dei problemi su strada.'],
            ['Prove su strada e taratura', 'Ho partecipato alle prove ADAS su strada e ho collaborato con i fornitori per la taratura dei parametri a supporto della validazione sul veicolo.'],
            ['Manuale interno globale', 'Ho redatto un manuale interno di lavoro per i team R&S di tutto il mondo, documentando le procedure degli strumenti e di prova in modo riutilizzabile a livello globale.']
          ]
        },
        {
          company: 'Orange', role: 'Progetto universitario · Consulenza cloud', period: 'Set 2023 — Mar 2024',
          place: 'Nantes, Francia (da remoto)',
          body: 'Da Nantes, in modalità da remoto, ho condotto uno studio di consulenza sui fornitori di hosting cloud per i dipartimenti francesi d’oltremare. Lingua di lavoro: francese.',
          points: [
            ['Valutazione dell’affidabilità del servizio', 'Ho diretto una valutazione basata sui dati dei fornitori di hosting cloud alla Riunione e a Mayotte (dipartimenti francesi d’oltremare), concentrata sull’affidabilità della disponibilità del servizio (uptime) e sugli indicatori di prestazione.'],
            ['Benchmark e relazione di consulenza', 'Ho condotto benchmark competitivi di soluzioni infrastrutturali regionali e accordi sui livelli di servizio (SLA), applicando metodi di ricerca di mercato per redigere una relazione formale con raccomandazioni strategiche attuabili per il committente del progetto.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Tirocinante nella produzione', period: 'Giu 2023 — Ago 2023',
          place: 'Yizhuang, Pechino · Stabilimento motori',
          body: 'Tirocinio orientato alla produzione nello stabilimento motori di Yizhuang (Pechino), con partecipazione a un progetto interno dedicato ai dati di qualità produttiva.',
          points: [
            ['Strumento di localizzazione dei difetti', 'Ho partecipato a un progetto interno di innovazione nello stabilimento, contribuendo a sviluppare uno strumento che aiuta gli ingegneri a individuare rapidamente i problemi di qualità sulle linee di produzione.'],
            ['Query SQL e tracciabilità', 'Ho realizzato logiche di query e analisi in SQL che consentono di risalire ai dati di produzione e identificare le cause delle anomalie di qualità di linea più rapidamente e con maggiore precisione, migliorando l’efficienza diagnostica.']
          ]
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
              degree: 'Diplôme d’Ingénieur | Sistemi di propulsione', date: 'Set 2022 — Dic 2024',
              tracks: [
                ['Moduli · Propulsione', 'Motori a combustione interna, veicoli a idrogeno, veicoli elettrici a batteria, veicoli ibridi, aerei, navi e razzi, veicoli a zero emissioni, motori aerospaziali, simulazione fluidodinamica, turbine e ugelli, batterie, motori elettrici e gestione termica, apprendimento automatico.'],
                ['Moduli · Affari internazionali', 'Imprenditorialità, gestione, marketing, finanza, diritto, negoziazione, vendite.']
              ]
            }
          ],
          projectsTitle: 'Progetti universitari',
          projects: [
            ['bus', 'Autobus a celle a combustibile a idrogeno', 'Calcolo delle emissioni di carbonio WTW (Well-to-Wheel) per un autobus urbano articolato di 18 m alimentato a celle a combustibile a idrogeno.'],
            ['truck', 'Autocarro ibrido a e-Fuel', 'Calcolo dell’economicità del trasporto merci e delle emissioni di carbonio di un autocarro pesante ibrido alimentato a e-Fuel tra Rotterdam e Marsiglia.'],
            ['car', 'Gruppo motopropulsore della Peugeot 208', 'Ottimizzazione e simulazione delle prestazioni del gruppo motopropulsore di una Peugeot 208 sulle piattaforme GT-Suite e AMESim.']
          ]
        },
        {
          name: 'Università di Jilin', place: 'Changchun, Cina',
          programs: [
            {
              degree: 'Laurea in ingegneria (B.Eng.) | Ingegneria civile', date: 'Set 2018 — Giu 2022',
              detail: 'Laurea in ingegneria civile che include un anno di formazione congiunta a Centrale Nantes, in Francia.',
            activities: [
              'Sono stato rappresentante di classe',
              ['Ho coordinato la squadra di reporter di ', { label: 'Jilin University TV', href: jluTV }],
              ['Ho maturato le prime esperienze di imprenditorialità e gestione aziendale con i progetti di ', { label: 'Enactus', href: enactus }],
              'Ho prodotto due cortometraggi artistici e li ho proiettati in pubblico'
            ]
            },
            {
              degree: 'Programma di formazione congiunta con Centrale Nantes', date: 'Set 2021 — Giu 2022',
              detail: 'Programma di formazione congiunta tra l’Università di Jilin e Centrale Nantes (equivalente a un anno di scambio universitario). Corsi seguiti durante il programma: programmazione, big data, basi di dati, progettazione di strutture edilizie, modellazione industriale, discipline economiche e gestionali.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Guida e lingue',
      drivingTitle: 'Guida e collaudo di veicoli',
      driving: [
        'Patente cinese C1D: conseguita da 8 anni, circa 200.000 km percorsi.',
        'Esperienza di guida in 25 paesi e su 113 modelli di veicolo, inclusi prototipi e auto da corsa per circuiti.',
        'Qualifiche di guida interne BMW: E0 / E1 (manovre di emergenza) e B0 / B1 (gimkana, drifting, guida in pista).',
        'Permesso per lavori ad alta tensione su veicoli elettrici: ELF / HV-1.',
        'Vittoria nel campionato interno di karting del centro R&S di BMW Group.'
      ],
      languagesTitle: 'Lingue',
      languages: [['Cinese mandarino', 'Madrelingua'], ['Inglese', 'Fluente (lingua di lavoro)'], ['Francese', 'B2 (lingua di lavoro)']]
    },
    contact: {
      title: 'Contatti', body: 'Per opportunità di lavoro o collaborazioni nei test e nella validazione ADAS, nella consegna dei collaudi o nella direzione di progetti, contattami via email.', email: 'Invia email', resume: 'Vedi CV',
      address: 'Indirizzo email', copy: 'Copia indirizzo', copied: 'Copiato', manual: 'Copia manualmente', openMail: 'Apri l’app di posta', close: 'Chiudi'
    },
    back: 'Torna in alto'
  },
  sv: {
    path: 'sv', name: 'Pengfei Liu', localeName: 'Svenska',
    title: 'Pengfei Liu | ADAS FoU · Testingenjör · Projektledare',
    description: 'Pengfei Liu, ingenjörsexamen från Centrale Nantes (framdrivningssystem), verkar inom ADAS-utveckling, provning och projektledning, med genomgående erfarenhet av ADAS-provning och leverans för BMW i Peking samt ADAS-validering på Renault.',
    skip: 'Hoppa till innehållet', navLabel: 'Huvudmeny', languageLabel: 'Webbplatsens språk',
    nav: ['Start', 'Erfarenhet', 'Utbildning', 'Körning', 'Kontakt'],
    menu: 'Meny', mode: 'Perceptionsläge', simulation: 'Demonstration av fordonsdetektering',
    role: 'ADAS FoU · Testingenjör / Projektledare',
    intro: 'Ingenjör från Centrale Nantes (framdrivning): ADAS-provning och leverans, V-modellen.',
    workAction: 'Erfarenhet', contactAction: 'Kontakta mig',
    stats: [['25', 'länder jag kört i'], ['113+', 'körda bilmodeller'], ['≈200 000', 'körda kilometer']],
    experience: {
      title: 'Erfarenhet',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Projektledare', period: 'Jan 2025 — Nov 2026',
          place: 'Peking, Kina · Kund: BMW Groups FoU-center i Peking',
          body: 'Jag var anställd hos ARRK Engineering, ett teknikkonsultföretag med huvudkontor i München, och arbetade på kunduppdrag åt BMW Group:s FoU-center i Peking med provning och leverans av ADAS-system i Kina samt ledning av testteamet.',
          points: [
            ['Gemensam omfattning och säsongsprovning', 'Den samlade provningen av BMW:s egenutvecklade lösningar och Momentas lösningar omfattade 12 modeller (inklusive utvalda BMW M- och Rolls-Royce-modeller för 2027–2030) och över 1 000 testfall. Jag organiserade sommar- och hållbarhetstester samt vintertestning i Heihe, så att proven uppfyllde företagsstandarder och lagkrav.'],
            ['Provning i Kina av BMW:s egenutvecklade ADAS', 'Jag ansvarade för provningen i Kina av BMW:s egenutvecklade ADAS-lösning: tog fram och genomförde testplaner, följde upp komplexa vägtester, hanterade dataöverensstämmelse och testdataanalys och deltog i felhanteringen för att provningen skulle fortskrida enligt plan.'],
            ['Problemstängning i Momenta-projektet', 'Jag deltog i felhanteringen och bidrog till att driva problemstängningen i Momenta-projektet. Teamet stängde totalt över 20 000 problem, varvid de flesta fick grundorsaken identifierad inom 3 dagar och en snabbkorrigering (hotfix) levererad inom 1 vecka.'],
            ['SGTL-leverans och testspecifikationer', 'I Momenta-projektet för BMW:s Neue Klasse-modeller ansvarade jag för kravhantering, avslut av utvecklingen och uppföljning av leveransen av funktionen SGTL (stopp och start vid trafikljus). Jag ledde framtagandet av specifikationer för testdesign och testfall och skrev SGTL-användarhandboken.'],
            ['Direkt ledning av ett team på 20 personer', 'Jag ledde direkt ett team på 20 personer (10 inom provning och utveckling av körfunktioner, 6 inom integrationstestning, 3 inom programvarudistribution och 1 inom administrativt stöd) med fullt ansvar för arbetsfördelning, prestationsbedömningar, närvarohantering och rekrytering.']
          ]
        },
        {
          company: 'Renault', role: 'Praktikant inom ADAS-validering', period: 'Apr 2024 — Sep 2024',
          place: 'Guyancourt, Frankrike · Renault Technocentre',
          body: 'På Renaults tekniska centrum i Guyancourt arbetade jag med uppdateringar av verktyg för ADAS-mjukvaruversioner och med vägprov. Arbetsspråken var franska och engelska.',
          points: [
            ['Verktygsuppdatering för SWEET420', 'För mjukvaruversionen SWEET420 uppdaterade jag de tillhörande verktygens gränssnitt och visningslogiken för sensorsignaler, så att forsknings- och utvecklingsteamen fick stöd vid signalövervakning, versionsfelsökning och diagnostisering av fel på väg.'],
            ['Vägprov och parameterkalibrering', 'Jag deltog i ADAS-vägprov och samarbetade med leverantörer om kalibrering av relevanta parametrar för att stödja fordonsvalideringen.'],
            ['Intern arbetsmanual för globala team', 'Jag skrev en intern arbetsmanual för globala FoU-team där arbetsflöden med verktygen och testprocedurer dokumenterades för återanvändning.']
          ]
        },
        {
          company: 'Orange', role: 'Kursprojekt · Molnrådgivning', period: 'Sep 2023 — Mars 2024',
          place: 'Nantes, Frankrike (på distans)',
          body: 'Från Nantes genomförde jag på distans en konsultinriktad utvärdering av molnvärdleverantörer för franska utomeuropeiska departement. Arbetsspråk: franska.',
          points: [
            ['Utvärdering av drifttillförlitlighet', 'Jag ledde en datadriven utvärdering av molnvärdleverantörer på Réunion och Mayotte (franska utomeuropeiska departement) med fokus på drifttidens tillförlitlighet (uptime) och prestandaindikatorer.'],
            ['Benchmarking och konsultrapport', 'Jag genomförde konkurrensinriktade benchmarkstudier av regionala infrastrukturlösningar och servicenivåavtal (SLA) och skrev med marknadsundersökningsmetoder en formell konsultrapport med genomförbara strategiska rekommendationer för projektets beställare.']
          ]
        },
        {
          company: 'Mercedes-Benz (BBAC)', role: 'Praktikant inom produktion', period: 'Juni 2023 — Aug 2023',
          place: 'Yizhuang, Peking · Motortillverkning',
          body: 'Produktionsinriktad praktik på motortillverkningsanläggningen i Yizhuang, Peking, med deltagande i ett internt projekt om kvalitetsdata i produktionen.',
          points: [
            ['Verktyg för att hitta kvalitetsfel', 'Jag deltog i ett internt innovationsprojekt och utvecklade ett verktyg som hjälper ingenjörerna att snabbt lokalisera kvalitetsproblem på produktionslinjerna.'],
            ['SQL-frågor och spårbarhet', 'Jag byggde upp SQL-fråge- och analyslogik som gör det möjligt att spåra produktionsdata och identifiera orsakerna till kvalitetsavvikelser i linjen snabbare och mer exakt, vilket ökar felsökningseffektiviteten.']
          ]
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
              degree: 'Diplôme d’Ingénieur | Framdrivningssystem', date: 'Sep 2022 — Dec 2024',
              tracks: [
                ['Moduler · Framdrivningssystem', 'Förbränningsmotorer, vätgasfordon, batterielektriska fordon, hybridfordon, flygplan, fartyg och raketer, utsläppsfria fordon, flyg- och rymdmotorer, strömningsmekanisk simulering, turbiner och munstycken, batterier, elmotorer och värmehantering, maskininlärning.'],
                ['Moduler · Internationella affärer', 'Entreprenörskap, ledarskap, marknadsföring, finans, juridik, förhandling, försäljning.']
              ]
            }
          ],
          projectsTitle: 'Studentprojekt',
          projects: [
            ['bus', 'Vätgasbuss med bränsleceller', 'Beräkning av WTW-koldioxidutsläpp (Well-to-Wheel) för en 18 meter lång ledad stadsbuss driven av vätebränsleceller.'],
            ['truck', 'Hybridlastbil med e-Fuel', 'Beräkning av godsekonomi och koldioxidutsläpp för en tung hybridlastbil som använder e-Fuel på sträckan Rotterdam–Marseille.'],
            ['car', 'Drivlinan i Peugeot 208', 'Optimering och simulering av Peugeot 208:s rörelseprestanda på plattformarna GT-Suite och AMESim.']
          ]
        },
        {
          name: 'Jilinuniversitetet', place: 'Changchun, Kina',
          programs: [
            {
              degree: 'Teknisk kandidatexamen (B.Eng.) | Byggnadsteknik', date: 'Sep 2018 — Juni 2022',
              detail: 'Kandidatexamen i byggnadsteknik med ett års gemensamma studier vid Centrale Nantes i Frankrike.',
              activities: [
                'Jag var klassrepresentant',
                ['Jag ledde reportergruppen på ', { label: 'Jilin University TV', href: jluTV }],
                ['Jag fick min första erfarenhet av entreprenörskap och företagsdrift genom projekt inom ', { label: 'Enactus', href: enactus }],
                'Jag producerade två konstnärliga kortfilmer och visade dem offentligt'
              ]
            },
            {
              degree: 'Gemensamt studieprogram med Centrale Nantes', date: 'Sep 2021 — Juni 2022',
              detail: 'Gemensamt akademiskt program mellan Jilinuniversitetet och Centrale Nantes (09.2021–06.2022, motsvarar ett års utbytesstudier). Kurser under programmet: programmering, stordata, databaser, byggnadskonstruktion, industriell modellering och företagsekonomi.'
            }
          ]
        }
      ]
    },
    qualifications: {
      title: 'Körning och språk',
      drivingTitle: 'Körning och fordonsprovning',
      driving: [
        'Kinesiskt C1D-körkort: 8 år sedan utfärdandet, cirka 200 000 km körda.',
        'Körerfarenhet från 25 länder och 113 bilmodeller, inklusive prototyper och racerbilar för slutna banor.',
        'BMW:s interna förarbehörigheter: E0 / E1 (nödsituationsmanövrar) och B0 / B1 (gymkhana, drifting, bankörning).',
        'Behörighet för arbete med högvoltssystem i elbilar: ELF / HV-1.',
        'Vinnare av BMW Groups interna karttävling på forsknings- och utvecklingscentret.'
      ],
      languagesTitle: 'Språk',
      languages: [['Mandarin', 'Modersmål'], ['Engelska', 'Flytande (arbetsspråk)'], ['Franska', 'B2 (arbetsspråk)']]
    },
    contact: {
      title: 'Kontakt', body: 'Kontakta mig gärna via e-post om jobbmöjligheter eller samarbeten inom ADAS-provning och validering, testleverans eller projektledning.', email: 'Skicka e-post', resume: 'Visa CV',
      address: 'E-postadress', copy: 'Kopiera adress', copied: 'Kopierad', manual: 'Kopiera manuellt', openMail: 'Öppna e-postappen', close: 'Stäng'
    },
    back: 'Till sidans början'
  }
};
