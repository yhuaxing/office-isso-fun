// Fixed catalog IDs and stage names only. Never pass user input, URLs or exceptions.
const sent = new Set();

export function count(tool, stage) {
  try {
    if (location.origin !== "https://office.isso.fun" || navigator.doNotTrack === "1" ||
        ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl) || navigator.webdriver) return;
    const body = tool + ":" + stage;
    if (sent.has(body)) return;
    sent.add(body);
    void fetch("https://isso.fun/api/count", {
      method: "POST", body, keepalive: true, credentials: "omit",
      referrerPolicy: "no-referrer", redirect: "error",
    }).catch(() => {});
  } catch {
    // An unavailable counter must never interrupt the tool.
  }
}
