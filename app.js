const STORAGE_KEY = 'hair-product-development-hub-v1';

const PROCESS_TEMPLATES = [
  { id: 'formula', number: '01', name: '配方开发', stages: ['配方确认', 'Pilot', 'TDD'] },
  { id: 'packaging', number: '02', name: '包材开发', stages: ['包材寻样', '包材测试', '打样', '稳定性测试'] },
  { id: 'design', number: '03', name: '设计', stages: ['城市名确认', '设计 brief', '设计确认', '色样'] },
  { id: 'filing', number: '04', name: '备案流程', stages: ['送检', '功效摘要', '安全评估报告', '备案实物样'] },
  { id: 'production', number: '05', name: '生产流程', stages: ['selling deck', '首单', '签样', '入库', '成本确认'] },
  { id: 'efficacy', number: '06', name: '功效测试', stages: ['功效需求', '功效测试方案&报价', '禀报', '准备样品&合同', '功效报告'] },
  { id: 'material', number: '07', name: '物料', stages: ['白底图', '物料', '商详'] }
];

const MEETING_CATEGORIES = ['生产会议', '产品线规划', '其他'];
const CALENDAR_EVENT_TYPES = ['Deadline', 'To-do', '会议', '其他'];

const todayKey = () => {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
};

const dateLabel = (value) => {
  if (!value) return '未设置';
  const date = new Date(`${value}T00:00:00`);
  if (Number.isNaN(date.getTime())) return value;
  return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
};

const escapeHTML = (value = '') => String(value)
  .replaceAll('&', '&amp;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;')
  .replaceAll('"', '&quot;')
  .replaceAll("'", '&#039;');

const uid = (prefix) => `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

function makeFormulaDetails(values = {}) {
  return [
    { id: 'formula-confirm', number: '01', title: '配方确认', fields: { status: values.confirmation?.status || '待录入', version: values.confirmation?.version || '', date: values.confirmation?.date || '', owner: values.confirmation?.owner || '', note: values.confirmation?.note || '' }, followups: values.confirmation?.followups || [], confirmedItems: values.confirmation?.confirmedItems || [] },
    { id: 'pilot', number: '02', title: 'Pilot', fields: { status: values.pilot?.status || '待录入', plannedDate: values.pilot?.plannedDate || '', actualDate: values.pilot?.actualDate || '', batch: values.pilot?.batch || '', result: values.pilot?.result || '', note: values.pilot?.note || '' }, followups: values.pilot?.followups || [], confirmedItems: values.pilot?.confirmedItems || [] },
    { id: 'tdd', number: '03', title: 'TDD', fields: { status: values.tdd?.status || '待录入', plannedDate: values.tdd?.plannedDate || '', actualDate: values.tdd?.actualDate || '', result: values.tdd?.result || '', review: values.tdd?.review || '', note: values.tdd?.note || '' }, followups: values.tdd?.followups || [], confirmedItems: values.tdd?.confirmedItems || [] }
  ];
}

function normalizeFormulaDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeFormulaDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makePackagingDetails(values = {}) {
  return [
    { id: 'packaging-sample', number: '01', title: '包材寻样', fields: { status: values.sample?.status || '待录入', supplier: values.sample?.supplier || '', model: values.sample?.model || '', note: values.sample?.note || '' }, followups: values.sample?.followups || [], confirmedItems: values.sample?.confirmedItems || [] },
    { id: 'packaging-test', number: '02', title: '包材测试', fields: { status: values.test?.status || '待录入', plannedDate: values.test?.plannedDate || '', items: values.test?.items || '', result: values.test?.result || '', note: values.test?.note || '' }, followups: values.test?.followups || [], confirmedItems: values.test?.confirmedItems || [] },
    { id: 'packaging-proof', number: '03', title: '打样', fields: { status: values.proof?.status || '待录入', version: values.proof?.version || '', date: values.proof?.date || '', supplier: values.proof?.supplier || '', result: values.proof?.result || '', note: values.proof?.note || '' }, followups: values.proof?.followups || [], confirmedItems: values.proof?.confirmedItems || [] },
    { id: 'packaging-stability', number: '04', title: '稳定性测试', fields: { status: values.stability?.status || '待录入', startDate: values.stability?.startDate || '', month1: values.stability?.month1 || '', month2: values.stability?.month2 || '', month3: values.stability?.month3 || '', result: values.stability?.result || '', note: values.stability?.note || '' }, followups: values.stability?.followups || [], confirmedItems: values.stability?.confirmedItems || [] }
  ];
}

function normalizePackagingDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makePackagingDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeDesignDetails(values = {}) {
  return [
    { id: 'design-city', number: '01', title: '城市名确认', fields: { status: values.city?.status || '待录入', cityName: values.city?.cityName || '', date: values.city?.date || '', owner: values.city?.owner || '', note: values.city?.note || '' }, followups: values.city?.followups || [], confirmedItems: values.city?.confirmedItems || [] },
    { id: 'design-brief', number: '02', title: '设计 brief', fields: { status: values.brief?.status || '待录入', date: values.brief?.date || '', owner: values.brief?.owner || '', note: values.brief?.note || '' }, followups: values.brief?.followups || [], confirmedItems: values.brief?.confirmedItems || [] },
    { id: 'design-confirm', number: '03', title: '设计确认', fields: { status: values.confirm?.status || '待录入', version: values.confirm?.version || '', date: values.confirm?.date || '', result: values.confirm?.result || '', note: values.confirm?.note || '' }, followups: values.confirm?.followups || [], confirmedItems: values.confirm?.confirmedItems || [] },
    { id: 'design-color', number: '04', title: '色样', fields: { status: values.color?.status || '待录入', version: values.color?.version || '', date: values.color?.date || '', result: values.color?.result || '', note: values.color?.note || '' }, followups: values.color?.followups || [], confirmedItems: values.color?.confirmedItems || [] }
  ];
}

function normalizeDesignDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeDesignDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeFilingDetails(values = {}) {
  return [
    { id: 'filing-inspection', number: '01', title: '送检', fields: { status: values.inspection?.status || '待录入', plannedDate: values.inspection?.plannedDate || '', actualDate: values.inspection?.actualDate || '', result: values.inspection?.result || '', note: values.inspection?.note || '' }, followups: values.inspection?.followups || [], confirmedItems: values.inspection?.confirmedItems || [] },
    { id: 'filing-efficacy-summary', number: '02', title: '功效摘要', fields: { status: values.efficacySummary?.status || '待录入', date: values.efficacySummary?.date || '', version: values.efficacySummary?.version || '', result: values.efficacySummary?.result || '', note: values.efficacySummary?.note || '' }, followups: values.efficacySummary?.followups || [], confirmedItems: values.efficacySummary?.confirmedItems || [] },
    { id: 'filing-safety-report', number: '03', title: '安全评估报告', fields: { status: values.safetyReport?.status || '待录入', date: values.safetyReport?.date || '', version: values.safetyReport?.version || '', result: values.safetyReport?.result || '', note: values.safetyReport?.note || '' }, followups: values.safetyReport?.followups || [], confirmedItems: values.safetyReport?.confirmedItems || [] },
    { id: 'filing-physical-sample', number: '04', title: '备案实物样', fields: { status: values.physicalSample?.status || '待录入', date: values.physicalSample?.date || '', version: values.physicalSample?.version || '', result: values.physicalSample?.result || '', note: values.physicalSample?.note || '' }, followups: values.physicalSample?.followups || [], confirmedItems: values.physicalSample?.confirmedItems || [] }
  ];
}

function normalizeFilingDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeFilingDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeProductionDetails(values = {}) {
  return [
    { id: 'production-selling-deck', number: '01', title: 'selling deck', fields: { status: values.sellingDeck?.status || '待录入', version: values.sellingDeck?.version || '', date: values.sellingDeck?.date || '', note: values.sellingDeck?.note || '' }, followups: values.sellingDeck?.followups || [], confirmedItems: values.sellingDeck?.confirmedItems || [] },
    { id: 'production-first-order', number: '02', title: '首单', fields: { status: values.firstOrder?.status || '待录入', orderNo: values.firstOrder?.orderNo || '', date: values.firstOrder?.date || '', quantity: values.firstOrder?.quantity || '', note: values.firstOrder?.note || '' }, followups: values.firstOrder?.followups || [], confirmedItems: values.firstOrder?.confirmedItems || [] },
    { id: 'production-sample-signoff', number: '03', title: '签样', fields: { status: values.sampleSignoff?.status || '待录入', version: values.sampleSignoff?.version || '', date: values.sampleSignoff?.date || '', result: values.sampleSignoff?.result || '', note: values.sampleSignoff?.note || '' }, followups: values.sampleSignoff?.followups || [], confirmedItems: values.sampleSignoff?.confirmedItems || [] },
    { id: 'production-storage', number: '04', title: '入库', fields: { status: values.storage?.status || '待录入', date: values.storage?.date || '', quantity: values.storage?.quantity || '', result: values.storage?.result || '', note: values.storage?.note || '' }, followups: values.storage?.followups || [], confirmedItems: values.storage?.confirmedItems || [] },
    { id: 'production-cost-confirm', number: '05', title: '成本确认', fields: { status: values.costConfirm?.status || '待录入', date: values.costConfirm?.date || '', amount: values.costConfirm?.amount || '', result: values.costConfirm?.result || '', note: values.costConfirm?.note || '' }, followups: values.costConfirm?.followups || [], confirmedItems: values.costConfirm?.confirmedItems || [] }
  ];
}

function normalizeProductionDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeProductionDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeEfficacyDetails(values = {}) {
  return [
    { id: 'efficacy-request', number: '01', title: '功效需求', fields: { status: values.request?.status || '待录入', claim: values.request?.claim || '', indicators: values.request?.indicators || '', note: values.request?.note || '' }, followups: values.request?.followups || [], confirmedItems: values.request?.confirmedItems || [] },
    { id: 'efficacy-plan-quote', number: '02', title: '功效测试方案&报价', fields: { status: values.planQuote?.status || '待录入', institution: values.planQuote?.institution || '', plan: values.planQuote?.plan || '', amount: values.planQuote?.amount || '', note: values.planQuote?.note || '' }, followups: values.planQuote?.followups || [], confirmedItems: values.planQuote?.confirmedItems || [] },
    { id: 'efficacy-reporting', number: '03', title: '禀报', fields: { status: values.reporting?.status || '待录入', date: values.reporting?.date || '', result: values.reporting?.result || '', note: values.reporting?.note || '' }, followups: values.reporting?.followups || [], confirmedItems: values.reporting?.confirmedItems || [] },
    { id: 'efficacy-sample-contract', number: '04', title: '准备样品&合同', fields: { status: values.sampleContract?.status || '待录入', sample: values.sampleContract?.sample || '', contract: values.sampleContract?.contract || '', date: values.sampleContract?.date || '', note: values.sampleContract?.note || '' }, followups: values.sampleContract?.followups || [], confirmedItems: values.sampleContract?.confirmedItems || [] },
    { id: 'efficacy-report', number: '05', title: '功效报告', fields: { status: values.report?.status || '待录入', date: values.report?.date || '', version: values.report?.version || '', result: values.report?.result || '', note: values.report?.note || '' }, followups: values.report?.followups || [], confirmedItems: values.report?.confirmedItems || [] }
  ];
}

function normalizeEfficacyDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeEfficacyDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeMaterialDetails(values = {}) {
  return [
    { id: 'material-white-background', number: '01', title: '白底图', fields: { status: values.whiteBackground?.status || '待录入', version: values.whiteBackground?.version || '', date: values.whiteBackground?.date || '', owner: values.whiteBackground?.owner || '', result: values.whiteBackground?.result || '', note: values.whiteBackground?.note || '' }, followups: values.whiteBackground?.followups || [], confirmedItems: values.whiteBackground?.confirmedItems || [] },
    { id: 'material-assets', number: '02', title: '物料', fields: { status: values.assets?.status || '待录入', materialList: values.assets?.materialList || '', supplier: values.assets?.supplier || '', dueDate: values.assets?.dueDate || '', result: values.assets?.result || '', note: values.assets?.note || '' }, followups: values.assets?.followups || [], confirmedItems: values.assets?.confirmedItems || [] },
    { id: 'material-product-detail', number: '03', title: '商详', fields: { status: values.productDetail?.status || '待录入', version: values.productDetail?.version || '', date: values.productDetail?.date || '', owner: values.productDetail?.owner || '', result: values.productDetail?.result || '', note: values.productDetail?.note || '' }, followups: values.productDetail?.followups || [], confirmedItems: values.productDetail?.confirmedItems || [] }
  ];
}

function normalizeMaterialDetails(details = []) {
  const existing = Array.isArray(details) ? details : [];
  return makeMaterialDetails().map((templateDetail) => {
    const saved = existing.find((item) => item.id === templateDetail.id);
    if (!saved) return templateDetail;
    return {
      ...templateDetail,
      ...saved,
      fields: { ...templateDetail.fields, ...(saved.fields || {}) },
      followups: saved.followups || templateDetail.followups,
      confirmedItems: saved.confirmedItems || templateDetail.confirmedItems
    };
  });
}

function makeProcess(template, values = {}) {
  return {
    id: template.id,
    number: template.number,
    name: template.name,
    stages: template.stages.map((label, index) => ({ label, state: values.stageStates?.[index] || '' })),
    currentStatus: values.currentStatus || '尚未开始，等待前置条件确认。',
    badge: values.badge || '未开始',
    badgeTone: values.badgeTone || '',
    followups: values.followups || [],
    details: template.id === 'formula' ? normalizeFormulaDetails(values.details || []) : template.id === 'packaging' ? normalizePackagingDetails(values.details || []) : template.id === 'design' ? normalizeDesignDetails(values.details || []) : template.id === 'filing' ? normalizeFilingDetails(values.details || []) : template.id === 'production' ? normalizeProductionDetails(values.details || []) : template.id === 'efficacy' ? normalizeEfficacyDetails(values.details || []) : template.id === 'material' ? normalizeMaterialDetails(values.details || []) : (values.details || [])
  };
}

function makeProject(values) {
  const processValues = values.processes || {};
  return {
    id: values.id || uid('project'),
    name: values.name || '未命名项目',
    type: values.type || '洗发水',
    sku: values.sku || '',
    series: values.series || '城市香氛系列',
    owner: values.owner || 'Claire Li',
    launchDate: values.launchDate || '',
    priority: values.priority || '中',
    progress: values.progress || 0,
    risk: values.risk || '按计划',
    riskTone: values.riskTone || '',
    description: values.description || '',
    formula: values.formula || { part: '', method: '', safety: '待确认', fragrance: '' },
    efficacy: values.efficacy || {
      testType: '', sample: '', indicators: [], cycle: '', subject: '', institution: '', outputs: '', claimBoundary: ''
    },
    processes: PROCESS_TEMPLATES.map((template) => makeProcess(template, processValues[template.id] || {})),
    notes: values.notes || [],
    createdAt: values.createdAt || todayKey()
  };
}

function seedState() {
  const paris = makeProject({
    id: 'project-paris', name: '夜色巴黎 · 香氛洗发水', type: '洗发水', sku: '300ml', launchDate: '2027-02-18', progress: 64, risk: '交期待确认', riskTone: 'warn',
    formula: { part: '头发 / 发丝', method: '洗发后取适量均匀涂抹，揉搓后冲洗。', safety: '待确认', fragrance: '0.35%（w/w）' },
    efficacy: { testType: '仪器 + 人体功效评价', sample: '最终配方 · 300ml 包材样', indicators: ['梳理性', '顺滑度', '光泽'], cycle: '4 周 · D0 / D14 / D28', subject: '受损发质 · 日常使用场景', institution: '待确认 · 预计 12 月 02 日送样', outputs: '原始数据、功效摘要、测试报告', claimBoundary: '测试结论需与包装文案一致' },
    processes: {
      formula: { currentStatus: 'Pilot 记录确认中，待锁定 TDD 评审时间。', badge: '进行中', stageStates: ['done', 'active', '', ''], details: makeFormulaDetails({ confirmation: { status: '已确认', version: 'F-03', date: '2026-10-18', owner: '配方组', note: '基础配方已完成确认。' }, pilot: { status: '记录确认中', plannedDate: '2026-11-24', actualDate: '2026-11-23', batch: 'P-2026-11-A', result: '待确认', note: '粘度偏差需要补充说明。' }, tdd: { status: '待排期', plannedDate: '2026-11-28', result: '待开始', review: 'Claire Li', note: '' } }), followups: [{ text: '确认 Pilot 记录中的粘度偏差', date: '今天' }, { text: '锁定 TDD 评审时间', date: '11 月 27 日' }] },
      packaging: { currentStatus: '300ml 泵头瓶 V3 打样，等待供应商确认交期。', badge: '有风险', badgeTone: 'warn', stageStates: ['done', 'active', 'active', ''], followups: [{ text: '跟进 Linna 的 V3 到样日期', date: '今天' }, { text: '确认泵头耐久测试结果', date: '11 月 28 日' }] },
      design: { currentStatus: '包装视觉评审中，背标 INCI 需要再确认。', badge: '进行中', stageStates: ['done', 'done', 'active', ''], followups: [{ text: '确认背标 INCI 排版', date: '今天 16:00' }, { text: '同步包材颜色样确认', date: '12 月 01 日' }] },
      filing: { currentStatus: '送检资料准备中，安全评估报告清单待确认。', badge: '待资料', badgeTone: 'warn', stageStates: ['active', '', '', ''], followups: [{ text: '补齐送检样品标签信息', date: '逾期 1 天' }, { text: '确认安全评估报告清单', date: '12 月 02 日' }] },
      production: { currentStatus: '首单前置准备，等待工厂提供 MOQ 和产能窗口。', badge: '未开始', stageStates: ['', '', '', '', ''], followups: [{ text: '确认工厂首单 MOQ', date: '12 月 05 日' }, { text: '预留 2027 Q1 产能', date: '12 月 08 日' }] },
      efficacy: { currentStatus: '功效主张和测试方案待确认，尚未送样。', badge: '待确认', badgeTone: 'warn', stageStates: ['active', '', '', '', ''], followups: [{ text: '确认梳理性、顺滑度评价指标', date: '11 月 28 日' }, { text: '筛选功效测试机构', date: '12 月 02 日' }] }
    },
    notes: [
      { id: 'note-paris-1', title: '本周会议结论', category: '会议', text: '包材测试与视觉设计并行推进，首版包装文案暂不锁定功效主张。', date: '11 月 21 日' },
      { id: 'note-paris-2', title: '上市节奏提醒', category: '决策', text: '需在 12 月上旬确认瓶器交期，否则可能影响 2027 Q1 首单排产。', date: '11 月 19 日' }
    ]
  });

  const florence = makeProject({
    id: 'project-florence', name: '海风佛罗伦萨 · 护发素', type: '护发素', sku: '250ml', launchDate: '2027-01-26', progress: 78, risk: '安全评估逾期', riskTone: 'warn',
    formula: { part: '头发 / 发丝', method: '洗发后涂抹中段至发梢，停留 2–3 分钟后冲洗。', safety: '符合安评', fragrance: '0.28%（w/w）' },
    efficacy: { testType: '人体功效评价', sample: '最终配方 · 250ml 包材样', indicators: ['柔顺度', '梳理性'], cycle: '4 周 · D0 / D14 / D28', subject: '干枯发质 · 日常使用场景', institution: '已确认 · 报告审核中', outputs: '测试报告、功效摘要', claimBoundary: '功效摘要需与最终包装表述一致' },
    processes: {
      formula: { currentStatus: 'TDD 已完成，最终配方版本正在归档。', badge: '已完成', stageStates: ['done', 'done', 'done', 'done'], details: makeFormulaDetails({ confirmation: { status: '已确认', version: 'F-02', date: '2026-09-12', owner: '配方组', note: '最终配方已确认。' }, pilot: { status: '已完成', plannedDate: '2026-10-06', actualDate: '2026-10-08', batch: 'P-2026-10-C', result: '通过', note: '无重大异常。' }, tdd: { status: '已完成', plannedDate: '2026-10-22', actualDate: '2026-10-24', result: '通过', review: '法规 / 配方联合评审', note: '已归档，待上传最终文件。' } }), followups: [{ text: '归档最终配方版本', date: '今天' }] },
      packaging: { currentStatus: '稳定性测试中，等待第 2 月观察记录。', badge: '进行中', stageStates: ['done', 'done', 'done', 'active'], followups: [{ text: '确认第 2 月观察记录', date: '11 月 30 日' }] },
      design: { currentStatus: '设计已定稿，等待上传源文件。', badge: '已完成', stageStates: ['done', 'done', 'done', 'done'], followups: [{ text: '上传定稿源文件', date: '今天' }] },
      filing: { currentStatus: '材料补齐中，安全评估报告逾期。', badge: '有风险', badgeTone: 'warn', stageStates: ['done', 'done', 'active', 'done'], followups: [{ text: '催收安全评估报告最终版', date: '逾期 1 天' }, { text: '确认备案实物样照片', date: '今天' }] },
      production: { currentStatus: '首单排产窗口待工厂确认。', badge: '待确认', stageStates: ['', 'active', '', '', ''], followups: [{ text: '跟进工厂排产窗口', date: '11 月 26 日' }] },
      efficacy: { currentStatus: '功效报告审核中，待确认功效摘要最终表述。', badge: '进行中', stageStates: ['done', 'done', 'done', 'done', 'active'], followups: [{ text: '审核柔顺度测试数据', date: '今天' }, { text: '确认功效摘要最终表述', date: '11 月 27 日' }] }
    },
    notes: [{ id: 'note-florence-1', title: '备案资料缺口', category: '异常', text: '安全评估报告仍缺少一项原料资料，已向法规同事发起补充请求。', date: '11 月 23 日' }]
  });

  const kyoto = makeProject({
    id: 'project-kyoto', name: '晨雾京都 · 轻盈发膜', type: '发膜', sku: '180g', launchDate: '2027-03-12', progress: 35, risk: '按计划',
    formula: { part: '头发 / 发丝', method: '洗发后均匀涂抹，停留 5 分钟后冲洗。', safety: '待确认', fragrance: '0.42%（w/w）' },
    efficacy: { testType: '消费者使用测试', sample: '最终配方 · 180g 罐体样', indicators: ['顺滑度', '厚重感', '光泽'], cycle: '3 周 · D0 / D7 / D21', subject: '受损发质 · 居家使用', institution: '待确认', outputs: '消费者反馈、测试摘要', claimBoundary: '测试结论需同步设计文案' },
    processes: {
      formula: { currentStatus: 'Pilot 前准备，等待实验室批次排期。', badge: '进行中', stageStates: ['done', 'active', '', ''], details: makeFormulaDetails({ confirmation: { status: '已确认', version: 'F-01', date: '2026-11-10', owner: '配方组', note: '等待 Pilot 前最后一次原料确认。' }, pilot: { status: '排期中', plannedDate: '2026-11-28', batch: '待分配', result: '待开始', note: '' }, tdd: { status: '尚未开始', plannedDate: '', result: '待开始', review: '', note: '' } }), followups: [{ text: '确认 Pilot 批次排期', date: '11 月 27 日' }, { text: '补充热稳定性观察记录', date: '12 月 01 日' }] },
      packaging: { currentStatus: '候选罐体筛选中，正在收集供应商报价。', badge: '进行中', stageStates: ['active', '', '', '', ''], followups: [{ text: '收集 2 家供应商报价', date: '今天' }, { text: '确认罐体容量方案', date: '11 月 29 日' }] },
      design: { currentStatus: '等待包材前置条件确认后启动视觉设计。', badge: '未开始', stageStates: ['done', '', '', ''], followups: [{ text: '向包材同事确认启动时间', date: '11 月 28 日' }] },
      filing: { currentStatus: '尚未解锁，先建立备案材料清单。', badge: '未开始', stageStates: ['', '', '', '', ''], followups: [{ text: '建立备案材料清单', date: '12 月 05 日' }] },
      production: { currentStatus: '尚未解锁，等待前置流程推进。', badge: '未开始', stageStates: ['', '', '', '', ''], followups: [{ text: '预估首单需求量', date: '12 月 12 日' }] },
      efficacy: { currentStatus: '尚未启动，需先确定发膜核心功效主张。', badge: '未开始', stageStates: ['', '', '', '', ''], followups: [{ text: '确定发膜核心功效主张', date: '12 月 15 日' }, { text: '建立测试预算', date: '12 月 18 日' }] }
    },
    notes: [{ id: 'note-kyoto-1', title: '产品概念补充', category: '背景', text: '希望发膜呈现晨雾般的轻盈触感，避免厚重和残留感。', date: '11 月 18 日' }]
  });

  return {
    projects: [],
    tasks: [],
    followups: [],
    meetings: [],
    calendarEvents: [],
    files: []
  };
}

function loadState() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored);
  } catch (error) {
    console.warn('无法读取本地数据，将使用演示数据。', error);
  }
  return seedState();
}

function normalizeState(state) {
  state.projects = (state.projects || []).map((project) => {
    const existingProcesses = project.processes || [];
    project.processes = PROCESS_TEMPLATES.map((template) => {
      const existing = existingProcesses.find((item) => item.id === template.id) || {};
      const savedStageStates = existing.stages?.map((stage) => stage.state) || [];
      const stageStates = template.id === 'packaging' && savedStageStates.length >= 5
        ? [savedStageStates[0], savedStageStates[2], savedStageStates[3], savedStageStates[4]]
        : template.id === 'filing' && savedStageStates.length >= 5
          ? [savedStageStates[1], savedStageStates[2], savedStageStates[3], savedStageStates[4]]
          : template.id === 'production' && savedStageStates.length === 4
            ? ['', savedStageStates[0], savedStageStates[1], savedStageStates[3], '']
          : savedStageStates;
      const hydrated = makeProcess(template, {
        currentStatus: existing.currentStatus,
        badge: existing.badge,
        badgeTone: existing.badgeTone,
        followups: existing.followups,
        details: existing.details,
        stageStates
      });
      return hydrated;
    });
    project.notes = project.notes || [];
    project.formula = project.formula || { part: '', method: '', safety: '待确认', fragrance: '' };
    project.efficacy = project.efficacy || { testType: '', sample: '', indicators: [], cycle: '', subject: '', institution: '', outputs: '', claimBoundary: '' };
    return project;
  });
  state.tasks = state.tasks || [];
  state.followups = state.followups || [];
  state.meetings = (state.meetings || []).map((meeting) => ({ category: '其他', attendees: '', summary: '', decisions: '', actions: '', ...meeting }));
  state.calendarEvents = (state.calendarEvents || []).map((item) => ({ type: '其他', priority: '中', note: '', status: '未完成', ...item }));
  state.files = state.files || [];
  return state;
}

let data = normalizeState(loadState());
let view = 'overview';
let selectedProjectId = null;
let toastTimer;
const activeStageByProcess = {};
let editingProcessStatusKey = null;
let openBadgeMenuKey = null;
let editingMeetingId = null;
let meetingCategoryFilter = '全部分类';
let meetingSearchTerm = '';
let calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let calendarDraftDate = todayKey();
let editingListItem = null;
let editingProjectLaunchDateId = null;

function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function toast(message) {
  const root = document.querySelector('#toast-root');
  root.innerHTML = `<div class="toast show">${escapeHTML(message)}</div>`;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { root.innerHTML = ''; }, 2200);
}

function projectById(id) { return data.projects.find((project) => project.id === id); }
function projectName(id) { return projectById(id)?.name || '未关联项目'; }
function processName(id) { return PROCESS_TEMPLATES.find((process) => process.id === id)?.name || '项目管理'; }
function isTaskOverdue(task) { return task.status !== '已完成' && task.due < todayKey(); }
function isEditingListItem(type, id, field) { return editingListItem?.type === type && editingListItem?.id === id && editingListItem?.field === field; }
function processTone(process) { return process.id === 'filing' ? 'clay' : process.id === 'packaging' ? 'amber' : process.id === 'efficacy' ? 'blue' : ''; }
function projectProcessSummary(project) {
  const processes = project.processes || [];
  return {
    active: processes.filter((process) => process.badge === '进行中'),
    completed: processes.filter((process) => process.badge === '已完成'),
    pending: processes.filter((process) => process.badge === 'pending')
  };
}
function normalizedProgress(value) { return Math.max(0, Math.min(100, Number.parseInt(value, 10) || 0)); }

function editableListValue(type, item, field, displayValue, className = '') {
  const isDate = field === 'due' || field === 'nextDate';
  if (isEditingListItem(type, item.id, field)) {
    return `<form class="inline-edit-form ${isDate ? 'inline-date-form' : ''}" data-form="inline-list-edit" data-list-type="${type}" data-id="${item.id}" data-field="${field}"><input name="value" ${isDate ? 'type="date"' : 'type="text"'} value="${escapeHTML(item[field] || '')}" ${isDate ? '' : 'required'} autofocus><button class="mini-button" type="submit">保存</button><button class="mini-button ghost" type="button" data-action="cancel-list-edit">取消</button></form>`;
  }
  return `<button class="editable-list-value ${className}" type="button" data-action="edit-list-item" data-list-type="${type}" data-id="${item.id}" data-field="${field}" title="点击修改${isDate ? '时间' : '内容'}">${escapeHTML(displayValue)}</button>`;
}

function editableLaunchDate(project) {
  if (editingProjectLaunchDateId === project.id) {
    return `<form class="inline-edit-form inline-date-form project-launch-editor" data-form="project-launch-date" data-project-id="${project.id}"><input name="launchDate" type="date" value="${escapeHTML(project.launchDate || '')}" autofocus><button class="mini-button" type="submit">保存</button><button class="mini-button ghost" type="button" data-action="cancel-project-launch-date">取消</button></form>`;
  }
  return `<button class="editable-list-value project-launch-date" type="button" data-action="edit-project-launch-date" data-project-id="${project.id}" title="点击修改目标上市日期">${escapeHTML(project.launchDate ? dateLabel(project.launchDate) : '待设定')}</button>`;
}

function viewTitle() {
  if (view === 'overview') return '总览';
  if (view === 'today') return '今日 To-do';
  if (view === 'projects') return '项目中心';
  if (view === 'followups') return 'To Follow-up';
  if (view === 'calendar') return '日历';
  if (view === 'meetings') return '会议纪要';
  if (view === 'files') return '文件中心';
  return '项目详情';
}

function appShell(content) {
  const navItems = [
    ['overview', '⌂', '总览'], ['today', '✓', '今日 To-do', data.tasks.filter((task) => task.due <= todayKey() && task.status !== '已完成').length],
    ['followups', '↗', 'To Follow-up', data.followups.filter((item) => item.status !== '已完成').length], ['projects', '▤', '项目中心'], ['calendar', '◫', '日历'], ['meetings', '▥', '会议纪要'], ['files', '□', '文件中心']
  ];
  return `<div class="app-shell"><aside class="sidebar"><div class="brand"><div class="brand-mark">A</div><div><div class="brand-name">Atelier Flow</div><div class="brand-sub">Product Development Hub</div></div></div><div class="nav-label">Workspace</div><nav class="nav">${navItems.map(([key, icon, label, count]) => `<button class="nav-button ${view === key || (view === 'project' && key === 'projects') ? 'active' : ''}" data-view="${key}"><span class="nav-icon">${icon}</span><span>${label}</span>${count ? `<span class="nav-count">${count}</span>` : ''}</button>`).join('')}</nav><div class="nav-label" style="margin-top:28px">Manage</div><nav class="nav"><button class="nav-button" data-action="coming-soon"><span class="nav-icon">◒</span><span>报表中心</span></button><button class="nav-button" data-action="coming-soon"><span class="nav-icon">⚙</span><span>流程模板</span></button></nav><div class="sidebar-bottom"><div class="profile"><div class="avatar">CL</div><div><div class="profile-name">Claire Li</div><div class="profile-role">产品开发负责人</div></div></div></div></aside><main class="main"><header class="topbar"><div class="breadcrumb">Atelier Flow <span>/</span> <strong>${viewTitle()}</strong></div><div class="top-actions"><div class="search-box">⌕<span>搜索项目、任务或文件</span></div><button class="icon-button" data-action="coming-soon" aria-label="通知">♢<i class="notification-dot"></i></button><button class="icon-button" data-action="open-project-modal" aria-label="新建项目">＋</button></div></header><div class="page">${content}</div></main></div>`;
}

function hero(title, subtitle, action = '') {
  return `<div class="view-header"><div><div class="eyebrow">Product development workspace</div><h1 class="view-title">${title}</h1><p class="view-subtitle">${subtitle}</p></div>${action}</div>`;
}

function dashboard() {
  const todayTasks = data.tasks.filter((task) => task.due <= todayKey() && task.status !== '已完成');
  const openFollowups = data.followups.filter((item) => item.status !== '已完成');
  return `<div class="page-hero"><div><div class="eyebrow">Monday / Week 48</div><h1 class="page-title">Good morning, <em>Claire.</em></h1><p class="page-subtitle">今天有 ${todayTasks.length} 件待处理事项，${data.projects.length} 个项目正在推进。</p></div><div class="date-box"><div class="date-label">Today</div><div class="date-value">${dateLabel(todayKey())}</div></div></div><div class="stat-grid"><div class="stat-card"><div class="stat-top"><span>进行中项目</span><i class="stat-mark"></i></div><div class="stat-value">${String(data.projects.length).padStart(2, '0')}</div><div class="stat-note">全部项目台账</div></div><div class="stat-card"><div class="stat-top"><span>今日 To-do</span><i class="stat-mark clay"></i></div><div class="stat-value">${String(todayTasks.length).padStart(2, '0')}</div><div class="stat-note">其中逾期 <strong>${data.tasks.filter((task) => task.status === '逾期').length}</strong> 项</div></div><div class="stat-card"><div class="stat-top"><span>待跟进</span><i class="stat-mark amber"></i></div><div class="stat-value">${String(openFollowups.length).padStart(2, '0')}</div><div class="stat-note">跨项目跟进事项</div></div><div class="stat-card"><div class="stat-top"><span>七大流程</span><i class="stat-mark blue"></i></div><div class="stat-value">07</div><div class="stat-note">每部分可自由录入状态</div></div></div><div class="work-grid"><section class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">Today's focus</h2><span class="count-chip">${todayTasks.length} items</span></div><button class="link-button" data-view="today">查看全部 →</button></div><div class="task-list">${todayTasks.slice(0, 5).map(renderTaskRow).join('') || '<div class="empty">今天没有待办事项</div>'}</div></section><section class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">To follow up</h2><span class="count-chip clay">${openFollowups.length} open</span></div><button class="link-button" data-view="followups">进入清单 →</button></div><div class="follow-list">${openFollowups.slice(0, 4).map(renderFollowRow).join('') || '<div class="empty">暂无待跟进事项</div>'}</div></section></div><section><div class="section-head"><div><h2 class="section-title">Project pulse</h2><span class="section-meta">按最近活动排序</span></div><button class="link-button" data-view="projects">项目中心 →</button></div><div class="panel"><div class="table-wrap"><table class="project-table"><thead><tr><th>项目 / SKU</th><th>当前阶段</th><th>进度</th><th>目标上市</th><th>风险</th><th></th></tr></thead><tbody>${data.projects.map(renderProjectRow).join('')}</tbody></table></div></div></section>`;
}

function renderTaskRow(task) {
  const overdue = isTaskOverdue(task);
  const dueLabel = overdue ? '逾期' : task.due === todayKey() ? '今天' : dateLabel(task.due);
  return `<div class="task-row"><input class="task-check" type="checkbox" data-action="toggle-task" data-id="${task.id}" ${task.status === '已完成' ? 'checked' : ''}><div><div class="task-name ${task.status === '已完成' ? 'done' : ''}">${editableListValue('task', task, 'title', task.title)}</div><div class="task-context"><strong>${escapeHTML(processName(task.processId))}</strong> · ${escapeHTML(projectName(task.projectId))}</div></div><div class="task-time ${overdue ? 'overdue' : task.due === todayKey() ? 'today' : ''}">${editableListValue('task', task, 'due', dueLabel)}</div></div>`;
}

function renderFollowRow(item) {
  const project = projectById(item.projectId);
  const initials = (item.target || '待').slice(0, 1);
  const overdue = item.nextDate < todayKey();
  const nextLabel = overdue ? '已逾期' : item.nextDate === todayKey() ? '今天' : dateLabel(item.nextDate);
  return `<div class="follow-row"><div class="follow-avatar ${overdue ? 'blue' : 'amber'}">${escapeHTML(initials)}</div><div><div class="follow-name">${editableListValue('followup', item, 'title', item.title)}</div><div class="follow-context">${escapeHTML(project?.name || '项目管理')} · ${escapeHTML(item.target || '未指定对象')}</div></div><div class="follow-date ${!overdue && item.nextDate !== todayKey() ? 'future' : ''}">${editableListValue('followup', item, 'nextDate', nextLabel)}</div></div>`;
}

function renderProjectRow(project) {
  const summary = projectProcessSummary(project);
  const progress = normalizedProgress(project.progress);
  const currentProcesses = summary.active.length
    ? `<div class="current-process-list">${summary.active.map((process) => `<div class="current-process-item"><i class="stage-dot ${processTone(process)}"></i><span>${escapeHTML(process.name)}</span><small>${escapeHTML(process.currentStatus || '进行中')}</small></div>`).join('')}</div>`
    : `<div class="no-active-process"><span>暂无进行中流程</span><small>已完成 ${summary.completed.length} / ${project.processes.length} 个流程${summary.pending.length ? ` · pending ${summary.pending.length}` : ''}</small></div>`;
  return `<tr><td><div class="project-name">${escapeHTML(project.name)}</div><div class="project-code">${escapeHTML(project.id)} · ${escapeHTML(project.sku)}</div></td><td>${currentProcesses}</td><td><div class="progress"><div class="progress-track"><div class="progress-fill" data-progress-fill style="width:${progress}%"></div></div><div class="progress-label">手动进度 <strong data-progress-output>${progress}%</strong> · 已完成 ${summary.completed.length} / ${project.processes.length} 个流程</div><div class="progress-editor"><input type="range" min="0" max="100" step="1" value="${progress}" data-action="adjust-project-progress" data-project-id="${project.id}" aria-label="${escapeHTML(project.name)}项目进度"><span>拖动调整</span></div></div></td><td>${editableLaunchDate(project)}</td><td><span class="risk ${project.riskTone}">${escapeHTML(project.risk)}</span></td><td><button class="outline-button" data-action="open-project" data-id="${project.id}">进入项目</button></td></tr>`;
}

function todayView() {
  const tasks = data.tasks.filter((task) => task.status !== '已完成').sort((a, b) => a.due.localeCompare(b.due));
  return `${hero('Today, <em>in focus.</em>', '先处理今天必须推进的事项，再清理等待他人回复的工作。', '<button class="primary-button" data-action="quick-task">＋ 新增 To-do</button>')}<div class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">我的今日 To-do</h2><span class="count-chip">${tasks.length} open</span></div><span class="section-meta">${dateLabel(todayKey())}</span></div><div class="compact-list">${tasks.map((task) => `<div class="compact-row"><input class="task-check" type="checkbox" data-action="toggle-task" data-id="${task.id}"><div><div class="row-title">${editableListValue('task', task, 'title', task.title)}</div><div class="row-meta">${escapeHTML(projectName(task.projectId))} · ${escapeHTML(processName(task.processId))} · ${editableListValue('task', task, 'due', isTaskOverdue(task) ? '逾期' : dateLabel(task.due), 'row-date-edit')}</div></div><div class="row-actions"><button class="outline-button" data-action="open-project" data-id="${task.projectId}" ${task.projectId ? '' : 'disabled'}>查看项目</button></div></div>`).join('') || '<div class="empty">今日事项已清空</div>'}</div><form class="add-inline" data-form="task"><input name="title" required placeholder="快速添加一条 To-do"><select name="projectId"><option value="">不关联项目</option>${data.projects.map((project) => `<option value="${project.id}">${escapeHTML(project.name)}</option>`).join('')}</select><input name="due" type="date" value="${todayKey()}"><button class="primary-button" type="submit">添加</button></form></div>`;
}

function projectsView() {
  return `${hero('Projects, <em>in motion.</em>', '每个项目都包含七大流程、自由状态、Follow-up 和项目资料。', '<button class="primary-button" data-action="open-project-modal">＋ 新建项目</button>')}<div class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">全部项目</h2><span class="count-chip">${data.projects.length} projects</span></div><div class="toolbar"><select class="filter-select"><option>全部状态</option><option>进行中</option><option>有风险</option></select><button class="outline-button" data-action="reset-demo">恢复演示数据</button></div></div><div class="table-wrap"><table class="project-table"><thead><tr><th>项目 / SKU</th><th>当前阶段</th><th>进度</th><th>目标上市</th><th>风险</th><th></th></tr></thead><tbody>${data.projects.map(renderProjectRow).join('')}</tbody></table></div></div>`;
}

function followupsView() {
  const items = data.followups.filter((item) => item.status !== '已完成').sort((a, b) => a.nextDate.localeCompare(b.nextDate));
  return `${hero('Keep the thread <em>moving.</em>', '记录正在等待谁回复、交付什么，以及下一次要在什么时候跟进。', '<button class="primary-button" data-action="quick-followup">＋ 新增 Follow-up</button>')}<div class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">To Follow-up List</h2><span class="count-chip clay">${items.length} open</span></div><span class="section-meta">跨项目汇总</span></div><div class="compact-list">${items.map((item) => `<div class="compact-row"><div class="follow-avatar amber">${escapeHTML((item.target || '待').slice(0,1))}</div><div><div class="row-title">${editableListValue('followup', item, 'title', item.title)}</div><div class="row-meta">${escapeHTML(projectName(item.projectId))} · ${escapeHTML(item.target)} · 下次跟进：${editableListValue('followup', item, 'nextDate', dateLabel(item.nextDate), 'row-date-edit')}</div></div><div class="row-actions"><button class="outline-button" data-action="close-followup" data-id="${item.id}">标记完成</button>${item.projectId ? `<button class="outline-button" data-action="open-project" data-id="${item.projectId}">进入项目</button>` : ''}</div></div>`).join('') || '<div class="empty">暂无待跟进事项</div>'}</div><form class="add-inline" data-form="followup"><input name="title" required placeholder="例如：跟进供应商打样交期"><select name="projectId"><option value="">不关联项目</option>${data.projects.map((project) => `<option value="${project.id}">${escapeHTML(project.name)}</option>`).join('')}</select><input name="nextDate" type="date" value="${todayKey()}"><button class="primary-button" type="submit">添加</button></form></div>`;
}

function meetingsView() {
  const editingMeeting = data.meetings.find((meeting) => meeting.id === editingMeetingId);
  const keyword = meetingSearchTerm.trim().toLowerCase();
  const meetings = data.meetings.filter((meeting) => {
    const categoryMatch = meetingCategoryFilter === '全部分类' || meeting.category === meetingCategoryFilter;
    const searchMatch = !keyword || [meeting.title, meeting.summary, meeting.decisions, meeting.actions, meeting.attendees, projectName(meeting.projectId)].join(' ').toLowerCase().includes(keyword);
    return categoryMatch && searchMatch;
  }).sort((a, b) => b.date.localeCompare(a.date));
  const field = (label, name, value, placeholder, type = 'text') => `<div class="field"><label class="form-label">${label}</label><input name="${name}" type="${type}" value="${escapeHTML(value || '')}" ${name === 'title' ? 'required' : ''} placeholder="${placeholder}"></div>`;
  const textarea = (label, name, value, placeholder) => `<div class="field full"><label class="form-label">${label}</label><textarea name="${name}" placeholder="${placeholder}">${escapeHTML(value || '')}</textarea></div>`;
  return `${hero('Meeting notes, <em>in context.</em>', '把生产会议、产品线规划和其他会议统一沉淀，后续可以按项目和日期快速查看。', editingMeeting ? '<button class="outline-button" data-action="cancel-meeting-edit">取消编辑</button>' : '')}<div class="meeting-layout"><section class="panel meeting-editor-panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">${editingMeeting ? '编辑会议纪要' : '新增会议纪要'}</h2><span class="count-chip">${MEETING_CATEGORIES.length} 类</span></div></div><form class="field-grid meeting-form" data-form="meeting" data-meeting-id="${editingMeeting?.id || ''}">${field('会议主题', 'title', editingMeeting?.title, '例如：包材与生产排期会议')}${field('会议日期', 'date', editingMeeting?.date || todayKey(), '', 'date')}<div class="field"><label class="form-label">会议分类</label><select name="category">${MEETING_CATEGORIES.map((category) => `<option ${editingMeeting?.category === category ? 'selected' : ''}>${category}</option>`).join('')}</select></div><div class="field"><label class="form-label">关联项目</label><select name="projectId"><option value="">不关联项目</option>${data.projects.map((project) => `<option value="${project.id}" ${editingMeeting?.projectId === project.id ? 'selected' : ''}>${escapeHTML(project.name)}</option>`).join('')}</select></div>${field('参会人员', 'attendees', editingMeeting?.attendees, '例如：产品、供应链、工厂')}${textarea('会议摘要', 'summary', editingMeeting?.summary, '记录会议背景和主要讨论内容')}${textarea('会议结论 / 决策', 'decisions', editingMeeting?.decisions, '记录最终确认的结论和决策')}${textarea('后续行动项', 'actions', editingMeeting?.actions, '例如：跟进供应商报价、确认排产时间') }<div class="box-actions field full"><button class="primary-button" type="submit">${editingMeeting ? '保存修改' : '保存会议纪要'}</button></div></form></section><section class="panel meeting-list-panel"><div class="panel-head meeting-list-head"><div class="panel-head-left"><h2 class="panel-title">全部会议纪要</h2><span class="count-chip">${meetings.length} 条</span></div><div class="meeting-filters"><input class="text-input" data-meeting-search value="${escapeHTML(meetingSearchTerm)}" placeholder="搜索会议内容"><select class="filter-select" data-meeting-filter><option>全部分类</option>${MEETING_CATEGORIES.map((category) => `<option ${meetingCategoryFilter === category ? 'selected' : ''}>${category}</option>`).join('')}</select></div></div><div class="meeting-list">${meetings.map((meeting) => `<article class="meeting-card"><div class="meeting-card-head"><div><span class="meeting-date">${dateLabel(meeting.date)}</span><h3>${escapeHTML(meeting.title)}</h3></div><span class="meeting-category">${escapeHTML(meeting.category)}</span></div><div class="meeting-meta">${escapeHTML(projectName(meeting.projectId))} · ${escapeHTML(meeting.attendees || '未填写参会人员')}</div><div class="meeting-content"><div><span>会议摘要</span><p>${escapeHTML(meeting.summary || '暂无记录')}</p></div><div><span>会议结论 / 决策</span><p>${escapeHTML(meeting.decisions || '暂无记录')}</p></div><div><span>后续行动项</span><p>${escapeHTML(meeting.actions || '暂无记录')}</p></div></div><div class="meeting-card-actions"><button class="outline-button" data-action="edit-meeting" data-id="${meeting.id}">编辑</button><button class="danger-button" data-action="delete-meeting" data-id="${meeting.id}">删除</button></div></article>`).join('') || '<div class="empty">暂无符合条件的会议纪要</div>'}</div></section></div>`;
}

function calendarItems() {
  const manual = data.calendarEvents.map((item) => ({ ...item, source: 'calendar' }));
  const tasks = data.tasks.map((task) => ({ id: `task-${task.id}`, source: 'task', title: task.title, type: 'To-do', date: task.due, projectId: task.projectId, processId: task.processId, priority: task.status === '逾期' ? '高' : '中', status: task.status === '已完成' ? '已完成' : '未完成' }));
  const followups = data.followups.map((item) => ({ id: `followup-${item.id}`, source: 'followup', title: item.title, type: 'Follow-up', date: item.nextDate, projectId: item.projectId, processId: '', priority: '中', status: item.status === '已完成' ? '已完成' : '未完成' }));
  return [...manual, ...tasks, ...followups];
}

function calendarView() {
  const year = calendarMonth.getFullYear();
  const month = calendarMonth.getMonth();
  const monthStart = new Date(year, month, 1);
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const leading = monthStart.getDay();
  const totalCells = Math.ceil((leading + daysInMonth) / 7) * 7;
  const items = calendarItems();
  const monthItems = items.filter((item) => item.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).sort((a, b) => a.date.localeCompare(b.date));
  const cells = Array.from({ length: totalCells }, (_, index) => {
    const day = index - leading + 1;
    if (day < 1 || day > daysInMonth) return '<div class="calendar-day is-empty"></div>';
    const date = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const dayItems = items.filter((item) => item.date === date);
    return `<div class="calendar-day ${date === todayKey() ? 'is-today' : ''} ${date === calendarDraftDate ? 'is-selected' : ''}" data-action="select-calendar-date" data-date="${date}" role="button" tabindex="0"><div class="calendar-day-number">${day}</div><div class="calendar-day-items">${dayItems.slice(0, 3).map((item) => `<div class="calendar-event-chip ${item.type === 'Deadline' ? 'deadline' : item.type === '会议' ? 'meeting' : item.type === 'To-do' ? 'todo' : 'followup'} ${item.status === '已完成' ? 'completed' : ''}">${escapeHTML(item.title)}</div>`).join('')}${dayItems.length > 3 ? `<span class="calendar-more">+${dayItems.length - 3} 项</span>` : ''}</div></div>`;
  }).join('');
  return `${hero('Calendar, <em>in rhythm.</em>', '点击日历上的日期，右侧表单会自动带入该日期并可以直接录入。', '<button class="primary-button" data-action="focus-calendar-form">＋ 新增日历事项</button>')}<div class="calendar-layout"><section class="panel calendar-panel"><div class="calendar-toolbar"><button class="outline-button" data-action="calendar-prev">‹</button><h2 class="calendar-month-title">${year}年${month + 1}月</h2><button class="outline-button" data-action="calendar-next">›</button><button class="link-button calendar-today-button" data-action="calendar-today">回到今天</button></div><div class="calendar-weekdays">${['日', '一', '二', '三', '四', '五', '六'].map((day) => `<span>${day}</span>`).join('')}</div><div class="calendar-grid">${cells}</div></section><section class="calendar-side"><section class="panel calendar-editor-panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">新增日历事项</h2><span class="count-chip">${dateLabel(calendarDraftDate)}</span></div></div><form class="calendar-form" data-form="calendar"><div class="field"><label class="form-label">事项名称</label><input name="title" required placeholder="例如：确认包材稳定性测试结果"></div><div class="field-grid"><div class="field"><label class="form-label">日期</label><input name="date" type="date" required value="${calendarDraftDate}"></div><div class="field"><label class="form-label">类型</label><select name="type">${CALENDAR_EVENT_TYPES.map((type) => `<option>${type}</option>`).join('')}</select></div><div class="field"><label class="form-label">关联项目</label><select name="projectId"><option value="">不关联项目</option>${data.projects.map((project) => `<option value="${project.id}">${escapeHTML(project.name)}</option>`).join('')}</select></div><div class="field"><label class="form-label">优先级</label><select name="priority"><option>高</option><option selected>中</option><option>低</option></select></div></div><div class="field"><label class="form-label">备注</label><textarea name="note" placeholder="补充地点、负责人或交付要求"></textarea></div><div class="box-actions"><button class="primary-button" type="submit">保存日历事项</button></div></form></section><section class="panel calendar-list-panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">本月事项</h2><span class="count-chip">${monthItems.length} 项</span></div></div><div class="calendar-item-list">${monthItems.map((item) => `<div class="calendar-item-row ${item.status === '已完成' ? 'completed' : ''}"><div class="calendar-item-date">${dateLabel(item.date)}</div><div class="calendar-item-main"><strong>${escapeHTML(item.title)}</strong><span>${escapeHTML(item.type)} · ${escapeHTML(projectName(item.projectId))}${item.processId ? ` · ${escapeHTML(processName(item.processId))}` : ''}</span></div><div class="calendar-item-actions">${item.source === 'calendar' ? `<button class="outline-button" data-action="toggle-calendar-event" data-id="${item.id}">${item.status === '已完成' ? '恢复' : '完成'}</button><button class="danger-button" data-action="delete-calendar-event" data-id="${item.id}">删除</button>` : '<span class="row-meta">来自已有清单</span>'}</div></div>`).join('') || '<div class="empty">本月暂无日历事项</div>'}</div></section></section></div>`;
}

function filesView() {
  return `${hero('Everything, <em>in place.</em>', '配方、包材、设计、备案、生产、功效测试和物料资料集中归档。')}<div class="panel"><div class="panel-head"><div class="panel-head-left"><h2 class="panel-title">文件中心</h2><span class="count-chip">${data.files.length} files</span></div><button class="outline-button" data-action="coming-soon">上传文件</button></div><div class="file-list">${data.files.map((file) => `<div class="file-row"><div class="file-icon">□</div><div><div class="file-name">${escapeHTML(file.name)}</div><div class="file-meta">${escapeHTML(file.type)} · ${escapeHTML(projectName(file.projectId))} · ${escapeHTML(file.date)}</div></div><div style="margin-left:auto"><button class="outline-button" data-action="coming-soon">预览</button></div></div>`).join('')}</div></div>`;
}

const FORMULA_FIELD_LABELS = { status: '当前状态', version: '配方版本', date: '确认日期', owner: '确认人 / 负责人', plannedDate: '计划日期', actualDate: '实际日期', batch: '批次 / 实验室', result: '结果', review: '评审人 / 评审结论', note: '补充说明' };
const PACKAGING_FIELD_LABELS = { status: '当前状态', supplier: '供应商', model: '包材型号', plannedDate: '计划日期', items: '测试项目', version: '打样版本', date: '日期', startDate: '开始日期', month1: '第 1 个月', month2: '第 2 个月', month3: '第 3 个月', result: '结果', note: '补充说明' };
const DESIGN_FIELD_LABELS = { status: '当前状态', cityName: '城市名', version: '版本', date: '确认日期', owner: '负责人', result: '结果', note: '补充说明' };
const FILING_FIELD_LABELS = { status: '当前状态', plannedDate: '计划日期', actualDate: '实际日期', date: '日期', version: '版本', result: '结果', note: '补充说明' };
const PRODUCTION_FIELD_LABELS = { status: '当前状态', version: '版本', date: '日期', orderNo: '订单号', quantity: '数量', result: '结果', amount: '成本金额', note: '补充说明' };
const EFFICACY_FIELD_LABELS = { status: '当前状态', claim: '功效主张', indicators: '评价指标', institution: '测试机构', plan: '测试方案', amount: '报价金额', date: '日期', result: '结果', sample: '样品信息', contract: '合同状态', version: '报告版本', note: '补充说明' };
const MATERIAL_FIELD_LABELS = { status: '当前状态', version: '版本', date: '日期', owner: '负责人', result: '结果', materialList: '物料清单', supplier: '供应商 / 对接方', dueDate: '交付日期', note: '补充说明' };

function renderInteractiveStagePanel(project, process) {
  const isFormula = process.id === 'formula';
  const config = isFormula
    ? { title: '配方开发', labels: FORMULA_FIELD_LABELS }
    : process.id === 'packaging'
      ? { title: '包材开发', labels: PACKAGING_FIELD_LABELS }
      : process.id === 'design'
        ? { title: '设计', labels: DESIGN_FIELD_LABELS }
        : process.id === 'filing'
        ? { title: '备案流程', labels: FILING_FIELD_LABELS }
          : process.id === 'production'
            ? { title: '生产流程', labels: PRODUCTION_FIELD_LABELS }
            : process.id === 'efficacy'
              ? { title: '功效测试', labels: EFFICACY_FIELD_LABELS }
              : { title: '物料', labels: MATERIAL_FIELD_LABELS };
  const details = isFormula ? normalizeFormulaDetails(process.details) : process.id === 'packaging' ? normalizePackagingDetails(process.details) : process.id === 'design' ? normalizeDesignDetails(process.details) : process.id === 'filing' ? normalizeFilingDetails(process.details) : process.id === 'production' ? normalizeProductionDetails(process.details) : process.id === 'efficacy' ? normalizeEfficacyDetails(process.details) : normalizeMaterialDetails(process.details);
  const storageKey = `${project.id}:${process.id}`;
  const savedStageId = activeStageByProcess[storageKey];
  const detail = details.find((item) => item.id === savedStageId) || details[0];
  activeStageByProcess[storageKey] = detail.id;
  process.details = details;
  const confirmedFields = Object.entries(detail.fields)
    .filter(([, value]) => value && value !== '待录入')
    .map(([field, value]) => `<div class="formula-confirmed-item"><div><span>${escapeHTML(config.labels[field] || field)}</span><strong>${escapeHTML(value)}</strong></div><button class="formula-delete-button" type="button" data-action="delete-process-confirmed" data-process-id="${process.id}" data-project-id="${project.id}" data-step-id="${detail.id}" data-field="${field}" aria-label="删除${escapeHTML(config.labels[field] || field)}">×</button></div>`).join('');
  const confirmedItems = (detail.confirmedItems || []).map((item) => `<div class="formula-confirmed-item"><div><span>已完成跟进</span><strong>${escapeHTML(item.text)}</strong><small>${escapeHTML(item.date || '已完成')}</small></div><button class="formula-delete-button" type="button" data-action="delete-process-confirmed" data-process-id="${process.id}" data-project-id="${project.id}" data-step-id="${detail.id}" data-confirmed-id="${item.id}" aria-label="删除已确认信息">×</button></div>`).join('');
  const confirmedMarkup = confirmedFields + confirmedItems;
  const followups = [...(process.followups || []), ...(detail.followups || [])];
  const followupMarkup = followups.map((item) => `<div class="formula-followup-item"><button class="formula-followup-complete" type="button" data-action="complete-process-followup" data-process-id="${process.id}" data-project-id="${project.id}" data-step-id="${detail.id}" data-followup-id="${item.id || ''}" data-followup-text="${escapeHTML(item.text)}" aria-label="完成跟进">○</button><div><span>${escapeHTML(item.text)}</span><time>${escapeHTML(item.date)}</time></div></div>`).join('');
  return `<section class="formula-stage-panel" data-formula-stage="${detail.id}" data-process-id="${process.id}"><div class="formula-stage-panel-head"><div><strong>${escapeHTML(config.title)} · ${escapeHTML(detail.title)}</strong><span>完成右侧跟进后，会自动归档到左侧已确认信息</span></div><span class="formula-stage-status">${escapeHTML(detail.fields.status || '待录入')}</span></div><div class="formula-stage-columns"><div class="formula-confirmed-column"><div class="formula-column-title"><strong>已确认信息</strong><span>${confirmedMarkup ? '可单项删除' : '暂无已录入内容'}</span></div><div class="formula-confirmed-list">${confirmedMarkup || '<div class="formula-confirmed-empty">完成右侧跟进后，内容会显示在这里。</div>'}</div></div><div class="formula-followup-column"><div class="formula-column-title"><strong>待跟进事项</strong><span>${followups.length} 项</span></div><div class="formula-followup-list">${followupMarkup || '<div class="row-meta">暂无待跟进事项</div>'}</div><form class="formula-followup-form" data-form="process-followup" data-process-id="${process.id}" data-project-id="${project.id}" data-step-id="${detail.id}"><input name="text" required placeholder="新增一条跟进事项"><button class="mini-button" type="submit">＋ 添加</button></form></div></div></section>`;
}

function renderFlowCard(project, process, index) {
  const isInteractive = process.id === 'formula' || process.id === 'packaging' || process.id === 'design' || process.id === 'filing' || process.id === 'production' || process.id === 'efficacy' || process.id === 'material';
  const followups = isInteractive ? [] : (process.followups || []);
  const stageDetailIds = process.id === 'formula' ? ['formula-confirm', 'pilot', 'tdd'] : process.id === 'packaging' ? ['packaging-sample', 'packaging-test', 'packaging-proof', 'packaging-stability'] : process.id === 'design' ? ['design-city', 'design-brief', 'design-confirm', 'design-color'] : process.id === 'filing' ? ['filing-inspection', 'filing-efficacy-summary', 'filing-safety-report', 'filing-physical-sample'] : process.id === 'production' ? ['production-selling-deck', 'production-first-order', 'production-sample-signoff', 'production-storage', 'production-cost-confirm'] : process.id === 'efficacy' ? ['efficacy-request', 'efficacy-plan-quote', 'efficacy-reporting', 'efficacy-sample-contract', 'efficacy-report'] : ['material-white-background', 'material-assets', 'material-product-detail'];
  const selectedStageId = activeStageByProcess[`${project.id}:${process.id}`] || stageDetailIds[0];
  const stageMarkup = process.stages.map((stage, stageIndex) => {
    if (!isInteractive) return `<span class="stage-chip ${stage.state}">${escapeHTML(stage.label)}</span>`;
    const stageId = stageDetailIds[stageIndex] || `${process.id}-stage-${stageIndex}`;
    return `<button class="stage-chip stage-button ${stage.state} ${selectedStageId === stageId ? 'selected' : ''}" type="button" data-action="open-process-stage" data-process-id="${process.id}" data-project-id="${project.id}" data-stage-id="${stageId}">${escapeHTML(stage.label)}<span class="stage-button-arrow">›</span></button>`;
  }).join('');
  const interactivePanel = isInteractive ? renderInteractiveStagePanel(project, process) : '';
  const generalFollowupSection = isInteractive ? '' : `<div class="followup-label">待跟进 ${followups.length} 项</div><div class="flow-followups">${followups.map((item) => `<div class="flow-followup"><span>${escapeHTML(item.text)}</span><time>${escapeHTML(item.date)}</time></div>`).join('') || '<div class="row-meta">暂无待跟进事项</div>'}</div>`;
  const statusKey = `${project.id}:${process.id}`;
  const editingStatus = editingProcessStatusKey === statusKey;
  const currentStageMarkup = editingStatus
    ? `<div class="flow-current-editor" data-process-status-editor="${statusKey}"><input class="flow-current-input" data-process-status-input value="${escapeHTML(process.currentStatus)}"><button class="mini-button" data-action="save-process-status" data-project-id="${project.id}" data-process-id="${process.id}">保存</button><button class="flow-cancel-button" data-action="cancel-process-status" type="button">取消</button></div>`
    : `<button class="flow-current-button" type="button" data-action="open-process-status" data-project-id="${project.id}" data-process-id="${process.id}">当前阶段：${escapeHTML(process.currentStatus)}<span>点击填写 / 修改</span></button>`;
  const badgeMenu = openBadgeMenuKey === statusKey ? `<div class="flow-status-menu">${['进行中', '已完成', 'pending'].map((status) => `<button type="button" class="flow-status-option" data-action="set-process-badge" data-project-id="${project.id}" data-process-id="${process.id}" data-badge-status="${status}">${status}</button>`).join('')}</div>` : '';
  const badgeMarkup = `<div class="flow-status-wrap"><button class="flow-status ${process.badgeTone}" type="button" data-action="toggle-process-badge" data-project-id="${project.id}" data-process-id="${process.id}">${escapeHTML(process.badge)}<span>⌄</span></button>${badgeMenu}</div>`;
  return `<article class="flow-card"><div class="flow-top"><span class="flow-number">${process.number}</span><div class="flow-title-block"><h3 class="flow-name">${escapeHTML(process.name)}</h3>${currentStageMarkup}</div>${badgeMarkup}</div><div class="stage-list">${stageMarkup}</div>${interactivePanel}${generalFollowupSection}</article>`;
}

function projectDetailView() {
  const project = projectById(selectedProjectId);
  if (!project) { view = 'projects'; return projectsView(); }
  const formula = project.formula || {};
  const efficacy = project.efficacy || {};
  return `<button class="detail-back" data-action="back-projects">← 返回项目中心</button><div class="detail-header"><div><div class="eyebrow">Project detail / 六大流程</div><h1 class="detail-title">${escapeHTML(project.name)}</h1><div class="detail-code">${escapeHTML(project.id)} · ${escapeHTML(project.sku)} · ${escapeHTML(project.series)}</div></div><div class="toolbar"><button class="outline-button" data-action="open-project-modal" data-edit-project="${project.id}">编辑项目</button></div></div><div class="detail-summary"><span class="summary-chip">总进度 <strong>${project.progress}%</strong></span><span class="summary-chip">目标上市 <strong>${dateLabel(project.launchDate)}</strong></span><span class="summary-chip">负责人 <strong>${escapeHTML(project.owner)}</strong></span><span class="summary-chip ${project.riskTone}">风险 <strong>${escapeHTML(project.risk)}</strong></span></div><div class="section-head"><div><h2 class="section-title">六大流程与当前状态</h2><span class="section-meta">固定阶段用于统计，自由状态记录真实项目进展</span></div></div><div class="flow-grid">${project.processes.map((process, index) => renderFlowCard(project, process, index)).join('')}</div><section class="formula-box"><div class="box-head"><div><h2 class="box-title">01 · 配方基础信息</h2><p class="box-subtitle">使用部位、使用方法、安评符合性和加香量，关联当前配方版本。</p></div></div><form class="field-grid" data-form="formula" data-project-id="${project.id}"><div class="field"><label class="form-label">使用部位</label><input name="part" value="${escapeHTML(formula.part || '')}" placeholder="例如：头皮、头发、发丝"></div><div class="field"><label class="form-label">加香量</label><input name="fragrance" value="${escapeHTML(formula.fragrance || '')}" placeholder="例如：0.35%（w/w）"></div><div class="field"><label class="form-label">是否符合安评</label><select name="safety"><option ${formula.safety === '待确认' ? 'selected' : ''}>待确认</option><option ${formula.safety === '符合安评' ? 'selected' : ''}>符合安评</option><option ${formula.safety === '不符合安评' ? 'selected' : ''}>不符合安评</option></select></div><div class="field full"><label class="form-label">使用方法</label><textarea name="method" placeholder="记录用量、涂抹方式、停留时间、冲洗方式和使用频次。">${escapeHTML(formula.method || '')}</textarea></div><div class="box-actions field full"><button class="primary-button" type="submit">保存配方基础信息</button></div></form></section><section class="efficacy-box"><div class="box-head"><div><h2 class="box-title">06 · 功效测试详情</h2><p class="box-subtitle">把要证明什么、怎么证明、用什么样品证明，作为第 6 部分统一跟进。</p></div><span class="count-chip">${escapeHTML(project.processes.find((item) => item.id === 'efficacy')?.badge || '未开始')}</span></div><div class="efficacy-grid"><div class="efficacy-item"><div class="efficacy-label">测试类型</div><div class="efficacy-value">${escapeHTML(efficacy.testType || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">测试对象 / 样品</div><div class="efficacy-value">${escapeHTML(efficacy.sample || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">评价指标</div><div class="tag-list">${(efficacy.indicators || []).map((item) => `<span class="tag">${escapeHTML(item)}</span>`).join('') || '<span class="efficacy-value">待录入</span>'}</div></div><div class="efficacy-item"><div class="efficacy-label">测试周期 / 节点</div><div class="efficacy-value">${escapeHTML(efficacy.cycle || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">受试条件</div><div class="efficacy-value">${escapeHTML(efficacy.subject || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">测试机构</div><div class="efficacy-value">${escapeHTML(efficacy.institution || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">输出物</div><div class="efficacy-value">${escapeHTML(efficacy.outputs || '待录入')}</div></div><div class="efficacy-item"><div class="efficacy-label">宣称边界</div><div class="efficacy-value">${escapeHTML(efficacy.claimBoundary || '待录入')}</div></div></div><div class="box-actions"><button class="outline-button" data-action="coming-soon">编辑功效测试详情</button></div></section><section class="free-info-box"><div class="box-head"><div><h2 class="box-title">项目自由信息</h2><p class="box-subtitle">背景、需求变化、会议结论、决策、异常或任何补充信息，都可以记录在这里。</p></div></div><div class="free-info-grid"><form class="editor" data-form="note" data-project-id="${project.id}"><label class="form-label">新增项目记录</label><div class="editor-row"><input name="title" required placeholder="信息标题，例如：本周会议结论"><select name="category"><option>背景</option><option>需求</option><option>决策</option><option>会议</option><option>异常</option><option>其他</option></select></div><textarea name="text" required placeholder="自由记录项目相关信息，不受固定字段限制……"></textarea><div class="box-actions"><button class="primary-button" type="submit">保存项目信息</button></div></form><div class="note-list">${(project.notes || []).map((note) => `<article class="note-card"><div class="note-head"><span class="note-title">${escapeHTML(note.title)}</span><span class="note-category">${escapeHTML(note.category)}</span><span class="note-date">${escapeHTML(note.date)}</span></div><p class="note-text">${escapeHTML(note.text)}</p></article>`).join('') || '<div class="empty">还没有项目补充信息</div>'}</div></div></section>`;
}

function render() {
  let content = '';
  if (view === 'overview') content = dashboard();
  if (view === 'today') content = todayView();
  if (view === 'projects') content = projectsView();
  if (view === 'followups') content = followupsView();
  if (view === 'calendar') content = calendarView();
  if (view === 'meetings') content = meetingsView();
  if (view === 'files') content = filesView();
  if (view === 'project') content = projectDetailView();
  document.querySelector('#app').innerHTML = appShell(content);
  if (view === 'project') {
    const formulaBox = document.querySelector('.formula-box');
    const processHeading = document.querySelector('.section-head');
    if (formulaBox && processHeading) processHeading.parentNode.insertBefore(formulaBox, processHeading);
    document.querySelector('.efficacy-box')?.remove();
    const detailEyebrow = document.querySelector('.detail-header .eyebrow');
    const processTitle = document.querySelector('.section-head .section-title');
    if (detailEyebrow) detailEyebrow.textContent = 'Project detail / 七大流程';
    if (processTitle) processTitle.textContent = '七大流程与当前状态';
  }
}

function renderCreateProjectModal(existingProject = null) {
  const project = existingProject || { name: '', type: '洗发水', sku: '', launchDate: '', owner: 'Claire Li', description: '' };
  return `<div class="modal-backdrop" data-modal-backdrop><section class="modal"><header class="modal-head"><div><div class="eyebrow">Project center</div><h2 class="modal-title">${existingProject ? '编辑项目' : '新建项目'}</h2></div><button class="modal-close" data-action="close-modal">×</button></header><div class="modal-body"><form class="modal-form" data-form="project" data-project-id="${existingProject?.id || ''}"><div class="field"><label class="form-label">项目名称</label><input name="name" required value="${escapeHTML(project.name)}" placeholder="例如：夜色巴黎 · 香氛洗发水"></div><div class="field-grid"><div class="field"><label class="form-label">产品类型</label><select name="type"><option ${project.type === '洗发水' ? 'selected' : ''}>洗发水</option><option ${project.type === '护发素' ? 'selected' : ''}>护发素</option><option ${project.type === '发膜' ? 'selected' : ''}>发膜</option><option ${project.type === '头皮精华' ? 'selected' : ''}>头皮精华</option></select></div><div class="field"><label class="form-label">SKU / 规格</label><input name="sku" value="${escapeHTML(project.sku)}" placeholder="例如：300ml"></div><div class="field"><label class="form-label">负责人</label><input name="owner" value="${escapeHTML(project.owner)}"></div><div class="field"><label class="form-label">目标上市日期</label><input name="launchDate" type="date" value="${escapeHTML(project.launchDate)}"></div></div><div class="field"><label class="form-label">项目背景 / 立项备注</label><textarea name="description" placeholder="可自由录入项目背景、目标、特殊要求或其他信息。">${escapeHTML(project.description || '')}</textarea></div><div class="modal-actions"><button class="outline-button" type="button" data-action="close-modal">取消</button><button class="primary-button" type="submit">保存项目</button></div></form></div></section></div>`;
}

function openProjectModal(projectId = null) {
  const existing = projectId ? projectById(projectId) : null;
  document.querySelector('#modal-root').innerHTML = renderCreateProjectModal(existing);
}

function handleSubmit(event) {
  const form = event.target;
  if (!form.dataset.form) return;
  event.preventDefault();
  const formData = new FormData(form);
  if (form.dataset.form === 'project') {
    const existing = form.dataset.projectId ? projectById(form.dataset.projectId) : null;
    if (existing) {
      existing.name = formData.get('name'); existing.type = formData.get('type'); existing.sku = formData.get('sku'); existing.owner = formData.get('owner'); existing.launchDate = formData.get('launchDate'); existing.description = formData.get('description');
      toast('项目基本信息已更新');
    } else {
      data.projects.unshift(makeProject({ name: formData.get('name'), type: formData.get('type'), sku: formData.get('sku'), owner: formData.get('owner'), launchDate: formData.get('launchDate'), description: formData.get('description') }));
      toast('新项目已创建，七大流程已生成');
    }
    saveState(); document.querySelector('#modal-root').innerHTML = ''; render();
  }
  if (form.dataset.form === 'task') {
    data.tasks.unshift({ id: uid('task'), title: formData.get('title'), projectId: formData.get('projectId'), processId: '', due: formData.get('due') || todayKey(), status: '未开始' });
    saveState(); toast('To-do 已添加'); render();
  }
  if (form.dataset.form === 'followup') {
    data.followups.unshift({ id: uid('follow'), title: formData.get('title'), projectId: formData.get('projectId'), target: '待补充对象', nextDate: formData.get('nextDate') || todayKey(), status: '待回复' });
    saveState(); toast('Follow-up 已添加'); render();
  }
  if (form.dataset.form === 'inline-list-edit') {
    const collection = form.dataset.listType === 'task' ? data.tasks : data.followups;
    const item = collection.find((entry) => entry.id === form.dataset.id);
    const field = form.dataset.field;
    const value = String(formData.get('value') || '').trim();
    if (item && value) {
      item[field] = value;
      if (form.dataset.listType === 'task' && field === 'due' && item.status !== '已完成') item.status = isTaskOverdue(item) ? '逾期' : '未开始';
      saveState();
      toast(field === 'title' ? '事项内容已修改' : '事项时间已修改');
    }
    editingListItem = null;
    render();
  }
  if (form.dataset.form === 'project-launch-date') {
    const project = projectById(form.dataset.projectId);
    if (project) {
      project.launchDate = formData.get('launchDate') || '';
      saveState();
      toast('目标上市日期已更新');
    }
    editingProjectLaunchDateId = null;
    render();
  }
  if (form.dataset.form === 'meeting') {
    const meetingData = { title: formData.get('title'), date: formData.get('date') || todayKey(), category: formData.get('category'), projectId: formData.get('projectId'), attendees: formData.get('attendees'), summary: formData.get('summary'), decisions: formData.get('decisions'), actions: formData.get('actions') };
    const existing = form.dataset.meetingId ? data.meetings.find((meeting) => meeting.id === form.dataset.meetingId) : null;
    if (existing) Object.assign(existing, meetingData);
    else data.meetings.unshift({ id: uid('meeting'), ...meetingData });
    editingMeetingId = null;
    saveState(); toast(existing ? '会议纪要已更新' : '会议纪要已保存'); render();
  }
  if (form.dataset.form === 'calendar') {
    calendarDraftDate = formData.get('date') || todayKey();
    data.calendarEvents.unshift({ id: uid('calendar'), title: formData.get('title'), type: formData.get('type'), date: calendarDraftDate, projectId: formData.get('projectId'), processId: '', priority: formData.get('priority'), note: formData.get('note'), status: '未完成' });
    saveState(); toast('日历事项已添加'); render();
  }
  if (form.dataset.form === 'note') {
    const project = projectById(form.dataset.projectId);
    project.notes = project.notes || [];
    project.notes.unshift({ id: uid('note'), title: formData.get('title'), category: formData.get('category'), text: formData.get('text'), date: '刚刚' });
    saveState(); toast('项目自由信息已保存'); render();
  }
  if (form.dataset.form === 'formula') {
    const project = projectById(form.dataset.projectId);
    project.formula = { part: formData.get('part'), method: formData.get('method'), safety: formData.get('safety'), fragrance: formData.get('fragrance') };
    saveState(); toast('配方基础信息已保存'); render();
  }
  if (form.dataset.form === 'process-followup' || form.dataset.form === 'formula-followup') {
    const project = projectById(form.dataset.projectId);
    const process = project?.processes.find((item) => item.id === (form.dataset.processId || 'formula'));
    const detail = process?.details?.find((item) => item.id === form.dataset.stepId);
    if (detail) {
      detail.followups = detail.followups || [];
      detail.followups.unshift({ id: uid('formula-followup'), text: formData.get('text'), date: formData.get('date') || '待定' });
      saveState();
      activeStageByProcess[`${project.id}:${process.id}`] = detail.id;
      toast(`${detail.title}跟进事项已添加`);
      render();
    }
  }
}

function handleClick(event) {
  const target = event.target.closest('[data-view], [data-action]');
  if (!target) return;
  if (target.dataset.view) {
    view = target.dataset.view;
    selectedProjectId = null;
    render();
    return;
  }
  const action = target.dataset.action;
  if (action === 'edit-meeting') { editingMeetingId = target.dataset.id; view = 'meetings'; render(); document.querySelector('[data-form="meeting"] input[name="title"]')?.focus(); return; }
  if (action === 'cancel-meeting-edit') { editingMeetingId = null; render(); return; }
  if (action === 'delete-meeting') {
    data.meetings = data.meetings.filter((meeting) => meeting.id !== target.dataset.id);
    if (editingMeetingId === target.dataset.id) editingMeetingId = null;
    saveState(); toast('会议纪要已删除'); render(); return;
  }
  if (action === 'calendar-prev') { calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() - 1, 1); render(); return; }
  if (action === 'calendar-next') { calendarMonth = new Date(calendarMonth.getFullYear(), calendarMonth.getMonth() + 1, 1); render(); return; }
  if (action === 'calendar-today') { calendarMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1); render(); return; }
  if (action === 'select-calendar-date') { calendarDraftDate = target.dataset.date; render(); document.querySelector('[data-form="calendar"] input[name="title"]')?.focus(); return; }
  if (action === 'focus-calendar-form') { view = 'calendar'; render(); document.querySelector('[data-form="calendar"] input[name="title"]')?.focus(); return; }
  if (action === 'toggle-calendar-event') {
    const item = data.calendarEvents.find((eventItem) => eventItem.id === target.dataset.id);
    if (item) item.status = item.status === '已完成' ? '未完成' : '已完成';
    saveState(); render(); return;
  }
  if (action === 'delete-calendar-event') {
    data.calendarEvents = data.calendarEvents.filter((eventItem) => eventItem.id !== target.dataset.id);
    saveState(); toast('日历事项已删除'); render(); return;
  }
  if (action === 'open-project') { selectedProjectId = target.dataset.id; view = 'project'; render(); return; }
  if (action === 'back-projects') { view = 'projects'; selectedProjectId = null; render(); return; }
  if (action === 'open-project-modal') { openProjectModal(target.dataset.editProject || null); return; }
  if (action === 'close-modal') { document.querySelector('#modal-root').innerHTML = ''; return; }
  if (action === 'edit-project-launch-date') {
    editingProjectLaunchDateId = target.dataset.projectId;
    render();
    document.querySelector('[data-form="project-launch-date"] input')?.focus();
    return;
  }
  if (action === 'cancel-project-launch-date') { editingProjectLaunchDateId = null; render(); return; }
  if (action === 'adjust-project-progress') return;
  if (action === 'edit-list-item') {
    editingListItem = { type: target.dataset.listType, id: target.dataset.id, field: target.dataset.field };
    render();
    document.querySelector('[data-form="inline-list-edit"] input')?.focus();
    return;
  }
  if (action === 'cancel-list-edit') { editingListItem = null; render(); return; }
  if (action === 'toggle-task') {
    const task = data.tasks.find((item) => item.id === target.dataset.id);
    if (task) task.status = target.checked ? '已完成' : '未开始';
    saveState(); render(); return;
  }
  if (action === 'open-process-status') {
    editingProcessStatusKey = `${target.dataset.projectId}:${target.dataset.processId}`;
    openBadgeMenuKey = null;
    render();
    document.querySelector('[data-process-status-input]')?.focus();
    return;
  }
  if (action === 'save-process-status') {
    const project = projectById(target.dataset.projectId);
    const process = project?.processes.find((item) => item.id === target.dataset.processId);
    const editor = target.closest('[data-process-status-editor]');
    const input = editor?.querySelector('[data-process-status-input]');
    if (process && input?.value.trim()) {
      process.currentStatus = input.value.trim();
      editingProcessStatusKey = null;
      saveState();
      toast(`${process.name}当前阶段已保存`);
      render();
    }
    return;
  }
  if (action === 'cancel-process-status') {
    editingProcessStatusKey = null;
    render();
    return;
  }
  if (action === 'toggle-process-badge') {
    const key = `${target.dataset.projectId}:${target.dataset.processId}`;
    openBadgeMenuKey = openBadgeMenuKey === key ? null : key;
    editingProcessStatusKey = null;
    render();
    return;
  }
  if (action === 'set-process-badge') {
    const project = projectById(target.dataset.projectId);
    const process = project?.processes.find((item) => item.id === target.dataset.processId);
    const nextBadge = target.dataset.badgeStatus;
    if (process && ['进行中', '已完成', 'pending'].includes(nextBadge)) {
      process.badge = nextBadge;
      process.badgeTone = nextBadge === 'pending' ? 'warn' : '';
      openBadgeMenuKey = null;
      saveState();
      toast(`${process.name}状态已更新`);
      render();
    }
    return;
  }
  if (action === 'open-process-stage' || action === 'open-formula-stage') {
    activeStageByProcess[`${target.dataset.projectId}:${target.dataset.processId || 'formula'}`] = target.dataset.stageId;
    render();
    return;
  }
  if (action === 'complete-process-followup' || action === 'complete-formula-followup') {
    const project = projectById(target.dataset.projectId);
    const process = project?.processes.find((item) => item.id === (target.dataset.processId || 'formula'));
    const detail = process?.details?.find((item) => item.id === target.dataset.stepId);
    if (process && detail) {
      const followupId = target.dataset.followupId;
      const followupText = target.dataset.followupText;
      const detailIndex = (detail.followups || []).findIndex((item) => (followupId && item.id === followupId) || item.text === followupText);
      const processIndex = (process.followups || []).findIndex((item) => (followupId && item.id === followupId) || item.text === followupText);
      const source = detailIndex >= 0 ? detail.followups : process.followups;
      const sourceIndex = detailIndex >= 0 ? detailIndex : processIndex;
      const completed = source?.[sourceIndex];
      if (completed) {
        source.splice(sourceIndex, 1);
        detail.confirmedItems = detail.confirmedItems || [];
        detail.confirmedItems.unshift({ id: uid('confirmed'), text: completed.text, date: completed.date || '已完成' });
        saveState();
        activeStageByProcess[`${project.id}:${process.id}`] = detail.id;
        toast('跟进事项已完成，并归档到已确认信息');
        render();
      }
    }
    return;
  }
  if (action === 'delete-process-confirmed' || action === 'delete-formula-confirmed') {
    const project = projectById(target.dataset.projectId);
    const process = project?.processes.find((item) => item.id === (target.dataset.processId || 'formula'));
    const detail = process?.details?.find((item) => item.id === target.dataset.stepId);
    if (detail) {
      if (target.dataset.confirmedId) {
        detail.confirmedItems = (detail.confirmedItems || []).filter((item) => item.id !== target.dataset.confirmedId);
      } else if (target.dataset.field) {
        detail.fields[target.dataset.field] = target.dataset.field === 'status' ? '待录入' : '';
      }
      saveState();
      activeStageByProcess[`${project.id}:${process.id}`] = detail.id;
      toast('已确认信息已删除');
      render();
    }
    return;
  }
  if (action === 'save-formula-detail') {
    const project = projectById(target.dataset.projectId);
    const process = project?.processes.find((item) => item.id === 'formula');
    const detail = process?.details?.find((item) => item.id === target.dataset.stepId);
    const container = target.closest('[data-formula-stage]');
    if (detail && container) {
      container.querySelectorAll('[data-step-field]').forEach((field) => { detail.fields[field.dataset.stepField] = field.value.trim(); });
      process.currentStatus = `${detail.title}：${detail.fields.status || '状态待录入'}`;
      saveState();
      toast(`${detail.title}信息已保存`);
      render();
    }
    return;
  }
  if (action === 'save-formula') return;
  if (action === 'close-followup') {
    const item = data.followups.find((followup) => followup.id === target.dataset.id);
    if (item) item.status = '已完成';
    saveState(); toast('Follow-up 已完成'); render(); return;
  }
  if (action === 'quick-task') { view = 'today'; render(); document.querySelector('[data-form="task"] input[name="title"]')?.focus(); return; }
  if (action === 'quick-followup') { view = 'followups'; render(); document.querySelector('[data-form="followup"] input[name="title"]')?.focus(); return; }
  if (action === 'reset-demo') { data = seedState(); saveState(); toast('演示数据已恢复'); render(); return; }
  if (action === 'coming-soon') { toast('这个模块将在下一版接入'); }
}

document.addEventListener('click', handleClick);
document.addEventListener('submit', handleSubmit);
document.addEventListener('input', (event) => {
  if (!event.target.matches('[data-action="adjust-project-progress"]')) return;
  const project = projectById(event.target.dataset.projectId);
  if (!project) return;
  const progress = normalizedProgress(event.target.value);
  project.progress = progress;
  saveState();
  const row = event.target.closest('tr');
  row?.querySelector('[data-progress-fill]')?.style.setProperty('width', `${progress}%`);
  const output = row?.querySelector('[data-progress-output]');
  if (output) output.textContent = `${progress}%`;
});
document.addEventListener('change', (event) => {
  if (event.target.matches('[data-action="adjust-project-progress"]')) { toast('项目进度已保存'); }
  if (event.target.matches('[data-action="toggle-task"]')) handleClick({ target: event.target });
  if (event.target.matches('[data-meeting-filter]')) { meetingCategoryFilter = event.target.value; render(); }
  if (event.target.matches('[data-meeting-search]')) { meetingSearchTerm = event.target.value; render(); }
});

render();
