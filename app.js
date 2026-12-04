const OFFICIAL = { label: "COMELEC — Official website", url: "https://comelec.gov.ph/" };
const NOAI = { assisted: false, tool: "None", use: "No AI tool was used for this report." };

// NOTE: originalUrl values are placeholders. Replace with real post links if needed.
const reports = [
  {
    id: "RPT-0248", platform: "Facebook",
    title: "Polling places will close at 2 PM on election day",
    summary: "A widely shared post claims voting hours have been shortened nationwide.",
    claim: "The post says all polling places will close at 2 PM and urges voters to arrive early. It uses a cropped graphic styled like an official announcement but names no source.",
    verified: "No official notice shows a change in voting hours. Voting hours are announced by COMELEC through its official channels.",
    action: "Check official COMELEC channels for voting hours before sharing the post.",
    impact: "High. Voters may leave early or skip voting because of the wrong closing time.",
    status: "Under verification", classification: "Voting Procedures", urgency: "High",
    postedAt: "2026-11-18T08:30:00", reportedAt: "2026-11-18T10:42:00", reporter: "Citizen report via hotline",
    originalUrl: "https://www.facebook.com/",
    engagement: { likes: "2,481", shares: "1,206", comments: "384", views: "41,200" },
    sources: [OFFICIAL, { label: "COMELEC — Voter information", url: "https://comelec.gov.ph/" }],
    ai: { assisted: true, tool: "Gemini", use: "Flagged unusual voting-hour language and grouped matching reports. A human fact-checker is reviewing the claim." }
  },
  {
    id: "RPT-0247", platform: "TikTok",
    title: "New voter registration is open on election day",
    summary: "A short video says voters can register at any polling place on election day.",
    claim: "The creator tells viewers who are not on the voters list to register at the polling place on election day. The video does not cite any official rule.",
    verified: "Voter registration is closed on election day. Registration periods and eligibility rules are published by COMELEC.",
    action: "Confirm your registration status through COMELEC before election day. Do not share the video.",
    impact: "Critical. Unregistered voters may go to polling places and be turned away.",
    status: "False", classification: "Voter Eligibility", urgency: "Critical",
    postedAt: "2026-11-17T20:10:00", reportedAt: "2026-11-18T09:15:00", reporter: "Monitoring team",
    originalUrl: "https://www.tiktok.com/",
    engagement: { likes: "8,912", shares: "4,107", comments: "1,536", views: "212,000" },
    sources: [OFFICIAL, { label: "COMELEC — Voter registration information", url: "https://comelec.gov.ph/" }],
    ai: { assisted: true, tool: "Gemini", use: "Transcribed the video and matched its claim to official guidance. The final rating was reviewed by an editor." }
  },
  {
    id: "RPT-0246", platform: "X",
    title: "Official advisory announces a change to ballot colors",
    summary: "An account shares an alleged election advisory with an unfamiliar ballot design.",
    claim: "A post attributes a new ballot color scheme to the election commission and asks voters to share it. The image has no document number.",
    verified: "No matching advisory exists on the official COMELEC website.",
    action: "Do not share. Check the COMELEC announcements page for real advisories.",
    impact: "Medium. It may confuse voters and make real ballots look fake.",
    status: "Misleading", classification: "Fake Official Advisories", urgency: "Medium",
    postedAt: "2026-11-17T14:00:00", reportedAt: "2026-11-17T16:08:00", reporter: "Citizen report via form",
    originalUrl: "https://x.com/",
    engagement: { likes: "1,273", shares: "693", comments: "201", views: "18,900" },
    sources: [OFFICIAL, { label: "COMELEC — Announcements", url: "https://comelec.gov.ph/" }],
    ai: NOAI
  },
  {
    id: "RPT-0245", platform: "Instagram",
    title: "Fake schedule of election activities circulating online",
    summary: "A post claims a changed schedule of election activities. COMELEC debunks the fake schedule of activities.",
    claim: "The post shows a calendar with moved dates for election activities and tells voters to follow it. The account is not an official COMELEC account.",
    verified: "COMELEC has debunked this schedule. The official schedule of activities is published on its website.",
    action: "Follow only the schedule posted by COMELEC and report the post.",
    impact: "High. Voters and volunteers may miss real activities because of wrong dates.",
    status: "False", classification: "Fake Official Advisories", urgency: "High",
    postedAt: "2026-11-17T11:15:00", reportedAt: "2026-11-17T13:26:00", reporter: "Monitoring team",
    originalUrl: "https://www.instagram.com/",
    engagement: { likes: "5,608", shares: "1,944", comments: "812", views: "97,300" },
    sources: [OFFICIAL, { label: "COMELEC — Election calendar", url: "https://comelec.gov.ph/" }],
    ai: { assisted: true, tool: "Gemini", use: "Compared the posted dates with the official calendar. A human reviewer confirmed the result." }
  },
  {
    id: "RPT-0244", platform: "YouTube",
    title: "Old results graphic presented as a live update",
    summary: "A reposted results graphic is circulating without its original date or context.",
    claim: "The video presents an archived results graphic as a current live count. The original publication date was removed from the repost.",
    verified: "The figures belong to a previous election cycle. Official results are published by COMELEC.",
    action: "Check official COMELEC results pages for current counts.",
    impact: "Low. It may mislead viewers about who is leading.",
    status: "Outdated", classification: "Election Results", urgency: "Low",
    postedAt: "2026-11-16T06:30:00", reportedAt: "2026-11-16T08:54:00", reporter: "Citizen report via form",
    originalUrl: "https://www.youtube.com/",
    engagement: { likes: "924", shares: "318", comments: "142", views: "12,400" },
    sources: [OFFICIAL, { label: "COMELEC — Election results", url: "https://comelec.gov.ph/" }],
    ai: NOAI
  },
  {
    id: "RPT-0243", platform: "Reddit",
    title: "A viral claim about voting locations",
    summary: "A community post lists locations that cannot yet be matched to an official notice.",
    claim: "The post lists several purported voting locations with no precinct numbers or official source.",
    verified: "The locations could not be confirmed. Assigned polling places are listed through official election channels.",
    action: "Check your assigned polling place through COMELEC before going.",
    impact: "Medium. Voters may go to the wrong place.",
    status: "Inconclusive", classification: "Voting Location", urgency: "Medium",
    postedAt: "2026-11-15T09:40:00", reportedAt: "2026-11-15T12:11:00", reporter: "Monitoring team",
    originalUrl: "https://www.reddit.com/",
    engagement: { likes: "407", shares: "85", comments: "166", views: "6,800" },
    sources: [OFFICIAL, { label: "COMELEC — Voter information", url: "https://comelec.gov.ph/" }],
    ai: { assisted: true, tool: "Gemini", use: "Clustered similar location reports and summarized missing evidence. No location was treated as confirmed by the AI." }
  }
];

const platformIcons = { Facebook: "f", Instagram: "◎", Threads: "@", Reddit: "●", X: "𝕏", TikTok: "♪", YouTube: "▶" };
const statuses = ["Unverified", "Under verification", "Accurate", "False", "Misleading", "Outdated", "Satire/Parody", "Inconclusive"];
const reportList = document.querySelector("#report-list");
const searchInput = document.querySelector("#search-input");
const statusFilter = document.querySelector("#status-filter");
const dialog = document.querySelector("#detail-dialog");
const dialogContent = document.querySelector("#dialog-content");
const dateFormatter = new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("en", { hour: "numeric", minute: "2-digit" });

const statusClass = (s) => `status-${s.toLowerCase().replaceAll(/[^a-z0-9]+/g, "-").replace(/-$/, "")}`;
const urgencyClass = (u) => `urgency-${u.toLowerCase()}`;
const formatDate = (v) => dateFormatter.format(new Date(v));
const formatTime = (v) => timeFormatter.format(new Date(v));

function renderMetrics() {
  const latest = reports.reduce((n, r) => (r.reportedAt > n.reportedAt ? r : n), reports[0]);
  document.querySelector("#total-count").textContent = reports.length;
  document.querySelector("#verified-count").textContent = reports.filter((r) => !["Unverified", "Under verification"].includes(r.status)).length;
  document.querySelector("#pending-count").textContent = reports.filter((r) => r.status === "Under verification").length;
  document.querySelector("#latest-date").textContent = formatDate(latest.reportedAt);
  document.querySelector("#latest-time").textContent = `${formatTime(latest.reportedAt)} · Most recent report`;
  document.querySelector("#section-count").textContent = reports.length;
}

function renderStatusBars() {
  const counts = statuses.map((s) => [s, reports.filter((r) => r.status === s).length]);
  const max = Math.max(...counts.map(([, n]) => n), 1);
  document.querySelector("#status-bars").innerHTML = counts.map(([s, n]) => `
    <div class="bar-row">
      <span class="bar-label">${s}</span>
      <div class="bar-track"><div class="bar-fill bar-${statusClass(s)}" style="width:${(n / max) * 100}%"></div></div>
      <strong class="bar-count">${n}</strong>
    </div>`).join("");
}

function renderFilterOptions() {
  statuses.forEach((s) => {
    const o = document.createElement("option");
    o.value = o.textContent = s;
    statusFilter.append(o);
  });
}

function makeReportCard(r) {
  const card = document.createElement("article");
  card.className = "report-card";
  card.tabIndex = 0;
  card.setAttribute("aria-label", `${r.platform} report: ${r.title}. ${r.status}.`);
  card.innerHTML = `
    <div class="claim-block">
      <div class="claim-topline"><span class="platform-icon" aria-label="${r.platform}">${platformIcons[r.platform]}</span><span>${r.platform} · ${r.id}</span></div>
      <div class="claim-title">${r.title}</div>
      <div class="claim-summary">${r.summary}</div>
      <a class="source-preview" href="${r.sources[0].url}" target="_blank" rel="noopener noreferrer">${r.sources.length} source links ↗</a>
    </div>
    <div><span class="field-label">Verification status</span><span class="status-badge ${statusClass(r.status)}">${r.status}</span></div>
    <div><span class="field-label">Classification</span><div class="classification-text">${r.classification}</div></div>
    <div><span class="field-label">Urgency</span><span class="urgency-badge ${urgencyClass(r.urgency)}">${r.urgency}</span></div>
    <div><span class="field-label">Reported</span><div class="report-date">${formatDate(r.reportedAt)}<span>${formatTime(r.reportedAt)}</span></div></div>
    <button class="view-btn" type="button" aria-label="View details for ${r.id}">View details</button>`;
  card.querySelector(".view-btn").addEventListener("click", () => openReport(r));
  card.addEventListener("click", (e) => { if (!e.target.closest("button, a")) openReport(r); });
  card.addEventListener("keydown", (e) => {
    if (e.target === card && ["Enter", " "].includes(e.key)) { e.preventDefault(); openReport(r); }
  });
  return card;
}

function renderReports() {
  const q = searchInput.value.trim().toLowerCase();
  const sel = statusFilter.value;
  const visible = reports.filter((r) => {
    const text = [r.id, r.platform, r.title, r.summary, r.classification, r.status, r.urgency].join(" ").toLowerCase();
    return (sel === "all" || r.status === sel) && text.includes(q);
  });
  reportList.replaceChildren(...visible.map(makeReportCard));
  document.querySelector("#empty-state").hidden = visible.length > 0;
  document.querySelector("#section-count").textContent = visible.length;
}

function openReport(r) {
  const row = (k, v) => `<div class="detail-row"><span>${k}</span><strong>${v}</strong></div>`;
  dialogContent.innerHTML = `
    <div class="dialog-head">
      <div>
        <div class="dialog-kicker">${r.id} · REPORTED ${formatDate(r.reportedAt)} AT ${formatTime(r.reportedAt)}</div>
        <h2 id="dialog-title">${r.title}</h2>
        <div class="dialog-badges">
          <span class="chip">${r.classification}</span>
          <span class="urgency-badge ${urgencyClass(r.urgency)}">${r.urgency} urgency</span>
          <span class="status-badge ${statusClass(r.status)}">${r.status}</span>
        </div>
      </div>
      <button class="dialog-close" type="button" aria-label="Close report details">×</button>
    </div>
    <div class="dialog-body">
      <div>
        <div class="block"><h3>Claim</h3><p>${r.claim}</p></div>
        <div class="block"><h3>Verified information</h3><p>${r.verified}</p></div>
        <div class="block action"><h3>Recommended action</h3><p>${r.action}</p></div>
      </div>
      <div>
        <div class="side-panel"><h3>Details</h3>
          ${row("Platform", `${platformIcons[r.platform]} ${r.platform}`)}
          ${row("Posted", `${formatDate(r.postedAt)}, ${formatTime(r.postedAt)}`)}
          ${row("Reported", `${formatDate(r.reportedAt)}, ${formatTime(r.reportedAt)}`)}
          ${row("Source", r.reporter)}
        </div>
        <div class="impact"><h3>Potential impact</h3><p>${r.impact}</p></div>
        <div class="side-panel"><h3>Engagement</h3><div class="stats">
          <div class="stat"><span>Likes</span><strong>${r.engagement.likes}</strong></div>
          <div class="stat"><span>Comments</span><strong>${r.engagement.comments}</strong></div>
          <div class="stat"><span>Shares</span><strong>${r.engagement.shares}</strong></div>
          <div class="stat"><span>Views</span><strong>${r.engagement.views}</strong></div>
        </div></div>
      </div>
      <div class="sources-block">
        <h3>Official sources</h3>
        <ul>${r.sources.map((s) => `<li><a href="${s.url}" target="_blank" rel="noopener noreferrer">${s.label} ↗</a></li>`).join("")}</ul>
        <a class="orig-link" href="${r.originalUrl}" target="_blank" rel="noopener noreferrer">Original Post Link ↗</a>
      </div>
      <div class="ai-note" role="note">
        <h3>ⓘ AI assistance disclaimer</h3>
        <p><strong>${r.ai.assisted ? "AI-assisted" : "Not AI-assisted"}${r.ai.assisted ? ` · Tool: ${r.ai.tool}` : ""}.</strong> ${r.ai.use}</p>
      </div>
    </div>`;
  dialogContent.querySelector(".dialog-close").addEventListener("click", () => dialog.close());
  dialog.showModal();
  dialog.scrollTop = 0;
  dialog.querySelector(".dialog-close").focus();
}

renderMetrics();
renderStatusBars();
renderFilterOptions();
renderReports();
searchInput.addEventListener("input", renderReports);
statusFilter.addEventListener("change", renderReports);
dialog.addEventListener("click", (e) => { if (e.target === dialog) dialog.close(); });
