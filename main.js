(function () {
  const rRange = document.getElementById("rangeR");
  const gRange = document.getElementById("rangeG");
  const bRange = document.getElementById("rangeB");

  const inputR = document.getElementById("inputR");
  const inputG = document.getElementById("inputG");
  const inputB = document.getElementById("inputB");
  const inputHex = document.getElementById("inputHex");

  const colorBox = document.getElementById("colorBox");
  const rgbText = document.getElementById("rgbText");
  const hexText = document.getElementById("hexText");

  function toHex(n) {
    let s = Number(n).toString(16).toUpperCase();
    return s.length === 1 ? "0" + s : s;
  }
  function rgbToHex(r, g, b) {
    return "#" + toHex(r) + toHex(g) + toHex(b);
  }

  function updateFromSliders() {
    let r = +rRange.value;
    let g = +gRange.value;
    let b = +bRange.value;

    inputR.value = r;
    inputG.value = g;
    inputB.value = b;

    let hex = rgbToHex(r, g, b);
    inputHex.value = hex;

    pickr.setColor(hex);
    render(r, g, b, hex);
  }

  function updateFromInputs() {
    rRange.value = inputR.value;
    gRange.value = inputG.value;
    bRange.value = inputB.value;
    updateFromSliders();
  }

  function updateFromHex() {
    let hex = inputHex.value.trim();
    if (/^#?[0-9A-Fa-f]{6}$/.test(hex)) {
      if (hex[0] !== "#") hex = "#" + hex;
      let r = parseInt(hex.substr(1, 2), 16);
      let g = parseInt(hex.substr(3, 2), 16);
      let b = parseInt(hex.substr(5, 2), 16);
      rRange.value = r;
      gRange.value = g;
      bRange.value = b;
      inputR.value = r;
      inputG.value = g;
      inputB.value = b;
      pickr.setColor(hex);
      render(r, g, b, hex);
    }
  }

  function render(r, g, b, hex) {
    colorBox.style.background = hex;
    rgbText.textContent = `rgb(${r},${g},${b})`;
    hexText.textContent = hex;
  }

  [rRange, gRange, bRange].forEach(el => el.addEventListener("input", updateFromSliders));
  [inputR, inputG, inputB].forEach(el => el.addEventListener("input", updateFromInputs));
  inputHex.addEventListener("input", updateFromHex);

  const pickr = Pickr.create({
    el: '#color-picker',
    theme: 'classic',
    default: '#808080',
    components: {
      preview: true,
      opacity: false,
      hue: true,
      interaction: {
        hex: true,
        rgba: true,
        input: true,
      }
    }
  });

  pickr.on('change', (color) => {
    const hex = color.toHEXA().toString();
    inputHex.value = hex;

    let r = color.toRGBA()[0] | 0;
    let g = color.toRGBA()[1] | 0;
    let b = color.toRGBA()[2] | 0;

    rRange.value = r;
    gRange.value = g;
    bRange.value = b;

    inputR.value = r;
    inputG.value = g;
    inputB.value = b;

    render(r, g, b, hex);
  });

  updateFromSliders();
})();