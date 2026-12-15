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
    link: '宝马资质说明与车企对照',
    back: '返回驾驶资质',
    title: '宝马驾驶与高压资质',
    intro: 'B1 和 E1 是宝马内部试车资质。HV-1 属于电动车高压安全培训。三者均不能替代道路驾驶证。',
    comparison: '其他车企怎么做',
    sources: '公开资料',
    note: '跨企业对照仅供参考。具体资质是否获认可、可驾驶哪些车辆或承担哪些作业，由相关企业和试验场按任务确认。',
    entries: {
      B1: {
        title: '试验场基础驾驶',
        scope: '宝马参与的 A9 项目按车辆开发阶段确定试车要求，B1 属于其中的基础驾驶训练。以 TRIWO 试验场的同类课程为例，学员练习绕桩、制动避让和连续变道，学习识别转向不足与转向过度。',
        comparison: 'AMS 将 BMW B1 与戴姆勒 T1、博世 CAR011 并列。2017 年的德国行业资料还将保时捷 Basistraining、大众 Grundkurs C / B 与 B1 同列为试验场一级驾驶培训。'
      },
      E1: {
        title: '原型车故障模拟',
        scope: '宝马将 E0 列为 E1 的预备课程。AMS 将 E1 归入原型车故障模拟训练，重点是系统反应偏离预期时，试车员能否识别异常并保持车辆可控。',
        comparison: '丰田研究院的美国安全驾驶员培训也在封闭场地模拟故障、演练应急处置。转向或自适应巡航异常是 TRIWO 公布的同类练习示例。未查到 E1 与其他车企等级一一对应的公开文件。'
      },
      'HV-1': {
        title: '电动车高压安全',
        scope: 'ELF 是高压安全意识先修课。HV-1 面向接受过专业指导的人员（FuP），涵盖高压部件识别、电气风险与防护。可按授权独立完成高压系统以外的工作，涉及高压系统或部件的作业须有人指导和监督。',
        comparison: '保时捷将轮胎更换等常规工作交给受过电气安全指导的人员，高压断电则由更高资质的技师负责。德国 DGUV 209-093 将 FuP 分为研发与生产领域的 1E 和售后服务领域的 1S。'
      }
    }
  },
  en: {
    link: 'Compare BMW qualifications',
    back: 'Back to driving qualifications',
    title: 'BMW driving and high-voltage qualifications',
    intro: 'B1 and E1 are BMW test driver qualifications. HV-1 covers electrical safety. All three are separate from a road driving license.',
    comparison: 'Across manufacturers',
    sources: 'Sources',
    note: 'The comparisons describe training content. The employer and test site decide which qualifications they accept for each vehicle, facility and task.',
    entries: {
      B1: {
        title: 'Proving ground driving',
        scope: 'On the A9 project, BMW matched driver training to the vehicle’s development stage. B1 covers basic vehicle control. Comparable training at TRIWO includes slalom, braking and avoidance, double lane changes, and recognizing understeer and oversteer.',
        comparison: 'AMS groups BMW B1 with Daimler T1 and Bosch CAR011. A 2017 German industry overview also lists Porsche Basistraining and Volkswagen Grundkurs C / B alongside B1 at Level 1 for proving grounds.'
      },
      E1: {
        title: 'Prototype fault simulation',
        scope: 'BMW lists E0 as preparation for E1. AMS describes E1 as prototype fault simulation training. Drivers learn to recognize unexpected system behavior and keep the vehicle under control.',
        comparison: 'Toyota Research Institute also trains US safety drivers on closed courses using simulated faults and emergency drills. TRIWO gives steering and adaptive cruise control faults as examples. No public source reviewed establishes a direct equivalent to E1 at another manufacturer.'
      },
      'HV-1': {
        title: 'High-voltage safety',
        scope: 'ELF is the prerequisite awareness course. HV-1 covers component identification, electrical hazards and protection for an instructed person (FuP). Authorized tasks outside the high-voltage system can be performed independently. Work on that system or its components requires direction and supervision.',
        comparison: 'Porsche assigns routine jobs such as tire changes to electrically instructed staff and reserves high-voltage isolation for trained technicians. Germany’s DGUV 209-093 distinguishes FuP level 1E in development and production from 1S in service.'
      }
    }
  },
  fr: {
    link: 'Qualifications BMW et autres constructeurs',
    back: 'Retour aux qualifications',
    title: 'Conduite et haute tension chez BMW',
    intro: 'B1 et E1 concernent la conduite d’essai chez BMW. HV-1 porte sur la sécurité électrique. Ces qualifications sont distinctes du permis de conduire.',
    comparison: 'Chez les autres constructeurs',
    sources: 'Sources',
    note: 'La comparaison porte sur les contenus de formation. Chaque entreprise et chaque centre d’essais vérifient les autorisations requises selon le véhicule, le site et la mission.',
    entries: {
      B1: {
        title: 'Conduite sur piste d’essais',
        scope: 'Sur le projet A9, BMW adaptait la formation au stade de développement du véhicule. B1 porte sur les bases de la conduite d’essai. À titre d’exemple, le cours de TRIWO aborde le slalom, le freinage avec évitement, le double changement de voie, le sous-virage et le survirage.',
        comparison: 'AMS rapproche le B1 de BMW du T1 de Daimler et du CAR011 de Bosch. En 2017, une publication professionnelle allemande classait aussi le Basistraining de Porsche et le Grundkurs C / B de Volkswagen au niveau 1 sur piste d’essais.'
      },
      E1: {
        title: 'Simulation de pannes sur prototype',
        scope: 'BMW présente E0 comme une préparation à E1. Selon AMS, E1 porte sur la simulation de pannes sur prototype. Le conducteur doit détecter une réaction inattendue du système et garder la maîtrise du véhicule.',
        comparison: 'Aux États-Unis, le Toyota Research Institute forme aussi ses conducteurs de sécurité sur piste fermée, avec des pannes simulées et des exercices d’urgence. TRIWO cite la direction et le régulateur adaptatif. Les sources consultées ne précisent aucune équivalence directe avec E1.'
      },
      'HV-1': {
        title: 'Sécurité haute tension',
        scope: 'Le module de sensibilisation ELF précède HV-1. Cette formation destinée au personnel instruit (FuP) couvre les composants, les risques électriques et la protection. Les tâches autorisées hors du système haute tension peuvent être réalisées en autonomie. Toute intervention sur ce système ou ses composants exige un encadrement et une supervision.',
        comparison: 'Chez Porsche, le personnel instruit peut changer les pneus. La mise hors tension relève des techniciens qualifiés. En Allemagne, le référentiel DGUV 209-093 distingue le niveau 1E en développement et production du niveau 1S en après-vente.'
      }
    }
  }
};
