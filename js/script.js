

function generateLinks() {
      let user = document.getElementById("username").value.trim();
      if(user === "") {
        alert("Please enter a username!");
        return;
      }
      let base = window.location.origin + window.location.pathname.replace("index.html", "");
      let askLink = base + "ask.html?to=" + user;
      let inboxLink = base + "inbox.html?user=" + user;

      document.getElementById("links").innerHTML = 
       ` <div class="link-box">
          <a href="${askLink}" target="_blank">📤 Share this link (Ask Me Out)</a>
          <button class="copy-btn" onclick="copyToClipboard('${askLink}')">Copy</button>
        </div>
        <div class="link-box">
          <a href="${inboxLink}" target="_blank">📥 My Inbox (View Requests)</a>
          <button class="copy-btn" onclick="copyToClipboard('${inboxLink}')">Copy</button>
        </div>`
      ;
    }

    function copyToClipboard(text) {
      navigator.clipboard.writeText(text).then(() => {
        alert("✅ Link copied to clipboard!");
      });
    }

    // Floating hearts background
    function createHeart() {
      let heart = document.createElement("div");
      heart.className = "heart";
      heart.innerHTML = "❤️";
      heart.style.left = Math.random() * window.innerWidth + "px";
      heart.style.fontSize = (20 + Math.random()*20) + "px";
      document.body.appendChild(heart);
      setTimeout(()=>heart.remove(), 6000);
    }
    setInterval(createHeart, 800);


    

    