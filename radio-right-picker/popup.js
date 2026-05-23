document.getElementById("pick").addEventListener("click", async () => {
  const [tab] = await chrome.tabs.query({
    active: true,
    currentWindow: true
  });

  const result = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: pickRightmostRadios
  });

  const total = result[0].result;
  document.getElementById("status").textContent =
    `Selesai. ${total} pertanyaan diisi.`;
});

function pickRightmostRadios() {
  const radios = Array.from(document.querySelectorAll('input[type="radio"]'))
    .filter(radio => !radio.disabled);

  const groups = new Map();
  let autoGroupId = 0;

  for (const radio of radios) {
    let key;

    // Normalnya radio satu pertanyaan punya name yang sama
    if (radio.name) {
      key = `name:${radio.name}`;
    } else {
      // Kalau tidak punya name, coba kelompokkan dari container terdekat
      const container =
        radio.closest("fieldset, section, article, .question, .soal, .form-group, .item") ||
        radio.parentElement;

      if (!container.dataset.radioPickerGroup) {
        container.dataset.radioPickerGroup = `auto-${autoGroupId++}`;
      }

      key = `auto:${container.dataset.radioPickerGroup}`;
    }

    if (!groups.has(key)) {
      groups.set(key, []);
    }

    groups.get(key).push(radio);
  }

  let selectedCount = 0;

  for (const group of groups.values()) {
    if (group.length === 0) continue;

    const chosen = group
      .slice()
      .sort((a, b) => {
        const ax = getVisualCenterX(a);
        const bx = getVisualCenterX(b);

        // Yang posisi X lebih besar dianggap lebih kanan
        if (ax !== bx) {
          return ax - bx;
        }

        // Kalau posisinya sama, ambil yang terakhir di DOM
        return group.indexOf(a) - group.indexOf(b);
      })
      .at(-1);

    clickRadio(chosen);
    selectedCount++;
  }

  return selectedCount;

  function getVisualCenterX(radio) {
    const rect = getBestRect(radio);

    if (rect) {
      return rect.left + rect.width / 2;
    }

    return 0;
  }

  function getBestRect(radio) {
    // Coba ambil posisi input radio
    let rect = radio.getBoundingClientRect();

    if (rect.width > 0 && rect.height > 0) {
      return rect;
    }

    // Kalau input radio tersembunyi, coba ambil posisi label
    if (radio.id) {
      const label = document.querySelector(`label[for="${CSS.escape(radio.id)}"]`);

      if (label) {
        rect = label.getBoundingClientRect();

        if (rect.width > 0 && rect.height > 0) {
          return rect;
        }
      }
    }

    // Kalau radio berada di dalam label
    const parentLabel = radio.closest("label");

    if (parentLabel) {
      rect = parentLabel.getBoundingClientRect();

      if (rect.width > 0 && rect.height > 0) {
        return rect;
      }
    }

    return null;
  }

  function clickRadio(radio) {
    // Klik label jika ada, supaya framework seperti React/Vue ikut menangkap event
    if (radio.id) {
      const label = document.querySelector(`label[for="${CSS.escape(radio.id)}"]`);

      if (label) {
        label.click();
      }
    }

    radio.click();
    radio.checked = true;

    radio.dispatchEvent(new Event("input", { bubbles: true }));
    radio.dispatchEvent(new Event("change", { bubbles: true }));
  }
}