// B qism: katalog
const royxat = document.querySelector("#royxat");
const qidiruv = document.querySelector("#qidiruv");
const kategoriya = document.querySelector("#kategoriya");
const saralash = document.querySelector("#saralash");
const soni = document.querySelector("#soni");

// Element yaratuvchi yordamchi funksiya
function yarat(teg, matn) {
  const el = document.createElement(teg);
  el.textContent = matn;
  return el;
}

function chiqar(massiv) {
  royxat.replaceChildren();
  soni.textContent = `Topildi: ${massiv.length} ta`;

  if (massiv.length === 0) {
    royxat.append(yarat("p", "Hech narsa topilmadi"));
    return;
  }

  massiv.forEach((k) => {
    const karta = yarat("article", "");
    karta.className = "karta";

    const rasm = document.createElement("img");
    rasm.src = k.rasm;
    rasm.alt = k.nomi;

    const tugma = yarat("button", "Batafsil");
    tugma.type = "button";
    tugma.className = "batafsil";
    tugma.dataset.id = k.id;

    karta.append(rasm, yarat("h3", k.nomi), yarat("p", k.kategoriya),
      yarat("p", `${k.narx} so'm`), tugma);
    royxat.append(karta);
  });
}

// Qidiruv -> filtr -> saralash
function yangila() {
  const matn = qidiruv.value.trim().toLowerCase();
  let natija = telefonlar.filter((k) => k.nomi.toLowerCase().includes(matn));

  if (kategoriya.value !== "hammasi") {
    natija = natija.filter((k) => k.kategoriya === kategoriya.value);
  }

  if (saralash.value === "arzon") natija.sort((a, b) => a.narx - b.narx);
  if (saralash.value === "qimmat") natija.sort((a, b) => b.narx - a.narx);
  if (saralash.value === "nom") natija.sort((a, b) => a.nomi.localeCompare(b.nomi));

  chiqar(natija);
}

// map: kategoriyalar (Set takrorlarni olib tashlaydi)
const kategoriyalar = [...new Set(telefonlar.map((k) => k.kategoriya))];
kategoriyalar.forEach((nom) => kategoriya.append(new Option(nom, nom)));

// reduce: o'rtacha narx va eng qimmat telefon
const jamiNarx = telefonlar.reduce((s, k) => s + k.narx, 0);
const engQimmat = telefonlar.reduce((max, k) => (k.narx > max.narx ? k : max));
document.querySelector("#statistika").textContent =
  `Jami: ${telefonlar.length} ta | O'rtacha narx: ${Math.round(jamiNarx / telefonlar.length)} so'm | Eng qimmat: ${engQimmat.nomi}`;

qidiruv.addEventListener("input", yangila);
kategoriya.addEventListener("change", yangila);
saralash.addEventListener("change", yangila);
yangila();
