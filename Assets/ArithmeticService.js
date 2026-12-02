 class ArithmeticService {
  async getById(pageUrl, elementId) {
    const res = await fetch(pageUrl);
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    return doc.getElementById(elementId)?.outerHTML || "";



  }

  async renderToDiv({ pageUrl, elementId, targetDivId, styleId = null }) {
    const targetDiv = document.getElementById(targetDivId);
    if (!targetDiv) return;

    if (styleId && !document.getElementById(styleId)) {
      const res = await fetch(pageUrl);
      const html = await res.text();
      const doc = new DOMParser().parseFromString(html, "text/html");
      const styleEl = doc.getElementById(styleId);
      if (styleEl) {
        const styleTag = document.createElement("style");
        styleTag.id = styleId;
        styleTag.textContent = styleEl.textContent;
        document.head.appendChild(styleTag);
      }
    }

    targetDiv.innerHTML = await this.getById(pageUrl, elementId);
  }
}