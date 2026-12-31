/** Locale bundles for the agent-preset hero chip, header label, and management section. */

import { guideEn, guideJa, guideEs, guideFr, guideDe, guideRu, guidePt, guideZh, type PresetGuideKey } from './guide-locales.ts'

/** Locale keys these surfaces render. */
export type AgentPresetSettingsKey =
  | PresetGuideKey
  | 'builtInGroup'
  | 'customGroup'
  | 'seatHint'
  | 'composerSeatHint'
  | 'composerSeatLabel'
  | 'composerNoticeTitle'
  | 'composerNoticeBody'
  | 'headerHint'
  | 'nav'
  | 'sectionIntro'
  | 'setDefault'
  | 'view'
  | 'presetStandardName'
  | 'presetStandardDescription'
  | 'presetChatName'
  | 'presetChatDescription'
  | 'presetPtcName'
  | 'presetPtcDescription'
  | 'presetMinimalName'
  | 'presetMinimalDescription'
  | 'presetCordisName'
  | 'presetCordisDescription'
  | 'presetBusinessSalesName'
  | 'presetBusinessSalesDescription'
  | 'presetBusinessProductionName'
  | 'presetBusinessProductionDescription'
  | 'presetBusinessSupplyChainName'
  | 'presetBusinessSupplyChainDescription'
  | 'presetBusinessOperationsName'
  | 'presetBusinessOperationsDescription'
  | 'presetBusinessWarehouseName'
  | 'presetBusinessWarehouseDescription'
  | 'presetBusinessFinanceName'
  | 'presetBusinessFinanceDescription'
  | 'presetBusinessProcurementName'
  | 'presetBusinessProcurementDescription'
  | 'presetBusinessAdministrationName'
  | 'presetBusinessAdministrationDescription'
  | 'presetBusinessHrName'
  | 'presetBusinessHrDescription'
  | 'inUse'
  | 'noDescription'
  | 'brokenBadge'
  | 'switchRefused'
  | 'standardUnavailable'
  | 'close'
  | 'creatorDraft'
  | 'createPlugin'
  | 'createPluginDescription'
  | 'createPluginChecking'
  | 'createPluginUnavailable'
  | 'createPluginMissing'

/** English copy. */
export const en: Record<AgentPresetSettingsKey, string> = {
  ...guideEn,
  builtInGroup: 'Built-in', customGroup: 'Custom',
  sectionIntro: 'Choose the agent’s tools and how it works. Use Standard mode for everyday tasks, or Creator mode to add capabilities to DSH.',

  seatHint: 'Choose the agent preset for your new task',
  composerSeatHint: 'Choose the agent preset this task continues with',
  composerSeatLabel: 'Agent preset: {name}',
  composerNoticeTitle: 'You can switch modes before starting the conversation',
  composerNoticeBody:
    'The mode sets the agent’s tools and how it works. Use Standard mode to carry out tasks, or Chat mode for conversation and everyday search.',
  headerHint: 'The agent preset chosen when this task started',
  nav: 'Agent presets',

  setDefault: 'Set as new task default',
  view: 'View configuration',

  presetStandardName: 'Standard mode',
  presetStandardDescription:
    'Work with code, files, and information. Suitable for most tasks, with search, editing, terminal commands, and other tools available as needed.',
  presetChatName: 'Chat mode',
  presetChatDescription:
    'A conversation close to DeepSeek Chat on the web. It searches the web and reads links as needed, and does not read or change files or run commands.',
  presetPtcName: 'PTC mode',
  presetPtcDescription:
    'Includes all Standard mode capabilities. Better suited to tasks that call tools in batches and then filter, organize, deduplicate, count, or summarize the results.',
  presetMinimalName: 'Minimal mode',
  presetMinimalDescription:
    'The agent uses a terminal and image reading, with context compaction. Useful for testing and comparing its basic performance.',
  presetCordisName: 'Creator mode',
  presetCordisDescription:
    'Customize DSH through conversation. Let the agent write plugins that add features or UI, or combine tools and prompts to create your own mode.',
  presetBusinessSalesName: 'Sales copilot',
  presetBusinessSalesDescription:
    'For customer and product work. Directly calls the tenant’s published partner, product, messaging, group, workflow, and Odoo Skill capabilities; only group collaboration requests still use Uouo.work Tasks.',
  presetBusinessProductionName: 'Production copilot',
  presetBusinessProductionDescription:
    'For production-adjacent work by directly calling available product, supply-chain, and workflow Skill capabilities. This configuration has no production-specific Uouo.work Skill; group collaboration requests still use Uouo.work Tasks.',
  presetBusinessSupplyChainName: 'Supply chain copilot',
  presetBusinessSupplyChainDescription:
    'For planning, logistics, and inventory analysis by directly calling Uouo.work supply-chain, product, partner, and workflow Skill capabilities. Missing or stale facts block proposals; group collaboration requests still use Uouo.work Tasks.',
  presetBusinessOperationsName: 'Office copilot',
  presetBusinessOperationsDescription:
    'For work across schedules, meetings, messages, groups, workflows, products, partners, and supply chain by directly calling the tenant’s published Skill capabilities; group collaboration requests still use Uouo.work Tasks.',
  presetBusinessWarehouseName: 'Warehouse copilot',
  presetBusinessWarehouseDescription: 'For stock queries, inbound, outbound, adjustments, and transfers by directly calling Uouo.work warehouse, inventory, product, and workflow Skill capabilities; drafts, submissions, and approvals stay in Uouo.work Tasks.',
  presetBusinessFinanceName: 'Finance copilot',
  presetBusinessFinanceDescription: 'For invoices, payments, and receivable aging by directly calling Uouo.work finance, procurement, product, partner, and workflow Skill capabilities; missing or stale facts block conclusions and posting or payment needs explicit human approval.',
  presetBusinessProcurementName: 'Procurement copilot',
  presetBusinessProcurementDescription: 'For internal RFQs, quote comparison, purchase orders, and supplier collaboration by directly calling Uouo.work procurement, partner, product, and workflow Skill capabilities; nothing is sent or ordered automatically.',
  presetBusinessAdministrationName: 'Administration copilot',
  presetBusinessAdministrationDescription: 'For meetings, schedules, announcements, seal use, asset requests, and travel workflows by directly calling Uouo.work administration, schedule, meeting, message, group, and workflow Skill capabilities.',
  presetBusinessHrName: 'HR copilot',
  presetBusinessHrDescription: 'For employee lookup, org structure, onboarding, transfers, offboarding, and leave by directly calling Uouo.work directory, member, department, message, group, and workflow Skill capabilities.',

  inUse: 'New task default',

  noDescription: 'No description.',
  brokenBadge: 'Failed to load',

  switchRefused: 'Could not switch to {name}: {reason}',
  standardUnavailable: 'Standard mode is unavailable. Restore it or choose another available mode.',

  close: 'Close',

  creatorDraft: 'Let the agent help me create a preset',
  createPlugin: 'Let the agent create a plugin',
  createPluginDescription: 'Enter Creator mode and make your own DSH plugin',
  createPluginChecking: 'Checking whether Creator mode is available',
  createPluginUnavailable: 'Temporarily unavailable. Reopen this menu to retry',
  createPluginMissing: 'Creator mode is not included in this configuration',

}

/** Simplified Chinese copy. */
export const zh: Record<AgentPresetSettingsKey, string> = {
  ...guideZh,
  builtInGroup: '内置', customGroup: '自定义',
  sectionIntro: '选择 Agent 的工具和工作方式。日常任务用「标准模式」，扩展 DSH 的能力用「创造模式」。',

  seatHint: '选择新任务使用的 Agent 预设',
  composerSeatHint: '选择继续本任务使用的 Agent 预设',
  composerSeatLabel: 'Agent 预设：{name}',
  composerNoticeTitle: '开始对话前可以切换模式',
  composerNoticeBody: '会话模式会影响工具调用、工作方式等，执行任务可选用「标准模式」，聊天和日常搜索可用「聊天模式」。',
  headerHint: '本任务的 Agent 预设，在任务开始时确定',
  nav: 'Agent 预设',

  setDefault: '设为新任务默认',
  view: '查看配置',

  presetStandardName: '标准模式',
  presetStandardDescription: '处理代码、文件和资料，适合大多数任务。Agent 会按需使用检索、编辑和终端等工具。',
  presetChatName: '聊天模式',
  presetChatDescription:
    '接近 DeepSeek 网页端的对话体验：按需联网搜索、阅读链接后作答。不读写文件，也不运行命令。',
  presetPtcName: 'PTC 模式',
  presetPtcDescription: '包含标准模式的所有能力，更适合批量调用工具，并对结果进行筛选、整理、去重、统计或汇总的任务。',
  presetMinimalName: '极简模式',
  presetMinimalDescription: 'Agent 使用终端和图片读取工具，并支持上下文压缩，适合测试和对比其基础表现。',
  presetCordisName: '创造模式',
  presetCordisDescription: '用对话定制 DSH：让 Agent 编写插件，添加新功能或界面；也能组合工具和提示词，创建自己的模式。',
  presetBusinessSalesName: '销售 Copilot',
  presetBusinessSalesDescription: '用于客户与产品相关工作，直接调用当前租户已发布的伙伴、产品、消息、群组、工作流和 Odoo Skills 能力；仅群协作请求仍走 Uouo.Work Task。',
  presetBusinessProductionName: '生产 Copilot',
  presetBusinessProductionDescription: '直接调用现有产品、供应链和工作流 Skills 能力处理生产相关工作。当前配置没有专用的 Uouo.Work 生产 Skill；仅群协作请求仍走 Uouo.Work Task。',
  presetBusinessSupplyChainName: '供应链 Copilot',
  presetBusinessSupplyChainDescription: '直接调用 Uouo.Work 供应链、产品、伙伴和工作流 Skills 能力做计划、物流和库存分析。事实缺失或过期时阻止提案；仅群协作请求仍走 Uouo.Work Task。',
  presetBusinessOperationsName: '办公 Copilot',
  presetBusinessOperationsDescription: '跨日程、会议、消息、群组、工作流、产品、伙伴和供应链直接调用当前租户已发布的 Skills 能力；仅群协作请求仍走 Uouo.Work Task。',
  presetBusinessWarehouseName: '仓储 Copilot',
  presetBusinessWarehouseDescription: '面向库存查询、出入库、盘点调整与调拨，直接调用当前租户已发布的仓储、库存、产品与工作流能力；草稿、提交与审批留在 Uouo.Work Task。',
  presetBusinessFinanceName: '财务 Copilot',
  presetBusinessFinanceDescription: '面向发票、收付款与应收账龄分析，直接调用当前租户已发布的财务、采购、产品、伙伴与工作流能力；缺失或过期事实阻断结论，过账与付款须明确人工审批。',
  presetBusinessProcurementName: '采购 Copilot',
  presetBusinessProcurementDescription: '面向内部询价、比价、采购订单与供应商协同，直接调用当前租户已发布的采购、伙伴、产品与工作流能力；不自动外发询价或下单。',
  presetBusinessAdministrationName: '行政 Copilot',
  presetBusinessAdministrationDescription: '面向会议、日程、通知、用印、资产领用与出差流程，直接调用当前租户已发布的行政、日程、会议、消息、群组与工作流能力。',
  presetBusinessHrName: '人事 Copilot',
  presetBusinessHrDescription: '面向员工信息、组织架构、入转调离与请假协作，直接调用当前租户已发布的人事、成员、部门、消息、群组与工作流能力。',

  inUse: '新任务默认',

  noDescription: '暂无描述。',
  brokenBadge: '加载失败',

  switchRefused: '无法切换到「{name}」：{reason}',
  standardUnavailable: '标准模式不可用，请恢复该模式或选择其他可用模式。',

  close: '关闭',

  creatorDraft: '让 Agent 帮我创建预设模式',
  createPlugin: '让 Agent 创建插件',
  createPluginDescription: '进入创造模式，制作属于你的 DSH 插件',
  createPluginChecking: '正在确认创造模式是否可用',
  createPluginUnavailable: '暂时不可用，请重新打开菜单重试',
  createPluginMissing: '当前配置未提供创造模式',

}

// The resolution itself is the shared fold in `dsh-agent-preset-registry/display`,
// re-exported here so every surface in this plugin reads one path; the
// Settings plugin list inlines the same fold over this plugin's dictionaries.
export { isBuiltInPreset, presetDisplayText } from '@deepseek-ai/dsh-agent-preset-registry/display'
export type { PresetDisplaySource, PresetDisplayText } from '@deepseek-ai/dsh-agent-preset-registry/types'

/** Japanese copy, checked against the English keys. */
export const ja = {
  ...guideJa,
  'builtInGroup': '組み込み',
  'customGroup': 'カスタム',
  'sectionIntro': 'エージェントのツールと動作を選択します。日々のタスクには標準モードを、DSH に機能を追加するにはクリエイターモードを使用してください。',
  'seatHint': '新しいタスクで使用するエージェントプリセットを選択',
  'composerSeatHint': 'このタスクを続けるエージェントプリセットを選択',
  'composerSeatLabel': 'エージェントプリセット: {name}',
  'composerNoticeTitle': '会話を始める前にモードを切り替えられます',
  'composerNoticeBody':
    'モードによって、エージェントのツールと動作が変わります。タスクの実行には標準モードを、会話や日常の検索にはチャットモードを使用してください。',
  'headerHint': 'このタスクの開始時に選択されたエージェントプリセット',
  'nav': 'エージェントプリセット',
  'setDefault': '新しいタスクの既定に設定',
  'view': '設定を表示',
  'presetStandardName': '標準モード',
  'presetStandardDescription': 'コード、ファイル、情報を扱います。検索、編集、ターミナルコマンドなどのツールを必要に応じて利用でき、ほとんどのタスクに適しています。',
  'presetChatName': 'チャットモード',
  'presetChatDescription':
    'DeepSeek ウェブ版に近い会話体験です。必要に応じてウェブ検索やリンクの読み取りを行って回答します。ファイルの読み書きやコマンドの実行は行いません。',
  'presetPtcName': 'PTC モード',
  'presetPtcDescription': '標準モードのすべての機能を含みます。ツールを一括で呼び出し、その結果を絞り込み、整理、重複排除、集計、要約するタスクに適しています。',
  'presetMinimalName': '最小モード',
  'presetMinimalDescription': 'エージェントはターミナルと画像読み取りを使用し、コンテキスト圧縮にも対応します。基本的な性能のテストや比較に役立ちます。',
  'presetCordisName': 'クリエイターモード',
  'presetCordisDescription': '会話を通じて DSH をカスタマイズします。機能や UI を追加するプラグインをエージェントに書かせたり、ツールとプロンプトを組み合わせて独自のモードを作成したりできます。',
  'presetBusinessSalesName': '営業 Copilot',
  'presetBusinessSalesDescription': '顧客と製品に関する業務向けです。テナントで公開済みのパートナー、製品、メッセージ、グループ、ワークフロー、Odoo Skill の能力を直接呼び出します。グループ協力リクエストのみ Uouo.work Task を使用します。',
  'presetBusinessProductionName': '生産 Copilot',
  'presetBusinessProductionDescription': '利用可能な製品、サプライチェーン、ワークフローの Skill 能力を直接呼び出して生産関連業務を扱います。この構成には Uouo.work の生産専用 Skill はなく、グループ協力リクエストは Uouo.work Task を使用します。',
  'presetBusinessSupplyChainName': 'サプライチェーン Copilot',
  'presetBusinessSupplyChainDescription': 'Uouo.work のサプライチェーン、製品、パートナー、ワークフローの Skill 能力を直接呼び出し、計画、物流、在庫を分析・実行します。事実が不足または古い場合は提案を止め、グループ協力リクエストは Uouo.work Task を使用します。',
  'presetBusinessOperationsName': 'オフィス Copilot',
  'presetBusinessOperationsDescription': 'スケジュール、会議、メッセージ、グループ、ワークフロー、製品、パートナー、サプライチェーンを、テナントで公開済みの Skill 能力を直接呼び出して横断します。グループ協力リクエストは Uouo.work Task を使用します。',
  'presetBusinessWarehouseName': 'ウェアハウス Copilot',
  'presetBusinessWarehouseDescription': '在庫照会、入出庫、棚卸調整、移動を、テナントで公開済みの倉庫・在庫・製品・ワークフロー能力を直接呼び出して処理します。下書き・申請・承認は Uouo.work Task で行います。',
  'presetBusinessFinanceName': '財務 Copilot',
  'presetBusinessFinanceDescription': '請求書、支払、売掛金のエイジング分析を、テナントで公開済みの財務・購買・製品・パートナー・ワークフロー能力を直接呼び出して処理します。事実が欠落・陳腐化している場合は結論を止め、転記と支払には明示的な人による承認が必要です。',
  'presetBusinessProcurementName': '調達 Copilot',
  'presetBusinessProcurementDescription': '社内見積依頼、比較、発注書、サプライヤー協調を、テナントで公開済みの調達・パートナー・製品・ワークフロー能力を直接呼び出して処理します。見積依頼の自動送信や自動発注は行いません。',
  'presetBusinessAdministrationName': '総務 Copilot',
  'presetBusinessAdministrationDescription': '会議、スケジュール、通知、押印、資産申請、出張フローを、テナントで公開済みの総務・スケジュール・会議・メッセージ・グループ・ワークフロー能力を直接呼び出して処理します。',
  'presetBusinessHrName': '人事 Copilot',
  'presetBusinessHrDescription': '従業員情報、組織図、入社・異動・退職、休暇の協調を、テナントで公開済みの人事・メンバー・部門・メッセージ・グループ・ワークフロー能力を直接呼び出して処理します。',
  'inUse': '新しいタスクの既定',
  'noDescription': '説明はありません。',
  'brokenBadge': '読み込みに失敗',
  'switchRefused': '{name} に切り替えられませんでした: {reason}',
  'standardUnavailable': '標準モードは利用できません。復元するか、利用可能な別のモードを選択してください。',
  'close': '閉じる',
  'creatorDraft': 'エージェントにプリセット作成を手伝ってもらう',
  'createPlugin': 'エージェントにプラグインを作成してもらう',
  'createPluginDescription': 'クリエイターモードに入り、独自の DSH プラグインを作成',
  'createPluginChecking': 'クリエイターモードが利用可能か確認中',
  'createPluginUnavailable': '一時的に利用できません。このメニューを開き直して再試行してください',
  'createPluginMissing': 'この構成にはクリエイターモードが含まれていません',
} satisfies Record<keyof typeof en, string>

/** Spanish dictionary, checked against the English keys. */
export const es = {
  ...guideEs,
  builtInGroup: 'Incorporado', customGroup: 'personalizado',
  sectionIntro: 'Elija las herramientas del agente y cómo funciona. Utilice el modo Estándar para las tareas diarias o el modo Creador para agregar capacidades a DSH.',

  seatHint: 'Elija el agente preestablecido para su nueva tarea',
  composerSeatHint: 'Elija el agente preestablecido con el que continúa esta tarea',
  composerSeatLabel: 'Agente preestablecido: {name}',
  composerNoticeTitle: 'Puede cambiar de modo antes de iniciar la conversación',
  composerNoticeBody:
    'El modo define las herramientas del agente y cómo funciona. Utilice el modo Estándar para realizar tareas o el modo Chat para conversar y hacer búsquedas cotidianas.',
  headerHint: 'El agente preestablecido elegido cuando comenzó esta tarea',
  nav: 'Ajustes preestablecidos del agente',

  setDefault: 'Establecer como nueva tarea predeterminada',
  view: 'Ver configuración',

  presetStandardName: 'Modo estándar',
  presetStandardDescription:
    'Trabaje con código, archivos e información. Adecuado para la mayoría de las tareas, con búsqueda, edición, comandos de terminal y otras herramientas disponibles según sea necesario.',
  presetChatName: 'Modo chat',
  presetChatDescription:
    'Una conversación parecida a la de DeepSeek en la web. El agente busca en la web y lee enlaces cuando hace falta; no lee ni modifica archivos ni ejecuta comandos.',
  presetPtcName: 'Modo PTC',
  presetPtcDescription:
    'Incluye todas las capacidades del modo Estándar. Más adecuado para tareas que llaman a herramientas en lotes y luego filtran, organizan, deduplican, cuentan o resumen los resultados.',
  presetMinimalName: 'modo mínimo',
  presetMinimalDescription:
    'El agente utiliza un terminal y lectura de imágenes, con compactación de contexto. Útil para probar y comparar su rendimiento básico.',
  presetCordisName: 'Modo creador',
  presetCordisDescription:
    'Personaliza DSH a través de la conversación. Deje que el agente escriba complementos que agreguen funciones o interfaz de usuario, o combine herramientas e indicaciones para crear su propio modo.',
  presetBusinessSalesName: 'Copiloto de ventas',
  presetBusinessSalesDescription: 'Para tareas de clientes y productos. Llama directamente a las capacidades de las Skills publicadas por el inquilino de socios, productos, mensajes, grupos, flujos de trabajo y Odoo; solo las solicitudes de colaboración en grupo usan Tasks de Uouo.work.',
  presetBusinessProductionName: 'Copiloto de producción',
  presetBusinessProductionDescription: 'Para tareas relacionadas con producción llamando directamente a las capacidades de las Skills disponibles de productos, cadena de suministro y flujos de trabajo. Esta configuración no incluye una Skill específica de producción de Uouo.work; las solicitudes de colaboración en grupo usan Tasks de Uouo.work.',
  presetBusinessSupplyChainName: 'Copiloto de cadena de suministro',
  presetBusinessSupplyChainDescription: 'Para analizar y ejecutar planificación, logística e inventario llamando directamente a las capacidades de las Skills de cadena de suministro, productos, socios y flujos de trabajo de Uouo.work. Los datos faltantes o antiguos bloquean las propuestas; las solicitudes de colaboración en grupo usan Tasks de Uouo.work.',
  presetBusinessOperationsName: 'Copiloto de oficina',
  presetBusinessOperationsDescription: 'Para coordinar tareas de calendarios, reuniones, mensajes, grupos, flujos de trabajo, productos, socios y cadena de suministro llamando directamente a las capacidades de las Skills publicadas por este tenant; las solicitudes de colaboración en grupo usan Tasks de Uouo.work.',
  presetBusinessWarehouseName: 'Copiloto de almacén',
  presetBusinessWarehouseDescription: 'Para consultas de stock, entradas, salidas, ajustes y transferencias llamando directamente a las capacidades de Skill de almacén, inventario, producto y workflow de Uouo.work; los borradores, envíos y aprobaciones permanecen en Tasks de Uouo.work.',
  presetBusinessFinanceName: 'Copiloto de finanzas',
  presetBusinessFinanceDescription: 'Para facturas, pagos y antigüedad de cobros llamando directamente a las capacidades de Skill de finanzas, compras, producto, socio y workflow de Uouo.work; los hechos ausentes o desactualizados bloquean las conclusiones y la contabilización o el pago requieren aprobación humana explícita.',
  presetBusinessProcurementName: 'Copiloto de compras',
  presetBusinessProcurementDescription: 'Para RFQ internas, comparación de ofertas, órdenes de compra y colaboración con proveedores llamando directamente a las capacidades de Skill de compras, socio, producto y workflow de Uouo.work; nada se envía ni se ordena automáticamente.',
  presetBusinessAdministrationName: 'Copiloto de administración',
  presetBusinessAdministrationDescription: 'Para reuniones, agendas, avisos, uso de sello, solicitudes de activos y flujos de viaje llamando directamente a las capacidades de Skill de administración, agenda, reunión, mensaje, grupo y workflow de Uouo.work.',
  presetBusinessHrName: 'Copiloto de RR. HH.',
  presetBusinessHrDescription: 'Para consulta de empleados, estructura organizativa, altas, traslados, bajas y vacaciones llamando directamente a las capacidades de Skill de directorio, miembro, departamento, mensaje, grupo y workflow de Uouo.work.',

  inUse: 'Nueva tarea predeterminada',

  noDescription: 'Sin descripción.',
  brokenBadge: 'No se pudo cargar',

  switchRefused: 'No se pudo cambiar a {name}: {reason}',
  standardUnavailable: 'El modo estándar no está disponible. Restáuralo o elige otro modo disponible.',

  close: 'Cerrar',

  creatorDraft: 'Deja que el agente me ayude a crear un preset',
  createPlugin: 'Deje que el agente cree un complemento',
  createPluginDescription: 'Ingrese al modo Creador y cree su propio complemento DSH',
  createPluginChecking: 'Comprobando si el modo Creador está disponible',
  createPluginUnavailable: 'Temporalmente no disponible. Vuelve a abrir este menú para volver a intentarlo.',
  createPluginMissing: 'El modo creador no está incluido en esta configuración.',

} satisfies Record<keyof typeof en, string>

/** French dictionary, checked against the English keys. */
export const fr = {
  ...guideFr,
  builtInGroup: 'Intégré', customGroup: 'Personnalisé',
  sectionIntro: 'Choisissez les outils de l’agent et son fonctionnement. Utilisez le mode Standard pour les tâches quotidiennes ou le mode Créateur pour ajouter des fonctionnalités à DSH.',

  seatHint: "Choisissez le préréglage d'agent pour votre nouvelle tâche",
  composerSeatHint: "Choisissez le préréglage d'agent avec lequel cette tâche continue",
  composerSeatLabel: "Préréglage d'agent : {name}",
  composerNoticeTitle: 'Vous pouvez changer de mode avant de commencer la conversation',
  composerNoticeBody:
    'Le mode définit les outils de l’agent et son fonctionnement. Utilisez le mode Standard pour réaliser des tâches ou le mode Discussion pour converser et faire des recherches courantes.',
  headerHint: "Le préréglage d'agent choisi au démarrage de cette tâche",
  nav: "Préréglages d'agent",

  setDefault: 'Définir comme nouvelle tâche par défaut',
  view: 'Afficher la configuration',

  presetStandardName: 'Mode standard',
  presetStandardDescription:
    'Travaillez avec du code, des fichiers et des informations. Convient à la plupart des tâches, avec recherche, édition, commandes de terminal et autres outils disponibles selon les besoins.',
  presetChatName: 'Mode discussion',
  presetChatDescription:
    "Une conversation proche de celle de DeepSeek sur le web. L'agent recherche sur le web et lit des liens au besoin ; il ne lit ni ne modifie de fichiers et n'exécute aucune commande.",
  presetPtcName: 'Mode PTC',
  presetPtcDescription:
    'Inclut toutes les fonctionnalités du mode Standard. Mieux adapté aux tâches qui appellent des outils par lots, puis filtrent, organisent, dédupliquent, comptent ou résument les résultats.',
  presetMinimalName: 'Mode minimal',
  presetMinimalDescription:
    "L'agent utilise un terminal et une lecture d'image, avec compactage du contexte. Utile pour tester et comparer ses performances de base.",
  presetCordisName: 'Mode Créateur',
  presetCordisDescription:
    "Personnalisez DSH via la conversation. Laissez l'agent écrire des plugins qui ajoutent des fonctionnalités ou une interface utilisateur, ou combinez des outils et des invites pour créer votre propre mode.",
  presetBusinessSalesName: 'Copilote commercial',
  presetBusinessSalesDescription: 'Pour les tâches liées aux clients et aux produits. Appelle directement les capacités des Skills publiés par le tenant (partenaires, produits, messages, groupes, workflows et Odoo) ; seules les demandes de collaboration de groupe passent par une Task Uouo.work.',
  presetBusinessProductionName: 'Copilote de production',
  presetBusinessProductionDescription: 'Pour les tâches liées à la production en appelant directement les capacités des Skills produits, chaîne logistique et workflows disponibles. Cette configuration ne contient pas de Skill Uouo.work propre à la production ; les demandes de collaboration de groupe passent par une Task Uouo.work.',
  presetBusinessSupplyChainName: 'Copilote chaîne logistique',
  presetBusinessSupplyChainDescription: 'Pour analyser et exécuter la planification, la logistique et les stocks en appelant directement les capacités des Skills Uouo.work de chaîne logistique, produits, partenaires et workflows. Les données manquantes ou anciennes bloquent les propositions ; les demandes de collaboration de groupe passent par une Task Uouo.work.',
  presetBusinessOperationsName: 'Copilote de bureau',
  presetBusinessOperationsDescription: 'Pour coordonner les agendas, réunions, messages, groupes, workflows, produits, partenaires et la chaîne logistique en appelant directement les capacités des Skills publiés par ce tenant ; les demandes de collaboration de groupe passent par une Task Uouo.work.',
  presetBusinessWarehouseName: 'Copilote entrepôt',
  presetBusinessWarehouseDescription: 'Pour les requêtes de stock, entrées, sorties, ajustements et transferts en appelant directement les capacités Skill entrepôt, inventaire, produit et workflow d Uouo.work ; les brouillons, soumissions et approbations restent dans les Tasks Uouo.work.',
  presetBusinessFinanceName: 'Copilote finance',
  presetBusinessFinanceDescription: 'Pour les factures, paiements et l ancienneté des créances en appelant directement les capacités Skill finance, achats, produit, partenaire et workflow d Uouo.work ; des faits absents ou obsolètes bloquent les conclusions et la comptabilisation ou le paiement exige une approbation humaine explicite.',
  presetBusinessProcurementName: 'Copilote achats',
  presetBusinessProcurementDescription: 'Pour les demandes de devis internes, comparaisons d offres, commandes fournisseur et collaboration fournisseurs en appelant directement les capacités Skill achats, partenaire, produit et workflow d Uouo.work ; rien n est envoyé ni commandé automatiquement.',
  presetBusinessAdministrationName: 'Copilote administration',
  presetBusinessAdministrationDescription: 'Pour les réunions, agendas, annonces, usage du sceau, demandes d actifs et workflows de déplacement en appelant directement les capacités Skill administration, agenda, réunion, message, groupe et workflow d Uouo.work.',
  presetBusinessHrName: 'Copilote RH',
  presetBusinessHrDescription: 'Pour la recherche d employés, l organigramme, les entrées, mutations, sorties et congés en appelant directement les capacités Skill annuaire, membre, département, message, groupe et workflow d Uouo.work.',

  inUse: 'Nouvelle tâche par défaut',

  noDescription: 'Aucune description.',
  brokenBadge: 'Échec du chargement',

  switchRefused: 'Impossible de passer à {name} : {reason}',
  standardUnavailable: "Le mode standard n'est pas disponible. Restaurez-le ou choisissez un autre mode disponible.",

  close: 'Fermer',

  creatorDraft: "Laissez l'agent m'aider à créer un préréglage",
  createPlugin: "Laissez l'agent créer un plugin",
  createPluginDescription: 'Entrez en mode Créateur et créez votre propre plugin DSH',
  createPluginChecking: 'Vérifier si le mode Créateur est disponible',
  createPluginUnavailable: 'Temporairement indisponible. Rouvrez ce menu pour réessayer',
  createPluginMissing: "Le mode Créateur n'est pas inclus dans cette configuration",

} satisfies Record<keyof typeof en, string>

/** German dictionary, checked against the English keys. */
export const de = {
  ...guideDe,
  builtInGroup: 'Eingebaut', customGroup: 'Benutzerdefiniert',
  sectionIntro: 'Wählen Sie die Tools des Agenten und deren Funktionsweise aus. Verwenden Sie den Standardmodus für alltägliche Aufgaben oder den Creator-Modus, um DSH Funktionen hinzuzufügen.',

  seatHint: 'Wählen Sie die Agentenvoreinstellung für Ihre neue Aufgabe',
  composerSeatHint: 'Wählen Sie die Agentenvoreinstellung, mit der diese Aufgabe fortgesetzt wird',
  composerSeatLabel: 'Agentenvoreinstellung: {name}',
  composerNoticeTitle: 'Sie können den Modus wechseln, bevor Sie die Unterhaltung beginnen',
  composerNoticeBody:
    'Der Modus legt die Tools des Agenten und seine Arbeitsweise fest. Verwenden Sie den Standardmodus für Aufgaben oder den Chatmodus für Unterhaltungen und alltägliche Suchen.',
  headerHint: 'Die Agentenvoreinstellung, die beim Start dieser Aufgabe ausgewählt wurde',
  nav: 'Agentenvoreinstellungen',

  setDefault: 'Als Standard für neue Aufgabe festlegen',
  view: 'Konfiguration anzeigen',

  presetStandardName: 'Standardmodus',
  presetStandardDescription:
    'Arbeiten Sie mit Code, Dateien und Informationen. Geeignet für die meisten Aufgaben, da bei Bedarf Suche, Bearbeitung, Terminalbefehle und andere Tools verfügbar sind.',
  presetChatName: 'Chatmodus',
  presetChatDescription:
    'Eine Unterhaltung ähnlich wie mit DeepSeek im Web. Der Agent sucht bei Bedarf im Web und liest Links; er liest und ändert keine Dateien und führt keine Befehle aus.',
  presetPtcName: 'PTC-Modus',
  presetPtcDescription:
    'Beinhaltet alle Funktionen des Standardmodus. Besser geeignet für Aufgaben, bei denen Tools stapelweise aufgerufen und die Ergebnisse dann gefiltert, organisiert, dedupliziert, gezählt oder zusammengefasst werden.',
  presetMinimalName: 'Minimalmodus',
  presetMinimalDescription:
    'Der Agent verwendet ein Terminal und das Lesen von Bildern mit Kontextkomprimierung. Nützlich zum Testen und Vergleichen der Grundleistung.',
  presetCordisName: 'Erstellermodus',
  presetCordisDescription:
    'Passen Sie DSH durch Gespräche an. Lassen Sie den Agenten Plugins schreiben, die Funktionen oder Benutzeroberflächen hinzufügen, oder kombinieren Sie Tools und Eingabeaufforderungen, um Ihren eigenen Modus zu erstellen.',
  presetBusinessSalesName: 'Vertriebs-Copilot',
  presetBusinessSalesDescription: 'Für Kunden- und Produktaufgaben. Ruft die Fähigkeiten der vom Mandanten veröffentlichten Skills zu Partnern, Produkten, Nachrichten, Gruppen, Workflows und Odoo direkt auf; nur Gruppen-Kooperationsanfragen nutzen Uouo.work Tasks.',
  presetBusinessProductionName: 'Produktions-Copilot',
  presetBusinessProductionDescription: 'Für produktionsnahe Aufgaben durch direkten Aufruf verfügbarer Produkt-, Lieferketten- und Workflow-Skill-Fähigkeiten. Diese Konfiguration enthält keinen eigenen Uouo.work Skill für Produktion; Gruppen-Kooperationsanfragen nutzen Uouo.work Tasks.',
  presetBusinessSupplyChainName: 'Lieferketten-Copilot',
  presetBusinessSupplyChainDescription: 'Für Planung, Logistik und Bestandsanalyse durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Lieferkette, Produkte, Partner und Workflows. Fehlende oder veraltete Fakten blockieren Vorschläge; Gruppen-Kooperationsanfragen nutzen Uouo.work Tasks.',
  presetBusinessOperationsName: 'Büro-Copilot',
  presetBusinessOperationsDescription: 'Für Aufgaben über Kalender, Meetings, Nachrichten, Gruppen, Workflows, Produkte, Partner und Lieferkette hinweg durch direkten Aufruf der für diesen Mandanten veröffentlichten Skill-Fähigkeiten; Gruppen-Kooperationsanfragen nutzen Uouo.work Tasks.',
  presetBusinessWarehouseName: 'Lager-Copilot',
  presetBusinessWarehouseDescription: 'Für Bestandsabfragen, Warenein- und -ausgänge, Bestandskorrekturen und Umlagerungen durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Lager, Bestand, Produkte und Workflows; Entwürfe, Übermittlungen und Freigaben bleiben in Uouo.work Tasks.',
  presetBusinessFinanceName: 'Finanz-Copilot',
  presetBusinessFinanceDescription: 'Für Rechnungen, Zahlungen und Forderungsalterung durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Finanzen, Einkauf, Produkte, Partner und Workflows; fehlende oder veraltete Fakten blockieren Schlüsse, Buchung und Zahlung benötigen eine ausdrückliche menschliche Freigabe.',
  presetBusinessProcurementName: 'Einkaufs-Copilot',
  presetBusinessProcurementDescription: 'Für interne Angebotsanfragen, Angebotsvergleiche, Bestellungen und Lieferantenzusammenarbeit durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Einkauf, Partner, Produkte und Workflows; nichts wird automatisch versendet oder bestellt.',
  presetBusinessAdministrationName: 'Verwaltungs-Copilot',
  presetBusinessAdministrationDescription: 'Für Meetings, Termine, Mitteilungen, Siegelverwendung, Asset-Anträge und Reise-Workflows durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Verwaltung, Termine, Meetings, Nachrichten, Gruppen und Workflows.',
  presetBusinessHrName: 'HR-Copilot',
  presetBusinessHrDescription: 'Für Mitarbeiterauskunft, Organisationsstruktur, Eintritt, Versetzung, Austritt und Urlaub durch direkten Aufruf der Uouo.work Skill-Fähigkeiten für Verzeichnis, Mitglieder, Abteilungen, Nachrichten, Gruppen und Workflows.',

  inUse: 'Neuer Aufgabenstandard',

  noDescription: 'Keine Beschreibung.',
  brokenBadge: 'Laden fehlgeschlagen',

  switchRefused: 'Konnte nicht zu {name} wechseln: {reason}',
  standardUnavailable: 'Der Standardmodus ist nicht verfügbar. Stellen Sie es wieder her oder wählen Sie einen anderen verfügbaren Modus.',

  close: 'Schließen',

  creatorDraft: 'Lassen Sie sich vom Agenten beim Erstellen einer Voreinstellung helfen',
  createPlugin: 'Lassen Sie den Agenten ein Plugin erstellen',
  createPluginDescription: 'Wechseln Sie in den Erstellermodus und erstellen Sie Ihr eigenes DSH-Plugin',
  createPluginChecking: 'Prüfen, ob der Creator-Modus verfügbar ist',
  createPluginUnavailable: 'Vorübergehend nicht verfügbar. Öffnen Sie dieses Menü erneut, um es erneut zu versuchen',
  createPluginMissing: 'Der Creator-Modus ist in dieser Konfiguration nicht enthalten',

} satisfies Record<keyof typeof en, string>

/** Russian dictionary, checked against the English keys. */
export const ru = {
  ...guideRu,
  builtInGroup: 'Встроенный', customGroup: 'Пользовательский',
  sectionIntro: 'Выбирайте инструменты агента и то, как они работают. Используйте стандартный режим для повседневных задач или режим Creator, чтобы расширить возможности DSH.',

  seatHint: 'Выберите предустановку агента для вашей новой задачи',
  composerSeatHint: 'Выберите предустановку агента, с которой продолжится эта задача',
  composerSeatLabel: 'Предустановка агента: {name}',
  composerNoticeTitle: 'Перед началом диалога можно сменить режим',
  composerNoticeBody:
    'Режим определяет инструменты агента и то, как он работает. Используйте стандартный режим для выполнения задач или режим чата для общения и повседневного поиска.',
  headerHint: 'Предварительная настройка агента, выбранная при запуске этой задачи',
  nav: 'Настройки агента',

  setDefault: 'Установить в качестве новой задачи по умолчанию',
  view: 'Посмотреть конфигурацию',

  presetStandardName: 'Стандартный режим',
  presetStandardDescription:
    'Работайте с кодом, файлами и информацией. Подходит для большинства задач, с поиском, редактированием, командами терминала и другими инструментами, доступными по мере необходимости.',
  presetChatName: 'Режим чата',
  presetChatDescription:
    'Диалог, близкий к DeepSeek в веб-версии. Агент при необходимости ищет в интернете и читает ссылки; он не читает и не изменяет файлы и не выполняет команды.',
  presetPtcName: 'Режим PTC',
  presetPtcDescription:
    'Включает все возможности стандартного режима. Лучше подходит для задач, которые вызывают инструменты в пакетном режиме, а затем фильтруют, организуют, дедуплицируют, подсчитывают или суммируют результаты.',
  presetMinimalName: 'Минимальный режим',
  presetMinimalDescription:
    'Агент использует терминал и чтение изображений со сжатием контекста. Полезно для тестирования и сравнения его базовой производительности.',
  presetCordisName: 'Режим автора',
  presetCordisDescription:
    'Настройте DSH через разговор. Позвольте агенту писать плагины, которые добавляют функции или пользовательский интерфейс, или комбинируйте инструменты и подсказки для создания собственного режима.',
  presetBusinessSalesName: 'Копилот для продаж',
  presetBusinessSalesDescription: 'Для работы с клиентами и продуктами. Напрямую вызывает возможности опубликованных tenant Skills по партнёрам, продуктам, сообщениям, группам, workflow и Odoo; только запросы группового сотрудничества идут через Uouo.work Task.',
  presetBusinessProductionName: 'Копилот для производства',
  presetBusinessProductionDescription: 'Для задач, связанных с производством, путём прямого вызова возможностей доступных Skills по продуктам, цепочке поставок и workflow. В этой конфигурации нет отдельного производственного Skill Uouo.work; запросы группового сотрудничества идут через Uouo.work Task.',
  presetBusinessSupplyChainName: 'Копилот для цепочки поставок',
  presetBusinessSupplyChainDescription: 'Для анализа и выполнения задач планирования, логистики и запасов путём прямого вызова возможностей Skills Uouo.work по цепочке поставок, продуктам, партнёрам и workflow. При отсутствии или устаревании данных предложения блокируются; запросы группового сотрудничества идут через Uouo.work Task.',
  presetBusinessOperationsName: 'Офисный Copilot',
  presetBusinessOperationsDescription: 'Для задач с расписаниями, встречами, сообщениями, группами, workflow, продуктами, партнёрами и цепочкой поставок путём прямого вызова возможностей опубликованных этим tenant Skills; запросы группового сотрудничества идут через Uouo.work Task.',
  presetBusinessWarehouseName: 'Складской Copilot',
  presetBusinessWarehouseDescription: 'Для запросов остатков, прихода, расхода, корректировок и перемещений через прямой вызов возможностей Uouo.work Skills для склада, запасов, продуктов и workflow; черновики, отправка и утверждение остаются в Uouo.work Task.',
  presetBusinessFinanceName: 'Финансовый Copilot',
  presetBusinessFinanceDescription: 'Для счетов, платежей и анализа дебиторской задолженности через прямой вызов возможностей Uouo.work Skills для финансов, закупок, продуктов, партнёров и workflow; отсутствующие или устаревшие факты блокируют выводы, а проводка и оплата требуют явного человеческого утверждения.',
  presetBusinessProcurementName: 'Закупочный Copilot',
  presetBusinessProcurementDescription: 'Для внутренних запросов предложений, сравнения котировок, заказов и работы с поставщиками через прямой вызов возможностей Uouo.work Skills для закупок, партнёров, продуктов и workflow; ничего не отправляется и не заказывается автоматически.',
  presetBusinessAdministrationName: 'Административный Copilot',
  presetBusinessAdministrationDescription: 'Для встреч, расписаний, объявлений, использования печати, заявок на активы и командировок через прямой вызов возможностей Uouo.work Skills для администрации, расписаний, встреч, сообщений, групп и workflow.',
  presetBusinessHrName: 'HR-Copilot',
  presetBusinessHrDescription: 'Для поиска сотрудников, оргструктуры, приёма, переводов, увольнений и отпусков через прямой вызов возможностей Uouo.work Skills для справочника, участников, подразделений, сообщений, групп и workflow.',

  inUse: 'Новая задача по умолчанию',

  noDescription: 'Нет описания.',
  brokenBadge: 'Не удалось загрузить',

  switchRefused: 'Не удалось переключиться на {name}: {reason}',
  standardUnavailable: 'Стандартный режим недоступен. Восстановите его или выберите другой доступный режим.',

  close: 'Закрыть',

  creatorDraft: 'Позвольте агенту помочь мне создать пресет',
  createPlugin: 'Позвольте агенту создать плагин',
  createPluginDescription: 'Войдите в режим Creator и создайте свой собственный плагин DSH.',
  createPluginChecking: 'Проверка доступности режима Creator',
  createPluginUnavailable: 'Временно недоступен. Откройте это меню еще раз, чтобы повторить попытку.',
  createPluginMissing: 'Режим Creator не включен в эту конфигурацию.',

} satisfies Record<keyof typeof en, string>

/** Portuguese dictionary, checked against the English keys. */
export const pt = {
  ...guidePt,
  builtInGroup: 'Integrado', customGroup: 'Personalizado',
  sectionIntro: 'Escolha as ferramentas do agente e como funciona. Use o modo Padrão para tarefas diárias ou o modo Criador para adicionar recursos ao DSH.',

  seatHint: 'Escolha a predefinição de agente para sua nova tarefa',
  composerSeatHint: 'Escolha a predefinição de agente com a qual esta tarefa continua',
  composerSeatLabel: 'Predefinição de agente: {name}',
  composerNoticeTitle: 'Você pode trocar de modo antes de começar a conversa',
  composerNoticeBody:
    'O modo define as ferramentas do agente e como ele funciona. Use o modo Padrão para executar tarefas ou o modo de conversa para conversar e fazer buscas do dia a dia.',
  headerHint: 'A predefinição do agente escolhida quando esta tarefa foi iniciada',
  nav: 'Predefinições de agente',

  setDefault: 'Definir como nova tarefa padrão',
  view: 'Ver configuração',

  presetStandardName: 'Modo padrão',
  presetStandardDescription:
    'Trabalhe com código, arquivos e informações. Adequado para a maioria das tarefas, com pesquisa, edição, comandos de terminal e outras ferramentas disponíveis conforme necessário.',
  presetChatName: 'Modo de conversa',
  presetChatDescription:
    'Uma conversa parecida com a do DeepSeek na web. O agente pesquisa na web e lê links quando necessário; ele não lê nem altera arquivos e não executa comandos.',
  presetPtcName: 'modo PTC',
  presetPtcDescription:
    'Inclui todos os recursos do modo Padrão. Mais adequado para tarefas que chamam ferramentas em lotes e depois filtram, organizam, desduplicam, contam ou resumem os resultados.',
  presetMinimalName: 'Modo mínimo',
  presetMinimalDescription:
    'O agente utiliza terminal e leitura de imagens, com compactação de contexto. Útil para testar e comparar seu desempenho básico.',
  presetCordisName: 'Modo criador',
  presetCordisDescription:
    'Personalize DSH por meio de conversa. Deixe o agente escrever plug-ins que adicionem recursos ou UI, ou combine ferramentas e prompts para criar seu próprio modo.',
  presetBusinessSalesName: 'Copiloto de vendas',
  presetBusinessSalesDescription: 'Para tarefas de clientes e produtos. Chama diretamente as capacidades das Skills publicadas pelo tenant de parceiros, produtos, mensagens, grupos, workflows e Odoo; apenas solicitações de colaboração em grupo usam Tasks do Uouo.work.',
  presetBusinessProductionName: 'Copiloto de produção',
  presetBusinessProductionDescription: 'Para tarefas relacionadas à produção chamando diretamente as capacidades das Skills disponíveis de produtos, cadeia de suprimentos e workflows. Esta configuração não inclui uma Skill específica de produção do Uouo.work; solicitações de colaboração em grupo usam Tasks do Uouo.work.',
  presetBusinessSupplyChainName: 'Copiloto de cadeia de suprimentos',
  presetBusinessSupplyChainDescription: 'Para analisar e executar planejamento, logística e estoque chamando diretamente as capacidades das Skills de cadeia de suprimentos, produtos, parceiros e workflows do Uouo.work. Dados ausentes ou desatualizados bloqueiam propostas; solicitações de colaboração em grupo usam Tasks do Uouo.work.',
  presetBusinessOperationsName: 'Copiloto de escritório',
  presetBusinessOperationsDescription: 'Para coordenar tarefas de agendas, reuniões, mensagens, grupos, workflows, produtos, parceiros e cadeia de suprimentos chamando diretamente as capacidades das Skills publicadas para este tenant; solicitações de colaboração em grupo usam Tasks do Uouo.work.',
  presetBusinessWarehouseName: 'Copiloto de armazém',
  presetBusinessWarehouseDescription: 'Para consultas de estoque, entradas, saídas, ajustes e transferências chamando diretamente as capacidades de Skill de armazém, inventário, produto e workflow do Uouo.work; rascunhos, envios e aprovações permanecem em Tasks do Uouo.work.',
  presetBusinessFinanceName: 'Copiloto financeiro',
  presetBusinessFinanceDescription: 'Para faturas, pagamentos e aging de recebíveis chamando diretamente as capacidades de Skill de finanças, compras, produto, parceiro e workflow do Uouo.work; fatos ausentes ou desatualizados bloqueiam conclusões e lançamento ou pagamento exigem aprovação humana explícita.',
  presetBusinessProcurementName: 'Copiloto de compras',
  presetBusinessProcurementDescription: 'Para RFQs internas, comparação de cotações, pedidos de compra e colaboração com fornecedores chamando diretamente as capacidades de Skill de compras, parceiro, produto e workflow do Uouo.work; nada é enviado ou pedido automaticamente.',
  presetBusinessAdministrationName: 'Copiloto administrativo',
  presetBusinessAdministrationDescription: 'Para reuniões, agendas, avisos, uso de selo, solicitações de ativos e fluxos de viagem chamando diretamente as capacidades de Skill de administração, agenda, reunião, mensagem, grupo e workflow do Uouo.work.',
  presetBusinessHrName: 'Copiloto de RH',
  presetBusinessHrDescription: 'Para consulta de colaboradores, estrutura organizacional, admissão, transferência, desligamento e férias chamando diretamente as capacidades de Skill de diretório, membro, departamento, mensagem, grupo e workflow do Uouo.work.',

  inUse: 'Novo padrão de tarefa',

  noDescription: 'Nenhuma descrição.',
  brokenBadge: 'Falha ao carregar',

  switchRefused: 'Não foi possível mudar para {name}: {reason}',
  standardUnavailable: 'O modo padrão não está disponível. Restaure-o ou escolha outro modo disponível.',

  close: 'Fechar',

  creatorDraft: 'Deixe o agente me ajudar a criar uma predefinição',
  createPlugin: 'Deixe o agente criar um plugin',
  createPluginDescription: 'Entre no modo Criador e crie seu próprio plug-in DSH',
  createPluginChecking: 'Verificando se o modo Criador está disponível',
  createPluginUnavailable: 'Temporariamente indisponível. Reabra este menu para tentar novamente',
  createPluginMissing: 'O modo criador não está incluído nesta configuração',

} satisfies Record<keyof typeof en, string>
