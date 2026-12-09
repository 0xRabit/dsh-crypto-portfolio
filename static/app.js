/* Crypto Portfolio Tracker — vanilla JS dashboard (no external libs) */
"use strict";

/* ================= i18n ================= */
const I18N = {
  en: {
    brand: "Crypto Portfolio Tracker",
    heroLine: "Free · self-hosted · any chain",
    heroLineFull: "Free & self-hosted · every chain, every wallet in one view · no account, no tracking — your keys never leave your machine",
    extLabel: "Sibling extensions", extensionTitle: "SmartFolio on the Chrome Web Store",
    btnSources: "Sources", btnRefresh: "Refresh", btnLang: "中文",
    viewDateTitle: "View last snapshot of a day",
    fbCategory: "Category", fbAll: "All", fbBtc: "BTC", fbEvm: "EVM", fbSol: "Solana", fbCex: "CEX",
    fbDoge: "Dogecoin", fbAda: "Cardano",
    fbWallet: "Wallet", fbChain: "Chain", fbWalletAll: "All wallets", fbChainAll: "All chains",
    assetTitle: "Total Assets (USD) · Wallet Share",
    totalAssets: "Total Assets",
    walletsTitle: "Wallets", btnManageWallets: "Manage Wallets",
    walletClickHint: "click a card to see that wallet's details",
    walletMgmtTitle: "Wallet Management",
    walletMgmtDesc: "Adding/removing wallets only affects future fetches; already stored historical snapshots are never touched.",
    wlNamePh: "Name (e.g. evm-new)", wlTypeEvm: "EVM (DeBank + Hyperliquid)", wlTypeBtc: "BTC", wlTypeSol: "Solana",
    wlTypeDoge: "Dogecoin", wlTypeAda: "Cardano",
    wlAddrPh: "Address", btnAddWallet: "+ Add Wallet", delete: "Delete", builtin: "Built-in",
    chainManual: "Manual",
    manualTitle: "Manual protocol positions",
    manualDesc: "For protocols that have no API yet (Papertrade is the example): register the position by hand and it is counted at exactly the value and date you entered. It never follows the market and a refresh never overwrites it — it keeps showing the last registration until you register it again.",
    mpSummary: "{n} position(s) registered · {total}",
    mpEmpty: "No manual positions yet.",
    mpNoWallets: "add a wallet first — a position has to belong to one", 
    mpEmptyList: "Nothing registered yet — fill the form below.",
    mpWalletTitle: "Which wallet holds it",
    mpProtocolPh: "Protocol (e.g. Papertrade)", mpSymbolPh: "Symbol (e.g. PT)",
    mpNamePh: "Name (optional)", mpAmountPh: "Amount", mpValuePh: "Value (USD)",
    mpNotePh: "Note (optional)",
    mpDateTitle: "Registration date — the estimate and the date stay as entered",
    btnAddManual: "+ Add position", mpCancel: "Cancel edit",
    mpEdit: "Edit", mpSave: "Save changes", mpDeleteConfirm: "Remove this registration?",
    mpSaved: "Position saved.", mpSaveFailed: "Could not save: ",
    mpDeleted: "Position removed.",
    mpBadge: "manual",
    mpBadgeTitle: "Registered by hand: this value and date do not change until you register it again.",
    trendTitle: "Portfolio Trend",
    chainTitle: "Chain Distribution (USD)",
    tokensTitle: "Token Details", searchPh: "Search token / name / wallet / address…",
    cfpAll: "All", cfpSearchPh: "Search…", cfpNone: "Nothing matches",
    cfpFilter: "Filter this column", cfpActive: "Filtered — click to change",
    hideZero: "Hide USD≈0", btnBlacklist: "Blacklist",
    thSymbol: "Token", thName: "Name", thChain: "Chain", thWallet: "Wallet",
    thAmount: "Amount", thPrice: "Price (USD)", thUsd: "Balance (USD)", thOp: "Action",
    blTitle: "Token Blacklist",
    blDesc: "Blacklisted tokens are excluded from total assets, wallets, chain distribution and trends (including historical snapshots).\nRemove entries below to restore.",
    blSymbolPh: "Symbol (e.g. ETHG)", blTokenIdPh: "Contract/mint address (exact, optional)",
    blNamePh: "Name substring (optional)", blChainPh: "Chain (optional, e.g. eth / sol / hyperliquid)",
    btnAddBl: "+ Add Blacklist", remove: "Remove", config: "Built-in config", user: "User",
    blBtn: "Blacklist",
    srcTitle: "Data Source Configuration",
    srcDesc: "All APIs (URL + keys) are configured here: each source can have multiple providers, tried in order with automatic failover to the next working one (last successful provider is remembered). Save to apply without restart.\nYou can also edit portfolio_sources.json directly (hot-reload). Env vars DEBANK_API_KEY / BIRDEYE_API_KEY / COINGECKO_API_KEY / SOLANA_RPC have highest priority.",
    btnSaveSrc: "Save & Apply", btnExport: "Export Config", btnImport: "Import Config",
    noData: "No data yet — click Refresh to fetch all wallets (first run ~30-60s)",
    noMatch: "No matching tokens",
    noSnapshot: "No snapshots yet, please click Refresh",
    noHistory: "No trend data yet — snapshots accumulate as you refresh",
    noValue: "All wallets are 0, nothing to show",
    emptyWallets: "No data",
    items: (n) => n + " items",
    nSymbols: (n) => n + " holdings",
    nMore: (n) => "+" + n + " more",
    snapDate: "snapshot",
    recorded: "recorded at",
    viewExplorer: "View on explorer",
    deselectHint: "click again to deselect",
    copyAddr: "Copy address", copy: "Copy", copied: "Copied ✓",
    btnCancel: "Cancel", cancelRequested: "Cancelling…", cancelled: "Refresh cancelled",
    btnShowKeys: "Show keys", btnHideKeys: "Hide keys",
    keysMasked: "Keys are masked — use Show keys to load the real values from this machine.",
    latest: "latest", viewingHistory: "Viewing a historical snapshot",
    walletShareCap: "By wallet", typeShareCap: "By asset type",
    catStable: "Stablecoins", catBtc: "Bitcoin", catEth: "Ethereum", catSol: "Solana",
    catHype: "HYPE", catOther: "Other", thLabel: "Label",
    labelNamePh: "Label (e.g. stable, btc, eth, sol, hype, or your own)",
    labelChanged: "Label updated",
    labelPopPh: "Find or create a label…", labelCreate: "Create",
    labelRename: "Rename label", labelDelete: "Delete label",
    labelNeedName: "Type a label name first", labelDeleteConfirm: "Delete label \u201c%s\u201d? Its tokens go back to \u201cOther\u201d.",
    thStable: "Stable", markStable: "stablecoin", unmarkStable: "not a stablecoin",
    labelRulesTitle: "Asset Label Rules", labelRulesSummary: "which tokens count as which label",
    labelBuiltinTitle: "Built-in wildcards", labelAutoBand: "Auto-detect price band",
    labelSymPh: "Symbol wildcard (e.g. USDT*, *USD)", labelTokenIdPh: "Contract/mint (optional, exact)",
    labelChainPh: "Chain (optional)", btnAddLabelRule: "+ Add Rule",
    labelRulesDesc: "Every token carries exactly one label, and the asset-type donut counts by it. The system detects stable / btc / eth / sol / hype on its own — by symbol wildcard (USDT*, *USDC, WBTC* …), plus a price band for stablecoins so a pegged asset under an unfamiliar ticker is still caught. Add a rule here, or use the picker on any row of the token table to set, create or rename a label.",
    labelRuleSaved: "Rule saved", labelRuleRemoved: "Rule removed", labelRuleFailed: "Rule failed: ",
    showMore: "Show", remaining: "more", showingAll: "all rows shown",
    loadingFailed: "Load failed: ", refreshFailed: "Refresh failed: ",
    refreshWarn: "the last refresh failed",
    refreshLater: "a refresh just ran — data is unchanged, try again in a moment.",
    connecting: "connecting to the service…",
    bootHint: "the dashboard service may still be starting; wait a few seconds and reload.",
    refreshLogHint: "details: profiles/<profile>/refresh.log",
    refreshStart: "Starting refresh…", refreshing: "Refreshing…",
    doneUpdating: "Done, updating view…", saving: "Saving…",
    saved: "Saved", savedOk: "Saved and applied (portfolio_sources.json). Click Refresh to fetch with the new config.",
    saveFailed: "Save failed: ", exportDone: "Configuration exported", importDone: "Configuration imported and applied",
    importFailed: "Import failed: ", exportFailed: "Export failed: ",
    confirmBl: (s, n) => 'Add "' + s + (n && n !== s ? " / " + n : "") + '" to blacklist?\nBlacklisted tokens are removed from totals, wallets, chain distribution and trends (incl. history).',
    blAddFail: "Blacklist add failed: ", blRemoveFail: "Remove failed: ",
    confirmDelWallet: "Delete wallet?\nOnly stops fetching this wallet; stored historical snapshots are NOT deleted.",
    walletAddFail: "Add failed: ", walletRemoveFail: "Remove failed: ",
    atLeastOne: "At least one of Symbol / contract / name required",
    walletFields: "Please fill in wallet name and address",
    emptyList: "No entries yet.",
    filteredNote: "(filtered)",
    tabDashboard: "Dashboard", tabSettings: "Settings",
    profilesTitle: "Profiles (named configs)",
    profilesDesc: "Each profile is an independent config: sources (APIs + keys), wallets, blacklist and its own snapshot history. The default profile is the public template (public wallets, empty keys); your private wallets/keys belong to a named profile of your choice.",
    pfNamePh: "Profile name",
    pfCreateTpl: "Create from public template", pfCopy: "Duplicate current",
    useProfile: "Use", activeProfile: "active", deleteProfile: "Delete",
    renameProfile: "Rename",
    renamePrompt: "Rename this profile to (config and snapshots move with it):",
    profileRenameFail: "Rename failed: ",
    confirmDelProfile: "Delete this profile? Its snapshots and configs will be removed.",
    profileSwitchFail: "Switch failed: ", profileCreateFail: "Create failed: ", profileDeleteFail: "Delete failed: ",
    schedTitle: "Scheduled Daily Refresh",
    schedDesc: "Runs inside the Python server process (not the browser page) - closing the web page does not stop it. Fires at the exact local minute; the server must be running at that time. Saving a schedule resets today's once-per-day marker, so a future time fires the same day.",
    schedEnable: "Enable", btnSaveSched: "Save Schedule", schedSaved: "Schedule saved", schedLastRun: "Last auto-run: ",
    schedOff: "no schedule",
    pfSchedHint: "Each profile keeps its own daily auto-refresh schedule — click the clock tag on a profile to edit it. The scheduler runs every profile independently.",
    paidBadge: "PAID", lastOk: "last ok", never: "never",
    cexDefaultHint: "Enter read-only keys to enable; empty rows are skipped.",
    cexFutures: "futures",
    assetPricesTitle: "Prices for assets no market quotes",
    apSymbolPh: "Symbol (e.g. TSLA)", apPricePh: "USD per unit — or venue:SYMBOL",
    apAdd: "Add", apEmpty: "No stated prices.",
    apNeedsBoth: "symbol and price are both required",
    assetPricesHint: "A tokenised stock has a real quantity in the wallet but no public quote. Either type a fixed USD price, or point at a venue that quotes the same thing — e.g. backpack:AAPL.US — and the price follows the market while the quantity keeps updating on every refresh.",
    cexFuturesHint: "also read the USD-M futures wallet — untick it if this API key has no Futures permission",
    healthTitle: "Asset Health", healthScope: "whole portfolio, independent of the filters above",
    healthVolatility: "Volatility risk", healthConcentration: "Concentration",
    healthStorage: "Storage security",
    healthConcentrationSub: (wallet, usd) => "max wallet: " + wallet + " (" + usd + ")",
    hcVolHint: "share that is neither a stablecoin nor BTC",
    hcConHint: "share of the largest single wallet",
    hcStoHint: "share held in cold storage (higher is safer)",
    healthLevelSafe: "Healthy", healthLevelWarning: "Warning", healthLevelHighRisk: "High Risk",
    healthOk: "Nothing to act on — the three checks all pass.",
    healthVolatilityRisk: (pct) => pct + "% of the portfolio is in coins that are neither stablecoins nor BTC; moving part of it into BTC lowers that exposure.",
    healthConcentrationAdvice: (pct, wallet) => wallet + " alone holds " + pct + "% of the portfolio; spreading it across wallets (or converting part to BTC) lowers that risk.",
    healthStorageAdvice: (pct) => "Only " + pct + "% sits in cold storage; long-term holdings belong on a hardware wallet.",
    healthStorageAdviceNone: "Nothing is in cold storage yet; long-term holdings belong on a hardware wallet.",
    healthNoData: "No snapshot yet — run a refresh to compute the health report.",
    healthCfgTitle: "Health Thresholds", hcWarn: "warning %", hcDanger: "danger %", hcSafe: "safe %",
    healthCfgDesc: "Each check turns yellow at its warning line and red at its danger line. Values are a percentage of the portfolio; storage security is inverted — more cold storage is better, so its safe line sits above its warning line. Every profile keeps its own numbers.",
    btnSaveHealthCfg: "Save Thresholds", btnResetHealthCfg: "Restore Defaults",
    btnTest: "Test", testing: "Testing…", testFailed: "failed",
    fetchFailed: "did not update", failedTag: "failed",
    notInSnapshot: "not in the latest snapshot yet",
    partialTag: "partial",
    partialHint: "part of this wallet could not be read — its total is lower than reality",
    apiStale: "the backend is still the previous build — restart DeepSeek Harness to load the new API",
    serviceTitle: "Service",
    serviceSummary: "restart the dashboard without restarting DSH",
    serviceDesc: "The dashboard is a child process of this plugin, and it watches its own Python sources: editing tracker/*.py restarts it automatically within a couple of seconds, and static files are read from disk on every request anyway. A code change therefore never needs a DeepSeek Harness restart — only a change to the plugin wrapper itself (index.js or cordis.patch.yml) does, because DSH loads that. This button forces a restart if you ever need one.",
    serviceRestart: "Restart the service",
    serviceRestarting: "restarting…",
    serviceRestarted: "back up — reloading the page",
    serviceRestartFailed: "the service did not come back within 20s; check the DSH log",
    fetchFailedHint: "This wallet failed to update in the last refresh",
    healthCfgSaved: "Thresholds saved.", healthCfgReset: "Defaults restored.",
    healthCfgFailed: "Could not save: ",
    storageHot: "Hot wallet", storageCold: "Cold wallet",
    storageTitle: "Where the keys live: cold = hardware/offline, hot = browser or app wallet. Exchange accounts are always counted as exchange custody.",
    storageCex: "Exchange", storageCol: "Storage", storageMark: "cold storage",
    shareBtn: "Share", shareTotal: "Total assets", shareTop: "Top holdings",
    shareSnapshot: "snapshot", shareFiltered: "filtered view", shareFail: "Could not build the share card.",
    shareTitle: "Share your portfolio", shareClose: "Close",
    shareDownload: "Download PNG", shareCopyText: "Copy text",
    shareCopied: "Copied.", shareCopyImgFail: "This browser did not allow copying the image — use Download PNG.",
    shareCopyWorking: "Preparing the image…",
    shareCopyOk: "✓ Image copied — click a social button below, then paste",
    shareCopyFailShort: "⚠ Copy blocked — use Download PNG",
    shareCopyFail: "Copy blocked — the text is selected, press \u2318/Ctrl+C.",
    shareTextTpl: (total, repo) =>
      "Found the perfect self-custody portfolio tracker. My multi-chain allocation: " + total +
      " with #SmartFolio — a self-hosted plugin for DeepSeek Harness!\n\n" +
      "#SelfCustody #DeFi #CryptoTracking #DeepSeekHarness\n" + repo,
    shareImgPasteTip: "Image copied — press ⌘/Ctrl+V in the composer to attach it.",
    shareOtherPct: (pct) => "Other " + pct + "%",
    shareColdPct: (pct) => "Cold " + pct + "%",
    shareHint: "Draw a PNG summary of what you are looking at (no addresses).",
    /* bmc:start — personal author block; stripped from the public bundle */
    buyMeCoffee: "Buy me a coffee ☕", donateTitle: "☕ Buy Me a Coffee",
    tipHint: "Tip with any crypto via tip.md", binancePay: "🟡 Binance Pay",
    scanHint: "Scan with the Binance App", 
    socialX: "Follow on X", socialDiscord: "Join the Discord", socialGithub: "Source on GitHub",
    /* bmc:end */
    healthTier1: "BTC", healthTier2: "On-chain", healthTier3: "CEX", healthRest: "other wallets",
    storageHot: "Hot wallet", storageCold: "Cold wallet",
    storageTitle: "Where the keys live: cold = hardware/offline, hot = browser or app wallet. Exchange accounts are always counted as exchange custody.",
    storageCex: "Exchange", storageCol: "Storage", storageMark: "cold storage",
    providersHint: "providers (paid first, free fallback)",
    getKey: "get API key",
    debankHint: "EVM source = DeBank. Fields: base_url = API endpoint (the paid pro provider needs the pro host); key = AccessKey for the paid provider, leave empty to use the free public API; chain_list_url = DeBank-specific endpoint that lists all supported chains (switch to a mirror if blocked); chains = optional comma-separated chain ids to fetch (e.g. eth,bsc,arb,base), empty = all.",
    urlPh: "API URL", chainListPh: "chain list API (DeBank-specific)", chainsPh: "optional: eth,bsc,arb,base (default: all)",
    profileActive: "Profile",
    apiKey: "API Key", enabled: "启用", rpcLabel: "RPC 节点", splPricesLabel: "SPL 价格",
    birdeyeLabel: "Birdeye", srcKeyPh: "key（可选）", cexKeyPh: "api key", cexSecretPh: "api secret",
    cexPassPh: "passphrase",
    apiKey: "API Key", enabled: "enabled", rpcLabel: "RPC nodes", splPricesLabel: "SPL prices",
    birdeyeLabel: "Birdeye", srcKeyPh: "key (optional)", cexKeyPh: "api key", cexSecretPh: "api secret",
    profileSwitchTitle: "切换配置文件",
    pfSwitchHint: "右上角下拉框可随时切换 Profile。",
    profileSwitchTitle: "Switch profile",
    pfSwitchHint: "Switch profiles from the dropdown in the top-right corner.",

    staked: "staked", perpEquity: "Perp Equity",
    avg: "Share",
    tabPlan: "Plan",
    planAdviceTitle: "Today's plan", planReload: "Recompute",
    planAdviceDesc: "Recomputed from the newest snapshot whenever you open this tab, so a refresh (or the daily schedule) updates the advice with it. Prices and balances come from the dashboard's own data — only the cash, equities and goals you declare under Plan settings are manual.",
    planWeeklyTitle: "This week's buy", planGoalsTitle: "Goal progress",
    planAmmoTitle: "Ammo pool", planRulesTitle: "Rules in effect",
    planCfgTitle: "Plan settings", planCfgFile: "plan.json",
    planCfgDesc: "Only you know these numbers: how much cash is safely spendable, what the equities are worth, and what the goals are. Everything else is computed from live data. The plan is stored per profile in plan.json, and the execution log sits next to it in plan_log.jsonl.",
    planCfgAssets: "Manual assets (cash and equities the tracker cannot see)",
    planCfgGoals: "Goals", planCfgAmmo: "Ammo sources (spent in priority order)",
    planCfgStart: "Plan start (leave both empty to measure from the oldest snapshot)",
    planAddAsset: "+ Add asset", planAddGoal: "+ Add goal", planAddAmmo: "+ Add source",
    planSave: "Save plan", planResetCfg: "Reset to defaults",
    planSaved: "Plan saved.", planSaveFailed: "Could not save: ", planResetDone: "Defaults restored.",
    planLogFormTitle: "Record an execution",
    planSideBuy: "Buy", planSideSell: "Sell", planLogAdd: "Add",
    planLogPricePh: "Price (USD)", planLogAmountPh: "Amount (USD)", planLogNotePh: "Note (tier / reason)",
    planLogAdded: "Execution recorded.", planLogFailed: "Could not record: ", planLogRemoved: "Entry removed.",
    planThBucket: "Bucket", planThTier: "Tier", planThPrice: "Price", planThBase: "Tier weekly",
    planThShare: "Share", planThAmount: "This week", planThQty: "Quantity",
    planThPriority: "#", planThSource: "Source", planThPlanned: "Planned", planThUsed: "Used",
    planThLeft: "Left", planThCondition: "When it may be used",
    planThDate: "Date", planThAsset: "Asset", planThSide: "Side", planThPriceShort: "Price",
    planThAmountShort: "Amount", planThSourceShort: "Funded by", planThNote: "Note",
    planThGoal: "Goal", planThTarget: "Target", planThPath: "Path today", planThCagr: "Required CAGR",
    planThCurrent: "Current CAGR", planThProgress: "Progress", planThStatus: "Status",
    planThDeadline: "Deadline",
    planStatusBehind: "behind", planStatusOnTrack: "on track", planStatusAhead: "ahead",
    planGroupTakeProfit: "Take profit", planGroupRebalance: "Rebalance", planGroupDrawdown: "Drawdown",
    planStTotal: "Total assets", planStCrypto: "Crypto", planStCore: "Core crypto",
    planStStables: "Stablecoins", planStBtc: "In BTC", planStEth: "In ETH",
    planStDrawdown: "Drawdown from peak", planStQuarter: "This quarter", planStAmmo: "Ammo left",
    planStStart: "Plan start", planStSpot: "spot", planTierTitle: "Price tiers",
    planTierHint: "Each coin is judged on its own price; HYPE+SOL follows BTC.",
    planNoLog: "Nothing recorded yet.", planAllowed: "usable now", planBlocked: "later",
    planLogHint: "Only buys carrying a source reduce the ammo pool; sells are kept as a record.",
    planBasis: "based on snapshot", planGenerated: "computed",
    planEmpty: "Nothing to advise yet — no snapshot.", 
  },
  zh: {
    brand: "Crypto Portfolio Tracker",
    heroLine: "免费 · 自托管 · 支持所有链",
    heroLineFull: "免费 · 自托管 · 所有链、所有钱包一屏总览 · 无需注册、无追踪——私钥永不离开你的机器",
    extLabel: "兄弟扩展", extensionTitle: "SmartFolio 的 Chrome 扩展商店页",
    btnSources: "数据源", btnRefresh: "刷新数据", btnLang: "EN",
    viewDateTitle: "查看某一天的最后一次快照",
    fbCategory: "分类", fbAll: "全部", fbBtc: "BTC", fbEvm: "EVM", fbSol: "Solana", fbCex: "CEX",
    fbDoge: "狗狗币", fbAda: "艾达币",
    fbWallet: "钱包", fbChain: "网络", fbWalletAll: "全部钱包", fbChainAll: "全部网络",
    assetTitle: "总资产（USD）· 各钱包占比",
    totalAssets: "总资产",
    walletsTitle: "钱包", btnManageWallets: "⚙ 钱包管理",
    walletClickHint: "点击选项卡可查看该钱包详情",
    walletMgmtTitle: "钱包管理",
    walletMgmtDesc: "增加/删除钱包仅影响之后的抓取；已存储的历史快照数据不受影响。",
    wlNamePh: "名称（如 evm-new）", wlTypeEvm: "EVM（DeBank + Hyperliquid）", wlTypeBtc: "BTC", wlTypeSol: "Solana",
    wlTypeDoge: "狗狗币 DOGE", wlTypeAda: "艾达币 ADA",
    wlAddrPh: "地址", btnAddWallet: "＋ 添加钱包", delete: "删除", builtin: "内置",
    chainManual: "手动登记",
    manualTitle: "手动协议持仓",
    manualDesc: "给还没有 API 的协议（比如 Papertrade）手工登记持仓：填一次，就按你填的估值和登记日期计入，不会跟着行情变动，刷新也不会覆盖 —— 它会一直显示最后一次登记的内容，直到你重新登记。",
    mpSummary: "已登记 {n} 项 · 合计 {total}",
    mpEmpty: "还没有手动登记。",
    mpNoWallets: "请先添加一个钱包 —— 持仓必须归属于某个钱包", 
    mpEmptyList: "还没有登记 —— 填写下面的表单即可。",
    mpWalletTitle: "属于哪个钱包",
    mpProtocolPh: "协议（如 Papertrade）", mpSymbolPh: "资产符号（如 PT）",
    mpNamePh: "名称（可选）", mpAmountPh: "数量", mpValuePh: "估值（USD）",
    mpNotePh: "备注（可选）",
    mpDateTitle: "登记日期 —— 估值和日期都按填写的保持不变",
    btnAddManual: "+ 登记持仓", mpCancel: "取消编辑",
    mpEdit: "编辑", mpSave: "保存更改", mpDeleteConfirm: "删除这条登记？",
    mpSaved: "持仓已登记。", mpSaveFailed: "保存失败：",
    mpDeleted: "已删除该登记。",
    mpBadge: "手动",
    mpBadgeTitle: "手工登记：在你重新登记之前，这个金额和日期都不会变。",
    trendTitle: "资产趋势",
    chainTitle: "网络分布（USD）",
    tokensTitle: "代币明细", searchPh: "搜索代币 / 名称 / 钱包 / 地址…",
    cfpAll: "全部", cfpSearchPh: "搜索…", cfpNone: "没有匹配项",
    cfpFilter: "按此列筛选", cfpActive: "已筛选 —— 点击修改",
    hideZero: "隐藏 USD≈0", btnBlacklist: "🛡 黑名单管理",
    thSymbol: "代币", thName: "名称", thChain: "网络", thWallet: "钱包",
    thAmount: "数量", thPrice: "单价（USD）", thUsd: "余额（USD）", thOp: "操作",
    blTitle: "代币黑名单",
    blDesc: "黑名单代币将从总资产、各钱包、网络分布、趋势图（含历史快照）中剔除。\n可在下方移除恢复。",
    blSymbolPh: "Symbol（如 ETHG）", blTokenIdPh: "合约/铸币地址（精确匹配，可选）",
    blNamePh: "名称子串（可选）", blChainPh: "网络（可选，如 eth / sol / hyperliquid）",
    btnAddBl: "＋ 添加黑名单", remove: "移除", config: "内置配置", user: "用户",
    blBtn: "拉黑",
    srcTitle: "数据源配置",
    srcDesc: "所有 API（URL + key）集中配置：每个 source 可配置多个 provider，抓取时按顺序尝试，失败自动切换下一个（记住最近成功者）。保存即生效，无需重启。\n也可直接编辑 portfolio_sources.json（热生效）。环境变量 DEBANK_API_KEY / BIRDEYE_API_KEY / COINGECKO_API_KEY / SOLANA_RPC 优先级最高。",
    btnSaveSrc: "💾 保存并生效", btnExport: "导出配置", btnImport: "导入配置",
    noData: "暂无数据，请点击右上角「刷新数据」抓取全部钱包（首次约需 30~60 秒）",
    noMatch: "没有符合条件的代币",
    noSnapshot: "暂无快照，请先点击「刷新数据」",
    noHistory: "暂无趋势数据，刷新后生成",
    noValue: "所有钱包余额均为 0，暂无可展示占比",
    emptyWallets: "暂无数据",
    items: (n) => "共 " + n + " 项",
    nSymbols: (n) => n + " 个标的",
    nMore: (n) => "另有 " + n + " 项",
    snapDate: "快照",
    recorded: "记录于",
    viewExplorer: "在浏览器打开",
    deselectHint: "再次点击取消选中",
    copyAddr: "复制地址", copy: "复制", copied: "已复制 ✓",
    btnCancel: "取消", cancelRequested: "正在取消…", cancelled: "已取消刷新",
    btnShowKeys: "显示密钥", btnHideKeys: "隐藏密钥",
    keysMasked: "密钥已打码；点「显示密钥」才会从本机读取明文。",
    latest: "最新", viewingHistory: "正在查看历史快照",
    walletShareCap: "按钱包", typeShareCap: "按资产类型",
    catStable: "稳定币", catBtc: "比特币", catEth: "以太坊", catSol: "Solana",
    catHype: "HYPE", catOther: "其他", thLabel: "标签",
    labelNamePh: "标签（如 stable、btc、eth、sol、hype，或自定义）",
    labelChanged: "标签已更新",
    labelPopPh: "查找或新建标签…", labelCreate: "新建",
    labelRename: "重命名标签", labelDelete: "删除标签",
    labelNeedName: "请先输入标签名", labelDeleteConfirm: "删除标签「%s」？该标签下的代币会回到「其他」。",
    thStable: "稳定币", markStable: "标记为稳定币", unmarkStable: "取消稳定币标记",
    labelRulesTitle: "资产类别规则", labelRulesSummary: "哪些代币算哪一类",
    labelBuiltinTitle: "内置通配符", labelAutoBand: "自动识别价格带",
    labelSymPh: "符号通配符（如 USDT*、*USD）", labelTokenIdPh: "合约/铸币地址（可选，精确匹配）",
    labelChainPh: "网络（可选）", btnAddLabelRule: "+ 添加规则",
    labelRulesDesc: "每个代币带且只带一个标签，资产类型饼图按它统计。系统自己识别 稳定币 / 比特币 / 以太坊 / Solana / HYPE —— 靠符号通配符（USDT*、*USDC、WBTC* 等），稳定币再叠加价格带，所以冷门符号的锚定资产也认得出来。可以在这里加规则，也可以直接用代币明细表里的标签选择器来设置、新建或重命名标签。",
    labelRuleSaved: "规则已保存", labelRuleRemoved: "规则已删除", labelRuleFailed: "规则操作失败：",
    showMore: "再显示", remaining: "项", showingAll: "已显示全部",
    loadingFailed: "加载失败：", refreshFailed: "刷新失败：",
    refreshWarn: "最近一次刷新失败",
    refreshLater: "刚刚已经刷新过一次 —— 数据没有变化，请稍后再试。",
    connecting: "正在连接服务…",
    bootHint: "仪表盘服务可能还在启动中，请等几秒后刷新页面。",
    refreshLogHint: "详细原因见 profiles/<profile>/refresh.log",
    refreshStart: "开始刷新…", refreshing: "刷新中…",
    doneUpdating: "完成，正在更新视图…", saving: "保存中…",
    saved: "已保存", savedOk: "✅ 已保存并生效（portfolio_sources.json）。点「刷新数据」用新配置抓取。",
    saveFailed: "保存失败：", exportDone: "配置已导出", importDone: "配置已导入并生效",
    importFailed: "导入失败：", exportFailed: "导出失败：",
    confirmBl: (s, n) => '将「' + s + (n && n !== s ? " / " + n : "") + '」加入黑名单？\n黑名单代币将从总资产、各钱包、网络分布、趋势图中剔除（含历史快照）。',
    blAddFail: "拉黑失败：", blRemoveFail: "移除失败：",
    confirmDelWallet: "删除钱包？\n仅停止后续抓取该钱包，已存储的历史快照数据不会被删除。",
    walletAddFail: "添加失败：", walletRemoveFail: "删除失败：",
    atLeastOne: "至少填写 Symbol / 合约地址 / 名称 之一",
    walletFields: "请填写钱包名称和地址",
    emptyList: "暂无条目。",
    filteredNote: "（筛选后）",
    tabDashboard: "首页", tabSettings: "设置",
    profilesTitle: "配置文件（多 Profile）",
    profilesDesc: "每个 Profile 是独立配置：数据源（API+key）、钱包、黑名单和各自的快照历史。默认 Profile 是公开模板（公开钱包、空 key）；你的私人钱包和 key 属于独立命名的私有 Profile。",
    pfNamePh: "Profile 名称",
    pfCreateTpl: "从公开模板创建", pfCopy: "复制当前",
    useProfile: "使用", activeProfile: "当前", deleteProfile: "删除",
    renameProfile: "重命名",
    renamePrompt: "将该 Profile 重命名为（配置与快照会一并迁移）：",
    profileRenameFail: "重命名失败：",
    confirmDelProfile: "删除该 Profile？其快照与配置将一并删除。",
    profileSwitchFail: "切换失败：", profileCreateFail: "创建失败：", profileDeleteFail: "删除失败：",
    schedTitle: "定时每日刷新",
    schedDesc: "定时器运行在 Python 服务进程内（与网页无关）——关闭网页不影响它。在设定分钟的整点触发；那一刻服务必须在运行。保存定时会重置当天的一次性标记：新时间若在今天之后，当天就会执行。",
    schedEnable: "启用", btnSaveSched: "保存定时", schedSaved: "定时已保存", schedLastRun: "上次自动执行：",
    schedOff: "无定时",
    pfSchedHint: "每个 Profile 各自维护独立的每日定时刷新——点击对应 Profile 上的时钟标签即可编辑。调度器会独立运行每个 Profile 的定时任务。",
    paidBadge: "付费", lastOk: "上次成功", never: "从未",
    cexDefaultHint: "填入只读 key 即启用；空行自动跳过。",
    cexFutures: "合约",
    assetPricesTitle: "没有行情资产的价格",
    apSymbolPh: "资产符号（如 TSLA）", apPricePh: "单价（USD）—— 或 场所:代码",
    apAdd: "添加", apEmpty: "还没有设定价格。",
    apNeedsBoth: "符号和价格都要填",
    assetPricesHint: "代币化股票在钱包里有真实数量，但没有公开行情。可以填一个固定的美元单价，也可以指向一个报价该标的的场所 —— 例如 backpack:AAPL.US —— 价格就会跟着行情走，数量仍随每次刷新更新。",
    cexFuturesHint: "同时读取 USD-M 合约钱包 —— 如果这把 key 没有合约权限，取消勾选即可",
    healthTitle: "资产健康度", healthScope: "整个资产组合，不受上方筛选影响",
    healthVolatility: "波动性风险", healthConcentration: "集中度",
    healthStorage: "托管安全",
    healthConcentrationSub: (wallet, usd) => "最大钱包：" + wallet + "（" + usd + "）",
    hcVolHint: "既不是稳定币也不是 BTC 的占比",
    hcConHint: "单一钱包占总额的比例",
    hcStoHint: "冷存储占比（越高越安全）",
    healthLevelSafe: "健康", healthLevelWarning: "注意", healthLevelHighRisk: "高风险",
    healthOk: "三项检查都通过，暂无需调整。",
    healthVolatilityRisk: (pct) => "有 " + pct + "% 的资产既不是稳定币也不是 BTC；把其中一部分换成 BTC 可降低波动风险。",
    healthConcentrationAdvice: (pct, wallet) => wallet + " 一个钱包就占 " + pct + "%，建议分散到多个钱包，或把一部分换成 BTC。",
    healthStorageAdvice: (pct) => "只有 " + pct + "% 放在冷存储，长期持有的部分建议放进硬件钱包。",
    healthStorageAdviceNone: "目前还没有冷存储，长期持有的部分建议放进硬件钱包。",
    healthNoData: "还没有快照——先刷新一次即可生成健康度报告。",
    healthCfgTitle: "健康度阈值", hcWarn: "注意 %", hcDanger: "危险 %", hcSafe: "安全 %",
    healthCfgDesc: "三项检查分别在「注意」线与「危险」线变色。数值是占资产组合的百分比；托管安全是反过来的——冷存储越多越好，所以「安全」线在「注意」线之上。每个 Profile 各自保存自己的数值。",
    btnSaveHealthCfg: "保存阈值", btnResetHealthCfg: "恢复默认",
    btnTest: "测试", testing: "测试中…", testFailed: "失败",
    fetchFailed: "未更新成功", failedTag: "个失败",
    notInSnapshot: "尚未出现在最新快照中",
    partialTag: "部分",
    partialHint: "该钱包有部分账户读取失败 —— 它的合计比实际偏低",
    apiStale: "后端仍是旧版本 —— 请重启 DeepSeek Harness 以加载新接口",
    serviceTitle: "服务",
    serviceSummary: "重启仪表盘，不用重启 DSH",
    serviceDesc: "仪表盘是本插件的子进程，它会盯着自己的 Python 源码：改 tracker/*.py 会在几秒内自动重启，静态文件本来就是每次请求读盘。所以改代码永远不需要重启 DeepSeek Harness —— 只有改插件外壳本身（index.js 或 cordis.patch.yml）才需要，因为那部分是 DSH 加载的。需要时也可以点这个按钮强制重启。",
    serviceRestart: "重启服务",
    serviceRestarting: "正在重启…",
    serviceRestarted: "已恢复 —— 正在刷新页面",
    serviceRestartFailed: "20 秒内没有恢复，请查看 DSH 日志",
    fetchFailedHint: "该钱包在最近一次刷新中读取失败",
    healthCfgSaved: "阈值已保存。", healthCfgReset: "已恢复默认值。",
    healthCfgFailed: "保存失败：",
    storageHot: "热钱包", storageCold: "冷钱包",
    storageTitle: "私钥放在哪里：冷 = 硬件/离线，热 = 浏览器或 App 钱包。交易所账户一律按交易所托管计算。",
    storageCex: "交易所", storageCol: "托管", storageMark: "冷存储",
    shareBtn: "分享", shareTotal: "总资产", shareTop: "主要持仓",
    shareSnapshot: "快照", shareFiltered: "筛选后的视图", shareFail: "生成分享卡片失败。",
    shareTitle: "分享你的资产组合", shareClose: "关闭",
    shareDownload: "下载 PNG", shareCopyText: "复制文字",
    shareCopied: "已复制。", shareCopyImgFail: "当前浏览器不允许复制图片——请用「下载 PNG」。",
    shareCopyWorking: "正在生成图片…",
    shareCopyOk: "✓ 图片已复制，点击对应的社交媒体按钮后粘贴即可",
    shareCopyFailShort: "⚠ 复制被拦截，请用「下载 PNG」",
    shareCopyFail: "复制被拦截——文字已选中，按 ⌘/Ctrl+C 即可。",
    shareTextTpl: (total, repo) =>
      "找到一个很顺手的自托管资产追踪工具，我的多链配置：" + total +
      " —— #SmartFolio，一个跑在 DeepSeek Harness 上的自托管插件\n\n" +
      "#SelfCustody #DeFi #CryptoTracking #DeepSeekHarness\n" + repo,
    shareImgPasteTip: "图片已复制，在输入框按一次 ⌘/Ctrl+V 即可附上截图。",
    shareOtherPct: (pct) => "其他 " + pct + "%",
    shareColdPct: (pct) => "冷存储 " + pct + "%",
    shareHint: "把当前视图画成一张 PNG（不含任何地址）。",
    /* bmc:start */
    buyMeCoffee: "请我喝杯咖啡 ☕", donateTitle: "☕ 请我喝杯咖啡",
    tipHint: "用任意币种通过 tip.md 打赏", binancePay: "🟡 币安支付",
    scanHint: "用币安 App 扫码", 
    socialX: "在 X 上关注", socialDiscord: "加入 Discord", socialGithub: "GitHub 源码",
    /* bmc:end */
    healthTier1: "BTC", healthTier2: "链上", healthTier3: "CEX", healthRest: "其他钱包",
    storageHot: "热钱包", storageCold: "冷钱包",
    storageTitle: "私钥放在哪里：冷 = 硬件/离线，热 = 浏览器或 App 钱包。交易所账户一律按交易所托管计算。",
    storageCex: "交易所", storageCol: "托管", storageMark: "冷存储",
    providersHint: "providers（付费优先，免费兜底）",
    getKey: "获取 API key",
    debankHint: "EVM 数据源 = DeBank。字段说明：base_url = API 地址（付费 pro 需要 pro 域名）；key = 付费源的 AccessKey，留空则走免费公开 API；chain_list_url = DeBank 特有的链列表接口（被墙/失效可换镜像）；chains = 可选，逗号分隔要抓取的链（如 eth,bsc,arb,base），留空抓全部。",
    urlPh: "API URL", chainListPh: "链列表接口（Debank 特有）", chainsPh: "可选：eth,bsc,arb,base（默认全部）",
    profileActive: "Profile",
    apiKey: "API Key", enabled: "启用", rpcLabel: "RPC 节点", splPricesLabel: "SPL 价格",
    birdeyeLabel: "Birdeye", srcKeyPh: "key（可选）", cexKeyPh: "api key", cexSecretPh: "api secret",
    cexPassPh: "passphrase",
    apiKey: "API Key", enabled: "enabled", rpcLabel: "RPC nodes", splPricesLabel: "SPL prices",
    birdeyeLabel: "Birdeye", srcKeyPh: "key (optional)", cexKeyPh: "api key", cexSecretPh: "api secret",
    profileSwitchTitle: "切换配置文件",
    pfSwitchHint: "右上角下拉框可随时切换 Profile。",
    profileSwitchTitle: "Switch profile",
    pfSwitchHint: "Switch profiles from the dropdown in the top-right corner.",

    staked: "质押", perpEquity: "永续权益",
    avg: "占比",
    tabPlan: "计划",
    planAdviceTitle: "今日建议", planReload: "重新计算",
    planAdviceDesc: "每次打开本页都会用最新快照重算，所以刷新（或每日定时）之后建议会跟着更新。价格与余额都来自仪表盘自己的数据；只有你在下方「计划设置」里填的现金、股票和目标是手动的。",
    planWeeklyTitle: "本周买入", planGoalsTitle: "目标进度",
    planAmmoTitle: "弹药池", planRulesTitle: "当前生效的规则",
    planCfgTitle: "计划设置", planCfgFile: "plan.json",
    planCfgDesc: "只有你知道这些数字：能安全动用的现金、股票的估值、以及目标的样子；其余都由实时数据算出。计划按 Profile 存在 plan.json，执行记录存在旁边的 plan_log.jsonl。",
    planCfgAssets: "手工资产（追踪器看不到的现金与股票）",
    planCfgGoals: "目标", planCfgAmmo: "弹药来源（按顺位动用）",
    planCfgStart: "计划起点（两项都留空则从最早的快照开始算）",
    planAddAsset: "+ 添加资产", planAddGoal: "+ 添加目标", planAddAmmo: "+ 添加来源",
    planSave: "保存计划", planResetCfg: "恢复默认值",
    planSaved: "计划已保存。", planSaveFailed: "保存失败：", planResetDone: "已恢复默认值。",
    planLogFormTitle: "记录一笔执行",
    planSideBuy: "买入", planSideSell: "卖出", planLogAdd: "记录",
    planLogPricePh: "价格 (USD)", planLogAmountPh: "金额 (USD)", planLogNotePh: "备注（档位/理由）",
    planLogAdded: "已记录。", planLogFailed: "记录失败：", planLogRemoved: "已删除该条记录。",
    planThBucket: "币种", planThTier: "档位", planThPrice: "价格", planThBase: "档位周额",
    planThShare: "分配比例", planThAmount: "本周买入", planThQty: "折合数量",
    planThPriority: "顺位", planThSource: "来源", planThPlanned: "计划金额", planThUsed: "已动用",
    planThLeft: "剩余", planThCondition: "动用条件",
    planThDate: "日期", planThAsset: "资产", planThSide: "方向", planThPriceShort: "价格",
    planThAmountShort: "金额", planThSourceShort: "资金来源", planThNote: "备注",
    planThGoal: "目标", planThTarget: "目标金额", planThPath: "当前应到", planThCagr: "所需年化",
    planThCurrent: "当前年化", planThProgress: "进度", planThStatus: "状态",
    planThDeadline: "截止",
    planStatusBehind: "落后", planStatusOnTrack: "在轨", planStatusAhead: "领先",
    planGroupTakeProfit: "止盈", planGroupRebalance: "再平衡", planGroupDrawdown: "回撤",
    planStTotal: "总资产", planStCrypto: "加密资产", planStCore: "核心加密",
    planStStables: "稳定币", planStBtc: "折合 BTC", planStEth: "折合 ETH",
    planStDrawdown: "距高点回撤", planStQuarter: "本季度", planStAmmo: "弹药剩余",
    planStStart: "计划起点", planStSpot: "现货", planTierTitle: "价格档位",
    planTierHint: "每种币按自身价格判档；HYPE+SOL 跟随 BTC。",
    planNoLog: "还没有任何记录。", planAllowed: "当前可用", planBlocked: "稍后",
    planLogHint: "只有带「资金来源」的买入会扣减弹药池；卖出仅作为留痕。",
    planBasis: "基于快照", planGenerated: "计算于",
    planEmpty: "还没有快照，暂时没有建议。",
  },
};
let theme = "dark";
try { theme = localStorage.getItem("pt_theme") || "dark"; } catch (e) { /* ignore */ }
document.documentElement.setAttribute("data-theme", theme);
const themeBtnIcon = () => theme === "light" ? "☀" : "☾";

let lang = "en";
try { lang = localStorage.getItem("pt_lang") || "en"; } catch (e) { /* ignore */ }

const APP_VERSION = "20260919c";
console.log("[dsh-crypto-portfolio] app v" + APP_VERSION);

const t = (key, ...args) => {
  const d = I18N[lang] || I18N.en;
  let v = d[key] !== undefined ? d[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  if (typeof v === "function") v = v(...args);
  return v;
};
function applyI18n() {
  const v = document.getElementById("versionTag");
  if (v) v.textContent = APP_VERSION;   // the "v" prefix lives in the markup
  document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll("[data-i18n-title]").forEach((el) => { el.title = t(el.dataset.i18nTitle); });
  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  // for controls whose visible label can be hidden at narrow widths, the accessible
  // name must come from an attribute rather than the (hidden) text
  document.querySelectorAll("[data-i18n-aria-label]").forEach((el) => {
    el.setAttribute("aria-label", t(el.dataset.i18nAriaLabel));
  });
  document.title = t("brand");
  $("btnLang").textContent = lang === "zh" ? "EN" : "中文";
  const tb = document.getElementById("btnTheme");
  if (tb) tb.textContent = themeBtnIcon();
}

/* ---------------- helpers ---------------- */
const _inert = {
  addEventListener() {}, appendChild() {}, insertAdjacentHTML() {},
  querySelectorAll: () => [], setAttribute() {}, getContext: () => _inert,
  classList: { toggle() {}, add() {}, remove() {}, contains() { return false; } },
  style: {}, dataset: {}, options: [], files: [],
  value: "", textContent: "", innerHTML: "", title: "", href: "", download: "",
  click() {}, scrollIntoView() {}, focus() {}, remove() {},
};
const $ = (id) => document.getElementById(id) || _inert;
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => (
  { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]
));

function fmtUsdFull(v) {
  if (v == null || isNaN(v)) return "--";
  return "$" + Number(v).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function fmtUsd(v) {
  if (v == null || isNaN(v)) return "--";
  v = Number(v);
  if (v >= 1e9) return "$" + (v / 1e9).toFixed(2) + "B";
  if (v >= 1e6) return "$" + (v / 1e6).toFixed(2) + "M";
  if (v >= 1e3) return "$" + v.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (v >= 1) return "$" + v.toFixed(2);
  if (v > 0) return "$" + v.toPrecision(3);
  return "$0.00";
}
function fmtAmount(v) {
  if (v == null || isNaN(v)) return "--";
  v = Number(v);
  if (v === 0) return "0";
  if (Math.abs(v) >= 1e6) return v.toLocaleString("en-US", { maximumFractionDigits: 0 });
  if (Math.abs(v) >= 1) return v.toLocaleString("en-US", { maximumFractionDigits: 4 });
  return v.toPrecision(4).replace(/\.?0+$/, "");
}
/* A missing route means the page is newer than the server behind it (a DSH that has
   not been restarted since the feature was added). Say that instead of the bare
   "not found" the fetch layer produces — it is the difference between a bug and a
   restart. */
function staleHint(err) {
  const msg = String((err && err.message) || err || "");
  return /not found|404/i.test(msg) ? " · " + t("apiStale") : "";
}

function fmtPct(v) {
  if (v == null || isNaN(v)) return "";
  return (v > 0 ? "+" : "") + v.toFixed(2) + "%";
}
function shortAddr(a, n = 10) {
  if (!a) return "";
  return a.length <= 2 * n ? a : a.slice(0, n) + "…" + a.slice(-6);
}

const TABLE_PAGE = 200;

const PALETTE = ["#58a6ff", "#f0b95c", "#7ee787", "#d2a8ff", "#ff7b72", "#56d4dd",
                 "#ffa657", "#bc8cff", "#3fb950", "#e3b341", "#79c0ff", "#f85149"];
const TYPE_LABEL = { evm: "EVM", btc: "BTC", sol: "SOL", cex: "CEX", doge: "DOGE", ada: "ADA" };

/* ---------------- state ---------------- */
const state = {
  wallets: [],          // config (with source/index)
  chains: {},           // id -> name
  view: null,           // current snapshot view (unfiltered)
  tokens: [],           // token rows for selected date (unfiltered)
  history: null,        // trend data (unfiltered)
  selectedDate: null,
  sortKey: "usd", sortDir: -1,
  filters: { category: "all", wallet: "", chain: "", search: "", hideZero: true, label: "", symbol: "" },
  tableLimit: TABLE_PAGE,   // P1: rows rendered so far
  tableSig: "",             // P1: signature of the inputs the page belongs to
  series: {},
  sourcesCfg: null,
  sourcesLastOk: {},
  activeProfile: "",
  dates: [],
  plan: null,           // /api/plan payload (advice + config + log)
  manual: null,         // /api/manual payload (hand-registered protocol positions)
  manualEdit: null,     // id being edited, or null when the form adds a new one
};

/* ---------------- api ---------------- */
async function api(path) {
  const r = await fetch(path);
  if (!r.ok) {
    let msg = r.statusText;
    try { msg = (await r.json()).error || msg; } catch (e) { /* ignore */ }
    const err = new Error(msg);
    err.status = r.status;          // 429 = "too soon / already running", not a failure
    throw err;
  }
  return r.json();
}

/* A boot race with the service is normal (the plugin starts it as a child): retry a
   few times before giving up, instead of painting an empty dashboard. */
async function withRetry(fn, attempts = 5, delay = 2000) {
  let last;
  for (let i = 0; i < attempts; i += 1) {
    try { return await fn(); } catch (e) {
      last = e;
      if (i < attempts - 1) await new Promise((r) => setTimeout(r, delay));
    }
  }
  throw last;
}
async function postJSON(path, body) {
  const r = await fetch(path, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!r.ok) {
    let msg = r.statusText;
    try { msg = (await r.json()).error || msg; } catch (e) { /* ignore */ }
    const err = new Error(msg);
    err.status = r.status;
    throw err;
  }
  return r.json();
}

/* ---------------- init ---------------- */
function refreshLanguage() {
  applyI18n();
  fillDateSelect(state.dates || []);
  fillFilterSelects();
  // re-set dynamic date/updated texts
  if (state.view) {
    $("tokenDate").textContent = "(" + t("snapDate") + " " + state.selectedDate + ")";
    $("lastUpdated").textContent = t("recorded") + " " +
      (state.view.created_at || "").replace("T", " ");
  }
  renderAll();
  // an open share dialog holds generated text; re-render it in the new language
  if ($("shareModal") && !$("shareModal").classList.contains("hidden")) openShare();
  if (!$("pageSettings").classList.contains("hidden")) renderSettings();
}

/* URL routing: #pageSettings opens the settings page, #pageSettings/secWallets
   also opens that section — so a page or a single settings section is linkable
   and a refresh lands back where the user was. Runs AFTER the remembered
   <details> state, otherwise the restore would close the linked section again. */
function applyHashRoute() {
  const parts = location.hash.replace(/^#/, "").split("/");
  if (["pageSettings", "pagePlan"].indexOf(parts[0]) === -1) return;
  const tab = document.querySelector('.tabs .tab[data-tab="' + parts[0] + '"]');
  if (tab) tab.click();
  const sec = parts[1] ? document.getElementById(parts[1]) : null;
  if (sec) { sec.open = true; sec.scrollIntoView(); }
}

/* Settings sections are native <details>; remember which were left open so the
   page keeps a user's working layout between visits. */
const SECTION_KEY = "pt_sections";
function readSectionState() {
  try { return JSON.parse(localStorage.getItem(SECTION_KEY) || "{}") || {}; }
  catch (e) { return {}; }
}
function restoreSectionState() {
  const saved = readSectionState();
  document.querySelectorAll("details.panel[id]").forEach((d) => {
    if (Object.prototype.hasOwnProperty.call(saved, d.id)) {
      d.open = !!saved[d.id];
    }
    d.addEventListener("toggle", () => {
      const s = readSectionState();
      s[d.id] = d.open;
      try { localStorage.setItem(SECTION_KEY, JSON.stringify(s)); } catch (e) { /* ignore */ }
    });
  });
}

/* The value-proposition line is part of the top bar, not a dismissible
   banner — there is nothing to initialise. Any stale "dismissed" flag from the
   earlier strip implementation is cleared so the line always shows. */
function initHeroStrip() {
  try { localStorage.removeItem("pt_hero_dismissed"); } catch (e) { /* ignore */ }
  const el = $("heroStrip");
  if (el) el.hidden = false;
}

async function init() {
  bindEvents();
  applyI18n();
  // A4: restore the persisted filter choice, but only onto options that exist
  loadFilters();
  if ([...$("filterCategory").options].some((o) => o.value === state.filters.category)) {
    $("filterCategory").value = state.filters.category;
  } else {
    state.filters.category = "all";
  }
  $("hideZero").checked = state.filters.hideZero;
  restoreSectionState();
  applyHashRoute();
  loadBrandLogo();          // warm the share card's mark: the clipboard write must
                            // stay inside the gesture that opened the dialog
  initHeroStrip();
  try {
    // First paint does NOT wait for the trend: /api/history is the heaviest call
    // (it walks every snapshot) and blocking on it left the whole dashboard blank
    // for seconds. The date list comes from /api/snapshots, which is tiny.
    $("lastUpdated").textContent = t("connecting");
    const [cfg, snapDates] = await withRetry(
      () => Promise.all([api("/api/wallets"), api("/api/snapshots")]));
    state.wallets = cfg.wallets;
    state.chains = cfg.chains || {};
    const dates = snapDates.map((d) => d.date);
    state.dates = dates;
    fillDateSelect(dates);
    if (dates.length) {
      state.selectedDate = dates[dates.length - 1];
      $("dateSelect").value = state.selectedDate;
      await loadDate(state.selectedDate);
    } else {
      showEmpty();
    }
    fillFilterSelects();
    renderBlacklist();
    renderStablecoins();
    renderWalletMgmt();
    renderProfiles();   // populate header profile dropdown
    // the trend arrives last, on its own
    loadHistory();
    await loadStatusHint();
  } catch (e) {
    showError(t("loadingFailed") + e.message + " · " + t("bootHint"));
  }
}

// A4: the filter choice is worth keeping across reloads, like theme and language
const FILTER_KEY = "pt_filters";
function saveFilters() {
  try {
    localStorage.setItem(FILTER_KEY, JSON.stringify({
      category: state.filters.category, wallet: state.filters.wallet,
      chain: state.filters.chain, hideZero: state.filters.hideZero,
      label: state.filters.label, symbol: state.filters.symbol,
    }));
  } catch (e) { /* ignore */ }
}
function loadFilters() {
  try {
    const raw = localStorage.getItem(FILTER_KEY);
    if (!raw) return;
    const f = JSON.parse(raw) || {};
    if (typeof f.category === "string") state.filters.category = f.category;
    if (typeof f.wallet === "string") state.filters.wallet = f.wallet;
    if (typeof f.chain === "string") state.filters.chain = f.chain;
    if (typeof f.hideZero === "boolean") state.filters.hideZero = f.hideZero;
    if (typeof f.label === "string") state.filters.label = f.label;
    if (typeof f.symbol === "string") state.filters.symbol = f.symbol;
  } catch (e) { /* ignore */ }
}

function bindEvents() {
  bindLabelPop();
  $("btnRefresh").addEventListener("click", refresh);
  // A6: ask the server to stop between wallets; nothing is written on cancel
  $("btnCancelRefresh").addEventListener("click", async () => {
    const b = $("btnCancelRefresh");
    b.disabled = true;
    b.textContent = t("cancelRequested");
    try { await postJSON("/api/refresh/cancel", {}); } catch (e) { /* surfaced by refresh() */ }
  });
  // S1: keys come back masked; this pulls the real values from this machine only
  $("btnRevealKeys").addEventListener("click", () => {
    state.revealKeys = !state.revealKeys;
    renderSources();
  });
  $("btnTheme").addEventListener("click", () => {
    theme = theme === "light" ? "dark" : "light";
    try { localStorage.setItem("pt_theme", theme); } catch (e) { /* ignore */ }
    document.documentElement.setAttribute("data-theme", theme);
    $("btnTheme").textContent = themeBtnIcon();
  });
  // share dialog: open from the header, close with ✕, Escape or a click outside
  $("btnShare").addEventListener("click", openShare);
  $("shareClose").addEventListener("click", closeShare);
  $("shareDownload").addEventListener("click", shareDownload);
  $("shareCopyText").addEventListener("click", shareCopyText);
  document.querySelectorAll(".js-share-intent").forEach((a) => {
    a.addEventListener("click", shareToSocial);
  });
  $("shareModal").addEventListener("click", (ev) => {
    if (ev.target === $("shareModal")) closeShare();
  });
  /* bmc:start */
  $("btnDonate").addEventListener("click", openDonate);
  $("donateClose").addEventListener("click", closeDonate);
  $("donateModal").addEventListener("click", (ev) => {
    if (ev.target === $("donateModal")) closeDonate();
  });
  /* bmc:end */
  document.addEventListener("keydown", (ev) => {
    if (ev.key !== "Escape") return;
    if (!$("shareModal").classList.contains("hidden")) closeShare();
    if (typeof closeDonate === "function" && !$("donateModal").classList.contains("hidden")) closeDonate();
  });
  $("btnLang").addEventListener("click", () => {
    lang = lang === "zh" ? "en" : "zh";
    try { localStorage.setItem("pt_lang", lang); } catch (e) { /* ignore */ }
    refreshLanguage();
  });
  $("dateSelect").addEventListener("change", (e) => loadDate(e.target.value));
  // global filters
  $("filterCategory").addEventListener("change", (e) => {
    state.filters.category = e.target.value;
    if (state.filters.wallet && !walletInCategory(state.filters.wallet, state.filters.category)) {
      state.filters.wallet = "";
    }
    fillFilterSelects();
    saveFilters();
  });
  $("filterWallet").addEventListener("change", (e) => { state.filters.wallet = e.target.value; saveFilters(); renderAll(); });
  $("filterChain").addEventListener("change", (e) => { state.filters.chain = e.target.value; saveFilters(); renderAll(); });
  // table locals
  $("search").addEventListener("input", (e) => { state.filters.search = e.target.value.trim().toLowerCase(); renderTable(); });
  $("hideZero").addEventListener("change", (e) => { state.filters.hideZero = e.target.checked; saveFilters(); renderTable(); });
  // header carets open a column filter and never trigger the sort
  document.querySelectorAll(".th-filter").forEach((btn) => {
    btn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      const field = btn.dataset.filter;
      const pop = $("colFilterPop");
      if (!pop.classList.contains("hidden") && state.cfpField === field) {
        pop.classList.add("hidden");
        return;
      }
      openColFilter(field, btn);
    });
  });
  $("cfpClear").addEventListener("click", () => pickColFilter(""));
  $("cfpSearch").addEventListener("input", renderColFilterList);
  $("cfpList").addEventListener("click", (ev) => {
    const item = ev.target.closest("[data-cfp-value]");
    if (item) pickColFilter(item.dataset.cfpValue);
  });
  document.addEventListener("click", (ev) => {
    if (!ev.target.closest("#colFilterPop") && !ev.target.closest(".th-filter")) {
      $("colFilterPop").classList.add("hidden");
    }
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") $("colFilterPop").classList.add("hidden");
  });
  document.querySelectorAll("#tokenTable th").forEach((th) => {
    th.addEventListener("click", () => {
      const k = th.dataset.key;
      if (state.sortKey === k) state.sortDir *= -1;
      else { state.sortKey = k; state.sortDir = -1; }
      document.querySelectorAll("#tokenTable th").forEach((x) => x.classList.remove("sorted"));
      th.classList.add("sorted");
      renderTable();
    });
  });
  // tabs. The chosen page lives in the URL fragment so a refresh (or a link to
  // #pageSettings) lands back on the same page instead of resetting to the dashboard.
  document.querySelectorAll(".tabs .tab").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tabs .tab").forEach((x) => x.classList.remove("active"));
      btn.classList.add("active");
      const page = btn.dataset.tab;
      $("pageDashboard").classList.toggle("hidden", page !== "pageDashboard");
      $("pagePlan").classList.toggle("hidden", page !== "pagePlan");
      $("pageSettings").classList.toggle("hidden", page !== "pageSettings");
      $("filterbar").classList.toggle("hidden", page !== "pageDashboard");
      try { history.replaceState(null, "", "#" + page); } catch (e) { /* ignore */ }
      if (page === "pageSettings") renderSettings();
      // the plan re-reads on every visit: a refresh (or the daily schedule) may have
      // moved the tiers, and stale advice is worse than no advice
      if (page === "pagePlan") loadPlan(true);
    });
  });
  // profiles (schedule editing is per-profile — handled in the profileList delegate)
  $("btnPfCreateTpl").addEventListener("click", async () => {
    const name = $("pfNewName").value.trim();
    if (!name) { alert(t("pfNamePh")); return; }
    try {
      await postJSON("/api/profiles", { action: "create", name, from_template: true });
      $("pfNewName").value = "";
      await renderSettings();
    } catch (e) { alert(t("profileCreateFail") + e.message); }
  });
  $("btnPfCopy").addEventListener("click", async () => {
    const name = $("pfNewName").value.trim();
    if (!name) { alert(t("pfNamePh")); return; }
    try {
      await postJSON("/api/profiles", { action: "create", name, copy_from: state.activeProfile });
      $("pfNewName").value = "";
      await renderSettings();
    } catch (e) { alert(t("profileCreateFail") + e.message); }
  });
  $("profileSelect").addEventListener("change", async (e) => {
    const name = e.target.value;
    if (!name || name === state.activeProfile) return;
    try {
      await postJSON("/api/profiles", { action: "switch", name });
      await reloadViewData();     // dashboard now shows the new profile
      await renderSettings();
    } catch (err) { alert(t("profileSwitchFail") + err.message); }
  });
  $("profileList").addEventListener("click", async (ev) => {
    // --- per-profile schedule: toggle its inline editor / save it ---
    const schedToggle = ev.target.closest("button[data-pf-sched]");
    if (schedToggle) {
      const nm = schedToggle.dataset.pfSched;
      const box = document.querySelector('[data-sched-box="' + CSS.escape(nm) + '"]');
      if (!box) return;
      const opening = box.hasAttribute("hidden");
      box.toggleAttribute("hidden", !opening);
      schedToggle.classList.toggle("open", opening);
      if (opening) {
        // always show the profile's CURRENT stored schedule
        try {
          const s = await api("/api/schedule?profile=" + encodeURIComponent(nm));
          const cb = box.querySelector("[data-sched-enabled]");
          const tm = box.querySelector("[data-sched-time]");
          const last = box.querySelector("[data-sched-last]");
          if (cb) cb.checked = !!s.enabled;
          if (tm) tm.value = s.time || "09:00";
          if (last) last.textContent = t("schedLastRun") + (s.last_run_date || t("never"));
        } catch (e) { /* ignore */ }
      }
      return;
    }
    const saveBtn = ev.target.closest("button[data-sched-save]");
    if (saveBtn) {
      const nm = saveBtn.dataset.schedSave;
      const box = document.querySelector('[data-sched-box="' + CSS.escape(nm) + '"]');
      if (!box) return;
      const msg = box.querySelector("[data-sched-msg]");
      try {
        const r = await postJSON("/api/schedule", {
          profile: nm,
          enabled: box.querySelector("[data-sched-enabled]").checked,
          time: box.querySelector("[data-sched-time]").value || "09:00",
        });
        if (msg) msg.textContent = t("schedSaved");
        const last = box.querySelector("[data-sched-last]");
        if (last) last.textContent = t("schedLastRun") + (r.last_run_date || t("never"));
        await renderProfiles();          // refresh the clock tag
        // re-open the editor the user was working in
        const again = document.querySelector('button[data-pf-sched="' + CSS.escape(nm) + '"]');
        const box2 = document.querySelector('[data-sched-box="' + CSS.escape(nm) + '"]');
        if (again && box2) { box2.removeAttribute("hidden"); again.classList.add("open"); }
      } catch (e) { if (msg) msg.textContent = t("saveFailed") + e.message; }
      return;
    }
    // --- profile row actions ---
    const btn = ev.target.closest("button[data-pf-action]");
    if (!btn) return;
    const name = btn.dataset.pfName;
    const act = btn.dataset.pfAction;
    if (act === "rename") {
      const input = prompt(t("renamePrompt") + "\n\n" + name, name);
      if (input == null) return;
      const newName = input.trim();
      if (!newName || newName === name) return;
      try {
        await postJSON("/api/profiles", { action: "rename", name, new_name: newName });
        await reloadViewData();     // the active profile may have been renamed
        await renderSettings();
      } catch (err) { alert(t("profileRenameFail") + err.message); }
      return;
    }
    // default action: delete
    if (!confirm(t("confirmDelProfile"))) return;
    try {
      await postJSON("/api/profiles", { action: "delete", name });
      await renderSettings();
    } catch (err) { alert(t("profileDeleteFail") + err.message); }
  });
  // sources config
  $("btnSaveSources").addEventListener("click", async () => {
    $("sourcesMsg").textContent = t("saving");
    try {
      await postJSON("/api/sources", { config: state.sourcesCfg });
      $("sourcesMsg").textContent = t("savedOk");
      renderSources();
    } catch (e) { $("sourcesMsg").textContent = t("saveFailed") + e.message; }
  });
  // Per-provider "Test" button. renderSources() re-creates those rows on every
  // render, so the handler is delegated on the container rather than bound to
  // each button. Without this, runSourceTest() was never called at all.
  $("sourcesBody").addEventListener("click", (ev) => {
    const tbtn = ev.target.closest("button[data-test-target]");
    if (tbtn && !tbtn.disabled) runSourceTest(tbtn);
  });
  $("btnExportConfig").addEventListener("click", exportConfig);
  $("btnImportConfig").addEventListener("click", () => $("importFile").click());
  $("importFile").addEventListener("change", importConfig);
  // blacklist (settings page)
  $("btnAddLabelRule").addEventListener("click", async () => {
    const sym = $("labelSym").value.trim();
    const tid = $("labelTokenId").value.trim();
    const cat = $("labelName").value;
    const chain = $("labelChain").value.trim();
    if (!sym && !tid) { $("labelRuleMsg").textContent = t("atLeastOne"); return; }
    try {
      await postJSON("/api/labels", { entry: {
        symbol: sym, token_id: tid, chain, category: cat, action: "include" } });
      $("labelSym").value = ""; $("labelTokenId").value = ""; $("labelChain").value = "";
      $("labelRuleMsg").textContent = t("labelRuleSaved");
      renderStablecoins();
      await reloadViewData();
    } catch (e) { $("labelRuleMsg").textContent = t("labelRuleFailed") + e.message; }
  });
    $("btnAddBlacklist").addEventListener("click", async () => {
    const entry = {
      symbol: $("blSymbol").value.trim(),
      token_id: $("blTokenId").value.trim(),
      name: $("blName").value.trim(),
      chain: $("blChain").value.trim(),
      note: "UI",
    };
    if (!entry.symbol && !entry.token_id && !entry.name) { alert(t("atLeastOne")); return; }
    try {
      await postJSON("/api/blacklist", { entry });
      ["blSymbol", "blTokenId", "blName", "blChain"].forEach((id) => { $(id).value = ""; });
      await reloadViewData();
    } catch (e) { alert(t("blAddFail") + e.message); }
  });
  // wallet management (settings page)
  $("btnSaveHealthCfg").addEventListener("click", saveHealthCfg);
  $("btnResetHealthCfg").addEventListener("click", resetHealthCfg);
  $("btnAddWallet").addEventListener("click", async () => {
    const wallet = {
      name: $("wlName").value.trim(),
      type: $("wlType").value,
      address: $("wlAddress").value.trim(),
      storage: $("wlStorage") ? $("wlStorage").value : "hot",
    };
    if (!wallet.name || !wallet.address) { alert(t("walletFields")); return; }
    try {
      await postJSON("/api/wallets", { wallet });
      $("wlName").value = "";
      $("wlAddress").value = "";
      await reloadViewData();
    } catch (e) { alert(t("walletAddFail") + e.message); }
  });
  // per-row blacklist button (event delegation)
  $("tokenBody").addEventListener("click", async (ev) => {
    const btn = ev.target.closest(".bl-btn");
    if (!btn) return;
    if (!confirm(t("confirmBl", btn.dataset.symbol, btn.dataset.name))) return;
    try {
      await postJSON("/api/blacklist", {
        entry: { symbol: btn.dataset.symbol, name: btn.dataset.name,
                 token_id: btn.dataset.tokenId, chain: btn.dataset.chain, note: "UI" },
      });
      await reloadViewData();
    } catch (e) { alert(t("blAddFail") + e.message); }
  });
}

function walletInCategory(name, category) {
  if (category === "all") return true;
  const v = state.view;
  if (v) {
    const w = v.wallets.find((x) => x.wallet === name);
    if (w) return w.type === category;
  }
  const c = state.wallets.find((x) => x.name === name);
  return c ? c.type === category : true;
}

// Per-type block explorers: a list of {url, label, logo} for a wallet's own
// address/history page. logo = file name (with extension) in static/logos/.
//
// Order matters: the explorer we actually fetch data from comes first, the
// rest follow in rough order of popularity for that chain. Chains with fewer
// than 5 credible explorers simply return fewer entries.
const EXPLORERS = {
  evm: [
    { label: "DeBank", logo: "debank.svg", tone: "light", url: (a) => "https://debank.com/profile/" + a + "/history" },
    { label: "Etherscan", logo: "etherscan.svg", url: (a) => "https://etherscan.io/address/" + a },
    { label: "Zerion", logo: "zerion.png", tone: "dark", url: (a) => "https://app.zerion.io/" + a + "/overview" },
    { label: "Blockscout", logo: "blockscout.png", tone: "dark", url: (a) => "https://eth.blockscout.com/address/" + a },
    { label: "Blockchair", logo: "blockchair.png", tone: "dark", url: (a) => "https://blockchair.com/ethereum/address/" + a },
  ],
  btc: [
    { label: "bitaps", logo: "bitaps.svg", tone: "light", url: (a) => "https://bitaps.com/" + a },
    { label: "mempool.space", logo: "mempool.png", tone: "dark", url: (a) => "https://mempool.space/address/" + a },
    { label: "Blockstream", logo: "blockstream.png", tone: "light", url: (a) => "https://blockstream.info/address/" + a },
    { label: "Blockchain.com", logo: "blockchain.png", tone: "dark", url: (a) => "https://www.blockchain.com/explorer/addresses/btc/" + a },
    { label: "Blockchair", logo: "blockchair.png", tone: "dark", url: (a) => "https://blockchair.com/bitcoin/address/" + a },
  ],
  sol: [
    { label: "Jupiter", logo: "jupiter.svg", url: (a) => "https://jup.ag/portfolio/" + a },
    { label: "Solscan", logo: "solscan.png", tone: "light", url: (a) => "https://solscan.io/account/" + a },
    { label: "Solana Explorer", logo: "solanaexp.png", tone: "dark", url: (a) => "https://explorer.solana.com/address/" + a },
    { label: "SolanaFM", logo: "solanafm.png", tone: "light", url: (a) => "https://solana.fm/address/" + a },
    { label: "Birdeye", logo: "birdeye.png", tone: "dark", url: (a) => "https://birdeye.so/solana/owner/" + a },
  ],
  doge: [
    { label: "Dogechain", logo: "doge.svg", tone: "light", url: (a) => "https://dogechain.info/address/" + a },
    { label: "Blockchair", logo: "blockchair.png", tone: "dark", url: (a) => "https://blockchair.com/dogecoin/address/" + a },
    { label: "BlockCypher", logo: "blockcypher.png", tone: "dark", url: (a) => "https://live.blockcypher.com/doge/address/" + a },
  ],
  ada: [
    { label: "Cardanoscan", logo: "cardanoscan.png", tone: "dark", url: (a) => "https://cardanoscan.io/address/" + a },
    { label: "CExplorer", logo: "cexplorer.png", tone: "dark", url: (a) => "https://cexplorer.io/address/" + a },
    { label: "Cardano Explorer", logo: "cardanoexp.png", tone: "light", url: (a) => "https://explorer.cardano.org/address/" + a },
    { label: "AdaStat", logo: "adastat.png", tone: "light", url: (a) => "https://adastat.net/addresses/" + a },
  ],
};

function walletExplorers(type, address, name) {
  const a = (address || "").trim();
  const list = EXPLORERS[type];
  if (list && a) {
    return list.map((e) => ({ url: e.url(encodeURIComponent(a)), logo: e.logo,
                              label: e.label, tone: e.tone || null }));
  }
  if (type === "cex") {
    // CEX accounts have no external explorer page: show the exchange mark only.
    const n = (name || "").toLowerCase();
    if (n.includes("binance")) return [{ url: null, logo: "binance.svg", label: "Binance" }];
    if (n.includes("bybit"))   return [{ url: null, logo: "bybit.svg", label: "Bybit" }];
    if (n.includes("backpack")) return [{ url: null, logo: "backpack.svg", label: "Backpack" }];
    return [{ url: null, logo: "evm.svg", label: "CEX" }];
  }
  return [];
}

function fillDateSelect(dates) {
  const sel = $("dateSelect");
  sel.innerHTML = "";
  // A5: the newest date is called out, so "which day am I looking at" needs no guessing
  const newest = dates.length ? dates[dates.length - 1] : null;
  for (const d of dates) {
    const o = document.createElement("option");
    o.value = d;
    o.textContent = d + " (" + t("snapDate") + ")" + (d === newest ? " · " + t("latest") : "");
    sel.appendChild(o);
  }
}

function chainName(id) {
  if (id === "manual") return t("chainManual");
  return state.chains[id] || id || "—";
}

/**
 * wallet name -> share of the current view's total, as a percentage number.
 * Derived from the same token-summed per-wallet values the pie and its legend
 * use, so the figure printed on a wallet card always equals the legend's.
 */
function walletShares() {
  const v = filteredView({ ignoreWallet: true });
  const total = (v && v.total_usd) || 0;
  const map = {};
  for (const w of (v && v.wallets) || []) {
    map[w.wallet] = total > 0 ? ((w.total_usd || 0) / total) * 100 : 0;
  }
  return map;
}

/* ---------------- filtered views ---------------- */
/**
 * @param opts.ignoreWallet - drop the wallet filter for this call. The wallet
 *   cards need it: they always render every wallet in the category, and while
 *   one wallet is selected the pie collapses to that single wallet, so a share
 *   read off the filtered view would print 100% on every card.
 */
/* The one place that decides which rows a filter leaves. The table, the total, both
   pies and their tooltips all go through it, so a label chosen in the table header
   cannot leave the charts showing the whole portfolio. (The health report is
   deliberately outside this: it is computed globally, see renderHealth.) */
function rowLabel(x) {
  return (state.labels || []).includes(x.cat) ? x.cat : "other";
}

function filteredTokens(opts) {
  const f = state.filters;
  if (!state.view) {
    // before the first view arrives there are no wallet types to filter by; the
    // token-level filters still apply, which keeps the table usable mid-boot
    return (state.tokens || []).filter((x) =>
      (!f.chain || x.chain === f.chain) &&
      (!f.wallet || x.wallet === f.wallet));
  }
  const ignoreWallet = !!(opts && opts.ignoreWallet);
  const walletSet = state.view.wallets.filter((w) =>
    (f.category === "all" || w.type === f.category) &&
    (ignoreWallet || !f.wallet || w.wallet === f.wallet));
  const wnames = new Set(walletSet.map((w) => w.wallet));
  return (state.tokens || []).filter((x) =>
    wnames.has(x.wallet) &&
    (!f.chain || x.chain === f.chain));
}

/* The table's own scope: the dashboard filters plus the two header columns. The
   dashboard deliberately does not take these: "show me the BTC rows" is a question
   about the table, and moving every chart with it made the overview look broken. */
function tableTokens() {
  const f = state.filters;
  return filteredTokens().filter((x) =>
    (!f.label || rowLabel(x) === f.label) &&
    (!f.symbol || x.symbol === f.symbol));
}

function filteredView(opts) {
  if (!state.view) return null;
  const f = state.filters;
  const ignoreWallet = !!(opts && opts.ignoreWallet);
  const walletSet = state.view.wallets.filter((w) =>
    (f.category === "all" || w.type === f.category) &&
    (ignoreWallet || !f.wallet || w.wallet === f.wallet));
  const tokens = filteredTokens(opts);
  const byWallet = {}, byChain = {};
  let total = 0;
  for (const x of tokens) {
    byWallet[x.wallet] = (byWallet[x.wallet] || 0) + x.usd;
    byChain[x.chain] = (byChain[x.chain] || 0) + x.usd;
    total += x.usd;
  }
  const wallets = walletSet.map((w) => ({
    wallet: w.wallet, address: w.address, type: w.type,
    total_usd: byWallet[w.wallet] || 0,
    token_count: tokens.filter((x) => x.wallet === w.wallet).length,
  }));
  return { date: state.view.date, created_at: state.view.created_at,
           total_usd: total, by_chain: byChain, wallets,
           filtered: f.category !== "all" || !!f.wallet || !!f.chain };
}

/** Load the trend series in the background and draw it when it arrives. */
async function loadHistory() {
  try {
    const h = await api("/api/history?days=0");
    state.history = h;
    renderChart();
    try { performance.mark("trend-drawn"); } catch (e) { /* ignore */ }
  } catch (e) { /* the trend is optional: the rest of the dashboard still works */ }
}

function filteredHistory() {
  const h = state.history;
  if (!h) return h;
  const f = state.filters;
  const typeMap = {};
  (state.wallets || []).forEach((w) => { typeMap[w.name] = w.type; });
  if (state.view) state.view.wallets.forEach((w) => { typeMap[w.wallet] = w.type; });
  const names = Object.keys(h.wallets).filter((n) =>
    (f.category === "all" || typeMap[n] === f.category) &&
    (!f.wallet || n === f.wallet));
  const totals = h.dates.map((_, i) =>
    names.reduce((s, n) => s + (h.wallets[n][i] || 0), 0));
  const wallets = {};
  names.forEach((n) => { wallets[n] = h.wallets[n]; });
  const chains = {};
  if (f.chain) {
    if (h.chains[f.chain]) chains[f.chain] = h.chains[f.chain];
  } else {
    Object.keys(h.chains).forEach((c) => { chains[c] = h.chains[c]; });
  }
  return { dates: h.dates, totals, wallets, chains };
}

/* ---------------- load & render ---------------- */
async function loadDate(date) {
  state.selectedDate = date;
  try {
    const [view, tokens] = await Promise.all([
      api("/api/snapshot?date=" + encodeURIComponent(date)),
      api("/api/tokens?date=" + encodeURIComponent(date)),
    ]);
    state.view = view;
    state.tokens = tokens.tokens;
    state.labels = tokens.labels || state.labels;
    state.labelNames = tokens.label_names || state.labelNames || {};
    state.builtinLabels = tokens.builtin_labels || state.builtinLabels || [];
    renderAll();
    $("tokenDate").textContent = "(" + t("snapDate") + " " + date + ")";
    // only the "recorded at" half: the snapshot date is already in the picker and
    // the panel title, so printing it here too was noise
    $("lastUpdated").textContent = t("recorded") + " " +
      (view.created_at || "").replace("T", " ");
    // A5: make it obvious when this view is history rather than the latest run
    const isLatest = !state.dates.length || date === state.dates[state.dates.length - 1];
    $("historyNote").classList.toggle("hidden", isLatest);
  } catch (e) {
    showError(t("loadingFailed") + e.message);
  }
}

/**
 * Names the focused wallet in the title of every panel below the wallet cards.
 * A card click does not scroll the page, so these titles are what tells the
 * reader that the panels underneath are showing one wallet rather than all.
 */
function updateFilterChips() {
  const f = state.filters;
  const wallet = f.wallet ? [f.wallet] : [];
  // the header filters are table-local, so only the table's chip announces them
  const table = wallet.concat([
    f.label ? labelText(f.label) : "",
    f.symbol,
  ].filter(Boolean));
  document.querySelectorAll("[data-filter-chip]").forEach((el) => {
    const parts = el.dataset.chipScope === "table" ? table : wallet;
    el.textContent = parts.length ? "· " + parts.join(" · ") : "";
  });
}

/* ---------- asset health (server-computed: tracker/health.py) ---------- */
// The report is computed from the blacklist-filtered snapshot on the server, so
// the figures here always agree with the dashboard totals. It is deliberately NOT
// filter-aware: hiding the CEX wallets would change the maths and turn a real risk
// figure into a misleading one.
const HEALTH_COLORS = { stable: "#3fb950", btc: "#f7931a", other: "#58a6ff",
                        cold: "#3fb950", hot: "#d29922", cex: "#8b5cf6" };
const HEALTH_ICONS = { stable: "💵", btc: "₿", other: "🪙", cold: "❄️", hot: "🔥", cex: "🏦" };

function healthLevelLabel(level) {
  if (level === "highRisk") return t("healthLevelHighRisk");
  if (level === "warning") return t("healthLevelWarning");
  return t("healthLevelSafe");
}

/** One "icon · name · bar · $value (pct)" row — the shape of cards 1 and 3. */
function healthRow(iconKey, nameKey, balance, percent, total) {
  const pct = total > 0 ? percent : 0;
  return '<div class="h-row">' +
    '<span class="h-ico">' + HEALTH_ICONS[iconKey] + "</span>" +
    '<span class="h-lbl">' + esc(t(nameKey)) + "</span>" +
    '<span class="h-bar"><i style="width:' + Math.max(pct, pct > 0 ? 1.5 : 0).toFixed(1) +
      "%;background:" + HEALTH_COLORS[iconKey] + '"></i></span>' +
    '<span class="h-val">' + esc(fmtUsd(balance)) +
      ' <span class="h-pct">(' + pct.toFixed(1) + "%)</span></span></div>";
}

function healthHead(nameKey, level, figure) {
  return '<div class="health-head"><span class="health-name">' + esc(t(nameKey)) + "</span>" +
    '<span class="health-pill ' + esc(level) + '">' + esc(healthLevelLabel(level)) + "</span></div>" +
    (figure ? '<div class="health-figure">' + esc(figure) + "</div>" : "");
}

/** The concentration card is a 0 → 100 gauge with the two thresholds drawn in. */
function healthGauge(percent, th) {
  const w = th && th.warning, d = th && th.danger;
  const mark = Math.min(Math.max(percent, 0), 100);
  return '<div class="h-gauge">' +
    '<div class="h-gauge-track">' +
      (w != null ? '<span class="h-zone ok" style="width:' + w + '%"></span>' : "") +
      (w != null && d != null
        ? '<span class="h-zone warn" style="left:' + w + "%;width:" + Math.max(d - w, 0) + '%"></span>' : "") +
      (d != null ? '<span class="h-zone risk" style="left:' + d + "%;width:" + Math.max(100 - d, 0) + '%"></span>' : "") +
      '<span class="h-mark" style="left:' + mark + '%"></span>' +
    "</div>" +
    '<div class="h-scale">' +
      "<span>0%</span><span>" + (w != null ? w + "%" : "") + "</span>" +
      "<span>" + (d != null ? d + "%" : "") + "</span><span>100%</span>" +
    "</div></div>";
}

function renderHealth() {
  const grid = $("healthGrid");
  const advice = $("healthAdvice");
  if (!grid || !advice) return;
  const h = state.view && state.view.health;
  if (!h) { grid.innerHTML = ""; advice.innerHTML = '<span class="hint">' + t("healthNoData") + "</span>"; return; }

  const pct = (x) => (x || 0).toFixed(1) + "%";
  const vol = h.volatility, conc = h.concentration, store = h.storage;
  const buckets = vol.buckets, cold = store.storage.cold;

  grid.innerHTML =
    '<div class="health-card" data-level="' + esc(vol.level) + '">' +
      healthHead("healthVolatility", vol.level, "") +
      healthRow("stable", "catStable", buckets.stable.balance, buckets.stable.percent, vol.total) +
      healthRow("btc", "catBtc", buckets.btc.balance, buckets.btc.percent, vol.total) +
      healthRow("other", "catOther", buckets.other.balance, buckets.other.percent, vol.total) +
    "</div>" +
    '<div class="health-card" data-level="' + esc(conc.level) + '">' +
      healthHead("healthConcentration", conc.level, pct(conc.percent)) +
      healthGauge(conc.percent, conc.thresholds) +
      // the only caption kept: which wallet the figure is about
      '<div class="health-sub">' + esc(conc.maxWallet
        ? t("healthConcentrationSub", conc.maxWallet, fmtUsd(conc.maxWalletUsd || 0)) : t("noData")) + "</div>" +
    "</div>" +
    '<div class="health-card" data-level="' + esc(store.securityLevel) + '">' +
      healthHead("healthStorage", store.securityLevel, "") +
      healthRow("cold", "storageCold", cold.balance, cold.percent, store.total) +
      healthRow("hot", "storageHot", store.storage.hot.balance, store.storage.hot.percent, store.total) +
      healthRow("cex", "storageCex", store.storage.cex.balance, store.storage.cex.percent, store.total) +
    "</div>";

  // each suggestion key is an i18n function taking what its sentence needs; the
  // "%" belongs to the sentence, so the number is passed on its own
  const num = (x) => (x || 0).toFixed(1);
  advice.innerHTML = h.suggestions.map((sg) => {
    let body;
    if (sg.key === "healthOk") body = t(sg.key);
    else if (sg.key === "healthConcentrationAdvice") body = t(sg.key, num(sg.pct), sg.wallet);
    else if (sg.key === "healthStorageAdvice" && !(sg.pct > 0.05)) body = t("healthStorageAdviceNone");
    else body = t(sg.key, num(sg.pct));
    return '<div class="health-item ' + esc(sg.level) + '">' +
      '<span class="health-dot"></span><span>' + esc(body) + "</span></div>";
  }).join("");
}

/* ---------- health thresholds (Settings) ---------- */
async function renderHealthCfg() {
  try {
    const d = await api("/api/health");
    state.healthCfg = d;
    const th = d.thresholds;
    $("hcVolWarn").value = th.volatility.warning;
    $("hcVolDanger").value = th.volatility.danger;
    $("hcConWarn").value = th.concentration.warning;
    $("hcConDanger").value = th.concentration.danger;
    $("hcStoSafe").value = th.storage.safe;
    $("hcStoWarn").value = th.storage.warning;
    const fn = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("healthCfgFile").textContent = fn ? "(" + fn + ")" : "";
    $("healthCfgMsg").textContent = "";
  } catch (e) { /* ignore — the section still shows the fields */ }
}

function healthCfgPayload() {
  const num = (id) => Number($(id).value);
  return { volatility: { warning: num("hcVolWarn"), danger: num("hcVolDanger") },
           concentration: { warning: num("hcConWarn"), danger: num("hcConDanger") },
           storage: { safe: num("hcStoSafe"), warning: num("hcStoWarn") } };
}

async function saveHealthCfg() {
  try {
    await postJSON("/api/health", { thresholds: healthCfgPayload() });
    $("healthCfgMsg").textContent = t("healthCfgSaved");
    await reloadViewData();
    await renderHealthCfg();
  } catch (e) { $("healthCfgMsg").textContent = t("healthCfgFailed") + e.message; }
}

async function resetHealthCfg() {
  const d = state.healthCfg || {};
  if (!d.defaults) return;
  try {
    await postJSON("/api/health", { thresholds: d.defaults });
    $("healthCfgMsg").textContent = t("healthCfgReset");
    await reloadViewData();
    await renderHealthCfg();
  } catch (e) { $("healthCfgMsg").textContent = t("healthCfgFailed") + e.message; }
}

/* ---------- share card (hand-drawn PNG, no html2canvas) ---------- */
// 1200x630 is the link-preview / X card ratio. Everything is drawn with the 2D
// context on an offscreen canvas, so there is no library to vendor and no DOM to
// screenshot: the card is deterministic and works in any browser.
// Privacy: the card carries totals, symbols and label names — never an address.
const SHARE_W = 1200, SHARE_H = 630;
const SHARE_THEME = { bg: "#0d1117", panel: "#161b22", border: "#2a3242",
                      text: "#e6edf3", muted: "#8b98a9", accent: "#58a6ff",
                      success: "#3fb950", danger: "#f85149", warning: "#d29922" };
const SHARE_FONT = '-apple-system, "PingFang SC", "Microsoft YaHei", "Segoe UI", sans-serif';

function shareRoundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function shareText(ctx, text, x, y, opts) {
  const o = opts || {};
  ctx.font = (o.weight || 400) + " " + (o.size || 14) + "px " + SHARE_FONT;
  ctx.fillStyle = o.color || SHARE_THEME.text;
  ctx.textAlign = o.align || "left";
  ctx.textBaseline = o.baseline || "alphabetic";
  ctx.fillText(text, x, y);
  return ctx.measureText(text).width;
}

function shareLevelColor(level) {
  return level === "highRisk" ? SHARE_THEME.danger
    : (level === "warning" ? SHARE_THEME.warning : SHARE_THEME.success);
}

/** Everything the card shows, derived from the same view the dashboard renders. */
function shareCardData() {
  const v = filteredView();
  if (!v) return null;
  const byCat = typeTotals();
  const order = state.labels || ["other"];
  const pie = order.map((k, i) => ({ name: labelText(k), value: byCat[k] || 0, color: labelColor(k, i) }))
    .filter((it) => it.value > 0).sort((a, b) => b.value - a.value);
  const pieTotal = pie.reduce((a, it) => a + it.value, 0);
  return {
    total: v.total_usd,
    change: state.view.change_usd,
    changePct: state.view.change_pct,
    prevDate: state.view.prev_date,
    created: state.view.created_at,
    filtered: !!v.filtered,
    pie: pie, pieTotal: pieTotal,
    top: topHoldings(5),
    health: state.view.health || null,
  };
}

/** Largest holdings by SYMBOL (not by row): the same coin in two wallets is one
 *  line on the card. The label colour comes from the row's asset label. */
function topHoldings(limit) {
  const bySymbol = new Map();
  (state.tokens || []).forEach((x) => {
    if (!(x.usd > 0)) return;
    const key = String(x.symbol || "");
    const prev = bySymbol.get(key);
    if (prev) prev.usd += x.usd;
    else bySymbol.set(key, { symbol: key, usd: x.usd, cat: x.cat, chain: x.chain });
  });
  return Array.from(bySymbol.values()).sort((a, b) => b.usd - a.usd).slice(0, limit || 5);
}

/* Brand mark for the share card header. scripts/sync_public.sh rewrites this path
   for the public bundle (which ships its own logo), so the personal mark never
   reaches it. */
const BRAND_LOGO_URL = "/static/logos/logo.svg";

/** Loads the brand mark once; a missing one is not fatal (the header then draws
 *  the name alone), so every failure resolves to null instead of rejecting. */
let _brandLogo;
function loadBrandLogo() {
  if (_brandLogo !== undefined) return Promise.resolve(_brandLogo);
  const probe = (src) => new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = src;
  });
  return (async () => {
    _brandLogo = (await probe(BRAND_LOGO_URL)) ||
                 (await probe("/static/logos/logo.svg")) || null;
    return _brandLogo;
  })();
}

function shareLevelColor(level) {
  return level === "highRisk" ? SHARE_THEME.danger
    : (level === "warning" ? SHARE_THEME.warning : SHARE_THEME.success);
}

/** A segmented bar (stable/btc/other, cold/hot/exchange) inside a health block. */
function shareStackBar(ctx, x, y, w, h, parts) {
  let cx = x;
  parts.forEach((p) => {
    const seg = Math.max(0, Math.min(w - (cx - x), p.pct / 100 * w));
    if (seg > 0) {
      ctx.fillStyle = p.color;
      ctx.fillRect(cx, y, seg, h);
      cx += seg;
    }
  });
  ctx.fillStyle = "rgba(255,255,255,.06)";
  if (cx < x + w) ctx.fillRect(cx, y, x + w - cx, h);
}

/** Concentration gauge: safe / warning / risk zones with a marker on the value. */
function shareGauge(ctx, x, y, w, h, percent, th) {
  const warn = (th && th.warning) || 50, danger = (th && th.danger) || 75;
  const zone = (from, to, color) => { ctx.fillStyle = color; ctx.fillRect(x + w * from / 100, y, w * (to - from) / 100, h); };
  zone(0, warn, "rgba(63,185,80,.75)");
  zone(warn, danger, "rgba(210,153,34,.8)");
  zone(danger, 100, "rgba(248,81,73,.8)");
  const mx = x + w * Math.min(Math.max(percent, 0), 100) / 100;
  ctx.fillStyle = SHARE_THEME.text;
  ctx.fillRect(mx - 1.5, y - 3, 3, h + 6);
}

/** The three health checks, as mini charts under the holdings. */
function drawHealthStrip(ctx, health, y) {
  if (!health) return;
  const cols = [
    { name: t("healthVolatility"), level: health.volatility.level,
      value: t("shareOtherPct", (health.volatility.buckets.other.percent || 0).toFixed(1)),
      draw: (x, w, by, bh) => shareStackBar(ctx, x, by, w, bh, [
        { pct: health.volatility.buckets.stable.percent, color: "#34A853" },
        { pct: health.volatility.buckets.btc.percent, color: "#F7931A" },
        { pct: health.volatility.buckets.other.percent, color: "#4285F4" }]) },
    { name: t("healthConcentration"), level: health.concentration.level,
      value: (health.concentration.percent || 0).toFixed(1) + "%",
      draw: (x, w, by, bh) => shareGauge(ctx, x, by, w, bh, health.concentration.percent,
                                         health.concentration.thresholds) },
    { name: t("healthStorage"), level: health.storage.securityLevel,
      value: t("shareColdPct", (health.storage.storage.cold.percent || 0).toFixed(1)),
      draw: (x, w, by, bh) => shareStackBar(ctx, x, by, w, bh, [
        { pct: health.storage.storage.cold.percent, color: "#34A853" },
        { pct: health.storage.storage.hot.percent, color: "#F0B90B" },
        { pct: health.storage.storage.cex.percent, color: "#8B5CF6" }]) },
  ];
  const colW = (SHARE_W - 112 - 2 * 28) / 3;
  cols.forEach((c, i) => {
    const x = 56 + i * (colW + 28);
    shareText(ctx, c.name, x, y, { size: 13, weight: 600 });
    shareText(ctx, healthLevelLabel(c.level), x + colW, y, { size: 12, weight: 600,
              color: shareLevelColor(c.level), align: "right" });
    c.draw(x, colW, y + 12, 10);
    shareText(ctx, c.value, x, y + 40, { size: 12.5, color: SHARE_THEME.muted });
  });
}

function drawShareCard(ctx, data) {
  const T = SHARE_THEME;
  ctx.clearRect(0, 0, SHARE_W, SHARE_H);
  shareRoundRect(ctx, 0, 0, SHARE_W, SHARE_H, 28);
  ctx.fillStyle = T.bg;
  ctx.fill();
  ctx.strokeStyle = T.border;
  ctx.lineWidth = 2;
  ctx.stroke();

  // header: brand mark + name on the left, snapshot date and build on the right
  let brandX = 56;
  if (_brandLogo) {
    const s = 26;
    ctx.drawImage(_brandLogo, brandX, 50, s, s);
    brandX += s + 10;
  }
  shareText(ctx, t("brand"), brandX, 71, { size: 20, weight: 700 });
  shareText(ctx, t("shareSnapshot") + " " + state.selectedDate, SHARE_W - 56, 66,
            { size: 15, color: T.muted, align: "right" });
  shareText(ctx, APP_VERSION ? t("brand") + " " + APP_VERSION : t("brand"),
            SHARE_W - 56, 88, { size: 12, color: T.muted, align: "right" });

  // left column — the number a share card is about
  shareText(ctx, t("shareTotal"), 56, 140, { size: 14, color: T.muted });
  shareText(ctx, fmtUsdFull(data.total), 56, 196, { size: 52, weight: 700 });
  if (data.filtered) {
    shareText(ctx, t("shareFiltered"), 56, 232, { size: 16, color: T.accent });
  } else if (data.change != null) {
    const up = data.change >= 0;
    shareText(ctx, (up ? "▲ +" : "▼ ") + fmtUsd(Math.abs(data.change)) +
      "  (" + fmtPct(data.changePct || 0) + ")   vs " + data.prevDate, 56, 232,
      { size: 17, weight: 600, color: up ? T.success : T.danger });
  }
  ctx.strokeStyle = T.border;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(56, 272); ctx.lineTo(608, 272); ctx.stroke();

  shareText(ctx, t("shareTop"), 56, 306, { size: 14, color: T.muted });
  data.top.forEach((row, i) => {
    const y = 338 + i * 30;
    const col = labelColor((state.labels || []).includes(row.cat) ? row.cat : "other",
                           (state.labels || []).indexOf(row.cat));
    ctx.beginPath();
    ctx.arc(62, y - 5, 5, 0, Math.PI * 2);
    ctx.fillStyle = col;
    ctx.fill();
    shareText(ctx, String(row.symbol || "").slice(0, 14), 80, y, { size: 17, weight: 600 });
    shareText(ctx, fmtUsd(row.usd), 608, y, { size: 17, weight: 600, align: "right" });
  });

  // right column — asset-type donut with its legend beside it
  const cx = 876, cy = 268, outer = 92, inner = 56;
  let angle = -Math.PI / 2;
  const donutTotal = data.pieTotal || 0;
  if (!donutTotal) {
    ctx.beginPath();
    ctx.arc(cx, cy, (outer + inner) / 2, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(120,140,170,.3)";
    ctx.lineWidth = outer - inner;
    ctx.stroke();
  }
  data.pie.forEach((it) => {
    const sweep = (it.value / donutTotal) * Math.PI * 2;
    ctx.beginPath();
    ctx.arc(cx, cy, outer, angle, angle + sweep);
    ctx.arc(cx, cy, inner, angle + sweep, angle, true);
    ctx.closePath();
    ctx.fillStyle = it.color;
    ctx.fill();
    angle += sweep;
  });
  shareText(ctx, t("typeShareCap"), 966, 196, { size: 14, color: T.muted });
  data.pie.slice(0, 6).forEach((it, i) => {
    const y = 226 + i * 26;
    ctx.beginPath();
    ctx.arc(972, y - 5, 5, 0, Math.PI * 2);
    ctx.fillStyle = it.color;
    ctx.fill();
    shareText(ctx, String(it.name).slice(0, 12), 988, y, { size: 14 });
    shareText(ctx, donutTotal ? ((it.value / donutTotal) * 100).toFixed(1) + "%" : "0%",
              SHARE_W - 56, y, { size: 14, color: T.muted, align: "right" });
  });

  // bottom strip — the same three checks the dashboard reports, as mini charts
  drawHealthStrip(ctx, data.health, 496);
}

/* Public project page: the intent links need a URL to attach, and it is the honest
   thing to share alongside a screenshot of your own numbers. */
const SHARE_REPO = "https://github.com/0xRabit/dsh-crypto-portfolio";

function shareFileName() {
  return "portfolio-" + (state.selectedDate || "snapshot") + ".png";
}

/** The post that goes with the card: one line, at most one number (the total). */
function shareTextFor(data) {
  return t("shareTextTpl", fmtUsdFull(data.total), SHARE_REPO);
}

/* ---------- transient tip (clipboard feedback) ---------- */
let _toastTimer = null;
function toast(msg, ms) {
  const el = $("toast");
  if (!el || el.classList.remove === undefined) return;
  el.textContent = msg;
  el.classList.remove("hidden");
  if (_toastTimer) clearTimeout(_toastTimer);
  _toastTimer = setTimeout(() => el.classList.add("hidden"), ms || 3200);
}

let _shareState = { blob: null, text: "" };

async function openShare() {
  const data = shareCardData();
  if (!data) { alert(t("shareFail")); return; }
  await loadBrandLogo();          // the card draws the brand mark in its header
  const canvas = document.createElement("canvas");
  canvas.width = SHARE_W;
  canvas.height = SHARE_H;
  drawShareCard(canvas.getContext("2d"), data);

  const text = shareTextFor(data);
  _shareState = { blob: null, text: text };
  $("shareImg").src = canvas.toDataURL("image/png");
  $("shareText").value = text;
  $("shareMsg").textContent = "";
  setShareCopyState(null);
  // intents: X and WhatsApp take the text, Facebook and Telegram want a URL too
  const enc = encodeURIComponent;
  $("shareX").href = "https://twitter.com/intent/tweet?text=" + enc(text);
  $("shareWa").href = "https://wa.me/?text=" + enc(text);
  $("shareFb").href = "https://www.facebook.com/sharer/sharer.php?u=" + enc(SHARE_REPO) +
    "&quote=" + enc(text);
  $("shareTg").href = "https://t.me/share/url?url=" + enc(SHARE_REPO) + "&text=" + enc(text);
  // generating the card IS the click that owns the clipboard gesture, so the PNG
  // goes straight to the clipboard: the composer then needs one paste, nothing else
  _shareState.blob = await new Promise((resolve) => {
    if (canvas.toBlob) canvas.toBlob(resolve, "image/png");
    else resolve(null);
  });
  const copied = await copyShareImage();
  setShareCopyState(copied);
  $("shareModal").classList.remove("hidden");
  $("btnShare").setAttribute("aria-expanded", "true");
}

function closeShare() {
  $("shareModal").classList.add("hidden");
  if ($("btnShare").setAttribute) $("btnShare").setAttribute("aria-expanded", "false");
}

function shareDownload() {
  if (!_shareState.blob) { alert(t("shareFail")); return; }
  const url = URL.createObjectURL(_shareState.blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = shareFileName();
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 5000);
}

/** Copy the rendered PNG. True when the clipboard now holds the image. */
async function copyShareImage() {
  try {
    if (!navigator.clipboard || !window.ClipboardItem || !_shareState.blob) return false;
    await navigator.clipboard.write([new ClipboardItem({ "image/png": _shareState.blob })]);
    return true;
  } catch (e) { return false; }
}

/** In-place status next to Download: null = working, true = on the clipboard,
 *  false = the browser refused the write. */
function setShareCopyState(ok) {
  const el = $("shareCopyState");
  if (!el || el.classList.remove === undefined) return;
  el.classList.toggle("ok", ok === true);
  el.classList.toggle("fail", ok === false);
  el.textContent = ok === null ? t("shareCopyWorking") : (ok ? t("shareCopyOk") : t("shareCopyFailShort"));
}

/** A web intent cannot carry an image, so the picture is put on the clipboard
 *  first and the composer then needs a single paste. */
async function shareToSocial(ev) {
  const copying = copyShareImage();
  if (ev) {
    const a = ev.currentTarget;
    if (a && a.href) window.open(a.href, "_blank", "noopener");
    ev.preventDefault();
  }
  const ok = await copying;
  setShareCopyState(ok);
  toast(ok ? t("shareImgPasteTip") : t("shareCopyImgFail"), 5000);
}

/* bmc:start — author / donation dialog */
function openDonate() {
  $("donateModal").classList.remove("hidden");
}
function closeDonate() {
  $("donateModal").classList.add("hidden");
}
/* bmc:end */

async function shareCopyText() {
  try {
    await navigator.clipboard.writeText($("shareText").value);
    toast(t("shareCopied"));
  } catch (e) {
    // clipboard can be blocked (insecure origin, permissions); the textarea is
    // already there, so selecting it is a usable fallback
    $("shareText").select();
    toast(t("shareCopyFail"));
  }
}

function renderAll() {
  // first full render of the dashboard: the mark lets a load be profiled from the
  // outside (the interesting number is this one vs. navigationStart)
  if (!window.__firstPaintMarked) {
    window.__firstPaintMarked = true;
    try { performance.mark("dashboard-first-paint"); } catch (e) { /* ignore */ }
  }
  updateFilterChips();
  renderTypePie();
  renderSummary();
  renderWalletCards();
  renderChainBars();
  renderHealth();
  renderPie();
  renderTable();
  renderChart();
}

function renderSummary() {
  const v = filteredView();
  if (!v) return;
  $("totalUsd").textContent = fmtUsdFull(v.total_usd);
  const ch = $("totalChange");
  if (v.filtered) {
    ch.className = "change";
    ch.textContent = t("filteredNote");
  } else if (state.view.change_usd != null) {
    const up = state.view.change_usd >= 0;
    ch.className = "change " + (up ? "up" : "down");
    ch.textContent = (up ? "▲ +" : "▼ ") + fmtUsd(Math.abs(state.view.change_usd))
      + "  (" + fmtPct(state.view.change_pct || 0) + ")   vs " + state.view.prev_date;
  } else {
    ch.className = "change";
    ch.textContent = "—";
  }
}

function renderWalletCards() {
  const wrap = $("walletCards");
  wrap.innerHTML = "";
  if (!state.view) return;
  const f = state.filters;
  const selected = f.wallet;
  // Show ALL wallets in the current category (not just the selected one), so
  // selecting a wallet grays the others instead of hiding them.
  const list = state.view.wallets
    .filter((w) => (f.category === "all" || w.type === f.category))
    .sort((a, b) => (b.total_usd || 0) - (a.total_usd || 0));
  const failed = list.filter((w) => w.error).length;
  // a wallet can also be *partly* unreadable: spot answers, a futures sub-account
  // rejects the key. Its total is then lower than reality, which the card marks too.
  const partial = list.filter((w) => !w.error && (w.notes || []).length).length;
  $("walletCount").textContent = "(" + list.length + ")" +
    (failed ? " · " + failed + " " + t("failedTag") : "") +
    (partial ? " · " + partial + " " + t("partialTag") : "");
  const shares = walletShares();
  list.forEach((w) => {
    const card = document.createElement("div");
    const isSel = selected === w.wallet;
    const wlogo = typeLogoFile(w.type);
    const plats = walletExplorers(w.type, w.address, w.wallet);
    card.className = "card" + (isSel ? " active" : "") + (selected ? " dimmed" : "") +
      (w.error ? " has-error" : "");
    // A1: the card is a control, so it must be reachable and operable by keyboard
    card.setAttribute("role", "button");
    card.setAttribute("tabindex", "0");
    card.setAttribute("aria-pressed", isSel ? "true" : "false");
    card.setAttribute("aria-label", (isSel ? t("deselectHint") + ": " : "") +
      w.wallet + " " + fmtUsd(w.total_usd) + " " + w.type);
    // The card is a fixed four-row stack:
    //   1 wallet name   2 balance   3 address + copy   4 type badge | explorers
    // The deselect hint used to occupy the footer, but row 4 must hold the badge
    // plus up to five explorer icons; on a narrow card the hint pushed that row
    // past the card width, so it lives in the card tooltip instead.
    if (isSel) card.title = t("deselectHint");
    card.innerHTML =
      // row 1 — name only: with the badge gone the name gets the full card width.
      // It truncates rather than wraps, so the full name is also the tooltip.
      '<div class="w-name"><img class="logo-img" src="/static/logos/' + wlogo + '.svg" alt="">' +
        '<span class="w-name-txt" title="' + esc(w.wallet) + '">' + esc(w.wallet) + "</span>" +
        // cold storage is worth a mark; hot is the default and stays unmarked so
        // the row keeps the width it needs for long wallet names
        (w.storage === "cold" ? '<span class="w-cold" title="' + esc(t("storageMark")) + '">❄</span>' : "") +
        // an asterisk, not a silent $0: the wallet failed to update
        (function () {
          const notes = (w.notes || []).map((n) => (n.part ? n.part + ": " : "") + (n.message || "")).join(" · ");
          if (w.error) {
            return '<span class="w-err-mark hard" title="' + esc(t("fetchFailedHint") + ": " + w.error) + '">!</span>';
          }
          if (notes) {
            return '<span class="w-err-mark soft" title="' + esc(t("partialHint") + ": " + notes) + '">!</span>';
          }
          return "";
        })() +
        "</div>" +
      // row 2 — balance, with this wallet's share of the total right after it
      '<div class="w-usd">' + fmtUsd(w.total_usd) +
        '<span class="w-share">' + (shares[w.wallet] || 0).toFixed(1) + "%</span></div>" +
      // row 3 — address + copy button
      '<div class="w-addr">' + esc(shortAddr(w.address, 10)) +
        ' <button class="w-copy" data-addr="' + esc(w.address) + '" title="' + esc(t("copyAddr")) + '">' +
          '<svg class="copy-icon" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg></button></div>' +
      // row 4 — top-level type badge on the left, block explorers on the right
      '<div class="w-foot">' +
        '<span class="badge ' + esc(w.type) + '">' + (TYPE_LABEL[w.type] || w.type) + "</span>" +
        (plats.length
          ? '<div class="w-plats">' + plats.map((p) => {
              const cls = "w-plat" + (p.tone ? " tone-" + p.tone : "");
              const img = '<img src="/static/logos/' + esc(p.logo) + '" alt="' + esc(p.label) + '" loading="lazy">';
              return p.url
                ? '<a class="' + cls + '" href="' + esc(p.url) + '" target="_blank" rel="noopener" title="' + esc(p.label) + '">' + img + "</a>"
                : '<span class="' + cls + '" title="' + esc(p.label) + '">' + img + "</span>";
            }).join("") + "</div>"
          : "") +
      "</div>";
    // copy-to-clipboard (icon only; no visible text)
    const copyBtn = card.querySelector(".w-copy");
    if (copyBtn) copyBtn.addEventListener("click", async (e) => {
      e.stopPropagation();
      try {
        await navigator.clipboard.writeText(copyBtn.dataset.addr);
        copyBtn.classList.add("done");
        setTimeout(() => copyBtn.classList.remove("done"), 1400);
      } catch (err) { /* ignore */ }
    });
    // explorer icons link out; don't let the click toggle the wallet filter
    card.querySelectorAll("a.w-plat").forEach((el) =>
      el.addEventListener("click", (e) => e.stopPropagation()));
    card.addEventListener("click", () => {
      // toggle: clicking the already-selected wallet restores all
      if (state.filters.wallet === w.wallet) {
        state.filters.wallet = "";
      } else {
        state.filters.wallet = w.wallet;
      }
      $("filterWallet").value = state.filters.wallet;
      fillFilterSelects();
      renderAll();
      // NOTE: deliberately no scrollIntoView here. Jumping the page on every
      // card click disoriented the reader; the panels below announce the active
      // wallet in their own titles instead.
    });
    wrap.appendChild(card);
    // A1: Enter/Space are what a keyboard user expects from a button
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        card.click();
      }
    });
  });
}

function renderChainBars() {
  const wrap = $("chainBars");
  wrap.innerHTML = "";
  const v = filteredView();
  if (!v) return;
  const entries = Object.entries(v.by_chain).sort((a, b) => b[1] - a[1]).filter(([, val]) => val > 0);
  if (!entries.length) { wrap.innerHTML = '<span class="hint">' + t("noData") + "</span>"; return; }
  const total = entries.reduce((s, [, val]) => s + val, 0);
  entries.forEach(([cid, usd], i) => {
    const pct = total ? (usd / total * 100) : 0;
    const row = document.createElement("div");
    row.className = "bar-row";
    row.innerHTML =
      '<div class="bar-label" title="' + esc(chainName(cid)) + '"><img class="logo-img" src="' + chainLogo(cid) + '" alt="">' + esc(chainName(cid)) + "</div>" +
      '<div class="bar-track"><div class="bar-fill" style="width:' + pct.toFixed(1) +
        '%;background:' + PALETTE[i % PALETTE.length] + '"></div></div>' +
      '<div class="bar-val">' + fmtUsd(usd) + " · " + pct.toFixed(1) + "%</div>";
    wrap.appendChild(row);
  });
}

function renderTable() {
  const tbody = $("tokenBody");
  const f = state.filters;
  let rows = tableTokens().filter((x) => {
    if (f.hideZero && (x.usd || 0) === 0) return false;
    if (f.search) {
      const hay = (x.symbol + " " + x.name + " " + x.wallet + " " + x.chain).toLowerCase();
      if (!hay.includes(f.search)) return false;
    }
    return true;
  });
  rows = rows.slice().sort((a, b) => {
    let va = a[state.sortKey], vb = b[state.sortKey];
    if (typeof va === "string") { va = va.toLowerCase(); vb = vb.toLowerCase(); }
    if (va === vb) return 0;
    return (va > vb ? 1 : -1) * state.sortDir;
  });
  // P1: with "Hide USD≈0" off this list can reach ~1.4k rows (~12k DOM nodes) in a
  // single innerHTML. Page it instead: the first slice renders immediately and the
  // rest arrives on demand. The page resets whenever the result set changes, which
  // is detected from a signature of every input that can change it.
  const sig = JSON.stringify([f.category, f.wallet, f.chain, f.search, f.hideZero,
                              f.label, f.symbol,
                              state.selectedDate, state.sortKey, state.sortDir]);
  if (sig !== state.tableSig) {
    state.tableSig = sig;
    state.tableLimit = TABLE_PAGE;
  }
  const shown = rows.slice(0, state.tableLimit);
  syncColFilterMarks();
  $("tokenCount").textContent = t("items", rows.length) +
    (rows.length > shown.length ? " · " + shown.length + "/" + rows.length : "");
  if (!rows.length) {
    tbody.innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:24px">' +
      (state.view ? t("noMatch") : t("noData")) + "</td></tr>";
    return;
  }
  tbody.innerHTML = shown.map((x) =>
    '<tr>' +
    '<td class="sym">' + (x.logo ? '<img src="' + esc(x.logo) + '" loading="lazy" onerror="this.style.visibility=\'hidden\'">' : '<span class="dot"></span>')
      + esc(x.symbol) + "</td>" +
    '<td class="muted">' + esc(x.name || "") + "</td>" +
    '<td><span class="chain-tag"><img class="logo-img" src="' + chainLogo(x.chain) + '" alt="">' + esc(chainName(x.chain)) + "</span></td>" +
    '<td>' + esc(x.wallet) + "</td>" +
    '<td class="num amount">' + fmtAmount(x.amount) + "</td>" +
    '<td class="num">' + fmtUsd(x.price) + "</td>" +
    '<td class="num">' + fmtUsd(x.usd) + "</td>" +
    // one row carries exactly one label, so this is a single-select; picking one
    // writes a rule for this exact token, and the server replaces any previous
    // rule for the same target so the last choice is the one that sticks
    // a chip that opens the shared label picker: pick, create or rename
    '<td class="op stable-col">' +
      (x.manual ? '<span class="bl-tag config" title="' + esc(t("mpBadgeTitle")) + '">' +
        esc(t("mpBadge")) + " " + esc(x.date || "") + "</span>" : "") +
      '<button type="button" class="cat-chip cat-' + esc(x.cat || "other") + '"' +
      ' data-wallet="' + esc(x.wallet) + '" data-symbol="' + esc(x.symbol) + '"' +
      ' data-token-id="' + esc(x.token_id || "") + '" data-chain="' + esc(x.chain) + '"' +
      ' data-cat="' + esc(x.cat || "other") + '">' +
      esc(labelText(x.cat || "other")) + "</button></td>" +
    '<td class="op"><button class="bl-btn" data-wallet="' + esc(x.wallet) + '"' +
      ' data-symbol="' + esc(x.symbol) + '" data-name="' + esc(x.name || "") + '"' +
      ' data-token-id="' + esc(x.token_id || "") + '" data-chain="' + esc(x.chain) + '">' + t("blBtn") + "</button></td>" +
    "</tr>"
  ).join("");
  // The tag toggles an exact-token rule, so a wildcard hit or the price
  // heuristic can be corrected for one asset without editing the built-in list.
  tbody.querySelectorAll(".cat-chip").forEach((b) => b.addEventListener("click", (e) => {
    e.stopPropagation();
    popOpen(b, { token_id: b.dataset.tokenId || "", symbol: b.dataset.symbol,
                     chain: b.dataset.chain, cat: b.dataset.cat });
  }));

  // P1: offer the next page rather than pushing every remaining row into the DOM
  if (rows.length > shown.length) {
    const moreRow = document.createElement("tr");
    moreRow.className = "table-more";
    const cell = document.createElement("td");
    cell.colSpan = 8;
    const more = document.createElement("button");
    more.className = "btn-ghost";
    more.textContent = t("showMore") + " " +
      Math.min(TABLE_PAGE, rows.length - shown.length) + " / " +
      (rows.length - shown.length) + " " + t("remaining");
    more.addEventListener("click", () => {
      state.tableLimit += TABLE_PAGE;
      renderTable();
    });
    cell.appendChild(more);
    moreRow.appendChild(cell);
    tbody.appendChild(moreRow);
  }}

/* ---------------- asset type donut ---------------- */
// Three buckets: stablecoins / bitcoin / other. The server classifies each token
// (tracker/stablecoins.py) and ships a `cat` field, so the client only aggregates.
// Fixed hues for the labels the system detects itself; anything the user invents
// takes the next palette colour, so a custom label still gets its own slice.
const LABEL_COLORS = { stable: "#3fb950", btc: "#f0b95c", eth: "#8b7cf6",
                       sol: "#14f195", hype: "#2dd4bf", other: "#58a6ff" };
const LABEL_PALETTE = ["#f778ba", "#e3b341", "#79c0ff", "#ffa657", "#a5d6ff", "#d2a8ff"];
function labelColor(name, idx) {
  return LABEL_COLORS[name] || LABEL_PALETTE[idx % LABEL_PALETTE.length];
}
/** Display name: translated for the auto labels, verbatim for an invented one. */
function labelText(name) {
  // a user-chosen display name wins; then the translated built-in; then the raw id
  const custom = (state.labelNames || {})[name];
  if (custom) return custom;
  const key = { stable: "catStable", btc: "catBtc", eth: "catEth", sol: "catSol",
                hype: "catHype", other: "catOther" }[name];
  return key ? t(key) : name;
}
function labelIsBuiltin(name) {
  return (state.builtinLabels || []).includes(name);
}

/** USD per asset-type bucket over the same filtered rows the table shows. */
/* The pie is valued in USD because that is the only unit every token shares. The
   tooltip can also say *how many* of the largest holding that type contains — summed
   per symbol across wallets, which is the only quantity that adds up (a type can hold
   several symbols: "stable" is 16 of them, so a single total would be meaningless). */
/* Symbols that are one and the same unit 1:1. A "bitcoin" bucket holds BTC plus its
   wrapped/bridged twins (WBTC, BTCB, UBTC…); adding those units is exactly what the
   owner means by "how much BTC do I have". Yield-bearing wrappers (wstETH, rETH,
   wstHYPE) are deliberately absent — their units are not 1:1. */
const UNIT_FAMILIES = {
  BTC: ["BTC", "WBTC", "BTCB", "UBTC", "TBTC", "CBBTC", "RENBTC", "SBTC", "BTC.B"],
  ETH: ["ETH", "WETH", "STETH", "UETH", "AETHWETH", "AETH"],
  SOL: ["SOL"],
  HYPE: ["HYPE", "HBHYPE"],
};

/** The canonical unit a symbol belongs to ("HYPE (staked)" -> "HYPE"), or null. */
function unitSymbol(sym) {
  const base = String(sym || "").toUpperCase().replace(/\(.*?\)/g, "").trim();
  for (const [canon, aliases] of Object.entries(UNIT_FAMILIES)) {
    if (aliases.includes(base)) return canon;
  }
  return null;
}

function typeQuantities() {
  // group rows by unit family; keep the rows so the sum can ignore spam
  const byCat = {};
  for (const x of filteredTokens()) {
    const cat = rowLabel(x);
    const slot = byCat[cat] || (byCat[cat] = { units: new Map(), symbols: new Set() });
    const sym = x.symbol || "?";
    if ((Number(x.usd) || 0) > 0) slot.symbols.add(sym);
    const key = unitSymbol(sym) || "s:" + sym;
    const group = slot.units.get(key) || { label: unitSymbol(sym) || sym, rows: [] };
    group.rows.push({ symbol: sym, amount: Number(x.amount) || 0, usd: Number(x.usd) || 0 });
    slot.units.set(key, group);
  }
  const out = {};
  for (const cat of Object.keys(byCat)) {
    const groups = [...byCat[cat].units.values()]
      .map((g) => ({ ...g, usd: g.rows.reduce((a, r) => a + r.usd, 0) }))
      .filter((g) => g.usd > 0)
      .sort((a, b) => b.usd - a.usd);
    if (!groups.length) continue;
    const top = groups[0];
    const priced = top.rows.filter((r) => r.amount > 0 && r.usd > 0)
      .sort((a, b) => b.usd - a.usd);
    const ref = priced[0];
    const refPrice = ref ? ref.usd / ref.amount : 0;
    // A spam token can carry an absurd amount at a ~0 price: including it would turn
    // "I hold 0.64 BTC" into 10^58. Only rows priced like the family's own reference
    // (1:1 twins) count.
    const keep = priced.filter((r) => refPrice > 0 &&
      Math.abs((r.usd / r.amount) / refPrice - 1) <= 0.2);
    if (!keep.length) continue;
    const symbols = new Set(keep.map((r) => r.symbol));
    out[cat] = {
      symbol: top.label,
      amount: keep.reduce((a, r) => a + r.amount, 0),
      count: symbols.size,
      others: Math.max(0, byCat[cat].symbols.size - symbols.size),
    };
  }
  return out;
}

function typeTotals() {
  const totals = {};
  for (const label of state.labels || ["other"]) totals[label] = 0;
  for (const x of filteredTokens()) {
    // the server assigns one label per row; anything unknown lands in "other"
    const cat = rowLabel(x);
    totals[cat] = (totals[cat] || 0) + (Number(x.usd) || 0);
  }
  return totals;
}

/** The type pie's slices, including the tooltip's quantity line. */
function typePieItems() {
  const byCat = typeTotals();
  const quantities = typeQuantities();
  const order = state.labels || ["other"];
  return order.map((k, i) => {
    const q = quantities[k];
    return { label: labelText(k), value: byCat[k] || 0, color: labelColor(k, i),
             // how much of that unit this type holds: BTC + its 1:1 twins summed
             extra: q ? fmtAmount(q.amount) + " " + q.symbol +
                        (q.count > 1 ? " · " + t("nSymbols", q.count) : "") +
                        (q.others > 0 ? " · " + t("nMore", q.others) : "") : "" };
  }).filter((it) => it.value > 0);
}

function renderTypePie() {
  // NOTE: do not name this `t` — that shadows the global t() translator used
  // two lines down, and the TypeError takes the whole renderAll() with it.
  const byCat = typeTotals();
  const order = state.labels || ["other"];
  const items = typePieItems();
  const total = order.reduce((a, k) => a + (byCat[k] || 0), 0);
  drawPie($("typePie"), items, total, "typePieTip");
  const pctOf = (k) => (total ? ((byCat[k] || 0) / total) * 100 : 0);
  // only labels that actually carry value appear in the legend, so a user with no
  // HYPE is not shown an empty row
  const pieTotal = items.reduce((a, it) => a + it.value, 0);
  $("typeLegend").innerHTML = items.map((it) =>
    '<div class="type-row">' +
      '<span class="t-dot" style="background:' + it.color + '"></span>' +
      '<span class="lg-name">' + esc(it.label) + "</span>" +
      '<span class="lg-pct">' + (pieTotal ? (it.value / pieTotal * 100).toFixed(1) : "0.0") + "%</span></div>").join("");

  // A2: text alternative for the second canvas
  $("typePie").setAttribute("aria-label", t("typeShareCap") + ": " +
    order.map((k) => labelText(k) + " " + pctOf(k).toFixed(1) + "%").join(", "));
}


/* ---------------- label picker (Notion-style) ----------------
   One popover shared by every row: type to filter, Enter or click to apply, and a
   "Create …" entry appears for any name that does not exist yet. Each row also
   offers rename and delete, so labels are managed where they are used instead of
   only in Settings. */
const labelPop = {
  row: null,        // { token_id, symbol, chain } of the row being edited
  active: 0,        // keyboard highlight
  items: [],        // [{label, create?:bool}]
};

function popOpen(anchorEl, row) {
  labelPop.row = row;
  const pop = $("labelPop");
  pop.classList.remove("hidden");
  const search = $("labelPopSearch");
  search.value = "";
  popRender("");
  // place it under the chip, nudged to stay inside the viewport
  const r = anchorEl.getBoundingClientRect();
  const w = pop.offsetWidth || 230;
  let left = Math.min(r.left + window.scrollX, window.scrollX + document.documentElement.clientWidth - w - 8);
  pop.style.left = Math.max(8, left) + "px";
  pop.style.top = (r.bottom + window.scrollY + 4) + "px";
  search.focus();
}

function popClose() {
  $("labelPop").classList.add("hidden");
  labelPop.row = null;
}

function popRender(filter) {
  const q = (filter || "").trim();
  const lower = q.toLowerCase();
  const labels = state.labels || ["other"];
  const shown = labels.filter((l) => !lower || l.toLowerCase().includes(lower));
  const exact = labels.some((l) => l.toLowerCase() === lower);
  labelPop.items = [];
  if (q && !exact) labelPop.items.push({ label: q, create: true });
  shown.forEach((l) => labelPop.items.push({ label: l }));
  if (labelPop.active >= labelPop.items.length) labelPop.active = 0;

  const current = labelPop.row ? labelPop.row.cat : null;
  $("labelPopList").innerHTML = labelPop.items.map((it, i) => {
    const dot = '<span class="t-dot" style="background:' +
      labelColor(it.label, labels.indexOf(it.label)) + '"></span>';
    // every label can be renamed (a built-in keeps its id and takes a display name),
    // but only a user-created one can be deleted
    const tail = it.create
      ? '<span class="lp-hint">' + esc(t("labelCreate")) + "</span>"
      : '<button class="lp-act" data-act="rename" data-label="' + esc(it.label) + '" title="' +
        esc(t("labelRename")) + '">\u270e</button>' +
        (labelIsBuiltin(it.label) ? ""
          : '<button class="lp-act" data-act="delete" data-label="' + esc(it.label) + '" title="' +
            esc(t("labelDelete")) + '">\u2715</button>');
    return '<div class="lp-row' + (i === labelPop.active ? " hl" : "") +
      (it.label === current ? " on" : "") + (it.create ? " create" : "") +
      '" data-i="' + i + '">' + dot +
      '<span class="lp-name">' + esc(it.create ? it.label : labelText(it.label)) + "</span>" + tail + "</div>";
  }).join("");

  $("labelPopList").querySelectorAll(".lp-row").forEach((row) => {
    row.addEventListener("mousedown", (ev) => {
      if (ev.target.classList.contains("lp-act")) return;   // handled below
      ev.preventDefault();
      popApply(labelPop.items[Number(row.dataset.i)]);
    });
  });
  $("labelPopList").querySelectorAll(".lp-act").forEach((b) => {
    b.addEventListener("mousedown", async (ev) => {
      ev.preventDefault();
      ev.stopPropagation();
      const name = b.dataset.label;
      if (b.dataset.act === "delete") {
        if (!confirm(t("labelDeleteConfirm").replace("%s", name))) return;
        await labelApi("/api/labels/delete", { name });
      } else {
        const to = prompt(t("labelRename"), labelText(name));
        if (to === null) return;
        if (!to.trim()) { showError(t("labelNeedName")); return; }
        await labelApi("/api/labels/rename", { from: name, to: to.trim() });
      }
      await reloadViewData();
      if (labelPop.row) popRender($("labelPopSearch").value);
    });
  });
}

async function labelApi(path, body) {
  try {
    await postJSON(path, body);
  } catch (e) { showError(t("labelRuleFailed") + e.message); }
}

async function popApply(item) {
  if (!item || !labelPop.row) return;
  const row = labelPop.row;
  const exact = row.token_id || "";
  popClose();
  try {
    await postJSON("/api/labels", { entry: {
      category: item.label, action: "include",
      token_id: exact, symbol: exact ? "" : row.symbol, chain: row.chain } });
    await reloadViewData();
  } catch (e) { showError(t("labelRuleFailed") + e.message); }
}

function bindLabelPop() {
  $("labelPopSearch").addEventListener("input", (e) => { labelPop.active = 0; popRender(e.target.value); });
  $("labelPopSearch").addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); popClose(); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); labelPop.active = Math.min(labelPop.active + 1, labelPop.items.length - 1); popRender($("labelPopSearch").value); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); labelPop.active = Math.max(labelPop.active - 1, 0); popRender($("labelPopSearch").value); return; }
    if (e.key === "Enter") { e.preventDefault(); popApply(labelPop.items[labelPop.active]); }
  });
  // clicking anywhere else closes it
  document.addEventListener("mousedown", (e) => {
    if ($("labelPop").classList.contains("hidden")) return;
    if (e.target.closest("#labelPop") || e.target.closest(".cat-chip")) return;
    popClose();
  });
}

/* ---------------- pie chart ---------------- */
// The donut is drawn from the filtered view; the hover tooltip names each
// slice. The clickable legend that used to sit under it was removed: every
// figure it listed (name, value, share) is already on the wallet cards, and
// those cards are the click target for focusing one wallet.
function renderPie() {
  const v = filteredView();
  const items = (v && v.wallets ? v.wallets : [])
    .map((w, i) => ({ label: w.wallet, value: w.total_usd || 0, color: PALETTE[i % PALETTE.length] }))
    .filter((it) => it.value > 0)
    .sort((a, b) => b.value - a.value);
  const total = (v && v.total_usd) || 0;
  drawPie($("walletPie"), items, total, "pieTip");
  // A2: a canvas exposes nothing to assistive tech, so carry the numbers in the label
  const pieTop = items.slice(0, 3)
    .map((it) => it.label + " " + (total ? ((it.value / total) * 100).toFixed(1) : "0.0") + "%")
    .join(", ");
  $("walletPie").setAttribute("aria-label",
    t("assetTitle") + ": " + fmtUsdFull(total) + (pieTop ? " — " + pieTop : ""));
}

function drawPie(canvas, items, total, tipId) {
  const tip = $(tipId || "pieTip");
  const dpr = window.devicePixelRatio || 1;
  const box = canvas.parentElement;
  const size = box.clientWidth || 250;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + "px";
  canvas.style.height = size + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, size, size);

  const cx = size / 2, cy = size / 2;
  const outer = size / 2 - 8;
  const inner = outer * 0.58;
  let hovered = -1;

  function draw(hIdx) {
    ctx.clearRect(0, 0, size, size);
    if (!items.length || total <= 0) {
      ctx.strokeStyle = "rgba(120,140,170,.25)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, inner + (outer - inner) / 2, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = "#8b98a9";
      ctx.font = "600 13px -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(t("noData"), cx, cy);
      return;
    }
    let a = -Math.PI / 2;
    items.forEach((it, i) => {
      const sweep = (it.value / total) * Math.PI * 2;
      const pop = i === hIdx ? 5 : 0;
      ctx.beginPath();
      ctx.arc(cx, cy, outer + pop, a, a + sweep);
      ctx.arc(cx, cy, inner + pop, a + sweep, a, true);
      ctx.closePath();
      ctx.fillStyle = it.color;
      ctx.fill();
      if (i === hIdx) {
        ctx.strokeStyle = "rgba(255,255,255,.85)";
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
      a += sweep;
    });
    ctx.fillStyle = "#e6edf3";
    ctx.font = "700 14px -apple-system, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(fmtUsd(total), cx, cy - 8);
    ctx.fillStyle = "#8b98a9";
    ctx.font = "10.5px -apple-system, sans-serif";
    ctx.fillText(t("totalAssets"), cx, cy + 12);
  }

  function hitTest(mx, my) {
    const dx = mx - cx, dy = my - cy;
    const r = Math.hypot(dx, dy);
    if (r < inner || r > outer) return -1;
    let ang = Math.atan2(dy, dx);
    if (ang < -Math.PI / 2) ang += Math.PI * 2;
    let a = -Math.PI / 2;
    for (let i = 0; i < items.length; i++) {
      const sweep = (items[i].value / total) * Math.PI * 2;
      if (ang >= a && ang < a + sweep) return i;
      a += sweep;
    }
    return items.length - 1;
  }

  draw(-1);
  canvas.onmousemove = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left, my = ev.clientY - rect.top;
    const idx = hitTest(mx, my);
    if (idx !== hovered) { hovered = idx; draw(idx); }
    if (idx >= 0) {
      const it = items[idx];
      const pct = total ? (it.value / total * 100) : 0;
      tip.innerHTML =
        '<div class="t-row"><span><span class="t-dot" style="background:' + it.color + '"></span>' +
        esc(it.label) + "</span><span>" + fmtUsd(it.value) + "</span></div>" +
        '<div class="t-date">' + t("avg") + " " + pct.toFixed(1) + "%</div>" +
        (it.extra ? '<div class="t-date t-qty">' + esc(it.extra) + "</div>" : "");
      tip.classList.remove("hidden");
      const tipW = tip.offsetWidth, tipH = tip.offsetHeight;
      let tx = mx + 14, ty = my - tipH - 10;
      if (tx + tipW > size - 4) tx = mx - tipW - 14;
      if (ty < 4) ty = my + 14;
      tip.style.left = tx + "px";
      tip.style.top = ty + "px";
    } else {
      tip.classList.add("hidden");
    }
  };
  canvas.onmouseleave = () => { hovered = -1; draw(-1); tip.classList.add("hidden"); };
}

/* ---------------- chart ---------------- */
function renderChart() {
  const h = filteredHistory();
  if (!h || !h.dates.length) {
    $("seriesToggle").innerHTML = '<span class="hint">' + t("noHistory") + "</span>";
    return;
  }
  const series = [];
  series.push({ label: t("totalAssets"), color: "#58a6ff", values: h.totals });
  for (const name of Object.keys(h.wallets)) {
    series.push({ label: name, color: PALETTE[(series.length) % PALETTE.length], values: h.wallets[name] });
  }
  state.series = {};
  series.forEach((s) => { state.series[s.label] = true; });

  const wrap = $("seriesToggle");
  wrap.innerHTML = series.map((s, i) =>
    '<label><input type="checkbox" data-i="' + i + '" checked style="accent-color:' + s.color + '">' +
    '<span class="t-dot" style="background:' + s.color + '"></span>' + esc(s.label) + "</label>"
  ).join("");
  wrap.querySelectorAll("input").forEach((cb) => {
    cb.addEventListener("change", (e) => {
      const s = series[Number(e.target.dataset.i)];
      state.series[s.label] = e.target.checked;
      drawLineChart($("trendChart"), h.dates, series, state.series);
    });
  });
  drawLineChart($("trendChart"), h.dates, series, state.series);
  // A2: text alternative for the canvas — range, endpoints and direction
  const first = h.totals[0], last = h.totals[h.totals.length - 1];
  $("trendChart").setAttribute("aria-label",
    t("trendTitle") + ": " + h.dates[0] + " \u2192 " + h.dates[h.dates.length - 1] +
    ", " + fmtUsdFull(first) + " \u2192 " + fmtUsdFull(last) +
    " (" + (last >= first ? "+" : "") + (first ? (((last - first) / first) * 100).toFixed(1) : "0.0") + "%)");
}

function drawLineChart(canvas, labels, series, visible) {
  const wrap = canvas.parentElement;
  const tip = $("chartTip");
  const dpr = window.devicePixelRatio || 1;
  const W = wrap.clientWidth || 600;
  const H = canvas.clientHeight || 320;
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  const ctx = canvas.getContext("2d");
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  ctx.clearRect(0, 0, W, H);

  const pad = { l: 78, r: 18, t: 14, b: 30 };
  const pw = W - pad.l - pad.r;
  const ph = H - pad.t - pad.b;
  const shown = series.filter((s) => visible[s.label] !== false);
  const allVals = shown.flatMap((s) => s.values).filter((v) => v != null && isFinite(v));
  let max = allVals.length ? Math.max(...allVals, 1) : 1;
  max = max * 1.08;
  const nice = niceMax(max);
  max = nice.max;
  const ticks = nice.ticks;

  const X = (i) => pad.l + (labels.length <= 1 ? pw / 2 : (i / (labels.length - 1)) * pw);
  const Y = (v) => pad.t + ph - (v / max) * ph;

  ctx.font = "11px -apple-system, sans-serif";
  ctx.textBaseline = "middle";
  for (const tv of ticks) {
    const y = Y(tv);
    ctx.strokeStyle = "rgba(120,140,170,.14)";
    ctx.beginPath(); ctx.moveTo(pad.l, y); ctx.lineTo(W - pad.r, y); ctx.stroke();
    ctx.fillStyle = "#8b98a9";
    ctx.textAlign = "right";
    ctx.fillText("$" + compactNum(tv), pad.l - 8, y);
  }
  ctx.textAlign = "center";
  ctx.textBaseline = "top";
  const step = Math.max(1, Math.ceil(labels.length / 10));
  labels.forEach((d, i) => {
    if (i % step !== 0 && i !== labels.length - 1) return;
    ctx.fillStyle = "#8b98a9";
    ctx.fillText(d.slice(5), X(i), pad.t + ph + 8);
  });

  shown.forEach((s, si) => {
    ctx.strokeStyle = s.color;
    ctx.lineWidth = si === 0 ? 2.4 : 1.8;
    ctx.lineJoin = "round";
    ctx.beginPath();
    let started = false;
    s.values.forEach((v, i) => {
      if (v == null || !isFinite(v)) { started = false; return; }
      const x = X(i), y = Y(v);
      if (!started) { ctx.moveTo(x, y); started = true; } else ctx.lineTo(x, y);
    });
    ctx.stroke();
    if (si === 0) {
      ctx.lineTo(X(labels.length - 1), pad.t + ph);
      ctx.lineTo(X(0), pad.t + ph);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, pad.t, 0, pad.t + ph);
      g.addColorStop(0, "rgba(88,166,255,.25)");
      g.addColorStop(1, "rgba(88,166,255,0)");
      ctx.fillStyle = g;
      ctx.fill();
    }
  });

  let hovered = null;
  const drawHover = (i) => {
    const mx = (i / (labels.length - 1)) * pw + pad.l;
    ctx.strokeStyle = "rgba(139,152,169,.4)";
    ctx.setLineDash([4, 4]);
    ctx.beginPath(); ctx.moveTo(mx, pad.t); ctx.lineTo(mx, pad.t + ph); ctx.stroke();
    ctx.setLineDash([]);
    shown.forEach((s) => {
      const v = s.values[i];
      if (v == null || !isFinite(v)) return;
      ctx.fillStyle = s.color;
      ctx.beginPath(); ctx.arc(mx, Y(v), 3.6, 0, Math.PI * 2); ctx.fill();
    });
    const rows = shown.map((s) => {
      const v = s.values[i];
      return '<div class="t-row"><span><span class="t-dot" style="background:' + s.color + '"></span>' +
        esc(s.label) + '</span><span>' + (v == null ? "--" : fmtUsd(v)) + "</span></div>";
    }).join("");
    tip.innerHTML = '<div class="t-date">' + esc(labels[i]) + "</div>" + rows;
    tip.classList.remove("hidden");
    const tipW = tip.offsetWidth, tipH = tip.offsetHeight;
    const relX = mx;
    let tipX = relX + 14, tipY = pad.t + 8;
    if (tipX + tipW > W - 4) tipX = relX - tipW - 14;
    if (tipY + tipH > H - 4) tipY = H - tipH - 4;
    tip.style.left = tipX + "px";
    tip.style.top = tipY + "px";
  };
  const clearHover = () => {
    if (hovered === null) return;
    hovered = null;
    tip.classList.add("hidden");
    drawLineChart(canvas, labels, series, visible);
  };
  canvas.onmousemove = (ev) => {
    const rect = canvas.getBoundingClientRect();
    const mx = ev.clientX - rect.left;
    const i = Math.round(((mx - pad.l) / pw) * (labels.length - 1));
    if (i < 0 || i >= labels.length) { clearHover(); return; }
    if (hovered !== i) {
      hovered = i;
      drawLineChart(canvas, labels, series, visible);
      drawHover(i);
    }
  };
  canvas.onmouseleave = clearHover;
}

function compactNum(v) {
  if (v >= 1e6) return (v / 1e6).toFixed(1) + "M";
  if (v >= 1e3) return (v / 1e3).toFixed(1) + "k";
  return String(Math.round(v * 100) / 100);
}
function niceMax(v) {
  const exp = Math.floor(Math.log10(v));
  const base = Math.pow(10, exp);
  const mult = v / base;
  let nice;
  if (mult <= 1) nice = 1; else if (mult <= 2) nice = 2;
  else if (mult <= 2.5) nice = 2.5; else if (mult <= 5) nice = 5;
  else nice = 10;
  const max = nice * base;
  const ticks = [];
  for (let i = 0; i <= 5; i++) ticks.push((max / 5) * i);
  return { max, ticks };
}

/* ---------------- blacklist / wallets / sources ---------------- */
async function renderStablecoins() {
  try {
    const d = await api("/api/labels");
    const fn = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("labelAuto").textContent = t("labelAutoBand") + ": " +
      (d.auto && d.auto.price_band ? d.auto.price_band.join(" – ") : "") + "  ·  " + fn;
    const list = $("labelRuleList");
    list.innerHTML = "";
    const user = d.user || [];
    if (!user.length) {
      list.innerHTML = '<div class="bl-empty">' + t("labelRulesSummary") + "</div>";
    } else {
      user.forEach((e) => {
        const row = document.createElement("div");
        row.className = "bl-item";
        row.innerHTML = '<span class="bl-sym">' + esc(e.symbol || e.token_id || e.name || "") +
          '</span><span class="st-cat st-cat-' + esc(e.category) + '">' +
          esc(t(e.category === "stable" ? "catStable" : e.category === "btc" ? "catBtc" : "catOther")) +
          (e.action === "exclude" ? " ✕" : "") + "</span>" +
          '<span class="bl-meta">' + esc([e.chain, e.name].filter(Boolean).join(" · ")) + "</span>";
        const del = document.createElement("button");
        del.className = "bl-btn";
        del.textContent = "✕ " + t("remove");
        del.addEventListener("click", async () => {
          try {
            await postJSON("/api/labels/remove", { index: e.index });
            $("labelRuleMsg").textContent = t("labelRuleRemoved");
            renderStablecoins();
          } catch (err) { $("labelRuleMsg").textContent = t("labelRuleFailed") + err.message; }
        });
        row.appendChild(del);
        list.appendChild(row);
      });
    }
    const dl = $("labelNameList");
    dl.innerHTML = (d.labels || []).map((l) =>
      '<option value="' + esc(l) + '">' + esc(labelText(l)) + "</option>").join("");
    // every label with its rule count, renameable/deletable where a user label is
    // concerned (a built-in keeps its id and only takes a display name)
    const counts = {};
    user.forEach((e) => { counts[e.category] = (counts[e.category] || 0) + 1; });
    $("labelChips").innerHTML = (d.labels || []).map((l, i) => {
      const builtin = (d.builtin_labels || []).includes(l);
      const acts = '<button class="lp-act" data-act="rename" data-label="' + esc(l) + '">\u270e</button>' +
        (builtin ? "" : '<button class="lp-act" data-act="delete" data-label="' + esc(l) + '">\u2715</button>');
      return '<span class="src-block" style="display:inline-flex;align-items:center;gap:6px;margin:2px 4px 2px 0;padding:3px 8px">' +
        '<span class="t-dot" style="background:' + labelColor(l, i) + '"></span>' +
        '<b style="font-size:12px">' + esc(labelText(l)) + "</b>" +
        '<span class="lp-hint">' + (counts[l] || 0) + "</span>" + acts + "</span>";
    }).join("");
    $("labelChips").querySelectorAll(".lp-act").forEach((b) => {
      b.addEventListener("click", async () => {
        const name = b.dataset.label;
        if (b.dataset.act === "delete") {
          if (!confirm(t("labelDeleteConfirm").replace("%s", labelText(name)))) return;
          await labelApi("/api/labels/delete", { name });
        } else {
          const to = prompt(t("labelRename"), labelText(name));
          if (to === null || !to.trim()) return;
          await labelApi("/api/labels/rename", { from: name, to: to.trim() });
        }
        await reloadViewData();
        await renderStablecoins();
      });
    });
    const bi = $("labelBuiltin");
    bi.innerHTML = (d.builtin || []).map((e) =>
      '<span class="st-chip ' + esc(e.category) + '">' + esc(e.symbol) + "</span>").join("");
  } catch (e) {
    $("labelRuleMsg").textContent = t("labelRuleFailed") + e.message;
  }
}

async function renderBlacklist() {
  try {
    const d = await api("/api/blacklist");
    const fn = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("blacklistFile").textContent = fn ? "(" + fn + ")" : "";
    const list = $("blacklistEntries");
    if (!d.entries.length) {
      list.innerHTML = '<div class="bl-empty">' + t("emptyList") + "</div>";
      return;
    }
    list.innerHTML = d.entries.map((e) => {
      const meta = [
        e.token_id && "contract " + e.token_id,
        e.name && "name " + e.name,
        e.chain && "chain " + e.chain,
        e.note && e.note,
      ].filter(Boolean).join(" · ");
      const right = e.source === "user"
        ? '<button class="bl-del" data-index="' + e.index + '" title="' + t("remove") + '">✕ ' + t("remove") + "</button>"
        : '<span class="bl-tag config">' + t("config") + "</span>";
      return '<div class="bl-item"><span class="bl-sym">' + esc(e.symbol || "?") + "</span>" +
        '<span class="bl-meta">' + esc(meta) + "</span>" + right + "</div>";
    }).join("");
    list.querySelectorAll(".bl-del").forEach((b) => {
      b.addEventListener("click", async () => {
        try {
          await postJSON("/api/blacklist/remove", { index: Number(b.dataset.index) });
          await reloadViewData();
        } catch (e) { alert(t("blRemoveFail") + e.message); }
      });
    });
  } catch (e) { /* ignore */ }
}

async function renderWalletMgmt() {
  try {
    const d = await api("/api/wallets");
    state.wallets = d.wallets;
    const fn = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("walletFile").textContent = fn ? "(" + fn + ")" : "";
    const list = $("walletList");
    if (!d.wallets.length) {
      list.innerHTML = '<div class="bl-empty">' + t("emptyList") + "</div>";
      return;
    }
    list.innerHTML = d.wallets.map((w) => {
      const right = w.source === "user"
        ? '<button class="bl-del" data-index="' + w.index + '" title="' + t("delete") + '">✕ ' + t("delete") + "</button>"
        : '<span class="bl-tag config">' + t("builtin") + "</span>";
      // A CEX account is custody by definition, so it gets a fixed label instead
      // of a selector that the server would ignore anyway.
      const storage = w.type === "cex"
        ? '<span class="bl-tag config" title="' + esc(t("storageTitle")) + '">' + t("storageCex") + "</span>"
        : (w.source === "user"
            ? '<select class="wl-storage" data-index="' + w.index + '" title="' + esc(t("storageTitle")) + '">' +
              ["hot", "cold"].map((k) => '<option value="' + k + '"' +
                ((w.storage || "hot") === k ? " selected" : "") + ">" +
                t(k === "cold" ? "storageCold" : "storageHot") + "</option>").join("") +
              "</select>"
            : "");
      // a wallet that did not update must be impossible to miss here: red badge
      // plus the provider's own message, not just a $0 on the dashboard
      const f = w.fetch || {};
      const alert = f.state === "error"
        ? '<span class="wl-err" title="' + esc(f.error || "") + '">✕ ' + t("fetchFailed") +
          (f.error ? ": " + esc(String(f.error).slice(0, 120)) : "") + "</span>"
        : f.state === "missing"
          ? '<span class="wl-warn">' + t("notInSnapshot") + "</span>"
          : (f.notes && f.notes.length
              ? '<span class="wl-warn">' + esc(f.notes.map((n) => n.part + ": " + n.message).join("; ").slice(0, 120)) + "</span>"
              : "");
      return '<div class="bl-item' + (f.state === "error" ? " bl-item-err" : "") + '">' +
        '<img class="logo-img bl-logo" src="' + typeLogo(w.type) + '" alt="">' +
        '<span class="bl-sym">' + esc(w.name) + "</span>" +
        '<span class="bl-tag ' + esc(w.type) + '">' + (TYPE_LABEL[w.type] || w.type) + "</span>" +
        storage + alert +
        '<span class="bl-meta">' + esc(w.address) + "</span>" + right + "</div>";
    }).join("");
    list.querySelectorAll(".wl-storage").forEach((sel) => {
      sel.addEventListener("change", async () => {
        try {
          await postJSON("/api/wallets/storage", { index: Number(sel.dataset.index),
                                                   storage: sel.value });
          await reloadViewData();
        } catch (e) { alert(t("walletAddFail") + e.message); sel.value = sel.dataset.prev || "hot"; }
      });
    });
    list.querySelectorAll(".bl-del").forEach((b) => {
      b.addEventListener("click", async () => {
        if (!confirm(t("confirmDelWallet"))) return;
        try {
          await postJSON("/api/wallets/remove", { index: Number(b.dataset.index) });
          await reloadViewData();
        } catch (e) { alert(t("walletRemoveFail") + e.message); }
      });
    });
  } catch (e) { /* ignore */ }
}

const SRC_META = {
  debank: { en: "EVM (DeBank)", zh: "EVM（DeBank）" },
  btc: { en: "BTC balances", zh: "BTC 余额" },
  doge: { en: "Dogecoin balances", zh: "狗狗币余额" },
  ada: { en: "Cardano balances", zh: "艾达币余额" },
  prices: { en: "Native coin prices", zh: "原生币价格" },
  solana: { en: "Solana", zh: "Solana" },
  hyperliquid: { en: "Hyperliquid L1", zh: "Hyperliquid L1" },
  cex: { en: "CEX accounts", zh: "CEX 账户" },
  etherscan: { en: "Etherscan (EVM explorer, free = Ethereum)", zh: "Etherscan（EVM 浏览器，免费=以太坊）" },
};

// one icon system across the whole app: the same files the dashboard uses
const SRC_LOGO = {
  debank: "debank", btc: "btc", doge: "doge", ada: "ada", solana: "sol",
  hyperliquid: "hyperliquid", prices: "coingecko", cex: "binance", etherscan: "etherscan",
};

function setByPath(obj, path, value) {
  const parts = path.split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    cur = cur[parts[i]];
    if (cur === undefined) return;
  }
  cur[parts[parts.length - 1]] = value;
}

function testTargetFor(basePath) {
  if (basePath.indexOf("solana.rpc") === 0) return "solana-rpc";
  if (basePath.indexOf("solana.spl_prices") === 0) return "spl-prices";
  return basePath.split(".")[0];
}

/** One "Test" button per source row: it POSTs to /api/sources/test and the result
 *  is printed next to the button, so a wrong key or URL is named where it is typed. */
function testBtnHTML(target, name, url) {
  return '<button type="button" class="btn-test" data-test-target="' + esc(target) + '"' +
    (name ? ' data-test-name="' + esc(name) + '"' : "") +
    (url ? ' data-test-url="' + esc(url) + '"' : "") +
    ">" + t("btnTest") + "</button>" +
    '<span class="src-testmsg"></span>';
}

async function runSourceTest(btn) {
  const slot = btn.parentElement ? btn.parentElement.querySelector(".src-testmsg") : null;
  const set = (cls, text) => {
    if (!slot) return;
    slot.className = "src-testmsg " + cls;
    slot.textContent = text;
  };
  btn.disabled = true;
  set("", t("testing"));
  try {
    const r = await postJSON("/api/sources/test", {
      target: btn.dataset.testTarget,
      name: btn.dataset.testName || null,
      url: btn.dataset.testUrl || null,
    });
    const ms = r.ms != null ? r.ms + " ms" : "";
    if (r.ok) {
      const d = r.detail || {};
      let extra = "";
      if (d.total_usd != null) extra = "$" + Number(d.total_usd).toFixed(2) + " · " + d.assets + " assets";
      else if (d.chains) extra = d.chains + " chains";
      else if (d.height) extra = "height " + d.height;
      else if (d.providers) {
        const okp = d.providers.filter((x) => !x.error).length;
        extra = okp + "/" + d.providers.length + " providers";
        const bad = d.providers.filter((x) => x.error);
        if (bad.length) extra += " · " + bad.map((x) => x.provider + " failed").join(", ");
      }
      else if (d.gecko_says) extra = d.gecko_says;
      else if (d.health) extra = d.health;
      else if (d.pairs != null) extra = d.pairs + " pairs";
      else if (d.value != null) extra = "SOL $" + Number(d.value).toFixed(2);
      set("ok", "✓ " + [ms, extra].filter(Boolean).join(" · "));
      const notes = d.notes || [];
      if (notes.length) set("warn", "✓ " + ms + " · " + notes.map((n) => n.part + ": " + n.message).join("; "));
    } else {
      set("fail", "✗ " + (r.message || t("testFailed")));
    }
  } catch (e) {
    set("fail", "✗ " + e.message);
  } finally {
    btn.disabled = false;
  }
}

function srcProvidersHTML(basePath, providers, keyPh, links) {
  const keyPlaceholder = (p) => (typeof keyPh === "function" ? keyPh(p) : keyPh) || t("srcKeyPh");
  const linkFor = (p) => (links && links[p.name]) || (links && links[p.exchange])
    ? '<a class="src-link" href="' + esc((links[p.name] || links[p.exchange])) + '" target="_blank" rel="noopener noreferrer">' + t("getKey") + " ↗</a>"
    : "";
  // "btc.providers" -> btc, but the Solana rows are probes of their own
  const targetFor = (basePath) => testTargetFor(basePath);
  return '<div class="src-providers">' + providers.map((p, i) => {
    const urlField = p.base_url !== undefined ? "base_url" : "url";
    const urlVal = p.base_url !== undefined ? (p.base_url || "") : (p.url || "");
    return '<div class="src-prov">' +
      '<label class="chk"><input type="checkbox" data-path="' + basePath + "." + i + '.enabled"' +
        (p.enabled !== false ? " checked" : "") + "></label>" +
      '<input data-path="' + basePath + "." + i + '.name" value="' + esc(p.name) + '" class="src-name" readonly>' +
      '<input data-path="' + basePath + "." + i + "." + urlField + '" value="' + esc(urlVal) + '" class="src-url" placeholder="' + t("urlPh") + '">' +
      (p.key !== undefined
        ? '<input data-path="' + basePath + "." + i + '.key" value="' + esc(p.key || "") + '" class="src-key" placeholder="' + esc(keyPlaceholder(p)) + '">'
        : "") +
      (p.paid ? '<span class="paid-badge">' + t("paidBadge") + "</span>" : "") +
      linkFor(p) +
      testBtnHTML(targetFor(basePath, p), p.name, p.url || p.base_url) +
      "</div>";
  }).join("") + "</div>";
}

const SRC_LINKS = {
  "debank-pro": "https://open.debank.com",
  binance: "https://www.binance.com/en/my/settings/api-management",
  bybit: "https://www.bybit.com/app/user/api-management",
  backpack: "https://app.backpack.exchange/settings/api-keys",
  okx: "https://www.okx.com/account/my-api",
  bitget: "https://www.bitget.com/account/newapi",
};

function chainLogo(cid) {
  const map = { manual: "manual",
                btc: "btc", eth: "eth", sol: "sol", hyperliquid: "hyperliquid",
                binance: "binance", bybit: "bybit", backpack: "backpack",
                okx: "okx", bitget: "bitget",
                doge: "doge", ada: "ada" };
  return map[cid] ? '/static/logos/' + map[cid] + '.svg' : '/static/logos/evm.svg';
}
// wallet type -> logo file (evm/cex fall back to the generic evm mark)
function typeLogoFile(type) {
  const map = { btc: "btc", sol: "sol", doge: "doge", ada: "ada" };
  return map[type] || "evm";
}
function typeLogo(type) {
  return '/static/logos/' + typeLogoFile(type) + '.svg';
}

function srcFieldHTML(path, label, value, placeholder) {
  return '<div class="src-field"><span>' + esc(label) + '</span><input data-path="' + path + '" value="' +
    esc(value || "") + '"' + (placeholder ? ' placeholder="' + esc(placeholder) + '"' : "") + "></div>";
}

async function renderSources() {
  try {
    // S1: /api/sources masks secrets by default; reveal only on request
    const d = await api("/api/sources" + (state.revealKeys ? "?reveal=1" : ""));
    state.maskedKeys = !!d.masked;
    $("btnRevealKeys").textContent = t(state.revealKeys ? "btnHideKeys" : "btnShowKeys");
    state.sourcesCfg = JSON.parse(JSON.stringify(d.config));
    state.sourcesLastOk = d.last_ok || {};
    const st = d.status || {};
    const lastOk = st.last_ok || {};
    $("sourcesFile").textContent = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("keysNote").textContent = state.maskedKeys ? t("keysMasked") : "";
    const cfg = state.sourcesCfg;
    const body = $("sourcesBody");
    body.innerHTML = "";

    const fmtTime = (iso) => iso ? String(iso).replace("T", " ").slice(0, 16) : t("never");
    const blockOf = (key, srcKey) => {
      const b = document.createElement("div");
      b.className = "src-block";
      const meta = SRC_META[key] || { en: key, zh: key };
      let lastStr = "";
      const okTime = fmtTime(lastOk[srcKey || key]);
      if (key === "solana") {
        const parts = [];
        const rk = state.sourcesLastOk["solana_rpc"];
        const sk = state.sourcesLastOk["solana_spl"];
        if (rk !== undefined) parts.push("RPC: " + (((cfg.solana.rpc || [])[rk]) || {}).name);
        if (sk !== undefined) parts.push("SPL: " + ((((cfg.solana.spl_prices || {}).providers || [])[sk]) || {}).name);
        if (parts.length) lastStr = "(" + t("avg") + ": " + parts.join(" · ") + ")";
      } else {
        const lk = state.sourcesLastOk[key];
        if (lk !== undefined && cfg[key] && cfg[key].providers) {
          lastStr = "(" + t("avg") + ": " + ((cfg[key].providers[lk]) || {}).name + ")";
        }
      }
      b.innerHTML = '<div class="src-head">' +
        '<img class="logo-img src-logo" src="/static/logos/' + esc(SRC_LOGO[key] || "evm") + '.svg" alt="">' +
        '<label class="chk">' +
        '<input type="checkbox" data-path="' + key + '.enabled"' + (cfg[key].enabled !== false ? " checked" : "") + "> " +
        "<b>" + esc(meta[lang] || meta.en) + "</b></label>" +
        '<span class="hint src-oktime">' + t("lastOk") + ": " + esc(okTime) + "</span>" +
        '<span class="hint src-ok">' + esc(lastStr) + "</span></div>";
      body.appendChild(b);
      return b;
    };

    if (cfg.debank) {
      const b = blockOf("debank");
      b.insertAdjacentHTML("beforeend",
        '<div class="src-sub">' + t("providersHint") + "</div>" +
        srcProvidersHTML("debank.providers", cfg.debank.providers || [], (p) =>
          p.type === "pro" ? "AccessKey (required)" : "free - no key", SRC_LINKS) +
        '<div class="src-prov">' + testBtnHTML("debank-chain-list") + "</div>" +
        srcFieldHTML("debank.chain_list_url", "chain_list_url", cfg.debank.chain_list_url, t("chainListPh")) +
        srcFieldHTML("debank.chains", "chains", cfg.debank.chains || "", t("chainsPh")) +
        '<p class="bl-desc">' + t("debankHint") + "</p>");
    }
    for (const key of ["btc", "doge", "ada", "prices", "hyperliquid"]) {
      if (!cfg[key]) continue;
      const b = blockOf(key);
      b.insertAdjacentHTML("beforeend", srcProvidersHTML(key + ".providers", cfg[key].providers || []));
    }
    if (cfg.solana) {
      const b = blockOf("solana");
      b.insertAdjacentHTML("beforeend",
        '<div class="src-sub">' + t("rpcLabel") + "</div>" +
        srcProvidersHTML("solana.rpc", cfg.solana.rpc || []) +
        '<div class="src-sub">' + t("splPricesLabel") + "</div>" +
        srcProvidersHTML("solana.spl_prices.providers", (cfg.solana.spl_prices || {}).providers || []) +
        '<div class="src-sub">' + t("birdeyeLabel") + "</div>" +
        '<div class="src-prov">' +
        '<label class="chk"><input type="checkbox" data-path="solana.birdeye.enabled"' +
          (cfg.solana.birdeye.enabled ? " checked" : "") + "> " + t("enabled") + "</label>" +
        '<input data-path="solana.birdeye.key" value="' + esc(cfg.solana.birdeye.key || "") + '" class="src-key" placeholder="' + t("srcKeyPh") + '">' +
        '<input data-path="solana.birdeye.url" value="' + esc(cfg.solana.birdeye.url || "") + '" class="src-url">' +
        testBtnHTML("birdeye") +
        "</div>");
    }
    if (cfg.cex) {
      const b = blockOf("cex");
      // always show the supported exchanges (binance / bybit / backpack / okx / bitget);
      // keys default empty.
      // merged rows are written back into the config so name/exchange persist on save.
      const byEx = {};
      (cfg.cex.accounts || []).forEach((a) => { if (a.exchange) byEx[a.exchange] = a; });
      const defaults = [
        { exchange: "binance", name: "binance_read" },
        { exchange: "bybit", name: "bybit_read" },
        { exchange: "backpack", name: "backpack_read" },
        { exchange: "okx", name: "okx_read" },
        { exchange: "bitget", name: "bitget_read" },
      ];
      // OKX and Bitget also require the passphrase that was set with the API key
      const NEEDS_PASSPHRASE = { okx: true, bitget: true };
      const extra = (cfg.cex.accounts || []).filter((a) => !defaults.some((d) => d.exchange === a.exchange));
      const rows = defaults.map((dflt) => byEx[dflt.exchange] ||
        Object.assign({}, dflt, { key: "", secret: "", enabled: true })).concat(extra);
      state.sourcesCfg.cex.accounts = rows;
      cfg.cex.accounts = rows;
      rows.forEach((a, i) => {
        b.insertAdjacentHTML("beforeend",
          '<div class="src-sub src-sub-logo">' +
          '<img class="logo-img" src="' + chainLogo(a.exchange) + '" alt="">' +
          esc(a.name) + " (" + esc(a.exchange) + ")" +
          ' <span class="hint src-oktime">' + t("lastOk") + ": " + esc(fmtTime(lastOk["cex:" + a.exchange])) + "</span></div>" +
          '<div class="src-prov">' +
          '<label class="chk"><input type="checkbox" data-path="cex.accounts.' + i + '.enabled"' +
            (a.enabled !== false ? " checked" : "") + "></label>" +
          '<input data-path="cex.accounts.' + i + '.key" value="' + esc(a.key || "") + '" class="src-key" placeholder="' + t("cexKeyPh") + '">' +
          '<input data-path="cex.accounts.' + i + '.secret" value="' + esc(a.secret || "") + '" class="src-key" placeholder="' + t("cexSecretPh") + '">' +
          testBtnHTML("cex", a.name) +
          (NEEDS_PASSPHRASE[a.exchange]
            ? '<input data-path="cex.accounts.' + i + '.passphrase" value="' + esc(a.passphrase || "") +
              '" class="src-key" placeholder="' + t("cexPassPh") + '">'
            : "") +
          // Binance reads the spot wallet *and* the USD-M futures wallet; a key that
          // is not allowed to see futures (-2015) would tag the wallet as partial for
          // good, so the extra read can be switched off per account
          (a.exchange === "binance"
            ? '<label class="chk" title="' + esc(t("cexFuturesHint")) + '"><input type="checkbox"' +
              ' data-path="cex.accounts.' + i + '.futures"' +
              (a.futures !== false ? " checked" : "") + ">" + t("cexFutures") + "</label>"
            : "") +
          (SRC_LINKS[a.exchange]
            ? '<a class="src-link" href="' + esc(SRC_LINKS[a.exchange]) + '" target="_blank" rel="noopener noreferrer">' + t("getKey") + " ↗</a>"
            : "") +
          "</div>");
      });
      b.insertAdjacentHTML("beforeend", '<p class="bl-desc">' + t("cexDefaultHint") + "</p>");

      // assets with a real quantity but no public quote: a tokenised stock (Binance
      // keeps EQ_<ticker>) prices at $0 without this, and $0 hides the row
      const stated = cfg.asset_prices || {};
      const bp = document.createElement("div");
      bp.innerHTML = '<div class="src-sub">' + t("assetPricesTitle") + "</div>" +
        '<div class="src-prov">' +
          '<input id="apSymbol" class="src-name" placeholder="' + t("apSymbolPh") + '">' +
          '<input id="apPrice" type="text" inputmode="decimal" class="src-name" placeholder="' + t("apPricePh") + '">' +
          '<button type="button" id="btnAddAssetPrice">+ ' + t("apAdd") + "</button>" +
        "</div>" +
        '<div class="bl-list" id="apList">' + (Object.keys(stated).length
          ? Object.keys(stated).sort().map((sym) =>
              '<div class="bl-item"><span class="bl-sym">' + esc(sym) + "</span>" +
              '<span class="bl-tag config">' +
                esc(typeof stated[sym] === "object" ? (stated[sym].source + ":" + stated[sym].symbol)
                                                     : fmtUsd(stated[sym])) + "</span>" +
              '<button class="bl-del" data-ap-del="' + esc(sym) + '">✕ ' + t("delete") + "</button></div>").join("")
          : '<div class="bl-empty">' + t("apEmpty") + "</div>") + "</div>" +
        '<p class="bl-desc">' + t("assetPricesHint") + "</p>";
      b.appendChild(bp);
    }

    if (cfg.etherscan) {
      const b = blockOf("etherscan");
      // NOTE: do not name this `esc` — that would shadow the global esc() helper.
      const escTime = lastOk["etherscan"] ? fmtTime(lastOk["etherscan"]) : t("never");
      const readout = (lastOk && st.etherscan_native) ? st.etherscan_native : null;
      let detailHTML = "";
      if (readout) {
        detailHTML = Object.keys(readout).map((wname) => {
          const tot = readout[wname].reduce((s, r) => s + (r.usd || 0), 0);
          return '<div class="src-sub">' + esc(wname) + " · " + fmtUsd(tot) +
            '<span class="src-oktime"> ' + readout[wname].map((r) => esc(r.symbol) + " " + fmtAmount(r.amount)).join(" · ") + "</span></div>";
        }).join("");
      }
      b.insertAdjacentHTML("beforeend",
        '<div class="src-prov">' + testBtnHTML("etherscan") + "</div>" +
        srcFieldHTML("etherscan.api_key", "API Key", cfg.etherscan.api_key, "Etherscan V2 API key") +
        srcFieldHTML("etherscan.chains", "chains", cfg.etherscan.chains || "eth", t("chainsPh")) +
        (detailHTML || '<p class="bl-desc">' + t("lastOk") + ": " + esc(escTime) + "</p>"));
    }

    const addPrice = async () => {
      const sym = ($("apSymbol").value || "").trim();
      const price = $("apPrice").value;
      if (!sym || !price) { $("sourcesMsg").textContent = t("apNeedsBoth"); return; }
      try {
        await postJSON("/api/asset-prices", { symbol: sym, price });
        $("sourcesMsg").textContent = t("saved");
        await renderSources();
      } catch (e) { $("sourcesMsg").textContent = t("saveFailed") + e.message + staleHint(e); }
    };
    if ($("btnAddAssetPrice")) $("btnAddAssetPrice").addEventListener("click", addPrice);
    (document.querySelectorAll("[data-ap-del]") || []).forEach((btn) => {
      btn.addEventListener("click", async () => {
        try {
          await postJSON("/api/asset-prices/remove", { symbol: btn.dataset.apDel });
          $("sourcesMsg").textContent = t("saved");
          await renderSources();
        } catch (e) { $("sourcesMsg").textContent = t("saveFailed") + e.message; }
      });
    });

    body.querySelectorAll("[data-path]").forEach((el) => {
      const path = el.dataset.path;
      el.addEventListener(el.type === "checkbox" ? "change" : "input", () => {
        setByPath(state.sourcesCfg, path, el.type === "checkbox" ? el.checked : el.value);
      });
    });
  } catch (e) {
    $("sourcesMsg").textContent = t("loadingFailed") + e.message;
  }
}

/* ---------------- profiles & settings page ---------------- */
async function renderProfiles() {
  try {
    const d = await api("/api/profiles");
    state.activeProfile = d.active;
    // dropdown
    const sel = $("profileSelect");
    sel.innerHTML = d.profiles.map((p) =>
      '<option value="' + esc(p.name) + '"' + (p.is_active ? " selected" : "") + ">" +
      esc(p.name) + (p.is_default ? " (default)" : "") + "</option>").join("");
    // management list (switch is via dropdown). Each profile owns its own
    // schedule, so the clock tag expands an editor for THAT profile.
    const list = $("profileList");
    list.innerHTML = d.profiles.map((p) => {
      const nm = esc(p.name);
      const actions = [];
      if (!p.is_default) {
        // rename any profile that is not the public template
        actions.push('<button class="bl-edit" data-pf-action="rename" data-pf-name="' + nm +
          '" title="' + esc(t("renameProfile")) + '">✎ ' + t("renameProfile") + "</button>");
      }
      if (!p.is_active && !p.is_default) {
        actions.push('<button class="bl-del" data-pf-action="delete" data-pf-name="' + nm +
          '">✕ ' + t("deleteProfile") + "</button>");
      }
      const right = (p.is_active ? '<span class="bl-tag user">' + t("activeProfile") + "</span>" : "") +
        (actions.length ? '<span class="pf-actions">' + actions.join("") + "</span>" : "");
      const sc = p.schedule || {};
      const schedTag = '<button class="pf-sched' + (sc.enabled ? " on" : "") +
        '" data-pf-sched="' + nm + '" title="' + esc(t("schedTitle")) + '">' +
        (sc.enabled ? "⏰ " + esc(sc.time || "") : esc(t("schedOff"))) + "</button>";
      const row = '<div class="bl-item"><span class="bl-sym">' + nm + "</span>" +
        (p.is_default ? '<span class="bl-tag config">' + t("config") + "</span>" : "") +
        (p.has_db ? '<span class="hint">db</span>' : "") + schedTag + right + "</div>";
      // inline editor, hidden until the clock tag is clicked
      const editor = '<div class="pf-sched-box" data-sched-box="' + nm + '" hidden>' +
        '<label class="chk"><input type="checkbox" data-sched-enabled' + (sc.enabled ? " checked" : "") +
          "> " + t("schedEnable") + "</label>" +
        '<input type="time" data-sched-time value="' + esc(sc.time || "09:00") + '">' +
        '<button class="btn-ghost" data-sched-save="' + nm + '">' + t("btnSaveSched") + "</button>" +
        '<span class="hint" data-sched-msg></span>' +
        '<span class="hint" data-sched-last>' + esc(t("schedLastRun")) +
          esc(sc.last_run_date || t("never")) + "</span>" +
        "</div>";
      return row + editor;
    }).join("") || '<div class="bl-empty">' + t("emptyList") + "</div>";
  } catch (e) { /* ignore */ }
}

async function renderSettings() {
  await renderProfiles();   // also renders each profile's own schedule editor
  await renderWalletMgmt();
  await renderSources();
  await renderBlacklist();
  await renderStablecoins();
  await renderHealthCfg();
  await renderManual();
}

/* ---------------- config export / import ---------------- */
async function exportConfig() {
  try {
    const d = await api("/api/config/export");
    const blob = new Blob([JSON.stringify(d, null, 2)], { type: "application/json" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "portfolio-config-" + (d.exported_at || Date.now()).slice(0, 10) + ".json";
    document.body.appendChild(a);
    a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    $("sourcesMsg").textContent = t("exportDone");
  } catch (e) {
    $("sourcesMsg").textContent = t("exportFailed") + e.message;
  }
}

async function importConfig(ev) {
  const file = ev.target.files && ev.target.files[0];
  ev.target.value = "";
  if (!file) return;
  try {
    const cfg = JSON.parse(await file.text());
    if (!cfg || typeof cfg !== "object" || !("sources" in cfg || "wallets" in cfg || "blacklist" in cfg)) {
      throw new Error("not a portfolio-config export file");
    }
    await postJSON("/api/config/import", { config: cfg });
    $("sourcesMsg").textContent = t("importDone");
    await reloadViewData();
  } catch (e) {
    $("sourcesMsg").textContent = t("importFailed") + e.message;
  }
}

/* ---------------- reload & refresh ---------------- */
async function reloadViewData() {
  try {
    const p = await api("/api/profiles");
    state.activeProfile = p.active;
    const sel = $("profileSelect");
    if (sel.options.length) sel.value = p.active;
  } catch (e) { /* ignore */ }
  const dates = (await api("/api/snapshots")).map((d) => d.date);
  state.dates = dates;
  fillDateSelect(dates);
  if (dates.length) {
    const keep = state.selectedDate && dates.includes(state.selectedDate);
    state.selectedDate = keep ? state.selectedDate : dates[dates.length - 1];
    $("dateSelect").value = state.selectedDate;
    await loadDate(state.selectedDate);
  } else {
    showEmpty();
  }
  await loadHistory();
  await renderBlacklist();
  await renderStablecoins();
  await renderWalletMgmt();
}

function fillFilterSelects() {
  const ws = $("filterWallet"), cs = $("filterChain");
  // wallet options: from current view wallets filtered by category + config wallets
  const names = new Set();
  if (state.view) {
    state.view.wallets.forEach((w) => {
      if (state.filters.category === "all" || w.type === state.filters.category) names.add(w.wallet);
    });
  }
  (state.wallets || []).forEach((w) => {
    if (state.filters.category === "all" || w.type === state.filters.category) names.add(w.name);
  });
  ws.innerHTML = '<option value="">' + t("fbWalletAll") + "</option>";
  [...names].sort().forEach((n) => {
    const o = document.createElement("option"); o.value = n; o.textContent = n; ws.appendChild(o);
  });
  if (state.filters.wallet && !names.has(state.filters.wallet)) state.filters.wallet = "";
  ws.value = state.filters.wallet;

  const v = filteredView();
  const chains = v ? v.by_chain : {};
  cs.innerHTML = '<option value="">' + t("fbChainAll") + "</option>";
  Object.keys(chains).sort((a, b) => chains[b] - chains[a]).forEach((c) => {
    const o = document.createElement("option"); o.value = c; o.textContent = chainName(c); cs.appendChild(o);
  });
  if (state.filters.chain && !(state.filters.chain in chains)) state.filters.chain = "";
  cs.value = state.filters.chain;
}

async function refresh() {
  const btn = $("btnRefresh");
  btn.disabled = true;
  const prog = $("progress");
  prog.classList.remove("hidden");
  $("progressFill").style.width = "2%";
  $("progressMsg").textContent = t("refreshStart");
  const cancelBtn = $("btnCancelRefresh");
  cancelBtn.disabled = false;
  cancelBtn.textContent = t("btnCancel");
  const timer = setInterval(async () => {
    try {
      const st = await api("/api/status");
      const pct = st.total ? Math.round((st.done / st.total) * 100) : 3;
      $("progressFill").style.width = Math.min(96, pct) + "%";
      $("progressMsg").textContent = st.running ? st.msg : t("refreshing");
    } catch (e) { /* ignore */ }
  }, 1500);
  try {
    // POST, not GET: a GET with side effects is reachable from a bare <img> tag,
    // and the server refuses cross-site writes on the POST path (see _write_guard).
    const res = await postJSON("/api/refresh", {});
    if (res && res.cancelled) {
      // nothing was written; the snapshot is only saved once the fetch completes
      $("progressMsg").textContent = t("cancelled");
      return;
    }
    $("progressFill").style.width = "100%";
    $("progressMsg").textContent = t("doneUpdating");
    // render the fresh snapshot first, then let the trend catch up
    const dates = await api("/api/snapshots");
    state.dates = dates.map((d) => d.date);
    fillDateSelect(state.dates);
    state.selectedDate = dates[dates.length - 1].date;
    $("dateSelect").value = state.selectedDate;
    await loadDate(state.selectedDate);
    loadHistory();
  } catch (e) {
    if (e.status === 429) {
      // the server refused *this* run (one just finished / one is running); the data
      // on screen is intact, so this is a warning rather than a failure
      $("progressMsg").textContent = t("refreshLater") + " " + e.message;
      $("progressFill").style.width = "0%";
    } else {
      $("progressMsg").textContent = t("refreshFailed") + e.message;
    }
    setTimeout(() => prog.classList.add("hidden"), 4000);
    loadStatusHint();
  } finally {
    clearInterval(timer);
    setTimeout(() => { prog.classList.add("hidden"); }, 1200);
    btn.disabled = false;
  }
}

/* The server remembers the last refresh failure (see _refresh_state in server.py), so
   the reason survives a page reload instead of vanishing with the progress panel. */
function renderRefreshWarn(st) {
  const el = $("refreshWarn");
  if (!el) return;
  if (st && st.last_error) {
    el.textContent = t("refreshWarn") + " " + (st.last_error_at || "") + " — " +
      st.last_error + "  (" + t("refreshLogHint") + ")";
    el.classList.remove("hidden");
  } else {
    el.textContent = "";
    el.classList.add("hidden");
  }
}

async function loadStatusHint() {
  try { renderRefreshWarn(await api("/api/status")); } catch (e) { /* ignore */ }
}


/* ==================== per-column filters (header carets) ==================== */
/* The search box narrows everything at once; these narrow one column. The counts are
   computed with the *other* filters applied, so they answer "what would I get if I
   picked this?" instead of the size of the whole portfolio. */
const COL_FILTERS = {
  symbol: { field: "symbol", title: "thSymbol", value: (x) => x.symbol },
  chain: { field: "chain", title: "thChain", value: (x) => x.chain },
  wallet: { field: "wallet", title: "thWallet", value: (x) => x.wallet },
  label: { field: "label", title: "thLabel", value: (x) => x.cat || "other" },
};

function colFilterRows(field) {
  const f = state.filters;
  return (state.tokens || []).filter((x) => {
    if (f.hideZero && (x.usd || 0) === 0) return false;
    if (f.category !== "all" && !walletInCategory(x.wallet, f.category)) return false;
    if (field !== "wallet" && f.wallet && x.wallet !== f.wallet) return false;
    if (field !== "chain" && f.chain && x.chain !== f.chain) return false;
    if (field !== "label" && f.label && (x.cat || "other") !== f.label) return false;
    if (field !== "symbol" && f.symbol && x.symbol !== f.symbol) return false;
    if (f.search) {
      const hay = (x.symbol + " " + x.name + " " + x.wallet + " " + x.chain).toLowerCase();
      if (!hay.includes(f.search)) return false;
    }
    return true;
  });
}

function colFilterValues(field) {
  const counts = new Map();
  colFilterRows(field).forEach((x) => {
    const v = COL_FILTERS[field].value(x);
    if (v) counts.set(v, (counts.get(v) || 0) + 1);
  });
  return [...counts.entries()].sort((a, b) => b[1] - a[1]);
}

function colFilterLabel(field, value) {
  if (field === "label") return labelText(value);
  if (field === "chain") return chainName(value);
  return value;
}

function renderColFilterList() {
  const field = state.cfpField;
  if (!field) return;
  const cur = state.filters[field] || "";
  const q = ($("cfpSearch").value || "").trim().toLowerCase();
  const items = colFilterValues(field).filter(([v]) =>
    !q || String(v).toLowerCase().includes(q) || colFilterLabel(field, v).toLowerCase().includes(q));
  $("cfpList").innerHTML = items.length
    ? items.map(([v, n]) => {
        const dot = field === "label"
          ? '<span class="cfp-dot" style="background:' + labelColor(v, 0) + '"></span>' : "";
        return '<button type="button" class="cfp-item' + (v === cur ? " on" : "") +
          '" data-cfp-value="' + esc(v) + '">' + dot +
          '<span class="cfp-name">' + esc(colFilterLabel(field, v)) + "</span>" +
          '<span class="cfp-count">' + n + "</span></button>";
      }).join("")
    : '<div class="bl-empty">' + t("cfpNone") + "</div>";
}

function openColFilter(field, anchor) {
  state.cfpField = field;
  $("cfpTitle").textContent = t(COL_FILTERS[field].title);
  $("cfpSearch").value = "";
  const pop = $("colFilterPop");
  pop.classList.remove("hidden");
  const r = anchor.getBoundingClientRect();
  const width = 280;
  pop.style.width = width + "px";
  // fixed, not absolute: no ancestor of the table is guaranteed to be positioned
  pop.style.left = Math.max(8, Math.min(r.left - 40,
                                       document.documentElement.clientWidth - width - 8)) + "px";
  pop.style.top = (r.bottom + 4) + "px";
  renderColFilterList();
  $("cfpSearch").focus();
}

function pickColFilter(value) {
  const field = state.cfpField;
  if (!field) return;
  state.filters[field] = value;
  saveFilters();
  $("colFilterPop").classList.add("hidden");
  renderAll();
}

/* a caret with an active filter stays lit, so the state is visible when the popup
   is closed */
function syncColFilterMarks() {
  document.querySelectorAll(".th-filter").forEach((b) => {
    const active = !!(state.filters[b.dataset.filter] || "");
    b.classList.toggle("on", active);
    b.title = active ? t("cfpActive") : t("cfpFilter");
  });
}

function showEmpty() {
  $("totalUsd").textContent = "--";
  $("walletCards").innerHTML = '<div class="hint">' + t("emptyWallets") + "</div>";
  $("tokenBody").innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--muted);padding:24px">' +
    t("noSnapshot") + "</td></tr>";
  $("tokenDate").textContent = "";
  renderPie();
}
function showError(msg) {
  $("totalUsd").textContent = "!";
  $("tokenBody").innerHTML = '<tr><td colspan="8" style="text-align:center;color:var(--red);padding:24px">' + esc(msg) + "</td></tr>";
}

window.addEventListener("resize", () => { if (state.history) renderChart(); });
// A rejection here used to leave a silently blank dashboard; record it so the page
// (and anyone debugging it) can see what went wrong instead of guessing.
init().catch((e) => {
  console.error("init failed:", e);
  document.body.dataset.initError = (e && e.message) || String(e);
});

/* ============================ Plan tab ============================ */
/* The rules themselves live in tracker/plan.py — this section only turns their
   keys and numbers into sentences, in both languages, and draws them. Keeping the
   numbers on the Python side means the tab, the tests and any future CLI agree. */

const PLAN_PCT = new Set(["pct", "core_pct", "step_pct", "keep", "deviation", "share",
                          "max_share", "trim_to", "drawdown", "progress"]);
const PLAN_MONEY = new Set(["btc", "eth", "btc_line", "eth_line", "btc_low", "btc_high",
                            "btc_min", "amount", "usd", "threshold", "remaining", "ammo",
                            "total", "hys", "left", "planned", "used", "spent", "cap",
                            "weekly", "room", "emergency", "line", "price"]);
const PLAN_RANGE_PCT = new Set(["lock", "core_pct", "target", "band"]);
const PLAN_RANGE = new Set(["weeks"]);

function planFmt(key, v) {
  if (v === null || v === undefined || v === "") return "—";
  if (Array.isArray(v)) {
    if (v.every((x) => typeof x === "string")) return v.join(lang === "zh" ? "、" : " · ");
    const pct = PLAN_RANGE_PCT.has(key);
    return v.map((x) => (pct ? (Number(x) * 100).toFixed(0) + "%" : fmtAmount(x))).join("–");
  }
  if (typeof v === "number") {
    if (PLAN_PCT.has(key)) return (v * 100).toFixed(1) + "%";
    if (PLAN_MONEY.has(key)) return fmtUsd(v);
    return fmtAmount(v);
  }
  return String(v);
}

function planText(tpl, params) {
  if (!tpl) return "";
  return tpl.replace(/\{(\w+)\}/g, (m, k) => (k in (params || {}) ? planFmt(k, params[k]) : m));
}

/* Every advice and rule sentence, keyed exactly like tracker/plan.py emits it. */
const PLAN_TEXT = {
  en: {
    advStageTakeProfit: { t: "Stage: potential bull market — take-profit window", d: "BTC above the accumulation ceiling stops new buys. Sell in batches (HYPE/SOL first, then BTC/stablecoins) and park the proceeds as the next cycle's ammo." },
    advStageHalving: { t: "Stage: accumulation wrap-up / halving year", d: "Finish the remaining ammo by price tier, keep staking, and do not chase price around the halving." },
    advStageRebuild: { t: "Stage: rebuild ammo / second accumulation", d: "After a drawdown, re-accumulate with rebuilt ammo according to the price tiers." },
    advWeekly: { t: "This week: invest {total}", d: "BTC {btc} · ETH {eth} · HYPE+SOL {hys} — tiers BTC {tier_btc} / ETH {tier_eth}." },
    advSource: { t: "Fund it from {source}", d: "{left} left of {planned} planned ({used} already used)." },
    advNoAmmo: { t: "The ammo pool is empty", d: "No new money this week — the rules say hold and keep staking." },
    advQuarterCap: { t: "This would exceed the quarterly cap", d: "{spent} of {cap} already invested this quarter; a full week of {weekly} does not fit — at most {room} left." },
    advQuarterRoom: { t: "Quarterly budget is comfortable", d: "{spent} of {cap} used, {remaining} left." },
    advRunway: { t: "At this pace the pool lasts {weeks} weeks", d: "About {months} months at tier {tier}." },
    advStopBuying: { t: "Stop buying — BTC is in tier T1", d: "BTC {btc} is above {line}. Wait, and watch for take-profit signals." },
    advT4Rush: { t: "Absolute floor: deploy within {weeks} weeks", d: "BTC {btc} is below the floor — the quarterly cap is cancelled and the remaining {remaining} goes in over {weeks} weeks." },
    advColdWallet: { t: "Move idle crypto off the exchange", d: "About {usd} of BTC/ETH is sitting on exchanges (above {threshold}) — send it to cold storage." },
    advStake: { t: "Keep new HYPE/SOL staked", d: "Staking is part of the plan; the staked positions stay where they are." },
    advDiscipline: { t: "Weekly discipline", d: "Same day every week; spend ammo in order ({sources}); never sell more than a quarter of an equity position, and only into strength." },
    advBottomLine: { t: "Bottom line", d: "No leverage or contracts; the {emergency} emergency fund stays untouched; the long-term equity position is not ammo." },
    ruleP1: { t: "Take-profit watch: BTC {btc} / ETH {eth} is in T1", d: "The coin is above its accumulation ceiling ({btc_line} / {eth_line}). Stop buying it and keep the core position; watch for a take-profit signal." },
    ruleP2: { t: "BTC {btc} has entered the {btc_low}–{btc_high} band", d: "Sell about {pct} of HYPE+SOL (≈{amount}); for every further {step_pct} rise, sell another small batch ({batches} batches in total). Proceeds: half to BTC, half to stablecoins." },
    ruleP3: { t: "BTC {btc} is above {btc_min}", d: "Sell another {pct} of HYPE+SOL (≈{amount}) and {core_pct} of BTC/ETH; every further {step} up, trim {step_pct} more. Keep roughly {keep} of BTC as the core cage; proceeds go to stablecoins." },
    ruleP4: { t: "Ahead of plan: {label} is {deviation} above the path", d: "Lock {lock} of total assets (≈{amount}) into stablecoins, as ammo for the next cycle." },
    ruleP5: { t: "Long-term target reached: {label}", d: "Lock {lock} of total assets (≈{amount}) into stablecoins / low-volatility assets — protecting the gain now matters more than more upside." },
    ruleP6: { t: "{bucket} is {share} of core crypto (limit {max_share})", d: "Trim it back to about {trim_to} — roughly {amount} — into BTC/ETH or stablecoins. Concentration risk applies in every market phase." },
    ruleR2: { t: "{bucket} is {share} of core crypto, outside the {band} band", d: "In the accumulation phase correct this with new money: buy the laggards instead of selling the winners." },
    ruleR3: { t: "{bucket} is {share} of core crypto, outside the {band} band, with BTC in T1", d: "Sell the overweight part in this order: HYPE/SOL → ETH → BTC; move the proceeds to BTC or stablecoins." },
    ruleR4: { t: "Stablecoins are only {share} of total assets, with BTC in T1", d: "Top stablecoins back up to {target} from take-profit proceeds, so the next drawdown has ammo." },
    ruleR5: { t: "About {usd} of BTC/ETH is idle on exchanges", d: "Above the {threshold} line: move it to cold storage, keep staked HYPE/SOL in place, and log the transfer." },
    ruleD1: { t: "Drawdown {drawdown} from the peak", d: "No action — keep buying by tier. Check the ammo pool and the quarterly cap." },
    ruleD2: { t: "Drawdown {drawdown} from the peak", d: "Follow the price tiers (usually T3); the HK equity is usable now. Never panic-sell the core position." },
    ruleD3: { t: "BTC {btc} is below the absolute floor {line}", d: "Deploy the remaining {remaining} within {weeks} weeks — the quarterly cap is cancelled." },
    ruleD4: { t: "Drawdown {drawdown} with the ammo exhausted ({ammo} left)", d: "Stop trading: hold and keep staking. No leverage, no borrowing, and the emergency fund and long-term equity stay untouched." },
    ruleD5: { t: "HLP vault position: {usd}", d: "A market-making vault can lose money and withdrawals can queue. If it shows losses or the platform looks risky, evaluate exiting into spot stablecoins." },
  },
  zh: {
    advStageTakeProfit: { t: "阶段：潜在牛市 —— 止盈窗口", d: "BTC 高于积累区上限后停止买入；分批卖出（先 HYPE/SOL，再 BTC/稳定币），所得作为下一轮弹药存起来。" },
    advStageHalving: { t: "阶段：积累收尾 / 减半年", d: "剩余弹药按价格档位投完，维持质押；减半前后不追高。" },
    advStageRebuild: { t: "阶段：重建弹药 / 第二轮积累", d: "回撤中用重建的弹药按价格档位重新积累。" },
    advWeekly: { t: "本周投入 {total}", d: "BTC {btc} · ETH {eth} · HYPE+SOL {hys} —— 档位：BTC {tier_btc} / ETH {tier_eth}。" },
    advSource: { t: "资金来源：{source}", d: "计划 {planned} 中剩余 {left}（已动用 {used}）。" },
    advNoAmmo: { t: "弹药池已空", d: "本周不投入新资金 —— 按规则持有并继续质押。" },
    advQuarterCap: { t: "本周买入会超出季度上限", d: "本季已投 {spent} / 上限 {cap}，一周 {weekly} 放不下 —— 最多还能投 {room}。" },
    advQuarterRoom: { t: "季度额度充裕", d: "本季已投 {spent} / {cap}，剩余 {remaining}。" },
    advRunway: { t: "按此速度弹药可支撑 {weeks} 周", d: "约 {months} 个月（当前 {tier} 档）。" },
    advStopBuying: { t: "停止买入 —— BTC 处于 T1", d: "BTC {btc} 已高于 {line}。等待，并开始观察止盈信号。" },
    advT4Rush: { t: "绝对底线：{weeks} 周内投完", d: "BTC {btc} 低于底线 —— 取消季度上限，剩余 {remaining} 在 {weeks} 周内投入。" },
    advColdWallet: { t: "把闲置加密资产转出交易所", d: "约 {usd} 的 BTC/ETH 还放在交易所（阈值 {threshold}）—— 转入冷钱包。" },
    advStake: { t: "HYPE/SOL 新增部分继续质押", d: "质押是计划的一部分，已质押仓位保持不动。" },
    advDiscipline: { t: "执行纪律", d: "固定每周同一天；弹药严格按顺序动用（{sources}）；股票每次卖出不超过该项 1/4，且只在强势日卖。" },
    advBottomLine: { t: "底线原则", d: "不使用杠杆与合约；{emergency} 应急金不动用；长期持有的股票不作弹药。" },
    ruleP1: { t: "止盈观察：BTC {btc} / ETH {eth} 进入 T1", d: "该币已高于积累区上限（{btc_line} / {eth_line}）。停止买入该币、保留核心仓位，并开始观察止盈信号。" },
    ruleP2: { t: "BTC {btc} 进入 {btc_low}–{btc_high} 区间", d: "卖出约 {pct} 的 HYPE+SOL（≈{amount}）；此后每再涨 {step_pct} 卖一小批（共 {batches} 批）。资金去向：一半换 BTC，一半转稳定币。" },
    ruleP3: { t: "BTC {btc} 已高于 {btc_min}", d: "HYPE+SOL 再卖约 {pct}（≈{amount}），BTC/ETH 各减持 {core_pct}；BTC 每再涨 {step} 可再减 {step_pct}。保留约 {keep} 的 BTC 作为核心仓位；资金主要转稳定币。" },
    ruleP4: { t: "提前达标：{label} 领先目标路径 {deviation}", d: "将总资产的 {lock}（≈{amount}）锁定为稳定币，作为下一周期弹药。" },
    ruleP5: { t: "长期目标已达成：{label}", d: "将总资产的 {lock}（≈{amount}）锁定为稳定币/低波动资产 —— 此时保住收益比追求更多上涨更重要。" },
    ruleP6: { t: "{bucket} 占核心加密 {share}（上限 {max_share}）", d: "减持至约 {trim_to} —— 大约 {amount} —— 换成 BTC/ETH 或稳定币。无论市场阶段都要控制集中风险。" },
    ruleR2: { t: "{bucket} 占核心加密 {share}，超出 {band} 区间", d: "积累期用新增资金纠偏：多买偏低的那一类，而不是卖出超配的。" },
    ruleR3: { t: "{bucket} 占核心加密 {share}，超出 {band} 区间，且 BTC 处于 T1", d: "卖出超配部分，顺序：HYPE/SOL → ETH → BTC；所得转为 BTC 或稳定币。" },
    ruleR4: { t: "稳定币仅占总资产 {share}，且 BTC 处于 T1", d: "用止盈资金把稳定币补足到 {target}，为下一轮回撤准备弹药。" },
    ruleR5: { t: "约 {usd} 的 BTC/ETH 闲置在交易所", d: "超过 {threshold}：转入冷钱包；保持质押的 HYPE/SOL 不动，并记录转账。" },
    ruleD1: { t: "距高点回撤 {drawdown}", d: "不操作 —— 继续按档位定投；检查弹药剩余与季度上限。" },
    ruleD2: { t: "距高点回撤 {drawdown}", d: "按价格档位执行（通常进入 T3），此时可动用港股 ETF；严禁恐慌卖出核心仓位。" },
    ruleD3: { t: "BTC {btc} 低于绝对底线 {line}", d: "剩余 {remaining} 在 {weeks} 周内投完 —— 取消季度上限。" },
    ruleD4: { t: "回撤 {drawdown} 且弹药已用尽（剩 {ammo}）", d: "停止操作：持有并继续质押。不加杠杆、不借贷，应急金与长期股票不动用。" },
    ruleD5: { t: "HLP 金库持仓：{usd}", d: "做市金库可能亏损、提取可能排队。若出现明显亏损或平台风险，评估撤出并转为现货稳定币。" },
  },
};

function planText2(key, params) {
  const dict = PLAN_TEXT[lang] || PLAN_TEXT.en;
  const e = dict[key] || (PLAN_TEXT.en[key]);
  return e ? { title: planText(e.t, params), detail: planText(e.d, params) } : { title: key, detail: "" };
}

const PLAN_GROUPS = { take_profit: "planGroupTakeProfit", rebalance: "planGroupRebalance",
                      drawdown: "planGroupDrawdown" };
const PLAN_STATUS = { behind: "planStatusBehind", on_track: "planStatusOnTrack",
                      ahead: "planStatusAhead" };

function planSev(sev) { return sev === "act" ? "act" : (sev === "watch" ? "watch" : "info"); }
function planTierChip(tier) {
  return tier ? '<span class="plan-tier ' + esc(tier) + '">' + esc(tier) + "</span>"
              : '<span class="hint">—</span>';
}
function planBar(ratio, cls) {
  const pct = Math.max(0, Math.min(1, Number(ratio) || 0)) * 100;
  return '<div class="plan-bar ' + (cls || "") + '"><span style="width:' + pct.toFixed(1) + '%"></span></div>';
}

async function loadPlan(force) {
  if (state.plan && !force) { renderPlan(); return; }
  $("planDate").textContent = "…";
  try {
    state.plan = await api("/api/plan");
  } catch (e) {
    state.plan = { ok: false, error: e.message + staleHint(e) };
  }
  renderPlan();
}

function renderPlan() {
  const d = state.plan;
  if (!d || !d.ok) {
    $("planAdvice").innerHTML = '<p class="plan-empty">' + esc(t("planEmpty")) +
      (d && d.error ? " (" + esc(d.error) + ")" : "") + "</p>";
    $("planDate").textContent = "";
    ["planStats", "planWeekly", "planTiers", "planGoals", "planAmmo", "planRules", "planLog"]
      .forEach((id) => { $(id).innerHTML = ""; });
    renderPlanCfg();
    return;
  }
  $("planDate").textContent = t("planBasis") + " " + d.date +
    (d.stale_days > 0 ? " (" + d.stale_days + "d)" : "") +
    " · " + t("planGenerated") + " " + (d.generated_at || "").replace("T", " ").slice(5, 16);

  /* advice */
  $("planAdvice").innerHTML = d.advice.map((a) => {
    const w = planText2(a.key, a.params);
    return '<div class="plan-item ' + planSev(a.severity) + '">' +
      '<div class="plan-item-title">' + w.title + "</div>" +
      (w.detail ? '<div class="plan-item-detail">' + w.detail + "</div>" : "") + "</div>";
  }).join("");

  /* key numbers */
  const tt = d.totals, dn = d.denominated || {};
  const ddCls = tt.drawdown <= -0.30 ? "bad" : (tt.drawdown <= -0.15 ? "warn" : "");
  const q = d.quarter;
  const stats = [
    { label: t("planStTotal"), value: fmtUsdFull(tt.total), sub: fmtUsd(tt.crypto) + " + " + fmtUsd(tt.manual) },
    { label: t("planStCrypto"), value: fmtUsdFull(tt.crypto), sub: t("planStCore") + " " + fmtUsd(tt.core) },
    { label: t("planStStables"), value: fmtUsd(tt.stables), sub: "HLP " + fmtUsd(tt.hlp) + " · " + t("planStSpot") + " " + fmtUsd(tt.spot_stables) },
    { label: t("planStAmmo"), value: fmtUsd(d.ammo.remaining), sub: fmtUsd(d.ammo.used) + " / " + fmtUsd(d.ammo.planned) },
    { label: t("planStBtc"), value: dn.btc && dn.btc.qty != null ? fmtAmount(dn.btc.qty) + " ₿" : "--",
      sub: dn.btc && dn.btc.delta != null ? fmtPct(dn.btc.delta * 100) + " vs " + fmtAmount(dn.btc.baseline) : "" },
    { label: t("planStEth"), value: dn.eth && dn.eth.qty != null ? fmtAmount(dn.eth.qty) + " Ξ" : "--",
      sub: dn.eth && dn.eth.delta != null ? fmtPct(dn.eth.delta * 100) + " vs " + fmtAmount(dn.eth.baseline) : "" },
    { label: t("planStDrawdown"), value: fmtPct(tt.drawdown * 100), cls: ddCls, sub: fmtUsd(tt.peak) },
    { label: t("planStQuarter"), value: q.cap > 0 ? fmtUsd(q.spent) + " / " + fmtUsd(q.cap) : "—",
      cls: q.capped ? "warn" : "", sub: q.label + " · " + (q.cap > 0 ? fmtUsd(q.remaining) + " " + t("planThLeft") : q.stage) },
    { label: t("planStStart"), value: fmtUsd(d.start.total), sub: d.start.date + " · " + d.start.source },
  ];
  $("planStats").innerHTML = stats.map((s) =>
    '<div class="plan-stat ' + (s.cls || "") + '"><div class="ps-label">' + esc(s.label) +
    '</div><div class="ps-value">' + s.value + '</div><div class="ps-sub">' + esc(s.sub || "") +
    "</div></div>").join("");

  /* this week's buy */
  $("planWeeklyHint").textContent = d.weekly.total > 0
    ? fmtUsd(d.weekly.total) + (d.weekly.runway_weeks != null ? " · " + fmtAmount(d.weekly.runway_weeks) + "w" : "")
    : t("advStopBuying");
  $("planWeekly").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
    ["planThBucket", "planThTier", "planThPrice", "planThBase", "planThShare", "planThAmount", "planThQty"]
      .map((k) => '<th' + (k === "planThBucket" || k === "planThTier" ? "" : ' class="num"') + ">" + esc(t(k)) + "</th>").join("") +
    "</tr></thead><tbody>" + d.weekly.rows.map((w) =>
      "<tr><td><b>" + esc(w.bucket) + "</b>" + (w.bucket === "HYPE+SOL" ? ' <span class="hint">← BTC</span>' : "") + "</td>" +
      "<td>" + planTierChip(w.tier) + "</td>" +
      '<td class="num">' + (w.price ? fmtUsdFull(w.price) : "—") + "</td>" +
      '<td class="num">' + (w.weekly_base ? fmtUsd(w.weekly_base) : "—") + "</td>" +
      '<td class="num">' + (w.share * 100).toFixed(0) + "%</td>" +
      '<td class="num"><b>' + (w.amount ? fmtUsdFull(w.amount) : "—") + "</b></td>" +
      '<td class="num">' + (w.qty ? fmtAmount(w.qty) : "—") + "</td></tr>").join("") +
    '<tr><td colspan="5"><b>' + esc(t("planThAmount")) + "</b></td>" +
    '<td class="num"><b>' + fmtUsdFull(d.weekly.total) + "</b></td><td></td></tr>" +
    "</tbody></table></div>";

  const tierCell = (coin, tier) => {
    const b = d.config.tiers[coin] || {};
    if (!b.t1_above) return "—";
    let x;
    if (tier === "T1") x = "> " + fmtUsd(b.t1_above);
    else if (tier === "T2") x = fmtUsd(b.t2_floor) + " – " + fmtUsd(b.t1_above);
    else if (tier === "T3") x = fmtUsd(b.t3_floor) + " – " + fmtUsd(b.t2_floor);
    else x = "< " + fmtUsd(b.t3_floor);
    const cur = (d.tiers[coin] || {}).tier === tier;
    return esc(x) + (cur ? ' <span class="badge evm">' + esc(coin) + "</span>" : "");
  };
  $("planTiers").innerHTML = '<h4 class="plan-sub">' + esc(t("planTierTitle")) +
    ' <span class="hint">' + esc(t("planTierHint")) + "</span></h4>" +
    '<div class="table-wrap"><table><thead><tr><th>' + esc(t("planThTier")) + "</th>" +
    '<th class="num">BTC</th><th class="num">ETH</th>' +
    '<th class="num">' + esc(t("planThBase")) + "</th></tr></thead><tbody>" +
    ["T1", "T2", "T3", "T4"].map((tier) =>
      "<tr><td>" + planTierChip(tier) + '</td><td class="num">' + tierCell("BTC", tier) +
      '</td><td class="num">' + tierCell("ETH", tier) + '</td><td class="num">' +
      (d.config.weekly[tier] ? fmtUsd(d.config.weekly[tier]) : "—") + "</td></tr>").join("") +
    "</tbody></table></div>";

  /* goals */
  $("planGoalsHint").textContent = fmtUsdFull(d.start.total) + " @ " + d.start.date;
  $("planGoals").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
    ["planThGoal", "planThTarget", "planThPath", "planThCagr", "planThCurrent", "planThProgress", "planThStatus", "planThDeadline"]
      .map((k, i) => "<th" + (i ? ' class="num"' : "") + ">" + esc(t(k)) + "</th>").join("") +
    "</tr></thead><tbody>" + d.goals.map((g) => {
      const cls = g.status === "behind" ? "bad" : (g.status === "ahead" ? "" : "warn");
      return "<tr><td><b>" + esc(g.label) + "</b> <span class=\"hint\">" + g.multiple + "× / " + g.years + "y</span></td>" +
        '<td class="num">' + fmtUsdFull(g.target) + "</td>" +
        '<td class="num">' + fmtUsdFull(g.path) + "</td>" +
        '<td class="num">' + (g.required_cagr * 100).toFixed(2) + "%</td>" +
        '<td class="num">' + (g.current_cagr == null ? "—" : (g.current_cagr * 100).toFixed(2) + "%") + "</td>" +
        '<td class="num">' + fmtPct(g.deviation * 100) + "<br>" + planBar(g.progress, g.status === "behind" ? "bad" : "good") + "</td>" +
        "<td>" + esc(t(PLAN_STATUS[g.status] || g.status)) + "</td>" +
        '<td class="num">' + esc(g.deadline || "—") + "</td></tr>";
    }).join("") + "</tbody></table></div>";

  /* ammo */
  $("planAmmoHint").textContent = d.ammo.next ? t("planThSource") + ": " + d.ammo.next.label : "";
  $("planAmmo").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
    ["planThPriority", "planThSource", "planThPlanned", "planThUsed", "planThLeft", "planThCondition", ""]
      .map((k, i) => "<th" + (i > 0 && i < 5 ? ' class="num"' : "") + ">" + esc(t(k)) + "</th>").join("") +
    "</tr></thead><tbody>" + d.ammo.rows.map((a) =>
      "<tr><td>" + a.priority + "</td><td>" + esc(a.label) + "</td>" +
      '<td class="num">' + fmtUsd(a.planned) + "</td>" +
      '<td class="num">' + fmtUsd(a.used) + "</td>" +
      '<td class="num"><b>' + fmtUsd(a.remaining) + "</b></td>" +
      "<td>" + esc(a.condition || "") + " " + (a.allowed ? '<span class="badge evm">' + esc(t("planAllowed")) + "</span>"
        : '<span class="hint">' + esc(t("planBlocked")) + "</span>") + "</td>" +
      "<td>" + planBar(a.planned ? a.used / a.planned : 0, a.used >= a.planned ? "warn" : "good") + "</td></tr>").join("") +
    '<tr><td colspan="2"><b>' + esc(t("planAmmoTitle")) + "</b></td>" +
    '<td class="num"><b>' + fmtUsd(d.ammo.planned) + "</b></td>" +
    '<td class="num"><b>' + fmtUsd(d.ammo.used) + "</b></td>" +
    '<td class="num"><b>' + fmtUsd(d.ammo.remaining) + "</b></td><td colspan=\"2\"></td></tr>" +
    "</tbody></table></div>";

  /* rules */
  const groups = {};
  d.rules.forEach((r) => { (groups[r.group] = groups[r.group] || []).push(r); });
  const order = ["take_profit", "rebalance", "drawdown"];
  $("planRulesHint").textContent = d.rules.length + " / " + Object.keys(groups).length;
  $("planRules").innerHTML = order.filter((g) => groups[g]).map((g) =>
    '<div class="plan-group">' + esc(t(PLAN_GROUPS[g] || g)) + "</div>" +
    groups[g].map((r) => {
      const w = planText2(r.key, r.params);
      return '<div class="plan-rule ' + planSev(r.severity) + '">' +
        '<div class="pr-text"><span class="pr-id">' + esc(r.key.replace("rule", "")) + "</span>" + w.title + "</div>" +
        (w.detail ? '<div class="pr-detail">' + w.detail + "</div>" : "") + "</div>";
    }).join("")).join("") || '<p class="plan-empty">' + esc(t("planNoLog")) + "</p>";

  /* log */
  renderPlanLog(d.log);
  renderPlanCfg();
}

function renderPlanLog(rows) {
  if (!rows || !rows.length) {
    $("planLog").innerHTML = '<p class="plan-empty">' + esc(t("planNoLog")) + "</p>";
    return;
  }
  $("planLog").innerHTML = '<div class="table-wrap"><table><thead><tr>' +
    ["planThDate", "planThAsset", "planThSide", "planThPriceShort", "planThAmountShort", "planThSourceShort", "planThNote", ""]
      .map((k, i) => "<th" + (i === 3 || i === 4 ? ' class="num"' : "") + ">" + esc(t(k)) + "</th>").join("") +
    "</tr></thead><tbody>" + rows.slice(0, 20).map((r, i) =>
      "<tr><td>" + esc(r.date) + "</td><td><b>" + esc(r.asset) + "</b></td>" +
      "<td>" + esc(t(r.side === "sell" ? "planSideSell" : "planSideBuy")) + "</td>" +
      '<td class="num">' + (r.price ? fmtUsdFull(r.price) : "—") + "</td>" +
      '<td class="num">' + fmtUsd(r.amount) + "</td>" +
      "<td>" + esc(r.source || "—") + "</td><td>" + esc(r.note || "") + "</td>" +
      '<td><button class="plan-rm" data-plan-log-remove="' + i + '">×</button></td></tr>').join("") +
    "</tbody></table></div>";
}

/* ---- plan wiring ---- */
$("btnPlanReload").addEventListener("click", () => loadPlan(true));
$("btnSavePlan").addEventListener("click", async () => {
  $("planCfgMsg").textContent = t("saving");
  try {
    state.plan = await postJSON("/api/plan", { config: readPlanCfg() });
    renderPlan();
    $("planCfgMsg").textContent = t("planSaved");
  } catch (e) { $("planCfgMsg").textContent = t("planSaveFailed") + e.message + staleHint(e); }
});
$("btnPlanReset").addEventListener("click", async () => {
  try {
    state.plan = await postJSON("/api/plan", { config: {} });
    renderPlan();
    $("planCfgMsg").textContent = t("planResetDone");
  } catch (e) { $("planCfgMsg").textContent = t("planSaveFailed") + e.message + staleHint(e); }
});
$("btnPlanLogAdd").addEventListener("click", async () => {
  const entry = {
    date: $("planLogDate").value || undefined,
    asset: $("planLogAsset").value.trim(),
    side: $("planLogSide").value,
    price: Number($("planLogPrice").value || 0),
    amount: Number($("planLogAmount").value || 0),
    source: $("planLogSource").value,
    note: $("planLogNote").value.trim(),
  };
  if (!entry.asset || !(entry.amount > 0)) { $("planCfgMsg").textContent = t("planLogFailed") + "asset / amount"; return; }
  try {
    state.plan = await postJSON("/api/plan/log", { entry });
    $("planLogAsset").value = ""; $("planLogPrice").value = ""; $("planLogAmount").value = ""; $("planLogNote").value = "";
    renderPlan();
    $("planCfgMsg").textContent = t("planLogAdded");
  } catch (e) { $("planCfgMsg").textContent = t("planLogFailed") + e.message; }
});
$("planLog").addEventListener("click", async (ev) => {
  const btn = ev.target.closest("button[data-plan-log-remove]");
  if (!btn) return;
  try {
    state.plan = await postJSON("/api/plan/log/remove", { index: Number(btn.dataset.planLogRemove) });
    renderPlan();
    $("planCfgMsg").textContent = t("planLogRemoved");
  } catch (e) { $("planCfgMsg").textContent = t("planLogFailed") + e.message; }
});
/* dynamic rows: append a blank row of the right shape, then re-read on save */
function planAddRow(kind) {
  const cfg = (state.plan && state.plan.config) || null;
  if (!cfg) return;
  if (kind === "asset") cfg.manual_assets = cfg.manual_assets.concat([{ name: "", value: 0, role: "", ammo_id: "" }]);
  if (kind === "goal") cfg.goals = cfg.goals.concat([{ label: "", years: 4, multiple: 2 }]);
  if (kind === "ammo") cfg.ammo = cfg.ammo.concat([{ label: "", formula: "manual", amount: 0, priority: cfg.ammo.length + 1, condition: "" }]);
  renderPlanCfg();
}
$("btnPlanAddAsset").addEventListener("click", () => planAddRow("asset"));
$("btnPlanAddGoal").addEventListener("click", () => planAddRow("goal"));
$("btnPlanAddAmmo").addEventListener("click", () => planAddRow("ammo"));
["planCfgAssets", "planCfgGoals", "planCfgAmmo"].forEach((id) => {
  $(id).addEventListener("click", (ev) => {
    const btn = ev.target.closest("button[data-plan-remove]");
    if (!btn) return;
    const row = btn.closest(".plan-row");
    const kind = btn.dataset.planRemove;
    const idx = Array.from(row.parentElement.children).indexOf(row);
    const cfg = (state.plan && state.plan.config) || null;
    if (!cfg) return;
    const key = kind === "asset" ? "manual_assets" : (kind === "goal" ? "goals" : "ammo");
    cfg[key].splice(idx, 1);
    renderPlanCfg();
  });
});

/* ---- plan settings form ---- */
function planInput(field, value, opts) {
  opts = opts || {};
  const attrs = ' data-field="' + field + '"' +
    (opts.type ? ' type="' + opts.type + '"' : "") +
    (opts.step ? ' step="' + opts.step + '"' : "") +
    (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : "");
  return "<input" + attrs + ' value="' + esc(value == null ? "" : value) + '">';
}
function planSelect(field, value, options) {
  return '<select data-field="' + field + '">' + options.map((o) =>
    '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(value) ? " selected" : "") + ">" +
    esc(o[1]) + "</option>").join("") + "</select>";
}

function renderPlanCfg() {
  const cfg = (state.plan && state.plan.config) || null;
  if (!cfg) return;
  $("planCfgFile").textContent = (state.plan.file || "plan.json");
  const basic = [];
  basic.push("<label>" + esc(t("planStTotal")) + planInput("emergency_fund", cfg.emergency_fund, { type: "number", step: "any" }) + "</label>");
  basic.push("<label>" + esc(t("planStAmmo")) + planInput("cold_wallet_threshold", cfg.cold_wallet_threshold, { type: "number", step: "any" }) + "</label>");
  ["BTC", "ETH", "HYPE+SOL"].forEach((k) => {
    basic.push("<label>" + k + " %" + planInput("alloc_" + k, (cfg.allocation[k] * 100).toFixed(1), { type: "number", step: "any" }) + "</label>");
  });
  ["T1", "T2", "T3", "T4"].forEach((k) => {
    basic.push("<label>" + k + " / wk" + planInput("weekly_" + k, cfg.weekly[k], { type: "number", step: "any" }) + "</label>");
  });
  ["BTC", "ETH"].forEach((c) => {
    ["t1_above", "t2_floor", "t3_floor"].forEach((f) => {
      basic.push("<label>" + c + " " + f + planInput("tier_" + c + "_" + f, cfg.tiers[c][f], { type: "number", step: "any" }) + "</label>");
    });
  });
  ["date", "total"].forEach((f) => {
    basic.push("<label>" + t("planCfgStart") + " " + f + planInput("start_" + f, cfg.start[f], { type: f === "date" ? "date" : "number", step: "any" }) + "</label>");
  });
  $("planCfgBasics").innerHTML = basic.join("");

  const ammoOpts = [["", "—"]].concat(cfg.ammo.map((a) => [a.id, a.label]));
  $("planCfgAssets").innerHTML = cfg.manual_assets.map((a) =>
    '<div class="plan-row">' + planInput("name", a.name, { placeholder: "Name" }) +
    planInput("value", a.value, { type: "number", step: "any" }) +
    planInput("role", a.role, { placeholder: "Role" }) +
    planSelect("ammo_id", a.ammo_id, ammoOpts) +
    '<button class="plan-rm" data-plan-remove="asset">×</button></div>').join("");

  $("planCfgGoals").innerHTML = cfg.goals.map((g) =>
    '<div class="plan-row">' + planInput("label", g.label, { placeholder: "Label" }) +
    planInput("years", g.years, { type: "number", step: "any" }) +
    planInput("multiple", g.multiple, { type: "number", step: "any" }) +
    '<button class="plan-rm" data-plan-remove="goal">×</button></div>').join("");

  const formulas = [["manual", "manual"], ["stables_minus_emergency", "stables − emergency"],
                    ["hlp_half", "HLP ÷ 2"]];
  $("planCfgAmmo").innerHTML = cfg.ammo.map((a) =>
    '<div class="plan-row">' + planInput("label", a.label, { placeholder: "Source" }) +
    planSelect("formula", a.formula, formulas) +
    planInput("amount", a.amount, { type: "number", step: "any" }) +
    planInput("priority", a.priority, { type: "number", step: "1" }) +
    planInput("condition", a.condition, { placeholder: "Condition" }) +
    '<button class="plan-rm" data-plan-remove="ammo">×</button></div>').join("");

  const src = $("planLogSource");
  src.innerHTML = '<option value="">—</option>' + cfg.ammo.map((a) =>
    '<option value="' + esc(a.id) + '">' + esc(a.label) + "</option>").join("");
  $("planLogAssets").innerHTML = ["BTC", "ETH", "HYPE", "SOL", "USDT", "USDC"]
    .map((s) => '<option value="' + s + '"></option>').join("");
}

function cfgRows(sel, fields) {
  return Array.from(document.querySelectorAll(sel + " .plan-row")).map((row) => {
    const out = {};
    fields.forEach((f) => {
      const el = row.querySelector('[data-field="' + f + '"]');
      out[f] = el ? el.value : "";
    });
    return out;
  });
}

function readPlanCfg() {
  const cfg = JSON.parse(JSON.stringify((state.plan && state.plan.config) || {}));
  const num = (id) => {
    const el = document.querySelector('#planCfgBasics [data-field="' + id + '"]');
    return el && el.value !== "" ? Number(el.value) : undefined;
  };
  if (num("emergency_fund") !== undefined) cfg.emergency_fund = num("emergency_fund");
  if (num("cold_wallet_threshold") !== undefined) cfg.cold_wallet_threshold = num("cold_wallet_threshold");
  ["BTC", "ETH", "HYPE+SOL"].forEach((k) => { const v = num("alloc_" + k); if (v !== undefined) cfg.allocation[k] = v / 100; });
  ["T1", "T2", "T3", "T4"].forEach((k) => { const v = num("weekly_" + k); if (v !== undefined) cfg.weekly[k] = v; });
  ["BTC", "ETH"].forEach((c) => {
    ["t1_above", "t2_floor", "t3_floor"].forEach((f) => {
      const v = num("tier_" + c + "_" + f);
      if (v !== undefined) cfg.tiers[c][f] = v;
    });
  });
  cfg.start = { date: (document.querySelector('#planCfgBasics [data-field="start_date"]') || {}).value || "",
                total: Number((document.querySelector('#planCfgBasics [data-field="start_total"]') || {}).value || 0) };
  cfg.manual_assets = cfgRows("#planCfgAssets", ["name", "value", "role", "ammo_id"])
    .filter((a) => a.name.trim() && a.name !== "—")
    .map((a) => ({ name: a.name.trim(), value: Number(a.value || 0), role: a.role, ammo_id: a.ammo_id }));
  cfg.goals = cfgRows("#planCfgGoals", ["label", "years", "multiple"])
    .filter((g) => g.label.trim() && g.label !== "—")
    .map((g) => ({ label: g.label.trim(), years: Number(g.years || 4), multiple: Number(g.multiple || 2) }));
  cfg.ammo = cfgRows("#planCfgAmmo", ["label", "formula", "amount", "priority", "condition"])
    .filter((a) => a.label.trim() && a.label !== "—")
    .map((a, i) => ({ id: (cfg.ammo[i] && cfg.ammo[i].id) || a.label.trim().toLowerCase().replace(/\W+/g, "_"),
                      label: a.label.trim(), formula: a.formula, amount: Number(a.amount || 0),
                      priority: Number(a.priority || i + 1), condition: a.condition }));
  return cfg;
}

/* ==================== manual protocol positions ==================== */
/* A registration is an estimate with a date, not a market fact: it is never
   recomputed from live data, so the dashboard keeps showing the value and the date
   you typed until you register it again (see tracker/manual.py). */
function manualFormReset() {
  state.manualEdit = null;
  ["mpProtocol", "mpSymbol", "mpName", "mpAmount", "mpValue", "mpNote"].forEach((id) => { $(id).value = ""; });
  $("mpDate").value = (state.manual && state.manual.today) || "";
  $("btnAddManual").textContent = t("btnAddManual");
  $("btnCancelManual").classList.add("hidden");
  $("manualMsg").textContent = "";
}

async function renderManual() {
  try {
    const d = await api("/api/manual");
    state.manual = d;
    const fn = d.file ? d.file.split(/[\\/]/).pop() : "";
    $("manualFile").textContent = fn ? "(" + fn + ")" : "";
    const sel = $("mpWallet");
    const keep = sel.value;
    sel.innerHTML = (d.wallets || []).map((w) =>
      '<option value="' + esc(w) + '">' + esc(w) + "</option>").join("");
    if (keep && (d.wallets || []).indexOf(keep) >= 0) sel.value = keep;
    const noWallets = !(d.wallets || []).length;
    $("btnAddManual").disabled = noWallets;
    if (noWallets) $("manualMsg").textContent = t("mpNoWallets");
    if (!$("mpDate").value) $("mpDate").value = d.today || "";
    $("manualSummary").textContent = (d.positions || []).length
      ? t("mpSummary").replace("{n}", d.positions.length).replace("{total}", fmtUsd(d.total))
      : t("mpEmpty");
    $("manualList").innerHTML = (d.positions || []).length
      ? d.positions.map((p) =>
          '<div class="bl-item">' +
            '<span class="bl-tag config">' + esc(p.date) + "</span>" +
            '<span class="bl-sym">' + esc(p.protocol) + " · " + esc(p.symbol) + "</span>" +
            '<span class="bl-tag evm">' + esc(p.wallet) + "</span>" +
            '<span class="bl-meta">' + esc(p.name || "") +
              (p.amount ? " · " + fmtAmount(p.amount) : "") + " · " + fmtUsd(p.value_usd) +
              (p.note ? " · " + esc(p.note) : "") + "</span>" +
            '<button class="bl-edit" data-mp-edit="' + esc(p.id) + '">' + t("mpEdit") + "</button>" +
            '<button class="bl-del" data-mp-del="' + esc(p.id) + '">✕ ' + t("delete") + "</button>" +
          "</div>").join("")
      : '<div class="bl-empty">' + t("mpEmptyList") + "</div>";
  } catch (e) { $("manualMsg").textContent = e.message + staleHint(e); }
}

async function saveManual() {
  const entry = {
    wallet: $("mpWallet").value,
    protocol: $("mpProtocol").value.trim(),
    symbol: $("mpSymbol").value.trim(),
    name: $("mpName").value.trim(),
    amount: Number($("mpAmount").value || 0),
    value_usd: Number($("mpValue").value || 0),
    date: $("mpDate").value,
    note: $("mpNote").value.trim(),
  };
  if (state.manualEdit) entry.id = state.manualEdit;
  if (!entry.protocol || !entry.symbol) { $("manualMsg").textContent = t("mpSaveFailed") + "protocol / symbol"; return; }
  try {
    await postJSON("/api/manual", { position: entry });
    manualFormReset();
    await renderManual();
    $("manualMsg").textContent = t("mpSaved");
    // the total changed, so the dashboard must not keep showing the old one
    try { await loadDate(state.selectedDate); await loadHistory(); } catch (e) { /* ignore */ }
  } catch (e) { $("manualMsg").textContent = t("mpSaveFailed") + e.message + staleHint(e); }
}

function manualEditStart(id) {
  const p = ((state.manual || {}).positions || []).find((x) => x.id === id);
  if (!p) return;
  state.manualEdit = id;
  $("mpWallet").value = p.wallet || "";
  $("mpProtocol").value = p.protocol || "";
  $("mpSymbol").value = p.symbol || "";
  $("mpName").value = p.name || "";
  $("mpAmount").value = p.amount == null ? "" : p.amount;
  $("mpValue").value = p.value_usd == null ? "" : p.value_usd;
  $("mpDate").value = p.date || "";
  $("mpNote").value = p.note || "";
  $("btnAddManual").textContent = t("mpSave");
  $("btnCancelManual").classList.remove("hidden");
  $("mpProtocol").focus();
}

/* the service panel: ask the process to re-exec, then wait for the API to answer */
$("btnRestartService").addEventListener("click", async () => {
  $("serviceMsg").textContent = t("serviceRestarting");
  try { await postJSON("/api/restart", {}); } catch (e) { /* the connection drops mid-restart */ }
  const started = Date.now();
  const tick = async () => {
    try {
      await api("/api/status");
      $("serviceMsg").textContent = t("serviceRestarted");
      setTimeout(() => location.reload(), 500);
    } catch (e) {
      if (Date.now() - started < 20000) setTimeout(tick, 700);
      else $("serviceMsg").textContent = t("serviceRestartFailed");
    }
  };
  setTimeout(tick, 900);
});

$("btnAddManual").addEventListener("click", saveManual);
$("btnCancelManual").addEventListener("click", manualFormReset);
$("manualList").addEventListener("click", async (ev) => {
  const edit = ev.target.closest("button[data-mp-edit]");
  if (edit) { manualEditStart(edit.dataset.mpEdit); return; }
  const del = ev.target.closest("button[data-mp-del]");
  if (!del) return;
  if (!confirm(t("mpDeleteConfirm"))) return;
  try {
    state.manual = await postJSON("/api/manual/remove", { id: del.dataset.mpDel });
    await renderManual();
    $("manualMsg").textContent = t("mpDeleted");
    try { await loadDate(state.selectedDate); await loadHistory(); } catch (e) { /* ignore */ }
  } catch (e) { $("manualMsg").textContent = t("mpSaveFailed") + e.message + staleHint(e); }
});
