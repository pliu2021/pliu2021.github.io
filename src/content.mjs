export const locales = {
  'zh-CN': {
    path: '', name: '刘鹏飞', localeName: '简体中文',
    title: '刘鹏飞｜自动驾驶研发工程师',
    description: '刘鹏飞，现居北京的 ADAS 研发工程师与项目负责人，专注实车验证、需求管理和项目交付。',
    skip: '跳到正文', navLabel: '主导航', languageLabel: '网站语言',
    nav: ['工作经历', '教育背景', '联系'],
    location: '中国 · 北京',
    role: '自动驾驶研发工程师 · 项目负责人',
    intro: '专注汽车辅助驾驶研发，拥有实车验证、需求管理和功能交付经验。',
    workAction: '查看工作经历', contactAction: '联系我',
    scene: { title: 'ADAS 感知模拟', ego: '本车', tracked: '检测车辆', distance: '跟车距离', pause: '暂停', play: '播放' },
    stats: [['25', '有驾驶经历的国家'], ['105+', '驾驶过的车型'], ['约 20 万', '累计驾驶公里数']],
    experience: {
      title: '工作经历',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS 项目负责人', period: '2025.01 — 2026.11',
          place: '北京 · 宝马集团研发中心',
          body: '任职期间由 ARRK 派驻宝马集团北京研发中心，兼任 ADAS 项目主管和实车测试工程师。',
          points: [
            '负责 BMW M 与劳斯莱斯相关辅助驾驶功能在中国的实车验证，协调季节性和耐久路测、数据分析及缺陷跟踪。',
            '参与 BMW Neue Klasse 的辅助驾驶开发与交付，带领需求规格团队编写测试设计和测试用例。',
            '协调驾驶体验团队的第三方人员与测试资源。'
          ]
        },
        {
          company: 'Renault', role: 'ADAS 研发实习生', period: '2024.04 — 2024.09',
          place: '法国 · 巴黎',
          body: '优化视觉与激光雷达的信号处理和传感器融合，参与实车路测及供应商标定，开发研发工具并编写内部手册。'
        },
        {
          company: 'Orange', role: '工学院咨询项目', period: '2023.09 — 2024.03',
          place: '留尼汪 · 马约特市场',
          body: '评估留尼汪与马约特的云托管服务商，对比服务可用性、性能及服务等级协议，并为 Orange 撰写咨询报告。'
        },
        {
          company: '北京奔驰', role: '数字化实习生', period: '2023.06 — 2023.08',
          place: '北京 · 发动机工厂',
          body: '为发动机工厂开发基于 SQL 的全栈生产响应工具，打通生产数据，支持工厂的工业 4.0 转型。'
        }
      ]
    },
    education: {
      title: '教育背景',
      schools: [
        {
          name: '南特中央理工大学', place: '法国 · 南特',
          programs: [
            ['通用工程师文凭', '2022.09 — 2024.12', '主修动力系统与载具，学习电动、混动和氢燃料动力系统，并修读国际商务。'],
            ['工程师培养预科', '2021.09 — 2022.06', '课程涵盖编程、数据、工业建模和商业基础。']
          ]
        },
        {
          name: '吉林大学', place: '中国 · 长春',
          programs: [['工学学士', '2018.09 — 2022.06', '含一年交换学习。']]
        }
      ],
      projectsTitle: '在校项目',
      projects: [
        ['氢燃料电池公交', '评估 18 米铰接式公交车的燃料全生命周期（WTW）碳排放。'],
        ['合成燃料重卡', '分析混动重卡使用 e-fuel 在鹿特丹至马赛线路上的运输成本和碳排放。'],
        ['标致 208 动力性能', '使用 GT-Suite 和 Simcenter Amesim 模拟并优化车辆动力性能。']
      ]
    },
    qualifications: {
      title: '驾驶资质与语言',
      drivingTitle: '驾驶与实车测试',
      driving: [
        '中国 C1D 驾照，拥有多国道路、原型车及赛道驾驶经历。',
        '宝马内部驾驶资质 E0/E1、B0/B1，覆盖紧急避险、金卡纳、漂移及赛道驾驶。',
        '电动车高压作业资质 ELF / HV-1。曾获宝马集团研发中心内部卡丁车赛冠军。'
      ],
      languagesTitle: '工作语言',
      languages: [['中文', '母语'], ['英语', '高级，工作语言'], ['法语', 'B2，曾用于工作']]
    },
    contact: {title: '保持联系', body: '欢迎交流辅助驾驶、实车验证与项目合作。', email: '发送邮件'},
    back: '回到顶部'
  },
  en: {
    path: 'en', name: 'Pengfei Liu', localeName: 'English',
    title: 'Pengfei Liu | ADAS Engineer & Project Lead',
    description: 'Pengfei Liu is a Beijing-based ADAS engineer and project lead with experience in vehicle validation, requirements and feature delivery.',
    skip: 'Skip to content', navLabel: 'Main navigation', languageLabel: 'Site language',
    nav: ['Experience', 'Education', 'Contact'],
    location: 'Beijing, China',
    role: 'ADAS Engineer & Project Lead',
    intro: 'I specialize in automotive driver assistance, with experience in on-road validation, requirements and feature delivery.',
    workAction: 'View experience', contactAction: 'Get in touch',
    scene: { title: 'ADAS perception simulation', ego: 'Ego vehicle', tracked: 'Detected vehicles', distance: 'Following distance', pause: 'Pause', play: 'Play' },
    stats: [['25', 'countries driven in'], ['105+', 'vehicle models driven'], ['≈ 200,000', 'kilometers driven']],
    experience: {
      title: 'Experience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'ADAS Project Lead', period: 'Jan 2025 — Nov 2026',
          place: 'Beijing · BMW Group R&D Center',
          body: 'Seconded by ARRK to BMW Group’s Beijing R&D center as an ADAS project lead and vehicle test engineer.',
          points: [
            'Led in-vehicle validation in China for driver assistance features on BMW M and Rolls-Royce programs, coordinating seasonal and endurance testing, data analysis and defect tracking.',
            'Supported driver assistance development and delivery for BMW Neue Klasse and led the requirements specification team in writing test designs and test cases.',
            'Coordinated contractor staffing and test resources for the driving experience team.'
          ]
        },
        {
          company: 'Renault', role: 'ADAS R&D Intern', period: 'Apr 2024 — Sep 2024',
          place: 'Paris, France',
          body: 'Improved camera and lidar signal processing and sensor fusion, supported road tests and calibration with suppliers, and developed engineering tools and internal documentation.'
        },
        {
          company: 'Orange', role: 'Engineering School Consulting Project', period: 'Sep 2023 — Mar 2024',
          place: 'Réunion and Mayotte markets',
          body: 'Benchmarked cloud hosting providers in Réunion and Mayotte on uptime, performance and service-level agreements, then delivered a consulting report to Orange.'
        },
        {
          company: 'Beijing Benz', role: 'Digitalization Intern', period: 'Jun 2023 — Aug 2023',
          place: 'Beijing · Engine plant',
          body: 'Built a full-stack, SQL-based production response tool for the engine plant, connecting production data to support its Industry 4.0 transition.'
        }
      ]
    },
    education: {
      title: 'Education',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, France',
          programs: [
            ['Diplôme d’ingénieur in General Engineering', 'Sep 2022 — Dec 2024', 'Specialized in propulsion systems and vehicles, with coursework in electric, hybrid and hydrogen powertrains and international business.'],
            ['Engineering Preparatory Program', 'Sep 2021 — Jun 2022', 'Completed coursework in programming, data, industrial modeling and business fundamentals.']
          ]
        },
        {
          name: 'Jilin University', place: 'Changchun, China',
          programs: [['Bachelor of Engineering', 'Sep 2018 — Jun 2022', 'Included a one-year exchange.']]
        }
      ],
      projectsTitle: 'Academic projects',
      projects: [
        ['Hydrogen fuel-cell bus', 'Assessed well-to-wheel carbon emissions for an 18-meter articulated city bus.'],
        ['E-fuel hybrid truck', 'Analyzed freight costs and carbon emissions for a hybrid heavy truck using e-fuel between Rotterdam and Marseille.'],
        ['Peugeot 208 powertrain', 'Simulated and optimized vehicle performance using GT-Suite and Simcenter Amesim.']
      ]
    },
    qualifications: {
      title: 'Driving & languages',
      drivingTitle: 'Driving and vehicle testing',
      driving: [
        'Chinese C1D license, with road, prototype and track driving experience across multiple countries.',
        'Internal BMW E0/E1 and B0/B1 driving qualifications for emergency maneuvers, gymkhana, drifting and track driving.',
        'ELF / HV-1 high-voltage qualification for EVs. Won an internal karting race at the BMW Group R&D center.'
      ],
      languagesTitle: 'Languages',
      languages: [['Mandarin Chinese', 'Native'], ['English', 'Advanced, working language'], ['French', 'B2, used professionally']]
    },
    contact: {title: 'Get in touch', body: 'I’m open to conversations about driver assistance, vehicle validation and project collaboration.', email: 'Email me'},
    back: 'Back to top'
  },
  fr: {
    path: 'fr', name: 'Pengfei Liu', localeName: 'Français',
    title: 'Pengfei Liu | Ingénieur ADAS et chef de projet',
    description: 'Pengfei Liu, ingénieur ADAS et chef de projet à Pékin, spécialisé dans la validation sur véhicule, les exigences et la livraison de fonctionnalités.',
    skip: 'Aller au contenu', navLabel: 'Navigation principale', languageLabel: 'Langue du site',
    nav: ['Expérience', 'Formation', 'Contact'],
    location: 'Pékin, Chine',
    role: 'Ingénieur ADAS et chef de projet',
    intro: 'Je suis spécialisé dans les aides à la conduite automobile, avec une expérience en validation sur route, en gestion des exigences et en livraison de fonctionnalités.',
    workAction: 'Voir mon expérience', contactAction: 'Me contacter',
    scene: { title: 'Simulation de perception ADAS', ego: 'Véhicule ego', tracked: 'Véhicules détectés', distance: 'Distance de suivi', pause: 'Pause', play: 'Lecture' },
    stats: [['25', 'pays où j’ai conduit'], ['105+', 'modèles de véhicules conduits'], ['≈ 200 000', 'kilomètres parcourus']],
    experience: {
      title: 'Expérience',
      jobs: [
        {
          company: 'ARRK Engineering', role: 'Chef de projet ADAS', period: 'Janv. 2025 — nov. 2026',
          place: 'Pékin · Centre R&D de BMW Group',
          body: 'En mission pour ARRK au centre R&D de BMW Group à Pékin, j’ai piloté des projets ADAS et réalisé des essais sur véhicule.',
          points: [
            'Piloter la validation en Chine des aides à la conduite pour des programmes BMW M et Rolls-Royce, en coordonnant les essais saisonniers et d’endurance, l’analyse des données et le suivi des anomalies.',
            'Contribuer au développement et à la livraison des aides à la conduite de BMW Neue Klasse et encadrer la rédaction des plans et cas de test par l’équipe chargée des exigences.',
            'Coordonner les prestataires et les moyens d’essai de l’équipe chargée de l’expérience de conduite.'
          ]
        },
        {
          company: 'Renault', role: 'Stagiaire R&D ADAS', period: 'Avr. 2024 — sept. 2024',
          place: 'Paris, France',
          body: 'Optimisation du traitement des signaux caméra et lidar et de la fusion de capteurs. Participation aux essais routiers et à la calibration avec les fournisseurs, développement d’outils et rédaction de documentation interne.'
        },
        {
          company: 'Orange', role: 'Projet de conseil en école d’ingénieurs', period: 'Sept. 2023 — mars 2024',
          place: 'Marchés de La Réunion et de Mayotte',
          body: 'Comparaison de prestataires d’hébergement cloud à La Réunion et à Mayotte selon la disponibilité, les performances et les engagements de niveau de service. Remise d’un rapport de conseil à Orange.'
        },
        {
          company: 'Beijing Benz', role: 'Stagiaire en transformation numérique', period: 'Juin 2023 — août 2023',
          place: 'Pékin · Usine de moteurs',
          body: 'Développement d’un outil full stack basé sur SQL pour accélérer la réponse aux incidents de production et relier les données de l’usine dans le cadre de sa transition vers l’industrie 4.0.'
        }
      ]
    },
    education: {
      title: 'Formation',
      schools: [
        {
          name: 'Centrale Nantes', place: 'Nantes, France',
          programs: [
            ['Diplôme d’ingénieur généraliste', 'Sept. 2022 — déc. 2024', 'Spécialisation en systèmes de propulsion et véhicules. Étude des motorisations électriques, hybrides et à hydrogène, ainsi que du commerce international.'],
            ['Année préparatoire au cursus ingénieur', 'Sept. 2021 — juin 2022', 'Enseignements en programmation, données, modélisation industrielle et gestion.']
          ]
        },
        {
          name: 'Université de Jilin', place: 'Changchun, Chine',
          programs: [['Bachelor en ingénierie', 'Sept. 2018 — juin 2022', 'Dont une année d’échange.']]
        }
      ],
      projectsTitle: 'Projets universitaires',
      projects: [
        ['Bus à pile à combustible', 'Évaluation des émissions de carbone du puits à la roue pour un bus urbain articulé de 18 mètres.'],
        ['Poids lourd hybride à e-fuel', 'Analyse des coûts de transport et des émissions de carbone d’un poids lourd hybride roulant à l’e-fuel entre Rotterdam et Marseille.'],
        ['Groupe motopropulseur de la Peugeot 208', 'Simulation et optimisation des performances avec GT-Suite et Simcenter Amesim.']
      ]
    },
    qualifications: {
      title: 'Conduite et langues',
      drivingTitle: 'Conduite et essais sur véhicule',
      driving: [
        'Permis chinois C1D. Expérience sur route, sur piste et au volant de prototypes dans plusieurs pays.',
        'Habilitations BMW E0/E1 et B0/B1 pour les manœuvres d’urgence, le gymkhana, le drift et la conduite sur circuit.',
        'Habilitation électrique ELF / HV-1 pour les véhicules électriques. Victoire à une course interne de karting du centre R&D de BMW Group.'
      ],
      languagesTitle: 'Langues',
      languages: [['Mandarin', 'Langue maternelle'], ['Anglais', 'Avancé, langue de travail'], ['Français', 'B2, utilisé au travail']]
    },
    contact: {title: 'Restons en contact', body: 'Échangeons sur les aides à la conduite, la validation sur véhicule et les possibilités de collaboration.', email: 'M’écrire'},
    back: 'Retour en haut'
  }
};
