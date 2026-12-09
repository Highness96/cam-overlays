(function(){
  if (window.__btWatcher) { alert("Barbie is already watching this chat."); return; }
  window.__btWatcher = true;
  function loadMqtt(cb){ if (window.mqtt) return cb(); var sc = document.createElement("script"); sc.src = "https://unpkg.com/mqtt@5/dist/mqtt.min.js"; sc.onload = cb; document.head.appendChild(sc); }
  loadMqtt(function(){
    var mq = mqtt.connect("wss://broker.emqx.io:8084/mqtt");
    var seen = new Set();
    function scan(node){
      if (!node || node.nodeType !== 1 || !node.innerText) return;
      node.innerText.split("\n").forEach(function(line){
        var m = line.trim().match(/^([A-Za-z0-9_]{3,24})\s*:\s*(.{1,200})$/);
        if (!m) return;
        var key = m[1] + "|" + m[2];
        if (seen.has(key)) return;
        seen.add(key); if (seen.size > 400) seen.clear();
        try { mq.publish("bigtimmy/bt-7f3k9/chat", JSON.stringify({ user: m[1], text: m[2] })); } catch(e){}
      });
    }
    new MutationObserver(function(muts){ muts.forEach(function(mu){ mu.addedNodes.forEach(scan); }); })
      .observe(document.body, { childList: true, subtree: true });
    alert("Barbie is now watching this chat. Keep this tab open while you stream.");
  });
})();
