const byId = (id) => document.getElementById(id);
const editor = byId("text");
const speech = window.speechSynthesis;
const report = (msg) => (byId("status").textContent = msg);
const extension = location.protocol === "chrome-extension:";
let generation = 0,
  size = 0,
  cursor = 0;
function stopReading() {
  generation++;
  if (!byId("stop").disabled) speech?.cancel();
  byId("stop").disabled = true;
  byId("play").disabled = false;
}
function update() {
  stopReading();
  cursor = 0;
  const words = editor.value.match(/\S+/g)?.length || 0;
  byId("count").textContent = words + (words === 1 ? " word" : " words");
  report("Ready. Text stays in this tab.");
}
function loadText(value) {
  editor.value = value.slice(0, 200000);
  update();
  if (value.length >= 200000) report("Showing the first 200,000 characters.");
}
editor.oninput = update;
byId("clear").onclick = () => {
  loadText("");
  byId("query").value = "";
  editor.focus();
};
byId("file").onchange = async (e) => {
  const file = e.target.files[0];
  if (!file) return;
  e.target.value = "";
  if (!/\.txt$/i.test(file.name) || file.size > 800000)
    return report("Choose a .txt file under 800 KB.");
  try {
    loadText(await file.text());
  } catch {
    report("Couldn’t open the file. Try pasting text instead.");
  }
};
byId("size").onclick = () => {
  size = (size + 1) % 3;
  editor.style.fontSize = [19, 23, 28][size] + "px";
};
byId("query").oninput = () => (cursor = 0);
byId("query").onkeydown = (e) => {
  if (e.key === "Enter") byId("find").click();
};
byId("find").onclick = () => {
  const q = byId("query").value;
  if (!q) return report("Enter something to find.");
  const pattern = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "ig");
  pattern.lastIndex = cursor;
  const hit = pattern.exec(editor.value) || pattern.exec(editor.value);
  if (!hit) return report("No matches.");
  cursor = pattern.lastIndex;
  editor.focus();
  editor.setSelectionRange(hit.index, cursor);
  report("Found at character " + (hit.index + 1) + ".");
};
byId("stop").onclick = () => {
  stopReading();
  report("Stopped.");
};
byId("play").onclick = () => {
  const source = editor.value.trim();
  if (!source) return report("Add some text first.");
  const voices = speech?.getVoices().filter((v) => v.localService) || [];
  const voice =
    voices.find(
      (v) => v.lang.split("-")[0] === navigator.language.split("-")[0],
    ) || voices[0];
  if (!voice)
    return report(
      "No local voice available. Check your system speech settings and try again.",
    );
  stopReading();
  const token = generation;
  byId("play").disabled = true;
  byId("stop").disabled = false;
  let position = 0;
  function next() {
    if (token !== generation) return;
    if (position >= source.length) {
      stopReading();
      return report("Finished reading.");
    }
    const part = source.slice(position, position + 210);
    const end =
      position + 210 < source.length && part.lastIndexOf(" ") > 80
        ? part.lastIndexOf(" ") + 1
        : part.length;
    const utterance = new SpeechSynthesisUtterance(part.slice(0, end));
    utterance.voice = voice;
    utterance.lang = voice.lang;
    utterance.rate = Number(byId("rate").value);
    utterance.onend = next;
    utterance.onerror = () => {
      if (token === generation) {
        stopReading();
        report("Voice unavailable. Check your system speech settings.");
      }
    };
    report("Reading · " + Math.floor((100 * position) / source.length) + "%");
    position += end;
    speech.speak(utterance);
  }
  next();
};
speech?.getVoices();
window.addEventListener("pagehide", stopReading);
if (extension) {
  byId("setup").hidden = true;
  const fail = () =>
    report(
      "No readable text available. Select text on a regular page or paste it here.",
    );
  chrome.runtime
    .sendMessage(location.hash.slice(1))
    .then((result) => {
      if (!editor.value) result?.text ? loadText(result.text) : fail();
    })
    .catch(fail);
} else {
  byId("setup").open = location.hash === "#setup";
  if ("serviceWorker" in navigator)
    navigator.serviceWorker
      .register("./offline.js")
      .catch(() => report("Offline access is unavailable."));
  window.addEventListener("beforeinstallprompt", (event) => {
    event.preventDefault();
    const button = byId("install");
    button.hidden = false;
    button.onclick = async () => {
      button.hidden = true;
      await event.prompt();
    };
  });
}
