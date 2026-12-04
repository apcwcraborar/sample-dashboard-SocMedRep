const reports = [
  {
    id: "RPT-0248",
    platform: "Facebook",
    title: "Polling places will close at 2 PM on election day",
    summary: "A widely shared post claims voting hours have been shortened nationwide.",
    description: "The post says all polling places will close at 2 PM and urges voters to arrive early. It includes a cropped graphic styled like an official announcement, but does not name a source or link to a notice.",
    status: "Under verification",
    classification: "Voting Procedures",
    urgency: "High",
    reportedAt: "2026-11-18T10:42:00",
    engagement: { likes: "2,481", shares: "1,206", comments: "384" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "COMELEC — Voter information", url: "https://comelec.gov.ph/" }
    ],
    ai: { assisted: true, use: "Flagged unusual voting-hour language, grouped matching reports, and surfaced likely source material. A human fact-checker is reviewing the claim." }
  },
  {
    id: "RPT-0247",
    platform: "TikTok",
    title: "New voter registration is open on election day",
    summary: "A short video says voters can register at any polling place on election day.",
    description: "The creator tells viewers who are not on the voters list to register at the polling place on election day. The current registration period and eligibility rules are published by the election commission; the video does not cite them.",
    status: "False",
    classification: "Voter Eligibility",
    urgency: "Critical",
    reportedAt: "2026-11-18T09:15:00",
    engagement: { likes: "8,912", shares: "4,107", comments: "1,536" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "COMELEC — Voter registration information", url: "https://comelec.gov.ph/" }
    ],
    ai: { assisted: true, use: "Transcribed the video, matched its registration claim to official guidance, and highlighted the relevant dates. The final rating was reviewed by an editor." }
  },
  {
    id: "RPT-0246",
    platform: "X",
    title: "Official advisory announces a change to ballot colors",
    summary: "An account shares an alleged election advisory with an unfamiliar ballot design.",
    description: "A post attributes a new ballot color scheme to the election commission and asks voters to share the advisory. The attached image has no verifiable document number or matching publication on the official website.",
    status: "Misleading",
    classification: "Fake Official Advisories",
    urgency: "Medium",
    reportedAt: "2026-11-17T16:08:00",
    engagement: { likes: "1,273", shares: "693", comments: "201" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "COMELEC — Announcements", url: "https://comelec.gov.ph/" }
    ],
    ai: { assisted: false, use: "This report was reviewed without AI assistance." }
  },
  {
    id: "RPT-0245",
    platform: "Instagram",
    title: "Candidate endorses a campaign giveaway",
    summary: "A sponsored-looking post offers cash prizes in exchange for voter details.",
    description: "The post uses a candidate's name and portrait to promote a giveaway that requests personal information. The campaign's public channels have not confirmed the promotion, and the account handle differs from the verified account.",
    status: "Accurate",
    classification: "Digital Impersonation",
    urgency: "High",
    reportedAt: "2026-11-17T13:26:00",
    engagement: { likes: "5,608", shares: "1,944", comments: "812" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "National Privacy Commission — Online safety", url: "https://privacy.gov.ph/" }
    ],
    ai: { assisted: true, use: "Helped compare account names and image variants to find likely impersonation. The report's classification and evidence were confirmed by a human reviewer." }
  },
  {
    id: "RPT-0244",
    platform: "YouTube",
    title: "Old results graphic presented as a live update",
    summary: "A reposted results graphic is circulating without its original date or context.",
    description: "The video presents an archived election results graphic as if it were a current live count. The figures belong to a previous election cycle, and the original publication date was removed from the repost.",
    status: "Outdated",
    classification: "Election Results",
    urgency: "Low",
    reportedAt: "2026-11-16T08:54:00",
    engagement: { likes: "924", shares: "318", comments: "142" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "COMELEC — Election results", url: "https://comelec.gov.ph/" }
    ],
    ai: { assisted: false, use: "This report was reviewed without AI assistance." }
  },
  {
    id: "RPT-0243",
    platform: "Reddit",
    title: "A viral claim about voting locations",
    summary: "A community post lists locations that cannot yet be matched to an official notice.",
    description: "The post lists several purported voting locations but gives no precinct numbers or official source. The information is not yet independently confirmed, so readers should check their assigned polling place through official election channels.",
    status: "Inconclusive",
    classification: "Voting Location",
    urgency: "Medium",
    reportedAt: "2026-11-15T12:11:00",
    engagement: { likes: "407", shares: "85", comments: "166" },
    sources: [
      { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" },
      { label: "COMELEC — Voter information", url: "https://comelec.gov.ph/" }
    ],
    ai: { assisted: true, use: "Clustered similar location reports and summarized the missing evidence for the reviewer. No location was treated as confirmed by the AI." }
  }
];

const platformIcons = {
  Facebook: "f",
  Instagram: "◎",
  Threads: "@",
  Reddit: "●",
  X: "𝕏",
  TikTok: "♪",
  YouTube: "▶"
};
const statuses = ["Unverified", "Under verification", "Accurate", "False", "Misleading", "Outdated", "Satire/Parody", "Inconclusive"];
const reportList = document.querySelector("#report-list");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const dialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dateFormatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" });

function statusClass(status) {
  return `status-${status.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
}

function urgencyClass(urgency) {
  return `urgency-${urgency.toLowerCase()}`;
}

function formatDate(value) {
  return dateFormatter.format(new Date(value));
}

function formatTime(value) {
  return timeFormatter.format(new Date(value));
}

function renderMetrics() {
  const latest = reports.reduce((newest, report) => report.reportedAt > newest.reportedAt ? report : newest, reports[0]);
  const completed = reports.filter(({ status }) => !["Unverified", "Under verification"].includes(status)).length;
  const pending = reports.filter(({ status }) => status === "Under verification").length;
  document.querySelector("#total-count").textContent = reports.length;
  document.querySelector("#verified-count").textContent = completed;
  document.querySelector("#pending-count").textContent = pending;
  document.querySelector("#latest-date").textContent = formatDate(latest.reportedAt);
  document.querySelector("#latest-time").textContent = `${formatTime(latest.reportedAt)} · Most recent report`;
  document.querySelector("#nav-count").textContent = reports.length;
  document.querySelector("#section-count").textContent = reports.length;
  document.querySelector("#today-label").textContent = dateFormatter.format(new Date());
}

function renderFilterOptions() {
  statuses.forEach((status) => {
    const option = document.createElement("option");
    option.value = status;
    option.textContent = status;
    statusFilter.append(option);
  });
}

function makeReportCard(report) {
  const card = document.createElement("article");
  card.className = "report-card";
  card.innerHTML = `
    <div class="claim-block">
      <div class="claim-topline"><span class="platform-icon platform-${report.platform.toLowerCase()}" aria-label="${report.platform}">${platformIcons[report.platform]}</span><span class="platform-name">${report.platform}</span><span class="platform-name">·</span><span class="platform-name">${report.id}</span></div>
      <div class="claim-title">${report.title}</div>
      <div class="claim-summary">${report.summary}</div>
      <a class="source-preview" href="${report.sources[0].url}" target="_blank" rel="noopener noreferrer">${report.sources.length} source link${report.sources.length === 1 ? "" : "s"} ↗</a>
    </div>
    <div class="report-status-block"><span class="field-label">Verification status</span><span class="status-badge ${statusClass(report.status)}">${report.status}</span></div>
    <div class="report-category-block"><span class="field-label">Classification</span><div class="classification-text">${report.classification}</div></div>
    <div class="report-urgency-block"><span class="field-label">Urgency</span><span class="urgency-badge ${urgencyClass(report.urgency)}">${report.urgency}</span></div>
    <div class="report-date-block"><span class="field-label">Reported</span><div class="report-date">${formatDate(report.reportedAt)}<span>${formatTime(report.reportedAt)}</span></div></div>
    <button class="open-report" type="button" aria-label="View details for ${report.id}" title="View report details">›</button>
  `;
  card.querySelector(".open-report").addEventListener("click", () => openReport(report));
  card.addEventListener("click", (event) => {
    if (!event.target.closest("button, a")) openReport(report);
  });
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${report.platform} report: ${report.title}. ${report.status}. Activate to view details.`);
  card.addEventListener("keydown", (event) => {
    if (event.target === card && ["Enter", " "].includes(event.key)) {
      event.preventDefault();
      openReport(report);
    }
  });
  return card;
}

function renderReports() {
  const query = searchInput.value.trim().toLowerCase();
  const selectedStatus = statusFilter.value;
  const visible = reports.filter((report) => {
    const matchesStatus = selectedStatus === "all" || report.status === selectedStatus;
    const searchable = [report.id, report.platform, report.title, report.summary, report.classification, report.status, report.urgency].join(" ").toLowerCase();
    return matchesStatus && searchable.includes(query);
  });
  reportList.replaceChildren(...visible.map(makeReportCard));
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#section-count").textContent = visible.length;
}

function openReport(report) {
  dialogContent.innerHTML = `
    <div class="dialog-head">
      <div><div class="dialog-kicker">${report.id} · REPORTED ${formatDate(report.reportedAt)} AT ${formatTime(report.reportedAt)}</div><h2 id="dialog-title">${report.title}</h2></div>
      <button class="dialog-close" type="button" aria-label="Close report details">×</button>
    </div>
    <div class="dialog-body">
      <div class="dialog-meta">
        <span class="platform-icon platform-${report.platform.toLowerCase()}" aria-label="${report.platform}">${platformIcons[report.platform]}</span>
        <span class="platform-name">${report.platform}</span>
        <span class="status-badge ${statusClass(report.status)}">${report.status}</span>
        <span class="urgency-badge ${urgencyClass(report.urgency)}">${report.urgency} urgency</span>
      </div>
      <section class="detail-section"><h3>Full description</h3><p>${report.description}</p></section>
      <section class="detail-section"><h3>Classification</h3><p>${report.classification}</p></section>
      <section class="detail-section"><h3>Post engagement</h3><div class="detail-grid">
        <div class="detail-stat"><span>Likes / reactions</span><strong>${report.engagement.likes}</strong></div>
        <div class="detail-stat"><span>Shares / reposts</span><strong>${report.engagement.shares}</strong></div>
        <div class="detail-stat"><span>Comments</span><strong>${report.engagement.comments}</strong></div>
      </div></section>
      <section class="detail-section"><h3>Verified sources</h3><ul class="source-list">${report.sources.map(({ label, url }) => `<li><a href="${url}" target="_blank" rel="noopener noreferrer">${label} ↗</a></li>`).join("")}</ul></section>
      <section class="detail-section ai-note"><h3>${report.ai.assisted ? "✦ AI-assisted review" : "Human-led review"}</h3><p>${report.ai.use}</p></section>
    </div>
  `;
  dialogContent.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.showModal();
  dialog.querySelector(".dialog-close").focus();
}

renderMetrics();
renderFilterOptions();
renderReports();
searchInput.addEventListener("input", renderReports);
statusFilter.addEventListener("change", renderReports);
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
