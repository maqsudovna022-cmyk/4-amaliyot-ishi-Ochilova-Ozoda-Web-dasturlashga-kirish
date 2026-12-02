// C qism: interaktiv komponentlar

// Tungi rejim (tanlov localStorage'da saqlanadi)
if (localStorage.getItem("rejim") === "tungi") document.body.classList.add("tungi");
document.querySelector("#rejim").addEventListener("click", () => {
  const tungi = document.body.classList.toggle("tungi");
  localStorage.setItem("rejim", tungi ? "tungi" : "kunduzgi");
});

// Modal oyna (faqat katalog sahifasida)
const modal = document.querySelector("#modal");
if (modal) {
  // Event delegation: bitta tinglovchi barcha tugmalar uchun
  document.querySelector("#royxat").addEventListener("click", (e) => {
    const tugma = e.target.closest(".batafsil");
    if (!tugma) return;

    // find: bosilgan telefonni topish
    const k = telefonlar.find((x) => x.id === Number(tugma.dataset.id));
    document.querySelector("#modal-nom").textContent = k.nomi;
    document.querySelector("#modal-rasm").alt = k.nomi;
    document.querySelector("#modal-matn").textContent =
      `${k.kategoriya} | ${k.narx} so'm | ${k.mavjud ? "Mavjud" : "Mavjud emas"} | Teglar: ${k.teglar.join(", ")}`;
    modal.hidden = false;
  });

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target.closest(".yopish")) modal.hidden = true;
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.hidden = true;
  });
}

// Forma validatsiyasi (faqat aloqa sahifasida)
const forma = document.querySelector("#forma");
if (forma) {
  forma.addEventListener("submit", (e) => {
    e.preventDefault();
    let togri = true;

    const tekshir = (id, shart, xabar) => {
      const maydon = document.querySelector(`#${id}`);
      const ok = shart(maydon.value.trim());
      maydon.nextElementSibling.textContent = ok ? "" : xabar;
      if (!ok) togri = false;
    };

    tekshir("ism", (v) => v.length >= 2, "Ism kamida 2 ta harf bo'lsin");
    tekshir("email", (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Email noto'g'ri: ism@example.com");
    tekshir("telefon", (v) => /^\+998\d{9}$/.test(v), "Format: +998901234567");
    tekshir("xabar", (v) => v.length >= 10, "Xabar kamida 10 ta belgi bo'lsin");

    document.querySelector("#natija").textContent = togri ? "Xabaringiz qabul qilindi!" : "";
    if (togri) forma.reset();
  });
}
