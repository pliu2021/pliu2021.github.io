// Each row links to the evidence for its training scope and comparison.
const sources = {
  a9: ['BMW · A9 § 2.2.3 · PDF', 'https://edocs.tib.eu/files/e01fb16/864389841.pdf#page=61'],
  ams: ['AMS Group', 'https://www.ams-group.hu/en_GB/tesztsofor'],
  courses: ['BMW Partner Academy · FAQ', 'https://partner.academy/en/faqs'],
  track: ['TRIWO Testcenter', 'https://www.triwo-testcenter.de/en/fahrertraining/'],
  level1: ['Fahrzeugerprobung · 2017', 'https://www.fahrzeugerprobung.org/2017/09/21/welche-voraussetzungen-fuer-fahrerqualifikationen-gibt-es-auf-den-pruefgelaenden/'],
  toyota: ['Toyota Research Institute · PDF', 'https://amrd.toyota.com/app/uploads/2022/02/ATwhitepaper.pdf#page=30'],
  hv: ['BMW Partner Academy · HV-1', 'https://partner.academy/de/courses/item_46024'],
  porsche: ['Porsche Newsroom', 'https://newsroom.porsche.com/de/2022/innovation/porsche-hochvolt-batterie-reparatur-handel-26790.html'],
  dguv: ['DGUV 209-093 · PDF', 'https://publikationen.dguv.de/widgets/pdf/download/article/3982#page=30']
};

export const references = {
  B1: [sources.a9, sources.ams, sources.track, sources.level1],
  E1: [sources.courses, sources.ams, sources.track, sources.toyota],
  'HV-1': [sources.hv, sources.porsche, sources.dguv]
};

export const guides = {
  'zh-CN': {
    link: '查看资质详情',
    back: '返回驾驶资质',
    title: '个人驾驶与高压作业资质',
    intro: '持有宝马内部驾驶资质（B1、E1）及电动车高压作业资质（ELF / HV-1）。',
    comparison: '同类培训',
    sources: '延伸阅读',
    entries: {
      B1: {
        title: '试验场驾驶',
        scope: '侧重车辆操控与紧急避险。通过绕桩、制动避让和连续变道，练习判断车身姿态，识别转向不足和转向过度。',
        comparison: '戴姆勒 T1、博世 CAR011、保时捷 Basistraining 和大众 Grundkurs C / B。'
      },
      E1: {
        title: '原型车故障模拟',
        scope: '在模拟故障的场景中，识别车辆或辅助驾驶系统的异常反应，及时干预并保持车辆可控。',
        comparison: '丰田研究院的安全驾驶员培训包括封闭场地故障模拟与应急演练。'
      },
      'HV-1': {
        title: '电动车高压作业',
        scope: '识别高压部件与电气风险，掌握安全防护要求。在专业人员指导和监督下参与高压系统及部件作业。',
        comparison: '保时捷电气安全培训。德国 DGUV 体系下的相关培训包括研发与生产方向的 1E 和售后服务方向的 1S。'
      }
    }
  },
  en: {
    link: 'View qualifications',
    back: 'Back to driving qualifications',
    title: 'Driving and high-voltage qualifications',
    intro: 'BMW test driver qualifications (B1 and E1) and high-voltage work qualifications for electric vehicles (ELF / HV-1).',
    comparison: 'Similar training',
    sources: 'Further reading',
    entries: {
      B1: {
        title: 'Proving ground driving',
        scope: 'Vehicle control and emergency maneuvers. Slalom, evasive braking and double lane changes build awareness of vehicle dynamics, including understeer and oversteer.',
        comparison: 'Daimler T1, Bosch CAR011, Porsche Basistraining and Volkswagen Grundkurs C / B.'
      },
      E1: {
        title: 'Prototype fault simulation',
        scope: 'Recognizing unexpected responses from a prototype or its driver assistance systems and intervening to maintain control during simulated faults.',
        comparison: 'Toyota Research Institute trains safety drivers using simulated faults and emergency drills on closed courses.'
      },
      'HV-1': {
        title: 'High-voltage work on EVs',
        scope: 'Identifying high-voltage components, electrical hazards and protective measures. Work on high-voltage systems and components requires professional guidance and supervision.',
        comparison: 'Porsche electrical safety training. Germany’s DGUV framework covers development and production at level 1E and service at level 1S.'
      }
    }
  },
  fr: {
    link: 'Voir les qualifications',
    back: 'Retour aux qualifications',
    title: 'Qualifications en conduite et haute tension',
    intro: 'Qualifications internes BMW pour les essais de conduite (B1 et E1) et les travaux en haute tension sur véhicules électriques (ELF / HV-1).',
    comparison: 'Formations similaires',
    sources: 'Pour aller plus loin',
    entries: {
      B1: {
        title: 'Conduite sur piste d’essais',
        scope: 'Maîtrise du véhicule et manœuvres d’urgence. Le slalom, le freinage avec évitement et le double changement de voie permettent de reconnaître le sous-virage et le survirage.',
        comparison: 'T1 de Daimler, CAR011 de Bosch, Basistraining de Porsche et Grundkurs C / B de Volkswagen.'
      },
      E1: {
        title: 'Simulation de pannes sur prototype',
        scope: 'Détection des réactions inattendues du véhicule ou des aides à la conduite et intervention pour garder la maîtrise du prototype lors de pannes simulées.',
        comparison: 'La formation des conducteurs de sécurité du Toyota Research Institute inclut des simulations de pannes et des exercices d’urgence sur piste fermée.'
      },
      'HV-1': {
        title: 'Travaux en haute tension',
        scope: 'Identification des composants haute tension, des risques électriques et des moyens de protection. Interventions sur le système haute tension et ses composants sous la supervision d’un spécialiste.',
        comparison: 'Formation à la sécurité électrique chez Porsche. En Allemagne, le référentiel DGUV distingue le niveau 1E en développement et production du niveau 1S en après-vente.'
      }
    }
  },
  ja: {
    link: '資格の詳細を見る',
    back: '運転資格に戻る',
    title: '運転資格と高電圧作業資格',
    intro: 'BMWの試験ドライバー資格（B1、E1）と電気自動車の高電圧作業資格（ELF / HV-1）。',
    comparison: '類似の研修',
    sources: '参考資料',
    entries: {
      B1: {
        title: 'テストコースでの運転',
        scope: '車両制御と緊急時の操作を訓練。スラローム、制動を伴う回避、ダブルレーンチェンジを通じて、アンダーステアやオーバーステアなどの車両挙動を体感する。',
        comparison: 'ダイムラーT1、ボッシュCAR011、ポルシェBasistraining、フォルクスワーゲンGrundkurs C / B。'
      },
      E1: {
        title: '試作車の故障シミュレーション',
        scope: '模擬故障時に試作車や運転支援システムの予期しない挙動を認識し、車両の制御を維持するために介入する訓練。',
        comparison: 'Toyota Research Instituteでは、閉鎖コースで模擬故障や緊急時の対応訓練を行い、セーフティドライバーを育成している。'
      },
      'HV-1': {
        title: '電気自動車の高電圧作業',
        scope: '高電圧部品、電気的な危険と保護対策を識別する。高電圧システムや部品の作業には専門家の指導と監督が必要。',
        comparison: 'ポルシェの電気安全研修。ドイツのDGUVの体系では、開発・生産はレベル1E、整備はレベル1Sに該当する。'
      }
    }
  },
  de: {
    link: 'Qualifikationen ansehen',
    back: 'Zurück zu den Fahrerqualifikationen',
    title: 'Fahrer- und Hochvoltqualifikationen',
    intro: 'BMW-Qualifikationen für Versuchsfahrer (B1 und E1) und für Hochvoltarbeiten an Elektrofahrzeugen (ELF / HV-1).',
    comparison: 'Ähnliche Schulungen',
    sources: 'Weiterführende Quellen',
    entries: {
      B1: {
        title: 'Fahren auf dem Prüfgelände',
        scope: 'Fahrzeugbeherrschung und Notmanöver. Slalom, Ausweichbremsungen und doppelte Spurwechsel schärfen das Gespür für die Fahrdynamik, insbesondere für Unter- und Übersteuern.',
        comparison: 'Daimler T1, Bosch CAR011, Porsche Basistraining und Volkswagen Grundkurs C / B.'
      },
      E1: {
        title: 'Fehlersimulation an Prototypen',
        scope: 'Bei simulierten Fehlern unerwartete Reaktionen eines Prototyps oder seiner Fahrerassistenzsysteme erkennen und gezielt eingreifen, um die Kontrolle über das Fahrzeug zu behalten.',
        comparison: 'Das Toyota Research Institute schult Sicherheitsfahrer mit simulierten Fehlern und Notfallübungen auf abgesperrten Strecken.'
      },
      'HV-1': {
        title: 'Hochvoltarbeiten an Elektrofahrzeugen',
        scope: 'Hochvoltkomponenten, elektrische Gefahren und Schutzmaßnahmen erkennen. Arbeiten an Hochvoltsystemen und -komponenten erfordern fachkundige Leitung und Aufsicht.',
        comparison: 'Schulung zur elektrischen Sicherheit bei Porsche. In Deutschland sieht die DGUV für Entwicklung und Produktion die Stufe 1E und für den Service die Stufe 1S vor.'
      }
    }
  },
  es: {
    link: 'Ver acreditaciones',
    back: 'Volver a las acreditaciones de conducción',
    title: 'Acreditaciones de conducción y alta tensión',
    intro: 'Acreditaciones de BMW para pilotos de pruebas (B1 y E1) y para trabajos de alta tensión en vehículos eléctricos (ELF / HV-1).',
    comparison: 'Formación similar',
    sources: 'Más información',
    entries: {
      B1: {
        title: 'Conducción en pista de pruebas',
        scope: 'Control del vehículo y maniobras de emergencia. El eslalon, la frenada con esquiva y el doble cambio de carril ayudan a reconocer la dinámica del vehículo, incluidos el subviraje y el sobreviraje.',
        comparison: 'Daimler T1, Bosch CAR011, Porsche Basistraining y Volkswagen Grundkurs C / B.'
      },
      E1: {
        title: 'Simulación de fallos en prototipos',
        scope: 'Reconocer reacciones inesperadas de un prototipo o de sus sistemas de asistencia a la conducción e intervenir para mantener el control durante la simulación de fallos.',
        comparison: 'Toyota Research Institute forma a sus conductores de seguridad mediante fallos simulados y ejercicios de emergencia en circuitos cerrados.'
      },
      'HV-1': {
        title: 'Trabajos de alta tensión en vehículos eléctricos',
        scope: 'Identificar componentes de alta tensión, riesgos eléctricos y medidas de protección. El trabajo en sistemas y componentes de alta tensión requiere orientación y supervisión profesional.',
        comparison: 'Formación de Porsche en seguridad eléctrica. En Alemania, el marco de la DGUV contempla el nivel 1E para desarrollo y producción y el 1S para servicio técnico.'
      }
    }
  }
};
