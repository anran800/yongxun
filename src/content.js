// 首版业务文案，可按企业实际情况直接修改。
export const company = {
  name: '苏州永逊智能科技有限公司',
  shortName: '永逊科技',
  english: 'YONGXUN TECHNOLOGY',
  introduction: '苏州永逊智能科技有限公司聚焦工业软件与智能制造，面向制造企业、职业院校与科研团队，提供生产运营、仿真实训及软件定制服务。',
  approach: '从车间的一台设备，到跨工序的生产协同，我们关注技术如何融入实际工作流程，让现场信息真正服务于生产与决策。',
}

export const navigation = [
  { id: 'home', label: '首页' },
  { id: 'products', label: '核心产品' },
  { id: 'solutions', label: '解决方案' },
  { id: 'about', label: '关于永逊' },
]

export const slides = [
  {
    label: 'INTELLIGENT MANUFACTURING',
    title: ['以工业软件', '驱动智能制造'],
    description: '连接生产现场与数字世界，为制造企业、院校与科研团队提供工业软件与智能化解决方案。',
    link: 'products', action: '探索核心产品', image: 'hero-factory.webp', position: 'center',
  },
  {
    label: 'VIRTUAL FACTORY',
    title: ['在虚拟工厂', '练就现场技能'],
    description: '将产线仿真、PLC 控制与生产管理融入教学，让学员在虚拟环境中反复练习真实的生产任务。',
    link: 'product-factory', action: '了解实训平台', image: 'production-line.webp', position: 'center',
  },
  {
    label: 'INDUSTRIAL SOLUTIONS',
    title: ['从设备互联', '到生产协同'],
    description: '围绕车间设备、生产系统与实际工艺，提供从现场梳理、数据采集到系统集成的数字化方案。',
    link: 'solutions', action: '查看解决方案', image: 'automated-lab.webp', position: 'center',
  },
]

export const productsIntro = '围绕生产运营、实训教学与科研创新，构建面向应用场景的工业软件产品体系。'

export const products = [
  {
    kind: 'mom', category: '制造运营', english: 'MANUFACTURING OPERATIONS', title: '智能制造运营管理系统',
    description: '贯通计划、执行与质量，实时掌握车间生产进度与设备状态。',
    audience: '制造企业 · 生产管理团队',
    details: [
      ['计划与执行', '将生产订单拆解为工序任务，跟踪派工、报工与交付进度。'],
      ['质量与追溯', '关联物料批次、工艺参数与检验记录，按工单回溯生产过程。'],
      ['设备与库存', '连接现场设备与仓储数据，为产线调度提供及时的状态信息。'],
    ],
  },
  {
    kind: 'factory', category: '仿真实训', english: 'VIRTUAL FACTORY', title: '虚拟工厂实训平台',
    description: '还原工业产线与设备运行过程，让智能制造教学走进虚拟车间。',
    audience: '职业院校 · 企业培训团队',
    details: [
      ['产线仿真', '以可交互的模拟设备呈现加工、搬运、装配与检测工序。'],
      ['控制实训', '结合 PLC 逻辑与教学 MES，让学员练习控制调试和生产排程。'],
      ['任务教学', '围绕设备排故与生产任务组织课程，通过操作过程回顾学习成果。'],
    ],
  },
  {
    kind: 'research', category: '科研辅助', english: 'AI RESEARCH', title: 'AI 科研辅助平台',
    description: '串联文献、代码与研究笔记，为科研工作提供智能化辅助。',
    audience: '科研团队 · 高校师生',
    details: [
      ['选题与文献', '梳理研究问题、归纳文献线索，将分散材料整理成有结构的笔记。'],
      ['代码与分析', '辅助编写分析脚本，记录实验设置、数据处理流程与观察结果。'],
      ['报告与协作', '从研究记录中提取报告提纲，帮助团队整理依据、讨论并复核结果。'],
    ],
  },
]

export const solutions = [
  {
    title: '工厂数字化', english: 'FACTORY DIGITALIZATION', headline: '让生产现场的数据流动起来',
    description: '从设备接入、工序报工到质量追溯，围绕车间实际流程梳理信息断点，将分散的现场数据汇集到生产管理系统。',
    points: ['设备联网与数据采集', '生产过程可视化', '业务系统集成'], image: 'hero-factory.webp',
  },
  {
    title: '智能制造实训', english: 'MANUFACTURING EDUCATION', headline: '把工业产线带进实训课堂',
    description: '结合仿真产线、教学 MES 与 PLC 控制，按课程目标配置实训内容，支持院校教学和企业岗位培训。',
    points: ['课程任务设计', '虚拟产线搭建', '实训过程复盘'], image: 'production-line.webp',
  },
  {
    title: '软件与 AI 定制', english: 'CUSTOM SOFTWARE & AI', headline: '让软件适配具体的业务流程',
    description: '围绕企业已有系统和研究任务，从需求梳理、原型设计到开发集成，构建贴合现场的软件与 AI 应用。',
    points: ['业务流程分析', '应用开发与集成', 'AI 场景适配'], image: 'automated-lab.webp',
  },
]
