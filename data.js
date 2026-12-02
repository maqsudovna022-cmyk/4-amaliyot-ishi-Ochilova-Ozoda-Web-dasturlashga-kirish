// A qism: ma'lumotlar
const telefon = (id, nomi, kategoriya, narx, mavjud, teglar) =>
  ({ id, nomi, kategoriya, narx, mavjud, rasm: "rasmlar/telefon.svg", teglar });

// narxlar namuna uchun (so'mda)
const telefonlar = [
  telefon(1, "Samsung Galaxy A15", "Samsung", 2200000, true, ["4G", "byudjet"]),
  telefon(2, "Samsung Galaxy A55", "Samsung", 4800000, true, ["5G", "kamera"]),
  telefon(3, "Samsung Galaxy S24", "Samsung", 9500000, false, ["5G", "flagman"]),
  telefon(4, "iPhone 13", "Apple", 7200000, true, ["5G", "ixcham"]),
  telefon(5, "iPhone 15", "Apple", 10500000, true, ["5G", "kamera"]),
  telefon(6, "iPhone 15 Pro", "Apple", 14000000, false, ["5G", "flagman"]),
  telefon(7, "Redmi 13C", "Xiaomi", 1500000, true, ["4G", "byudjet"]),
  telefon(8, "Redmi Note 13", "Xiaomi", 2600000, true, ["4G", "amoled"]),
  telefon(9, "Xiaomi 14", "Xiaomi", 8900000, true, ["5G", "flagman"]),
  telefon(10, "Honor X8b", "Honor", 2900000, true, ["4G", "amoled"]),
  telefon(11, "Honor 90", "Honor", 4500000, false, ["5G", "kamera"])
];
