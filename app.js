(() => {
  "use strict";
  const navItems = [
    ["home", "运营总览", "ico-grid"], ["reviews", "评价洞察", "ico-chat"],
    ["tasks", "整改工单", "ico-task"], ["playbook", "运营 SOP", "ico-report"],
    ["recap", "效果复盘", "ico-report"]
  ];
  const main = document.querySelector("#main");
  const nav = document.querySelector("#nav");
  const scope = document.querySelector("#scope");
  const dialog = document.querySelector("#detail");
  const drawer = document.querySelector("#drawer");
  const notice = document.querySelector("#notice");
  const storageKey = "qixu-hotel-ops-v1";
  const tags = [...new Set(reviews.flatMap(review => review.aspects.map(item => item.tag)))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  let page = "home", hotel = "all", taskState = "all";
  let topic = "", mood = "all", rating = "", query = "", pageIndex = 0, noticeTimer;
  let tasks = loadTasks();

  function loadTasks() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  }
  function persist() {
    try { localStorage.setItem(storageKey, JSON.stringify(tasks)); return true; }
    catch { return false; }
  }
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"']/g, character => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
    }[character]));
  }
  function formatDate(value) {
    const date = new Date(String(value || "") + "T00:00:00");
    return Number.isNaN(date.getTime()) ? "未设置" :
      new Intl.DateTimeFormat("zh-CN", { month: "long", day: "numeric" }).format(date);
  }
  function nextDate(days) {
    const date = new Date();
    date.setDate(date.getDate() + days);
    return date.getFullYear() + "-" + String(date.getMonth() + 1).padStart(2, "0") + "-" + String(date.getDate()).padStart(2, "0");
  }
  function hotelName(value) { return value === "all" ? "全部酒店" : "酒店 " + value; }
  function toast(message) {
    notice.textContent = message;
    clearTimeout(noticeTimer);
    noticeTimer = setTimeout(() => { notice.textContent = ""; }, 2600);
  }
  function sentiment(review) {
    const items = review.aspects.map(item => item.sentiment);
    return items.includes("negative") ? "含负向体验" : items.includes("positive") ? "正向为主" : "需判断";
  }
  function sentimentClass(value) {
    return value === "含负向体验" ? "red" : value === "正向为主" ? "green" : "gray";
  }
  function statusClass(value) {
    return value === "已关闭" ? "green" : value === "处理中" ? "blue" : value === "待验证" ? "amber" : "gray";
  }
  function currentReviews() {
    return reviews.filter(review => hotel === "all" || review.hotel === hotel);
  }
  function negativeNoise(review) {
    return review.aspects.some(item => item.tag === "隔音噪音" && item.sentiment === "negative");
  }
  function noiseTotal(items) { return items.filter(negativeNoise).length; }
  function issueTotals(items) {
    const counts = new Map();
    items.forEach(review => [...new Set(review.aspects.filter(item => item.sentiment === "negative").map(item => item.tag))].forEach(tag =>
      counts.set(tag, (counts.get(tag) || 0) + 1)));
    return [...counts.entries()].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0], "zh-CN")).slice(0, 5);
  }
  function head(title, action) {
    return '<div class="page-head"><div><h1>' + title + '</h1></div>' + (action || "") + '</div>';
  }
  function actionPage(destination, text, primary) {
    return '<button class="' + (primary ? "btn" : "btn-line") + '" type="button" data-page="' + destination + '">' + text + '</button>';
  }
  function pill(text, style) { return '<span class="tag ' + style + '">' + esc(text) + '</span>'; }
  function meta(text) { return '<span>' + esc(text) + '</span>'; }
  function filteredReviews() {
    const needle = query.toLocaleLowerCase();
    return currentReviews().filter(review => {
      const haystack = (review.id + " " + review.hotel + " " + review.text + " " + review.aspects.map(item => item.tag).join(" ")).toLocaleLowerCase();
      return (!rating || (rating === "high" ? review.rating >= 4 : Number(review.rating) === Number(rating)))
        && review.aspects.some(item => (!topic || item.tag === topic) && (mood === "all" || item.sentiment === mood))
        && haystack.includes(needle);
    });
  }
  function reviewCard(review) {
    const negativeTags = [...new Set(review.aspects.filter(item => item.sentiment === "negative").map(item => item.tag))];
    const flags = negativeTags.slice(0, 3).map(tag => pill(tag, "red")).join("") || pill(sentiment(review), sentimentClass(sentiment(review)));
    const excerpt = esc(review.text).replace(/(隔音效果非常差|卫生间水管一直响|一晚上没怎么睡)/g, "<mark>$1</mark>");
    return '<button class="record" type="button" data-action="review" data-id="' + esc(review.id) + '">' +
      '<div class="card-top"><div class="meta"><span class="mono">' + esc(review.id) + '</span>' +
      meta("酒店 " + review.hotel) + meta(review.month) + '<span class="rating">' + Number(review.rating).toFixed(1) + ' 星</span></div>' +
      pill(sentiment(review), sentimentClass(sentiment(review))) + '</div><p>' + excerpt + '</p>' +
      '<div class="card-top"><div class="tags">' + flags + '</div><span class="link">查看证据 ›</span></div></button>';
  }
  function taskCard(task) {
    return '<button class="task-card" type="button" data-action="task" data-id="' + esc(task.id) + '">' +
      '<div class="card-top"><div class="meta"><span class="mono">' + esc(task.id) + '</span>' +
      meta("酒店 " + task.hotel) + meta(task.owner) + '</div>' + pill(task.status, statusClass(task.status)) +
      '</div><h3>' + esc(task.title) + '</h3><div class="card-top"><div class="meta">' +
      pill(task.priority, task.priority === "P0" ? "red" : task.priority === "P1" ? "amber" : "gray") +
      meta(task.evidenceIds.length + " 条关联评价") + meta("期限 " + formatDate(task.due)) +
      '</div><span class="link">打开工单 ›</span></div></button>';
  }
  function showDrawer(title, content) {
    if (dialog.open) dialog.close();
    drawer.innerHTML = '<div class="drawer-head"><h2 id="drawer-title">' + esc(title) +
      '</h2><button class="close" type="button" data-action="close" aria-label="关闭">×</button></div>' +
      '<div class="drawer-body">' + content + '</div>';
    dialog.showModal();
    dialog.scrollTop = 0;
  }
  function closeDrawer() { if (dialog.open) dialog.close(); }
  function renderHome() {
    const items = currentReviews(), issues = issueTotals(items);
    const openTasks = tasks.filter(task => task.status !== "已关闭" && (hotel === "all" || task.hotel === hotel));
    const focusReview = hotel === "B" || hotel === "all" ? reviews.find(item => item.id === "B006") :
      items.find(negativeNoise) || items[0];
    const issueRows = issues.map(entry => '<button class="rank" type="button" data-topic="' + esc(entry[0]) + '">' +
      '<span>' + esc(entry[0]) + '</span><span class="rank-line"><span class="rank-bar" style="display:block;width:' +
      Math.max(5, entry[1] / issues[0][1] * 100) + '%"></span></span><b class="digits">' + entry[1] + '</b></button>').join("");
    const highScores = items.filter(review => review.rating >= 4 && sentiment(review) === "含负向体验");
    const hiddenIssues = highScores.slice(0, 2).map(review => {
      const aspect = review.aspects.find(item => item.sentiment === "negative");
      return '<button class="list-line" type="button" data-action="review" data-id="' + esc(review.id) + '"><span class="tag amber">' +
        Number(review.rating).toFixed(1) + ' ★</span><span class="line-text"><b>' + esc(aspect.tag) + '</b><small class="one-line">' + esc(aspect.evidence) +
        '</small></span><span class="mono">' + esc(review.id) + '</span> ›</button>';
    }).join("");
    const quote = focusReview.id === "B006" ? "晚上卫生间水管一直响，一晚上没怎么睡" :
      (focusReview.aspects.find(item => item.sentiment === "negative") || focusReview.aspects[0])?.evidence || focusReview.text;
    const subject = focusReview.id === "B006" ? "夜间水管噪音" :
      ((focusReview.aspects.find(item => item.sentiment === "negative") || focusReview.aspects[0])?.tag || "住客") + "反馈";
    const stat = (label, value, attributes) => '<button class="stat" type="button" ' + attributes + '><span class="stat-name">' +
      label + '</span><span class="digits">' + value + '</span><span class="stat-arrow" aria-hidden="true">↗</span></button>';
    main.innerHTML = '<header class="overview-title"><h1>体验运营总览</h1><span>' + esc(hotelName(hotel)) + ' · 研究样本</span></header>' +
      '<div class="overview-grid"><section class="hero"><div class="hero-copy"><p class="case-meta">重点核查<span></span>酒店 ' +
      esc(focusReview.hotel) + ' · ' + esc(focusReview.id) + '</p><h2>' + esc(subject) + '</h2><blockquote>“' + esc(quote) +
      '”</blockquote><button class="btn-light" type="button" data-action="review" data-id="' + esc(focusReview.id) +
      '">查看评价原文 <span aria-hidden="true">→</span></button></div></section>' +
      '<section class="stats" aria-label="研究样本与本地工单">' +
      stat("去重评价",items.length,'data-page="reviews"') +
      stat("负向噪音反馈",noiseTotal(items),'data-topic="隔音噪音"') +
      stat("待处理工单",openTasks.length,'data-page="tasks"') +
      stat("高分中的负向反馈",highScores.length,'data-action="high-score" title="4 星及以上且含负向体验"') +
      '</section></div><section class="cols overview-panels"><article class="panel"><div class="panel-head"><h2>负向反馈分布</h2>' +
      '<button class="link" type="button" data-page="reviews">评价库 ↗</button></div>' +
      (issueRows || '<p class="empty">当前酒店暂无负向反馈。</p>') +
      '</article><article class="panel"><div class="panel-head"><h2>高分评价中的问题</h2>' +
      '<button class="link" type="button" data-action="high-score">查看全部 ↗</button></div>' + (hiddenIssues || '<p class="empty">当前酒店暂无此类评价。</p>') +
      '</article></section><details class="data-note"><summary>数据口径与图片来源</summary><p>58 条定向采集评价，去重后 55 条。同一评价在每个负向主题下最多计一次。高分指 4 星及以上。所有工单仅在当前浏览器演示。</p>' +
      '<p>背景摄影 Greg Zaal，来自 <a href="https://polyhaven.com/a/hotel_room" target="_blank" rel="noopener">Poly Haven · Hotel Room</a>（CC0）。照片用于界面展示。</p></details>';

  }
  function renderReviews() {
    const all = filteredReviews(), pages = Math.max(1, Math.ceil(all.length / 8));
    pageIndex = Math.min(pageIndex, pages - 1);
    const visible = all.slice(pageIndex * 8, pageIndex * 8 + 8);
    const topicOptions = '<option value="">全部问题标签</option>' + tags.map(value =>
      '<option value="' + esc(value) + '"' + (topic === value ? " selected" : "") + '>' + esc(value) + '</option>').join("");
    const ratingOptions = '<option value="">全部星级</option><option value="high"' + (rating === "high" ? " selected" : "") + '>4 星及以上</option>' + [...new Set(reviews.map(r => r.rating))].sort((a,b) => a-b).map(value =>
      '<option value="' + value + '"' + (rating === String(value) ? " selected" : "") + '>' + value + ' 星</option>').join("");
    main.innerHTML = head("评价洞察", pill("55 条去重评价 · 定向采集", "gray")) +
      '<div class="filters"><input class="search" type="search" value="' + esc(query) + '" placeholder="搜索评价内容、酒店或编号" aria-label="搜索评价">' +
      '<select id="topic-filter" aria-label="评价问题标签">' + topicOptions + '</select>' +
      '<select id="mood-filter" aria-label="评价情感"><option value="all">全部情感</option><option value="negative"' +
      (mood === "negative" ? " selected" : "") + '>含负向体验</option><option value="positive"' +
      (mood === "positive" ? " selected" : "") + '>含正向体验</option></select>' +
      '<select id="rating-filter" aria-label="评价星级">' + ratingOptions + '</select></div>' +
      '<div class="section-strip"><span class="meta">找到 <b class="digits">' + all.length + '</b> 条 · ' + hotelName(hotel) + '</span>' +
      (topic || rating || mood !== "all" || query ? '<button class="link" type="button" data-action="clear">清除筛选 ×</button>' : "") + '</div>' +
      '<div class="records">' + (visible.length ? visible.map(reviewCard).join("") :
        '<div class="empty"><h3>没有匹配的评价</h3><p>清除部分条件后再试一次。</p><button class="btn-line" type="button" data-action="clear">重置筛选</button></div>') +
      '</div><div class="pager"><button class="btn-line" type="button" data-action="prev" ' + (pageIndex === 0 ? "disabled" : "") +
      '>上一页</button><span class="meta">' + (pageIndex + 1) + " / " + pages +
      '</span><button class="btn-line" type="button" data-action="next" ' + (pageIndex >= pages - 1 ? "disabled" : "") + '>下一页</button></div>';
  }
  function field(name, label, value, list, type) {
    const control = list ? '<select id="f-' + name + '" name="' + name + '" required>' + list.map(option =>
      '<option value="' + esc(option[0]) + '"' + (option[0] === value ? " selected" : "") + '>' + esc(option[1]) + '</option>').join("") + '</select>' :
      '<input id="f-' + name + '" name="' + name + '" value="' + esc(value) + '"' + (type ? ' type="' + type + '"' : "") +
      (name === "evidence" ? " readonly" : " required") + '>';
    return '<label class="field" for="f-' + name + '"><span>' + label + '</span>' + control + '</label>';
  }
  function createForm(review) {
    const issue = review.aspects.find(item => review.id === "B006" && item.tag === "隔音噪音") || review.aspects.find(item => item.sentiment === "negative");
    const title = review.id === "B006" ? "核查卫生间夜间水管噪音" : issue ? "核查" + issue.tag + "问题" : "核实住客反馈";
    const plan = review.id === "B006" ?
      "先向门店核对住客入住时间与可联系房间（已授权时），不要把评价编号当作房间号。工程人员按反馈时段检查卫生间水管，记录复现情况和声音来源；处理后安排夜间复测，并由值班经理记录依据。" :
      "核实评价 " + review.id + " 提及的问题，记录实际场景，确认根因及适合的服务改善动作。";
    const excerpt = review.aspects.filter(item => item.sentiment === "negative").map(item => pill(item.tag, "red")).join("") || pill("正向反馈", "green");
    showDrawer("新建整改工单", '<div class="info">演示工单只保存在当前浏览器，不会派发给真实酒店。</div>' +
      '<section><div class="meta">' + esc(review.id) + " · 酒店 " + esc(review.hotel) + " · " + esc(review.month) + " · " + Number(review.rating).toFixed(1) +
      ' 星</div><blockquote>' + esc(review.text) + '</blockquote><div class="tags">' + excerpt + '</div></section>' +
      '<form id="task-form" data-review="' + esc(review.id) + '">' + field("title", "工单标题", title) + '<div class="form-grid">' +
      field("owner", "责任部门", issue?.tag === "隔音噪音" ? "工程部" : issue?.tag === "卫生" ? "客房部" : "前厅部", [["前厅部", "前厅部"], ["客房部", "客房部"], ["工程部", "工程部"], ["餐饮部", "餐饮部"], ["酒店管理", "酒店管理"]]) +
      field("priority", "处理优先级", issue && issue.tag === "隔音噪音" ? "P1" : "P2",
        [["P0", "P0 · 安全或紧急风险"], ["P1", "P1 · 显著影响住宿体验"], ["P2", "P2 · 一般体验改进"]]) +
      field("due", "处理期限", nextDate(3), null, "date") + field("evidence", "关联证据", review.id) + '</div>' +
      '<label class="field" for="f-note"><span>核查与改善计划</span><textarea id="f-note" name="note" required>' + esc(plan) + '</textarea></label>' +
      '<label class="check"><input type="checkbox" required>我已核对原文，确认以上问题值得安排核查。</label>' +
      '<div class="actions"><button class="btn" type="submit">创建工单</button><button class="btn-line" type="button" data-action="close">取消</button></div></form>');
  }
  function openReview(id) {
    const review = reviews.find(item => item.id === id);
    if (!review) return;
    const aspects = review.aspects.map(item => '<div class="spread" style="padding:7px 0;border-bottom:1px solid #edf0eb">' +
      pill(item.tag + " · " + ({negative:"负向",positive:"正向",neutral:"中性"}[item.sentiment]), item.sentiment === "negative" ? "red" : item.sentiment === "positive" ? "green" : "gray") + ' <small>' +
      esc(item.evidence) + '</small></div>').join("");
    const linked = tasks.filter(task => task.evidenceIds.includes(review.id));
    showDrawer("评价证据 · " + review.id, '<section><div class="meta">酒店 ' + esc(review.hotel) + " · " + esc(review.month) + " · " +
      Number(review.rating).toFixed(1) + " 星 · " + esc(review.method) + '</div><blockquote>' + esc(review.text) +
      '</blockquote><div class="tags">' + pill(sentiment(review), sentimentClass(sentiment(review))) + pill("历史模型识别 · 待人工核实", "gray") +
      '</div></section><section><h3>问题证据</h3>' + aspects +
      '<p class="rule-note">评价标签供检索和初步分流。请结合入住时间、房型和现场情况确认根因。</p></section>' +
      '<section><h3>运营判断</h3><p>反馈造成了什么影响？是否有相似问题？哪个团队可以采取改善动作？</p>' +
      '<div class="actions"><button class="btn" type="button" data-action="create" data-id="' + esc(review.id) + '">创建核查工单 →</button></div></section>' +
      (linked.length ? '<section><h3>关联的本地演示工单</h3>' + linked.map(task =>
        '<button class="list-line" type="button" data-action="task" data-id="' + esc(task.id) + '"><span class="line-text"><b>' +
        esc(task.title) + '</b><small>' + esc(task.owner) + " · " + esc(task.status) + '</small></span>›</button>').join("") + '</section>' : ""));
  }
  function renderTasks() {
    const values = [["all", "全部"], ["open", "待处理"], ["待核查", "待核查"], ["处理中", "处理中"], ["待验证", "待验证"], ["已关闭", "已关闭"]];
    const scoped = tasks.filter(task => hotel === "all" || task.hotel === hotel);
    const matches = (task, state) => state === "all" || (state === "open" ? task.status !== "已关闭" : task.status === state);
    const list = scoped.filter(task => matches(task, taskState));
    const tabs = values.map(([value, label]) => '<button type="button" data-state="' + value + '" aria-pressed="' +
      (taskState === value) + '">' + label + ' ' + scoped.filter(task => matches(task, value)).length + '</button>').join("");
    main.innerHTML = head("整改工单", actionPage("reviews", "＋ 从评价创建", true)) +
      '<div class="info" style="margin-bottom:15px">工单仅在本地演示。关闭前须填写复核依据。</div>' +
      '<div class="tabs" role="group" aria-label="按进度筛选">' + tabs + '</div>' +
      '<div class="task-list">' + (list.length ? list.map(taskCard).join("") :
        '<div class="empty"><h3>这个进度下还没有工单</h3><p>从评价证据创建核查任务，再按进度推进。</p>' +
        actionPage("reviews", "打开评价洞察", false) + '</div>') + '</div>';
  }
  function openTask(id) {
    const task = tasks.find(item => item.id === id);
    if (!task) return;
    const next = { "待核查": "处理中", "处理中": "待验证", "待验证": "已关闭" }[task.status];
    const buttonText = { "待核查": "确认并开始处理", "处理中": "提交整改并待验证", "待验证": "验证后关闭" }[task.status];
    const history = task.history.map(item => '<div class="event"><b>' + esc(item.status) + '</b> ' + esc(item.text) +
      '<small>' + esc(item.date) + '</small></div>').join("");
    const evidence = task.evidenceIds.map(id => {
      const review = reviews.find(item => item.id === id);
      return review ? '<button class="list-line" type="button" data-action="review" data-id="' + esc(id) +
        '"><span class="line-text"><b>' + esc(id) + " · 酒店 " + esc(review.hotel) + '</b><small>' +
        esc(review.text) + '</small></span>›</button>' : "";
    }).join("");
    const update = next ? '<form id="advance-form" data-id="' + esc(task.id) + '" data-status="' + esc(task.status) + '"><h3>更新处理进度</h3>' +
      '<p>按待核查、处理中、待验证、已关闭的顺序推进。' +
      (task.status === "待验证" ? "关闭时请填写验证依据。" : "") + '</p>' +
      (task.status === "待验证" ? field("result", "复核结论", "待验证", [["待验证", "证据不足 · 继续观察"], ["处理中", "问题仍在 · 退回处理"], ["已关闭", "已按计划复核通过 · 关闭"]]) : "") +
      '<label class="field" for="f-history"><span>' + (task.status === "待验证" ? "验证与复核说明" : "进度记录") +
      '</span><textarea id="f-history" name="history" required placeholder="记录核查结论、处理动作或复核证据"></textarea></label>' +
      '<button class="btn" type="submit">' + (task.status === "待验证" ? "保存复核结论" : buttonText) + ' →</button></form>' :
      '<section><h3>关闭复核</h3><p>' + esc(task.history[task.history.length - 1]?.text || "") +
      '</p><div class="info">关闭状态仅代表演示流程完成，不代表真实问题已经改善。</div></section>';
    showDrawer(task.demo ? "演示工单详情" : "整改工单 · " + task.id,
      '<div class="card-top">' + pill(task.demo ? "本地演示任务 · 未真实派发" : "本地工单", task.demo ? "amber" : "gray") +
      pill(task.status, statusClass(task.status)) + '</div><section><h3>' + esc(task.title) + '</h3><div class="meta">酒店 ' +
      esc(task.hotel) + " · " + esc(task.owner) + " · " + esc(task.priority) + " · 截止 " + formatDate(task.due) +
      '</div><p class="wrap-text" style="margin-top:12px">' + esc(task.note) + '</p></section>' +
      '<section><h3>关联评价证据</h3>' + (evidence || "<p>没有关联的研究样本。</p>") + '</section>' + update +
      '<section><h3>流转记录</h3>' + history + '</section>');
  }
  function renderPlaybook() {
    const steps = [
      ["01", "发现线索", "查看新增评价和投诉，识别可能重复或影响较大的体验问题。", "输入 评价原文 · 酒店 · 日期 · 房型（可获取时）"],
      ["02", "核实证据", "核对原文、入住场景和重复信号。AI 仅辅助提示，由运营人员确认。", "输出 已核实 / 信息不足 / 单次反馈 · 核查人"],
      ["03", "分级派单", "按住客影响和风险确定优先级，指定负责人、期限和改善动作。", "输出 责任团队 · 截止时间 · 动作 · 关联证据"],
      ["04", "跟进升级", "负责人更新进度，处理逾期、跨部门阻塞和高风险事项。", "输出 当前状态 · 阻塞原因 · 升级记录"],
      ["05", "验证复盘", "核对现场检查、维修记录或后续反馈，并记录验证依据。", "输出 复核结论 · 后续监测安排"]
    ];
    main.innerHTML = head("运营 SOP", pill("建议试运行版本", "green")) +
      '<div class="info" style="margin-bottom:16px">以下流程是本项目的运营设计建议，待酒店运营人员访谈后校准，不代表门店现行制度。</div>' +
      '<section class="panel">' + steps.map((step, index) => '<div class="spread" style="align-items:flex-start;padding:17px 0;' +
        (index ? "border-top:1px solid var(--line)" : "") + '"><span class="mono" style="font-size:19px;color:#588472">' +
        step[0] + '</span><div style="flex:1;min-width:0"><h2 style="font-size:16px">' + step[1] +
        '</h2><p class="sub" style="margin:3px 0 8px">' + step[2] + '</p>' + pill(step[3], "gray") + '</div></div>').join("") + '</section>' +
      '<section class="cols" style="margin-top:14px"><article class="panel"><h2>建议优先级</h2>' +
      '<div class="spread" style="margin-top:12px">' + pill("P0 · 即时升级", "red") + '<span class="sub">安全、隐私或高风险事件。遵循酒店应急流程。</span></div>' +
      '<div class="spread" style="margin-top:12px">' + pill("P1 · 优先核查", "amber") + '<span class="sub">明显影响睡眠、卫生或关键住宿体验，或出现重复信号。</span></div>' +
      '<div class="spread" style="margin-top:12px">' + pill("P2 · 纳入观察", "gray") + '<span class="sub">单次且影响较轻的体验反馈，按服务流程处理。</span></div></article>' +
      '<article class="panel"><h2>建议的试运行节奏</h2><div class="meta" style="margin-top:13px">' + pill("每日", "green") +
      ' 扫新反馈并分配待核查项</div><div class="meta" style="margin-top:11px">' + pill("每周", "blue") +
      ' 复核逾期工单和重复问题</div><div class="meta" style="margin-top:11px">' + pill("每月", "amber") +
      ' 对齐住客反馈与门店服务指标</div><p class="rule-note">频次和服务时限需结合排班与门店管理要求确定。</p></article></section>' +
      '<div class="actions" style="margin-top:15px">' + actionPage("reviews", "从评价开始操作 →", true) +
      actionPage("tasks", "检查当前工单", false) + '</div>';
  }
  function renderRecap() {
    const items = currentReviews(), flagged = items.filter(item => sentiment(item) === "含负向体验");
    const issues = issueTotals(items);
    const open = tasks.filter(task => task.status !== "已关闭" && (hotel === "all" || task.hotel === hotel)).length;
    const closedTasks = tasks.filter(task => task.status === "已关闭" && (hotel === "all" || task.hotel === hotel));
    const closed = closedTasks.length;
    const onTime = closedTasks.filter(task => task.closedDate && task.closedDate <= task.due).length;
    const overdue = tasks.filter(task => task.status !== "已关闭" && task.due < nextDate(0) && (hotel === "all" || task.hotel === hotel)).length;
    const rows = issues.map(entry => '<div class="rank"><span>' + esc(entry[0]) +
      '</span><span class="rank-line"><span class="rank-bar" style="display:block;width:' +
      Math.max(5, entry[1] / issues[0][1] * 100) + '%"></span></span><b class="digits">' + entry[1] + '</b></div>').join("");
    main.innerHTML = head("效果复盘", pill("暂无真实整改对照数据", "gray")) +
      '<div class="recap-grid"><article class="recap-card"><h2>研究样本快照</h2><dl><dt>' + items.length +
      ' 条去重评价</dt><dd>来自定向研究采集，不能推断酒店总体问题率。</dd><dt>' + flagged.length +
      ' 条含负向标签</dt><dd>是问题发现线索，未经门店核实。</dd><dt>' + noiseTotal(items) +
      ' 条涉及负向噪音</dt><dd>按历史模型标签汇总，仅限当前分组样本。</dd></dl></article>' +
      '<article class="recap-card"><h2>演示工单流程</h2><dl><dt>' + open +
      ' 条待处理工单</dt><dd>本地操作状态，不代表门店员工已接单。</dd><dt>' + closed +
      ' 条已关闭工单</dt><dd>其中按期关闭 ' + onTime + ' 条，按期关闭率 ' + (closed ? Math.round(onTime / closed * 100) + '%' : '待首次关单后计算') +
      '。</dd><dt>' + overdue + ' 条工单逾期未关闭</dt><dd>以本地试跑日期与工单期限比较。</dd></dl><div class="actions">' +
      actionPage("tasks", "查看工单流转 →", false) + actionPage("playbook", "查看验证 SOP", false) + '</div></article></div>' +
      '<article class="recap-card" style="margin-top:14px"><h2>问题样本数</h2><p>用于展示如何从反馈主题形成待核查假设，不等于实际投诉率。</p>' +
      (rows || '<div class="empty">当前分组没有问题标签。</div>') + '</article>' +
      '<article class="recap-card" style="margin-top:14px"><h2>接入门店后需要验证的指标</h2>' +
      '<div class="recap-grid"><div><b>反馈处置</b><p>首次响应时长、核实率、按时结案率、重复升级率。</p></div>' +
      '<div><b>住客结果</b><p>可比入住间夜内同类负向反馈数、投诉率或满意度。</p></div></div>' +
      '<div class="info">前后对比需使用可比时段和明确分母，并检查入住率、客源和平台规则等变化因素。</div></article>' +
      '<article class="recap-card" style="margin-top:14px"><div class="card-top"><div><h2>项目讲解</h2>' +
      '<p>按业务问题、运营动作、效果验证和项目边界展开。</p></div><button class="btn-line" type="button" data-action="copy-pitch">复制讲解稿</button></div>' +
      '<p id="pitch" class="wrap-text" style="margin-top:11px">我把酒店评价分析从找痛点延伸为运营问题闭环。以住客反映夜间水管噪音、影响睡眠为例，工作台可以回溯原文，先核实住客入住时间和具体房间，再由工程团队按反馈时段检查和安排复测，运营人员记录处理进展和验证依据。效果方面，我会分别观察反馈处置时长和按期结案率，再结合可比时段、入住间夜和同类负向反馈评估住客体验变化。目前使用的是55条定向研究评价和本地演示工单，没有真实门店试点，因此不把样本频次说成客诉率，也不宣称项目已经改善经营结果。下一步会访谈一线酒店运营人员，校准分级和处理流程，再用有授权的门店数据做试点验证。</p></article>';
  }
  const renderers = { home: renderHome, reviews: renderReviews, tasks: renderTasks, playbook: renderPlaybook, recap: renderRecap };
  function render() {
    document.body.dataset.page = page;
    scope.value = hotel;
    nav.innerHTML = navItems.map(item => '<button class="nav-btn" type="button" data-page="' + item[0] +
      '"' + (page === item[0] ? ' aria-current="page"' : "") + '><span class="icon ' + item[2] +
      '"></span><span>' + item[1] + '</span></button>').join("");
    renderers[page]();
  }
  function submitTask(form) {
    const review = reviews.find(item => item.id === form.dataset.review);
    if (!review) return;
    const data = new FormData(form);
    const task = {
      id: "HX-" + crypto.randomUUID().slice(0,8).toUpperCase(), title: String(data.get("title")).trim(),
      hotel: review.hotel, owner: String(data.get("owner")), priority: String(data.get("priority")),
      due: String(data.get("due")), status: "待核查", note: String(data.get("note")).trim(),
      evidenceIds: [review.id], demo: false,
      history: [{ status: "待核查", text: "从评价证据创建本地演示工单，尚未真实派单。",
        date: new Date().toLocaleString("zh-CN", { dateStyle: "medium", timeStyle: "short" }) }]
    };
    if (!task.title || !task.due || !task.note) return toast("请填写标题、处理计划和期限。");
    const activeDuplicate = tasks.find(item => item.status !== "已关闭" && item.title === task.title && item.evidenceIds.includes(review.id));
    if (activeDuplicate) {
      openTask(activeDuplicate.id);
      return toast("相同证据和标题已有待办，已打开原工单。");
    }
    tasks.unshift(task);
    const saved = persist();
    taskState = "all"; page = "tasks";
    closeDrawer(); render(); toast(saved ? "本地演示工单已创建。" : "已创建临时工单，浏览器未允许持久保存。");
  }
  function advanceTask(form) {
    const task = tasks.find(item => item.id === form.dataset.id);
    const next = task && (task.status === "待验证" ? form.elements.result.value : { "待核查": "处理中", "处理中": "待验证" }[task.status]);
    const text = String(new FormData(form).get("history") || "").trim();
    if (!task || !next) return;
    if (task.status !== form.dataset.status) { openTask(task.id); return toast("工单进度已更新，请核对最新记录。"); }
    if (!text) return toast("请填写处理记录或验证依据。");
    task.status = next;
    if (next === "已关闭") task.closedDate = nextDate(0);
    task.history.push({ status: next, text: text,
      date: new Date().toLocaleString("zh-CN", { dateStyle: "medium", timeStyle: "short" }) });
    const saved = persist();
    openTask(task.id);
    render();
    toast(saved ? "本地演示进度已更新为“" + next + "”。" : "进度仅保存在当前页面，刷新后可能丢失。");
  }

  nav.addEventListener("click", event => {
    const button = event.target.closest("[data-page]");
    if (!button) return;
    page = button.dataset.page; render(); main.focus({ preventScroll: true }); window.scrollTo(0,0);
  });
  main.addEventListener("click", event => {
    const target = event.target.closest("[data-page],[data-action],[data-topic],[data-state]");
    if (!target) return;
    if (target.dataset.page) {
      page = target.dataset.page;
      if (page === "reviews") { topic = ""; query = ""; rating = ""; mood = "all"; pageIndex = 0; }
      if (page === "tasks") taskState = target.matches(".stat") ? "open" : "all";
      render(); window.scrollTo(0,0); return;
    }
    if (target.dataset.state) { taskState = target.dataset.state; render(); return; }
    if (target.dataset.topic || target.dataset.action === "high-score") {
      topic = target.dataset.topic || ""; page = "reviews"; rating = topic ? "" : "high"; mood = "negative"; query = ""; pageIndex = 0;
      render(); window.scrollTo(0,0); return;
    }
    if (target.dataset.action === "review") openReview(target.dataset.id);
    else if (target.dataset.action === "task") openTask(target.dataset.id);
    else if (target.dataset.action === "filter") { page = "reviews"; mood = "negative"; render(); }
    else if (target.dataset.action === "clear") { topic = ""; rating = ""; mood = "all"; query = ""; render(); }
    else if (target.dataset.action === "prev") { pageIndex = Math.max(0, pageIndex - 1); render(); }
    else if (target.dataset.action === "next") { pageIndex += 1; render(); }
    else if (target.dataset.action === "copy-pitch") copyPitch(target);
  });
  main.addEventListener("input", event => {
    if (!event.target.matches(".search") || event.isComposing) return;
    query = event.target.value; pageIndex = 0;
    const cursor = event.target.selectionStart;
    renderReviews();
    const search = main.querySelector(".search");
    search.focus(); search.setSelectionRange(cursor, cursor);
  });
  main.addEventListener("change", event => {
    if (event.target.id === "topic-filter") topic = event.target.value;
    else if (event.target.id === "mood-filter") mood = event.target.value;
    else if (event.target.id === "rating-filter") rating = event.target.value;
    else return;
    pageIndex = 0; render();
  });
  scope.addEventListener("change", () => { hotel = scope.value; pageIndex = 0; render(); });
  window.addEventListener("storage", event => {
    if (event.key === storageKey) { tasks = loadTasks(); render(); }
  });
  drawer.addEventListener("submit", event => {
    if (event.target.id === "task-form") { event.preventDefault(); submitTask(event.target); }
    if (event.target.id === "advance-form") { event.preventDefault(); advanceTask(event.target); }
  });
  drawer.addEventListener("click", event => {
    const target = event.target.closest("[data-action]");
    if (!target) return;
    if (target.dataset.action === "close") closeDrawer();
    else if (target.dataset.action === "review") openReview(target.dataset.id);
    else if (target.dataset.action === "task") openTask(target.dataset.id);
    else if (target.dataset.action === "create") {
      const review = reviews.find(item => item.id === target.dataset.id);
      if (review) createForm(review);
    }
  });
  dialog.addEventListener("click", event => { if (event.target === dialog) closeDrawer(); });
  scope.innerHTML = '<option value="all">全部酒店</option>' + [...new Set(reviews.map(item => item.hotel))]
    .sort().map(value => '<option value="' + esc(value) + '">酒店 ' + esc(value) + '</option>').join("");
  render();
  async function copyPitch(button) {
    const pitch = document.querySelector("#pitch")?.textContent;
    if (!pitch) return;
    try {
      await navigator.clipboard.writeText(pitch);
      toast("项目讲解稿已复制。");
    } catch {
      const text = document.createElement("textarea");
      text.value = pitch;
      document.body.appendChild(text);
      text.select();
      const copied = document.execCommand("copy");
      text.remove();
      toast(copied ? "项目讲解稿已复制。" : "选择并复制页面中的项目讲解稿。");
      if (!copied) document.querySelector("#pitch")?.focus();
    }
    button.focus();
  }
})();
