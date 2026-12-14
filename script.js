// 1. Lowercase 'function' + attach to window so the editor knows HTML uses it
window.pvaasToggle = function () {
  const side = document.getElementById("pvaasSidebar");
  const over = document.getElementById("pvaasOverlay");
  side.classList.toggle("active");
  over.classList.toggle("hidden");
};

const pages = {
  home: `
    <main class="min-h-screen flex flex-col items-center px-6 py-20 gap-24">
      <div class="w-full max-w-6xl flex flex-col items-center text-center gap-10">
        <div class="w-full max-w-[500px] md:max-w-[700px]">
          <img class="w-full rounded-3xl shadow-2xl border border-white/5" src="Our logo with bg.jpg" alt="PVAAS Logo" />
        </div>
        <div class="flex flex-col gap-4">
          <h1 class="font-black text-7xl md:text-9xl tracking-tighter text-gradient uppercase">PVAAS</h1>
          <h2 class="text-3xl md:text-5xl font-light tracking-[0.5em] text-gray-400 uppercase">Animation Group</h2>
        </div>
      </div>
      <div class="w-full max-w-5xl glass-card p-10 md:p-20 rounded-[40px] text-center">
        <p class="text-2xl md:text-4xl leading-relaxed font-medium text-gray-200">
          "We are a community of <span class="text-cyan-400 font-bold">passionate animators</span> and creators dedicated to bringing stories to life through motion."
        </p>
      </div>
      <div class="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
        <div class="glass-card p-12 rounded-3xl border-l-8 border-cyan-500"><h3 class="text-5xl font-black italic uppercase">"Making the still, move."</h3><p class="text-gray-500 text-xl tracking-widest uppercase">The Core Vision</p></div>
        <div class="glass-card p-12 rounded-3xl border-l-8 border-purple-500"><h3 class="text-5xl font-black italic uppercase">"Crafting motion, emotion."</h3><p class="text-gray-500 text-xl tracking-widest uppercase">Our Philosophy</p></div>
        <div class="glass-card p-12 rounded-3xl border-l-8 border-green-500"><h3 class="text-5xl font-black italic uppercase">"Where ideas get wings."</h3><p class="text-gray-500 text-xl tracking-widest uppercase">Creative Freedom</p></div>
        <div class="glass-card p-12 rounded-3xl border-l-8 border-pink-500"><h3 class="text-5xl font-black italic uppercase">"Believe in the art."</h3><p class="text-gray-500 text-xl tracking-widest uppercase">Pure Believability</p></div>
      </div>
    </main>`,

  plans: `
    <div class="container" style="max-width:600px; margin:auto; padding:20px 10px; display:flex; flex-direction:column; align-items:center;">
        <p class="extra-label" style="font-size: 9px; text-transform: uppercase; color: #475569; letter-spacing: 1px;">Explore the Hierarchy</p>
        <div class="main-plan-heading">Plan 1</div>
        <div class="columns-container">
            <div class="column">
                <div class="team-label">Team 1</div>
                <div class="node">Dafugboom</div><div class="arrow">↓</div>
                <div class="node">Alen Becken</div><div class="arrow">↓</div>
                <div class="node">Naruto</div><div class="arrow">↓</div>
                <div class="node">Jujutsu Kaisen</div><div class="arrow">↓</div>
                <div class="node">My Hero Academia</div><div class="arrow">↓</div>
                <div class="node">Baki Hanma</div><div class="arrow">↓</div>
                <div class="node">Bleach</div><div class="arrow">↓</div>
                <div class="node">One Piece</div>
            </div>
            <div class="column">
                <div class="team-label team-2-label">Team 2</div>
                <div class="node pink-node">TOFI</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Demon Slayer</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Pokemon</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Doraemon</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Eminame</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Huyans Dojo</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Cosmic Wave</div><div class="arrow arrow-pink">↓</div>
                <div class="node pink-node">Raid Wimpes</div>
            </div>
        </div>
        <div class="center-flow" style="width: 100%; margin-top: 5px; display:flex; flex-direction:column; align-items:center;">
            <div class="arrow">↓</div><p style="font-size:9px; color:#475569;">Core Connection</p>
            <div class="node">Dream Workers</div><div class="arrow">↓</div>
            <div class="node">Vibe Guide</div><div class="arrow">↓</div>
            <div class="node">NUEKI</div><div class="arrow">↓</div>
            <div class="node">Tokyo Ghoul</div><div class="arrow">↓</div>
            <div class="node" style="border-width:2px; font-weight:bold;">Your Name</div>
        </div>
        <div class="plan-divider"></div>
        <div class="main-plan-heading">Plan 2</div>
        <div class="studio-grid">
            <div class="studio-card"><h3>1. PVAAS</h3><p>Main Hub. Central control center.</p></div>
            <div class="studio-card"><h3>2. Angel</h3><p>Animated films & pro movies.</p></div>
            <div class="studio-card"><h3>3. Cross</h3><p>Casual Stickmen animation studio.</p></div>
            <div class="studio-card butterfly"><h3>4. Butterfly</h3><p>Planned expansion for female creators.</p></div>
        </div>
    </div>`,

  members: `
    <div class="team-container">
      <h1>PVAAS Animation Group</h1>
      <div class="section-label">LEADERS</div>
      <table>
        <thead><tr><th>Members</th><th>Duty</th></tr></thead>
        <tbody>
          <tr><td><span class="leader-tag">1st Leader</span> Pranjal</td><td class="duty-text">Web designer, Animator, Coder</td></tr>
          <tr><td><span class="leader-tag">2nd Leader</span> Veer</td><td class="duty-text">Fight Scene, Animator</td></tr>
          <tr><td><span class="leader-tag">3rd Leader</span> Abhishek</td><td class="duty-text">Singer, Social Media</td></tr>
          <tr><td><span class="leader-tag">4th Leader</span> Ayush</td><td class="duty-text">Graphic Coder</td></tr>
          <tr><td><span class="leader-tag">5th Leader</span> Soumya / Sankalp</td><td class="duty-text">Clothes & Character Designer / Manager</td></tr>
        </tbody>
      </table>
      <div class="section-label">MEMBERS</div>
      <table>
        <tbody>
          <tr><td>Vishesh</td><td class="duty-text">Coding, Story</td></tr>
          <tr><td>Prakhyat</td><td class="duty-text">Social Media</td></tr>
          <tr><td>Atul Chaturvedi</td><td class="duty-text">Social Media</td></tr>
          <tr><td>Ansh</td><td class="duty-text">Social Media</td></tr>
          <tr><td>Adavya</td><td class="duty-text">Social Media</td></tr>
          <tr><td>Ansh Patel</td><td class="duty-text">Social Media / Character Designer</td></tr>
          <tr><td>Jitendra Patel</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>Prateek</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>Shashank Sir</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>Anand Sir</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>JSD_Shivam_Gurjar</td><td class="duty-text">Versatile Member</td></tr>
          <tr><td>Ankit Sir</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>Ankit bhaiya</td><td class="duty-text">Website Designer and Coder</td></tr>
          <tr><td>Jatin</td><td class="duty-text">Not decided yet</td></tr>
          <tr><td>Sanskar Khatri</td><td class="duty-text">Singer and Voice Dubbing</td></tr>
        </tbody>
      </table>
      <div id="newJoinersSection" style="display: none">
        <div class="section-label" style="background: #f472b6; color: white">NEW JOINERS (WEBSITE)</div>
        <table><tbody id="dynamicMembersBody"></tbody></table>
      </div>
    </div>`,

  join: `
    <div class="join-us-section">
      <div class="signup-card">
        <h2>PVAAS ANIMATION</h2>
        <p class="sub-text">Apni details bhariye aur studio join karein</p>
        <div class="form-group"><label>Full Name</label><input type="text" id="userName" placeholder="Pura Naam Likhein" required /></div>
        <div class="form-group"><label>Age (Umar)</label><input type="number" id="userAge" placeholder="Umar Likhein" required /></div>
        <div class="form-group"><label>Mobile Number</label><input type="tel" id="userPhone" placeholder="+91 00000-00000" required /></div>
        <div class="form-group"><label>Email Address</label><input type="email" id="userEmail" placeholder="example@email.com" required /></div>
        <div class="form-group">
          <label>Choose Your Work</label>
          <select id="workTag" onchange="toggleCustom(this)">
            <option value="Animator">Animator</option>
            <option value="Web Designer">Web Designer</option>
            <option value="Coder / Programmer">Coder / Programmer</option>
            <option value="Social Media">Social Media</option>
            <option value="Other">Other</option>
          </select>
          <div id="customWorkContainer"><input type="text" id="customInput" placeholder="Aap kya kaam karna chahte hain?" /></div>
        </div>
        <button class="join-btn" onclick="joinStudio()">JOIN GROUP</button>
      </div>
    </div>`,
};

/**
 * @param {'home' | 'plans' | 'members' | 'join'} pageKey
 */
window.loadPage = function (pageKey) {
  const main = document.getElementById("main-content");
  main.innerHTML = pages[pageKey];
  window.scrollTo(0, 0);

  if (pageKey === "join") {
    document.body.style.backgroundColor = "#eefc54";
  } else {
    document.body.style.backgroundColor = "#050a14";
  }

  if (pageKey === "members") {
    const tableBody = document.getElementById("dynamicMembersBody");
    const section = document.getElementById("newJoinersSection");
    /** @type {{ name: string, duty: string }[]} */
    const newMembers = JSON.parse(localStorage.getItem("pvaasMembers")) || [];
    if (newMembers.length > 0) {
      section.style.display = "block";
      tableBody.innerHTML = newMembers
        .map(
          (m) =>
            `<tr><td>${m.name}</td><td class="duty-text">${m.duty}</td></tr>`
        )
        .join("");
    }
  }
};

/**
 * @param {HTMLSelectElement} select
 */
window.toggleCustom = function (select) {
  const container = document.getElementById("customWorkContainer");
  container.style.display = select.value === "Other" ? "block" : "none";
};

window.joinStudio = function () {
  const name = document.getElementById("userName").value;
  const selection = document.getElementById("workTag").value;
  let finalWork =
    selection === "Other"
      ? document.getElementById("customInput").value
      : selection;
  if (!name || !finalWork) return alert("Sari details bhariye!");
  let members = JSON.parse(localStorage.getItem("pvaasMembers")) || [];
  members.push({ name: name, duty: finalWork });
  localStorage.setItem("pvaasMembers", JSON.stringify(members));
  alert("Ram-Ram🚩 Detail save ho gayi!");
  window.loadPage("members");
};

window.onload = () => window.loadPage("home");
