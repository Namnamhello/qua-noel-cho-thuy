/* =========================================================
   BƯỚC 3 (BẢN CÓ KHOÁ): CÀI ĐẶT VÀ HỘP MẬT KHẨU
   ========================================================= */

// Tên và lá thư đã được khoá bằng mật khẩu. Chuỗi này tạo bằng file ma-hoa.html
const BI_MAT = "DhVNBT3jllbWCQ2muYXzYmtkAzY4Z/PRNdLP4DaVdtVtPV5kGMkiFdeHdTBBtpn8a9dYr0/p471zQabDJYsXVTIyNPBxcMKlDqxgOC+xqPa5ikjhE1FuOSxqDZZ5ma2JCabwTLpccrSUsBRJ2xzOtt5oSKE0AzAFx/jgXGcIitCA6k0Pochkb+OeUOv0PZpJ/lLaiBzMuolM+JJ5bfR+/aIPr6w4In1Bhr2DIXfB2odjAy9s9V+eM45f+jAA4i0k+KjUID9fc5tg7haLarOG1P/Ps4/fmWOb9yRO+5hJh4zRn+Sq7rRRZlvTSNqyxh6/ReYzqJO/MuJrQT37yl8Jkr7fRKKXyCaLjMhNmEENlhp5N/q/4Zhq99fLjDAjrLbUfEHC9Q+u/IBjMGNqgmtoWyH8+YdrpnzGE2Tt+SDEa5R026qsrkNwGWw1v4NXLZ8vffqZDXQR7Iq15aucZVmM9mnyud1QsenzKFXScfv8cbFubqbBsX7RKM4ZVJtuYxv3NOm+Ujh9KSQtOwWPnUIGTCzIRbIdBOZYttr157G7pwARg/VEUPnyODV8H57C/mnHtxxaNk54EQGClqmZ0DYlfer8IzCwGT4Q7xWTJT6k0NNbmlDcDFtQnSCQl2pLR27FzKouVsKncYnVbRouNA6Yc6y2EmYD49dVQ5V8FiEQ/1kG3sxQwpvFD56UBhscldwUelKiyaHyKrYFotzjLNcFRltLDhYB5RZMQ+zUqlsTg5cpNwVBiloYb9g9qZBTn94Rm4bQ5lkNn1L+RvJC0sLCniRQ0QUb4OADVffszlwzIFtUKh2m0YLOS2lVDT4UTLzvT0lW9IwV6PtpI5/h1LjkLyuIKvi8aBfCSKAeBWGlo405bsIPYiOmELkaa+BfR/RkSc5Fo2jtEWuLDRoHPyCKq7ZZDwf6cY8jLnM5aVvHA1gFvnShv+kDA6Uv9FTr9voINTfMSsf+QB2FMGv6Vg8SXU7Uzt7WKRyQBWC81dBvUneevg9TrK8+d9WE1lZgi/8r/6VrVnhCX7H+/BXVP3Yw4/NCKpyBt6d+gn/MbyGyRIV7zli92rFfy1oPXcYmHWN2yJKc5nSid4fk7KqTROXDvF0ZktYRDCoJUIbqlw8D7bLucziPndNS44ceCdJWLFRu11ki823Je6z5AWoCQEm7IB/eZG9Wy4TqPVpz15FtCu8t8D62zUhCEwVhEu0A3JQevoshdQv3RerYFsesi6NWkhOiywEyRdJUghxNKm9ZPrU3WurT3BeLX6aYQ9bOl0WDknYwyfF0+KsbWK4dlCL38EaJSERJe/C0Lk6UqAoPJRET75isyBQaxY4mYAuuqfSbDEVuDVhyl0l4untF4ak5NkXWxZ3NakXb/zfKiH7dHREyAcSB2kOQYZztX89AHyw9LlSxwJY82v6bCo2x/5D2sDZBnmWwwGjfThkE9pMiHDGQnwT/ukT8VNoHCyue2b0LaZnw/2fBWiQttsqRW4dOYuf1qcGNmiUoC4N9fHDzvmD+X2YgGSwSHQ==";
let THU = "";

// Danh sách việc cần làm khi mở quà. Các bước sau đã thêm việc vào đây.
const khiMoQua = [];
let daMoQua = false, dungMatKhau = false;

const hopMatKhau = document.getElementById("hopMatKhau");
const oMatKhau = document.getElementById("matKhau");
const thongBao = document.getElementById("thongBao");
const nutMo = hopMatKhau.querySelector("button");

// Dùng mật khẩu làm chìa khoá mở BI_MAT. Sai mật khẩu thì không mở được và trả về null.
async function giaiMa(matKhau) {
  try {
    const du = Uint8Array.from(atob(BI_MAT), function (k) { return k.charCodeAt(0); });
    const goc = await crypto.subtle.importKey("raw", new TextEncoder().encode(matKhau), "PBKDF2", false, ["deriveKey"]);
    const khoa = await crypto.subtle.deriveKey(
      { name: "PBKDF2", salt: du.slice(0, 16), iterations: 200000, hash: "SHA-256" },
      goc, { name: "AES-GCM", length: 256 }, false, ["decrypt"]);
    const ra = await crypto.subtle.decrypt({ name: "AES-GCM", iv: du.slice(16, 28) }, khoa, du.slice(28));
    return JSON.parse(new TextDecoder().decode(ra));
  } catch (loi) {
    return null;
  }
}

function moQua() {
  daMoQua = true;
  document.getElementById("manKhoa").classList.add("mo");
  khiMoQua.forEach(function (viec) { viec(); });
}

hopMatKhau.addEventListener("submit", async function (e) {
  e.preventDefault();
  if (dungMatKhau) { moQua(); return; }      // lần bấm thứ hai thì mở quà (lúc này nhạc mới được phép phát)
  if (!window.crypto || !crypto.subtle) {
    thongBao.textContent = "Trình duyệt này không mở khoá được, hãy mở bằng Chrome hoặc Safari";
    return;
  }
  nutMo.disabled = true;
  thongBao.textContent = "Đang mở khoá...";
  const biMat = await giaiMa(oMatKhau.value);
  nutMo.disabled = false;
  if (biMat) {
    dungMatKhau = true;
    TEN = biMat.ten;
    THU = biMat.thu;
    oMatKhau.blur();
    hopMatKhau.classList.remove("sai");
    hopMatKhau.classList.add("dung");
    thongBao.textContent = "Đúng rồi! Chạm vào hộp quà để mở nha";
  } else {
    thongBao.textContent = "Sai mật khẩu rồi, thử lại nha";
    hopMatKhau.classList.remove("sai");
    void hopMatKhau.offsetWidth;             // mẹo để hiệu ứng lắc chạy lại lần nữa
    hopMatKhau.classList.add("sai");
    oMatKhau.value = "";
  }
});

// Đã đúng mật khẩu thì chạm vào bất kỳ đâu trên hộp cũng mở quà
hopMatKhau.addEventListener("click", function (e) {
  if (dungMatKhau && !daMoQua && e.target !== nutMo) moQua();
});


/* =========================================================
   BƯỚC 4: BẦU TRỜI SAO VÀ TUYẾT RƠI
   ========================================================= */
const canvas = document.getElementById("bauTroi");
const ctx = canvas.getContext("2d");
let W = 0, H = 0;

// Canvas luôn vừa khít màn hình, và nét trên màn hình điện thoại
function doiKichThuoc() {
  const doNet = Math.min(window.devicePixelRatio || 1, 2);
  W = window.innerWidth;
  H = window.innerHeight;
  canvas.width = W * doNet;
  canvas.height = H * doNet;
  ctx.setTransform(doNet, 0, 0, doNet, 0, 0);
}
window.addEventListener("resize", doiKichThuoc);
doiKichThuoc();

// Mỗi ngôi sao, bông tuyết là một object. x, y tính theo tỉ lệ 0..1 của màn hình.
const saoTroi = [];
for (let i = 0; i < 90; i++) {
  saoTroi.push({ x: Math.random(), y: Math.random() * 0.6, pha: Math.random() * 6.28 });
}
const tuyet = [];
for (let i = 0; i < 150; i++) {
  tuyet.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 2.2, tocDo: 0.03 + Math.random() * 0.06, pha: Math.random() * 6.28 });
}

let thoiGian = 0;        // số giây đã trôi qua
const lopVe = [];        // các hàm vẽ, mỗi khung hình chạy lần lượt từ đầu đến cuối

function veBauTroi(dt) {
  // nền: xanh đêm đậm ở trên, sáng dần xuống dưới
  const nen = ctx.createLinearGradient(0, 0, 0, H);
  nen.addColorStop(0, "#040915");
  nen.addColorStop(0.6, "#0b1730");
  nen.addColorStop(1, "#1a2c55");
  ctx.fillStyle = nen;
  ctx.fillRect(0, 0, W, H);

  // sao lấp lánh
  ctx.fillStyle = "#ffffff";
  for (const s of saoTroi) {
    ctx.globalAlpha = 0.45 + 0.35 * Math.sin(thoiGian * 1.5 + s.pha);
    ctx.fillRect(s.x * W, s.y * H, 1.5, 1.5);
  }

  // tuyết rơi và đung đưa
  for (const b of tuyet) {
    b.y += b.tocDo * dt;
    b.x += Math.sin(thoiGian + b.pha) * 0.0003;
    if (b.y > 1.02) { b.y = -0.02; b.x = Math.random(); }
    ctx.globalAlpha = 0.35 + b.r / 4;
    ctx.beginPath();
    ctx.arc(b.x * W, b.y * H, b.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}
lopVe.push(veBauTroi);

// Vòng lặp vẽ: trình duyệt gọi khoảng 60 lần mỗi giây
let lanTruoc = performance.now();
function khungHinh(bayGio) {
  const dt = Math.min((bayGio - lanTruoc) / 1000, 0.05);   // số giây giữa 2 khung hình
  lanTruoc = bayGio;
  thoiGian += dt;
  for (const ve of lopVe) ve(dt);
  requestAnimationFrame(khungHinh);
}
requestAnimationFrame(khungHinh);

/* =========================================================
   BƯỚC 5: CÂY THÔNG 3D TỪ HẠT SÁNG
   ========================================================= */

// 1) Vẽ sẵn một "đốm sáng" cho mỗi màu, lúc vẽ chỉ việc đóng dấu cho nhanh
function taoDomSang(mau) {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d");
  const loang = g.createRadialGradient(32, 32, 0, 32, 32, 32);
  loang.addColorStop(0, "rgba(255,255,255,1)");
  loang.addColorStop(0.12, "rgba(" + mau + ",1)");
  loang.addColorStop(0.4, "rgba(" + mau + ",0.28)");
  loang.addColorStop(1, "rgba(" + mau + ",0)");
  g.fillStyle = loang;
  g.fillRect(0, 0, 64, 64);
  return c;
}
const MAU = {
  xanh: taoDomSang("80,230,140"),
  xanhDam: taoDomSang("30,160,95"),
  vang: taoDomSang("255,196,70"),
  do: taoDomSang("255,60,90"),
  trang: taoDomSang("215,232,255"),
  hong: taoDomSang("255,100,160"),
};

// 2) Tạo các hạt. Mỗi hạt nhớ vị trí hiện tại, điểm xuất phát (tu) và điểm đích (den)
const SO_HAT = window.innerWidth < 700 ? 1500 : 2500;
const hat = [];
for (let i = 0; i < SO_HAT; i++) {
  hat.push({ x: 0, y: 0, z: 0, tuX: 0, tuY: 0, tuZ: 0, denX: 0, denY: 0, denZ: 0,
             batDau: -9, tre: 0, mau: MAU.xanh, mauMoi: MAU.xanh, co: 2, coMoi: 2, pha: Math.random() * 6.28 });
}

// 3) Hình cây thông: một hình nón cao 1 đơn vị, ngọn ở trên (y = -0.5), gốc ở dưới (y = 0.5)
function diemCayThong(i) {
  const t = Math.sqrt(Math.random());          // 0 = ngọn, 1 = gốc (dưới nhiều hạt hơn)
  const banKinh = 0.36 * t;                     // càng xuống càng rộng
  let goc, r;
  if (i % 10 < 7) {                             // 70% hạt nằm trên 3 nhánh xoắn ốc
    goc = t * 16 + (i % 3) * 2.09 + (Math.random() - 0.5) * 0.6;
    r = banKinh * (0.8 + Math.random() * 0.25);
  } else {                                      // 30% rải bên trong cho cây dày
    goc = Math.random() * Math.PI * 2;
    r = banKinh * Math.sqrt(Math.random());
  }
  const may = Math.random();
  let mau = may < 0.5 ? MAU.xanh : MAU.xanhDam;
  let co = 1.4 + Math.random() * 1.4;
  if (may > 0.86) { mau = MAU.vang; co = 3; }        // bóng đèn vàng
  if (may > 0.92) { mau = MAU.do; co = 3.2; }        // quả châu đỏ
  if (may > 0.97) { mau = MAU.trang; co = 2.6; }     // tuyết đọng
  return { x: Math.cos(goc) * r, y: t - 0.5, z: Math.sin(goc) * r, mau: mau, co: co };
}

// 4) Cho tất cả hạt bay tới một hình mới. raiKhap = true: xuất phát từ khắp nơi
let hinhHienTai = "";
function bienThanh(tenHinh, hamDiem, raiKhap) {
  hinhHienTai = tenHinh;
  hat.forEach(function (h, i) {
    const d = hamDiem(i);
    if (raiKhap) {
      h.x = (Math.random() - 0.5) * 3;
      h.y = (Math.random() - 0.5) * 2.4;
      h.z = (Math.random() - 0.5) * 3;
      h.mau = d.mau;
      h.co = d.co;
    }
    h.tuX = h.x; h.tuY = h.y; h.tuZ = h.z;
    h.denX = d.x; h.denY = d.y; h.denZ = d.z;
    h.mauMoi = d.mau; h.coMoi = d.co;
    h.batDau = thoiGian;
    // lần đầu: hạt ở gốc bay tới trước, ngọn sau cùng, nên cây như mọc lên
    h.tre = raiKhap ? (0.5 - d.y) * 1.6 + Math.random() * 0.5 : Math.random() * 0.5;
  });
}

// 5) Tính vị trí của hạt ở thời điểm hiện tại (bay từ tu đến den, có xoáy)
const THOI_GIAN_BAY =   5;
function capNhatHat(h) {
  let p = (thoiGian - h.batDau - h.tre) / THOI_GIAN_BAY;
  p = Math.max(0, Math.min(1, p));
  const e = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;   // chậm, nhanh, chậm
  const x = h.tuX + (h.denX - h.tuX) * e;
  const z = h.tuZ + (h.denZ - h.tuZ) * e;
  const xoay = Math.sin(e * Math.PI) * 2;      // xoáy mạnh nhất ở giữa đường bay
  h.x = x * Math.cos(xoay) - z * Math.sin(xoay);
  h.z = x * Math.sin(xoay) + z * Math.cos(xoay);
  h.y = h.tuY + (h.denY - h.tuY) * e;
  if (p > 0.5) { h.mau = h.mauMoi; h.co = h.coMoi; }
}

// 6) Chiếu điểm 3D ra màn hình 2D
let gocXoay = 0, tocDoXoay = 0.4, phongTo = 2;
let cosA = 1, sinA = 0, tamX = 0, tamY = 0, tiLe = 0;
function chieu(x, y, z) {
  const x2 = x * cosA - z * sinA;               // xoay quanh trục đứng
  const z2 = x * sinA + z * cosA;
  const y3 = y * 0.97 - z2 * 0.24;              // nhìn hơi từ trên xuống
  const z3 = y * 0.24 + z2 * 0.97;
  const s = 2.4 / (2.4 + z3);                   // xa thì nhỏ, gần thì to
  return { x: tamX + x2 * tiLe * phongTo * s, y: tamY + y3 * tiLe * phongTo * s, s: s };
}

// 7) Vẽ cây mỗi khung hình
let vanTocKeo = 0, dangKeo = false, xCu = 0;
function veCayThong(dt) {
  if (!daMoQua) return;
  tamX = W / 2;
  tamY = H * 0.56;
  tiLe = Math.min(H * 0.6, W * 0.92);
  if (!dangKeo) {
    gocXoay += (tocDoXoay + vanTocKeo) * dt;
    vanTocKeo *= 0.95;
  }
  cosA = Math.cos(gocXoay);
  sinA = Math.sin(gocXoay);

  // quầng sáng ấm dưới gốc cây
  const dat = chieu(0, 0.5, 0);
  const sang = ctx.createRadialGradient(dat.x, dat.y, 0, dat.x, dat.y, tiLe * 0.55);
  sang.addColorStop(0, "rgba(255,200,130,0.16)");
  sang.addColorStop(1, "rgba(255,200,130,0)");
  ctx.fillStyle = sang;
  ctx.fillRect(dat.x - tiLe, dat.y - tiLe, tiLe * 2, tiLe * 2);

  ctx.globalCompositeOperation = "lighter";     // ánh sáng cộng dồn nên trông phát sáng
  for (const h of hat) {
    capNhatHat(h);
    const p = chieu(h.x, h.y, h.z);
    const co = h.co * p.s * tiLe / 320;
    const lapLanh = h.mau === MAU.vang || h.mau === MAU.do || h.mau === MAU.trang;
    ctx.globalAlpha = Math.min(1, 0.2 + 0.55 * p.s + (lapLanh ? 0.3 * Math.sin(thoiGian * 3 + h.pha) : 0));
    ctx.drawImage(h.mau, p.x - co * 2, p.y - co * 2, co * 4, co * 4);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
}
lopVe.push(veCayThong);

// 8) Mở quà xong thì các hạt bay về thành cây
khiMoQua.push(function () {
  bienThanh("cay", diemCayThong, true);
});

// 9) Kéo ngang để xoay cây
canvas.addEventListener("pointerdown", function (e) { dangKeo = true; xCu = e.clientX; });
window.addEventListener("pointermove", function (e) {
  if (!dangKeo) return;
  const d = (e.clientX - xCu) * 0.01;
  gocXoay += d;
  vanTocKeo = d * 30;
  xCu = e.clientX;
});
window.addEventListener("pointerup", function () { dangKeo = false; });

/* =========================================================
   BƯỚC 6: NGÔI SAO TRÊN NGỌN VÀ DẢI ĐÈN
   ========================================================= */
let lucMoQua = 0;
khiMoQua.push(function () {
  lucMoQua = thoiGian;
  setTimeout(function () { document.getElementById("loiChuc").classList.add("hien"); }, 4000);
});

// vẽ hình ngôi sao 5 cánh tâm (x, y), bán kính r
function duongNgoiSao(x, y, r, goc) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 === 0 ? r : r * 0.45;      // xen kẽ đỉnh nhọn và chỗ lõm
    const a = goc + i * Math.PI / 5 - Math.PI / 2;
    ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
  }
  ctx.closePath();
}

let doSang = 0;   // 0..1: sao và dải đèn chỉ sáng khi các hạt đang là hình cây
function veSaoVaDen(dt) {
  if (!daMoQua) return;
    const muonSang = hinhHienTai === "cay" && thoiGian - lucMoQua > 3.6 && thoiGian - hat[0].batDau > 1.8 ? 1 : 0;
  doSang += (muonSang - doSang) * Math.min(1, dt * 2);
  if (doSang < 0.01) return;

  // dải đèn: 260 bóng xếp theo đường xoắn ốc quanh cây, vệt sáng chạy từ trên xuống
  ctx.globalCompositeOperation = "lighter";
  for (let k = 0; k < 260; k++) {
    const u = k / 260;                          // 0 = ngọn, 1 = gốc
    const goc = u * Math.PI * 2 * 6;            // quấn 6 vòng
    const r = 0.375 * u + 0.01;
    const p = chieu(Math.cos(goc) * r, u - 0.5, Math.sin(goc) * r);
    const song = 0.5 + 0.5 * Math.sin(u * 50 - thoiGian * 5);
    ctx.globalAlpha = doSang * (0.2 + 0.8 * song) * Math.min(1, p.s);
    const co = 7 * p.s * tiLe / 520;
    ctx.drawImage(k % 3 === 0 ? MAU.trang : MAU.vang, p.x - co, p.y - co, co * 2, co * 2);
  }

  // ngôi sao: quầng sáng + ngôi sao vàng, bung ra lúc xuất hiện rồi nhấp nháy nhẹ
  const dinh = chieu(0, -0.56, 0);
  const bung = Math.min(1, (thoiGian - lucMoQua - 3.6) / 0.6);
  const r = tiLe * 0.05 * bung * (1.3 - 0.3 * bung) * (1 + 0.06 * Math.sin(thoiGian * 3));
  ctx.globalAlpha = doSang * 0.9;
  ctx.drawImage(MAU.vang, dinh.x - r * 4, dinh.y - r * 4, r * 8, r * 8);
  ctx.globalCompositeOperation = "source-over";
  ctx.globalAlpha = doSang;
  duongNgoiSao(dinh.x, dinh.y, r, Math.sin(thoiGian) * 0.2);
  ctx.fillStyle = "#ffe27a";
  ctx.shadowColor = "#ffc640";
  ctx.shadowBlur = 20;
  ctx.fill();
  ctx.shadowBlur = 0;
  ctx.globalAlpha = 1;
}
lopVe.push(veSaoVaDen);

/* =========================================================
   BƯỚC 7: BIẾN HÌNH THÀNH TRÁI TIM VÀ TÊN
   ========================================================= */

// Hình trái tim: bốc điểm ngẫu nhiên, chỉ giữ điểm nằm trong trái tim
// (công thức trái tim: (x² + y² - 1)³ - x²y³ ≤ 0)
function doTraiTim(x, y) {
  const a = x * x + y * y - 1;
  return a * a * a - x * x * y * y * y;     // âm là ở trong, gần 0 là sát viền
}
function diemTraiTim(i) {
  let x, y;
  do {
    x = (Math.random() * 2 - 1) * 1.15;
    y = Math.random() * 2.3 - 1.05;
  } while (doTraiTim(x, y) > 0);
  const satVien = doTraiTim(x, y) > -0.06;  // hạt sát viền cho sáng hơn để trái tim rõ nét
  const to = 0.31 * Math.min(1.3, (W * 0.8) / (0.71 * tiLe));   // màn hình rộng thì tim to hơn
  const may = Math.random();
  return {
    x: x * to,
    y: -(y - 0.12) * to,
    z: (Math.random() - 0.5) * 0.16,
    mau: satVien ? (may < 0.5 ? MAU.trang : MAU.hong) : (may < 0.75 ? MAU.hong : MAU.do),
    co: satVien ? 2.6 : 1.5 + Math.random() * 1.5,
  };
}
// Hình chữ: viết từng dòng của TEN lên một canvas ẩn thật rộng, rồi lấy toạ độ những điểm có chữ.
// Không dùng measureText để căn chữ: iPhone có lúc đo chữ hẹp hơn lúc vẽ thật, làm chữ bị cắt mất.
const PHONG_CHU = "'Dancing Script', cursive";
let diemChu = [], chuDaVe = null, tiLeCaoRong = 0.5;

// Vẽ một dòng lên canvas riêng, trả về các điểm có chữ (gốc toạ độ: đầu dòng, trên đường chân chữ)
function diemMotDong(dong, co, phong) {
  const c = document.createElement("canvas");
  c.width = Math.ceil(co * (dong.length * 1.5 + 2));   // rộng gấp mấy lần cần, chữ không thể tràn ra ngoài
  c.height = Math.ceil(co * 2.4);
  const g = c.getContext("2d");
  g.font = "700 " + co + "px " + phong;
  g.fillStyle = "#fff";
  g.fillText(dong, co, co * 1.6);
  const anh = g.getImageData(0, 0, c.width, c.height).data;
  const diem = [];
  for (let y = 0; y < c.height; y += 3) {
    for (let x = 0; x < c.width; x += 3) {
      if (anh[(y * c.width + x) * 4 + 3] > 128) diem.push({ x: x, y: y - co * 1.6 });
    }
  }
  return diem;
}

function chuanBiChu() {
  chuDaVe = TEN;
  const cacDong = ((TEN || "").trim() || "♥").split("\n");
  const dongDaiNhat = Math.max(...cacDong.map(function (d) { return d.length; }));
  const co = Math.min(200, 4000 / (dongDaiNhat * 1.5 + 2));    // tên dài thì vẽ nhỏ lại cho canvas khỏi quá to
  const tatCa = [];
  cacDong.forEach(function (dong, k) {
    let diem = diemMotDong(dong, co, PHONG_CHU);
    if (diem.length === 0 && dong.trim()) diem = diemMotDong(dong, co, "serif");   // phông chưa vẽ được thì dùng phông của máy
    // căn giữa dòng theo nét chữ thật, dòng sau nằm dưới dòng trước
    let dau = Infinity, cuoi = -Infinity;
    diem.forEach(function (p) { dau = Math.min(dau, p.x); cuoi = Math.max(cuoi, p.x); });
    diem.forEach(function (p) { tatCa.push({ x: p.x - (dau + cuoi) / 2, y: p.y + k * co * 1.2 }); });
  });
  // khung bao quanh cả khối chữ, rồi đổi sang đơn vị: khối chữ rộng đúng 1, nằm chính giữa
  let trai = Infinity, phai = -Infinity, tren = Infinity, duoi = -Infinity;
  tatCa.forEach(function (p) {
    trai = Math.min(trai, p.x);
    phai = Math.max(phai, p.x);
    tren = Math.min(tren, p.y);
    duoi = Math.max(duoi, p.y);
  });
  const rong = Math.max(1, phai - trai);
  tiLeCaoRong = Math.max(0.1, (duoi - tren) / rong);
  diemChu = tatCa.map(function (p) {
    return { x: (p.x - (trai + phai) / 2) / rong, y: (p.y - (tren + duoi) / 2) / rong };
  });
}

// Lúc mở quà: tải sẵn phông cho đúng những chữ có trong TEN (cả chữ có dấu như ỳ, ồ)
khiMoQua.push(function () { document.fonts.load("700 100px " + PHONG_CHU, TEN || "♥"); });
// Phông nào tải xong muộn thì lần đổi hình sau vẽ lại chữ bằng phông đó
document.fonts.addEventListener("loadingdone", function () { chuDaVe = null; });
function diemTenNguoiYeu(i) {
  if (chuDaVe !== TEN || diemChu.length === 0) chuanBiChu();
  const d = diemChu[Math.floor(Math.random() * diemChu.length)];
  // khối chữ rộng tối đa 86% màn hình, cao tối đa 58% màn hình
  const k = Math.min(W * 0.86, (H * 0.58) / tiLeCaoRong) / tiLe;
  const may = Math.random();
  return {
    x: d.x * k,
    y: d.y * k,
    z: (Math.random() - 0.5) * 0.05,
    mau: may < 0.6 ? MAU.vang : may < 0.85 ? MAU.trang : MAU.hong,
    co: (1.3 + Math.random() * 1.2) * Math.max(1, Math.sqrt(k)),
  };
}
// Thứ tự đổi hình và mỗi hình giữ bao nhiêu giây
const CAC_HINH = [
  { ten: "cay", ham: diemCayThong, giay: 12 },
  { ten: "tim", ham: diemTraiTim, giay: 7 },
  { ten: "chu", ham: diemTenNguoiYeu, giay: 7 },
];
let soHinh = 0, lucDoiHinh = 0;
function hinhTiepTheo() {
  soHinh = (soHinh + 1) % CAC_HINH.length;
  bienThanh(CAC_HINH[soHinh].ten, CAC_HINH[soHinh].ham, false);
  lucDoiHinh = thoiGian;
}

khiMoQua.push(function () {
  lucDoiHinh = thoiGian + 3;                          // đợi cây mọc xong
  setTimeout(function () { document.getElementById("goiY").classList.add("hien"); }, 7000);
});

// Mỗi khung hình: tự đổi hình khi hết giờ, trái tim thì đập, chữ thì quay mặt ra trước
const tocDoBanDau = tocDoXoay;                        // nhớ tốc độ quay của cây ở bước 5
lopVe.push(function (dt) {
  if (!daMoQua) return;
  if (hinhHienTai !== "cay" && thoiGian - lucDoiHinh > CAC_HINH[soHinh].giay) hinhTiepTheo();
  if (hinhHienTai === "cay") {
    tocDoXoay = tocDoBanDau;
  } else {
    tocDoXoay = 0;
    if (!dangKeo) {
      const huongTruoc = Math.round(gocXoay / (Math.PI * 2)) * Math.PI * 2;
      gocXoay += (huongTruoc - gocXoay) * Math.min(1, dt * 3);
    }
  }
  phongTo = hinhHienTai === "tim" ? 1 + 0.06 * Math.pow(Math.max(0, Math.sin(thoiGian * 4)), 8) : 1;
});

// Chạm nhẹ (không kéo) vào màn hình thì đổi hình ngay
let xCham = 0, yCham = 0, lucCham = 0;
canvas.addEventListener("pointerdown", function (e) {
  xCham = e.clientX;
  yCham = e.clientY;
  lucCham = performance.now();
});
canvas.addEventListener("pointerup", function (e) {
  const diXa = Math.abs(e.clientX - xCham) + Math.abs(e.clientY - yCham);
  if (daMoQua && diXa < 10 && performance.now() - lucCham < 400) {
    hinhTiepTheo();
    document.getElementById("goiY").classList.remove("hien");
  }
});

/* =========================================================
   BƯỚC 8: NHẠC JINGLE BELLS (HỘP NHẠC + LỤC LẠC)
   Giai điệu Jingle Bells (1857) đã thuộc phạm vi công cộng.
   ========================================================= */
let amThanh = null, loaTong = null, tiengXe = null, tatTieng = false;

// Một nốt hộp nhạc: 3 sóng sin chồng lên nhau, tắt dần như tiếng chuông nhỏ
function notNhac(luc, so, manh, dai) {
  const tanSo = 440 * Math.pow(2, (so - 69) / 12);      // số nốt (MIDI) ra tần số
  const vo = amThanh.createGain();
  vo.gain.setValueAtTime(0.0001, luc);
  vo.gain.exponentialRampToValueAtTime(manh, luc + 0.01);
  vo.gain.exponentialRampToValueAtTime(0.0001, luc + dai);
  vo.connect(loaTong);
  [[1, 1], [2, 0.3], [3.01, 0.12]].forEach(function (b) {
    const song = amThanh.createOscillator();
    const am = amThanh.createGain();
    song.frequency.value = tanSo * b[0];
    am.gain.value = b[1];
    song.connect(am);
    am.connect(vo);
    song.start(luc);
    song.stop(luc + dai + 0.05);
  });
}

// Tiếng lục lạc: một tiếng "xè" rất ngắn, chỉ giữ phần âm cao
function lucLac(luc, manh) {
  const nguon = amThanh.createBufferSource();
  nguon.buffer = tiengXe;
  const loc = amThanh.createBiquadFilter();
  loc.type = "highpass";
  loc.frequency.value = 6500;
  const vo = amThanh.createGain();
  vo.gain.setValueAtTime(manh, luc);
  vo.gain.exponentialRampToValueAtTime(0.0001, luc + 0.12);
  nguon.connect(loc);
  loc.connect(vo);
  vo.connect(loaTong);
  nguon.start(luc);
  nguon.stop(luc + 0.15);
}

// Điệp khúc Jingle Bells, giọng Sol trưởng: [phách bắt đầu, nốt, dài mấy phách]
const GIAI_DIEU = [
  [0, 71, 1], [1, 71, 1], [2, 71, 2], [4, 71, 1], [5, 71, 1], [6, 71, 2],
  [8, 71, 1], [9, 74, 1], [10, 67, 1.5], [11.5, 69, 0.5], [12, 71, 4],
  [16, 72, 1], [17, 72, 1], [18, 72, 1.5], [19.5, 72, 0.5],
  [20, 72, 1], [21, 71, 1], [22, 71, 1], [23, 71, 0.5], [23.5, 71, 0.5],
  [24, 71, 1], [25, 69, 1], [26, 69, 1], [27, 71, 1], [28, 69, 2], [30, 74, 2],
  [32, 71, 1], [33, 71, 1], [34, 71, 2], [36, 71, 1], [37, 71, 1], [38, 71, 2],
  [40, 71, 1], [41, 74, 1], [42, 67, 1.5], [43.5, 69, 0.5], [44, 71, 4],
  [48, 72, 1], [49, 72, 1], [50, 72, 1.5], [51.5, 72, 0.5],
  [52, 72, 1], [53, 71, 1], [54, 71, 1], [55, 71, 0.5], [55.5, 71, 0.5],
  [56, 74, 1], [57, 74, 1], [58, 72, 1], [59, 69, 1], [60, 67, 4],
];
// Hợp âm đệm cho 16 ô nhịp, mỗi ô 4 phách: [nốt trầm, nốt trầm 2, nốt đệm, nốt đệm]
const HOP_AM = { G: [55, 50, 59, 62], C: [48, 55, 60, 64], A7: [57, 52, 61, 67], D7: [50, 57, 60, 66] };
const THU_TU_HOP_AM = ["G", "G", "G", "G", "C", "G", "A7", "D7", "G", "G", "G", "G", "C", "G", "D7", "G"];
const NHIP = 0.36;            // 1 phách dài bao nhiêu giây (nhỏ hơn là nhanh hơn)
let phatDenLuc = 0, soLuot = 0;

// Hẹn giờ trước toàn bộ nốt của một lượt bài (64 phách)
function lenLichMotLuot() {
  const bd = Math.max(phatDenLuc, amThanh.currentTime + 0.1);
  const len = soLuot % 2 === 1 ? 12 : 0;              // lượt lẻ: giai điệu cao lên 1 quãng 8
  GIAI_DIEU.forEach(function (n) {
    notNhac(bd + n[0] * NHIP, n[1] + len, 0.16, Math.max(0.7, n[2] * NHIP * 1.6));
  });
  THU_TU_HOP_AM.forEach(function (ten, o) {
    const a = HOP_AM[ten], dau = bd + o * 4 * NHIP;
    notNhac(dau, a[0], 0.11, 1.2);
    notNhac(dau + 2 * NHIP, a[1], 0.09, 1.2);
    [1, 3].forEach(function (ph) {
      notNhac(dau + ph * NHIP, a[2], 0.045, 0.6);
      notNhac(dau + ph * NHIP, a[3], 0.045, 0.6);
    });
  });
  for (let ph = 0; ph < 128; ph++) lucLac(bd + ph * NHIP / 2, ph % 2 === 0 ? 0.05 : 0.025);
  phatDenLuc = bd + 64 * NHIP;
  soLuot++;
}

function batNhac() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  amThanh = new AC();
  const nen = amThanh.createDynamicsCompressor();       // giữ âm lượng không bị vỡ
  nen.connect(amThanh.destination);
  loaTong = amThanh.createGain();
  loaTong.gain.value = 0.8;
  loaTong.connect(nen);

  // tiếng vang nhẹ cho ấm (reverb)
  const vang = amThanh.createConvolver();
  const dai = amThanh.sampleRate * 2;
  const buf = amThanh.createBuffer(2, dai, amThanh.sampleRate);
  for (let k = 0; k < 2; k++) {
    const d = buf.getChannelData(k);
    for (let i = 0; i < dai; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / dai, 3);
  }
  vang.buffer = buf;
  const doVang = amThanh.createGain();
  doVang.gain.value = 0.25;
  loaTong.connect(vang);
  vang.connect(doVang);
  doVang.connect(nen);

  // một đoạn tiếng xè 0,2 giây cho lục lạc
  tiengXe = amThanh.createBuffer(1, amThanh.sampleRate * 0.2, amThanh.sampleRate);
  const xe = tiengXe.getChannelData(0);
  for (let i = 0; i < xe.length; i++) xe[i] = Math.random() * 2 - 1;

  lenLichMotLuot();
  setInterval(function () {
    if (amThanh.currentTime > phatDenLuc - 3) lenLichMotLuot();
  }, 1000);
  document.getElementById("nutNhac").classList.add("hien-nut");
}
khiMoQua.push(batNhac);

// Nút tắt/bật nhạc
document.getElementById("nutNhac").addEventListener("click", function () {
  tatTieng = !tatTieng;
  loaTong.gain.value = tatTieng ? 0 : 0.8;
  this.classList.toggle("tat", tatTieng);
  this.setAttribute("aria-label", tatTieng ? "Bật nhạc" : "Tắt nhạc");
});

// Chuyển sang tab khác thì tạm dừng nhạc, quay lại thì phát tiếp
document.addEventListener("visibilitychange", function () {
  if (!amThanh) return;
  if (document.hidden) amThanh.suspend();
  else amThanh.resume();
});


/* =========================================================
   BƯỚC 9 (BẢN CÓ KHOÁ THỜI GIAN): LÁ THƯ TAY
   ========================================================= */

// Lúc lá thư được mở, theo giờ trên máy người xem. Viết theo dạng năm-tháng-ngàyTgiờ:phút:giây
const NGAY_MO_THU = new Date("2026-12-25T00:00:00");

const nutThu = document.getElementById("nutThu");
const laThu = document.getElementById("laThu");
const noiDungThu = document.getElementById("noiDungThu");
const demNguoc = document.getElementById("demNguoc");
let henGioGo = null;

khiMoQua.push(function () {
  setTimeout(function () { nutThu.classList.add("hien-nut"); }, 9000);
});

function hai(so) { return String(so).padStart(2, "0"); }        // 5 thành "05"
function conLai() { return Math.max(0, NGAY_MO_THU - new Date()); }   // số mili giây còn lại

// Ghi ngày mở thư lên giấy, ví dụ "00:00 ngày 25/12/2026"
document.getElementById("ngayMoThu").textContent =
  hai(NGAY_MO_THU.getHours()) + ":" + hai(NGAY_MO_THU.getMinutes()) + " ngày " +
  NGAY_MO_THU.getDate() + "/" + (NGAY_MO_THU.getMonth() + 1) + "/" + NGAY_MO_THU.getFullYear();

// Mỗi giây: cập nhật đồng hồ đếm ngược và chữ trên nút
function capNhatDemNguoc() {
  const tongGiay = Math.floor(conLai() / 1000);
  const ngay = Math.floor(tongGiay / 86400);
  const gio = Math.floor((tongGiay % 86400) / 3600);
  const phut = Math.floor((tongGiay % 3600) / 60);
  const giay = tongGiay % 60;
  document.getElementById("dnNgay").textContent = ngay;
  document.getElementById("dnGio").textContent = hai(gio);
  document.getElementById("dnPhut").textContent = hai(phut);
  document.getElementById("dnGiay").textContent = hai(giay);
  if (tongGiay > 0) {
    nutThu.textContent = ngay > 0 ? "Thư mở sau " + ngay + " ngày"
                                  : "Thư mở sau " + hai(gio) + ":" + hai(phut) + ":" + hai(giay);
  } else {
    nutThu.textContent = "Đọc thư";
    if (!demNguoc.hidden) moThu();              // đang xem đồng hồ mà tới giờ thì mở thư luôn
  }
}
setInterval(capNhatDemNguoc, 1000);
capNhatDemNguoc();

// Hiện lá thư, các chữ hiện dần như đang gõ
// Hiện lá thư, các chữ hiện dần như đang gõ.
// Cả lá thư được xếp sẵn (phần chưa gõ thì ẩn đi) nên chữ không nhảy dòng, và tờ giấy tự cuộn theo dòng đang gõ
const toGiay = document.querySelector(".giay");
function moThu() {
  demNguoc.hidden = true;
  noiDungThu.hidden = false;
  const cacChu = Array.from(THU);
  const daGo = document.createElement("span");     // phần đã hiện
  const chuaGo = document.createElement("span");   // phần chưa hiện: vẫn chiếm chỗ nhưng ẩn đi
  chuaGo.style.visibility = "hidden";
  chuaGo.textContent = THU;
  noiDungThu.textContent = "";
  noiDungThu.append(daGo, chuaGo);
  toGiay.scrollTop = 0;
  let soChu = 0;
  clearInterval(henGioGo);
  henGioGo = setInterval(function () {
    const khung = toGiay.getBoundingClientRect();
    // người đọc đang theo dõi nếu dòng đang gõ không bị khuất ở phía dưới (lỡ kéo xuống quá cũng tính)
    const dangTheo = daGo.getBoundingClientRect().bottom <= khung.bottom + 4;
    soChu++;
    daGo.textContent = cacChu.slice(0, soChu).join("");
    chuaGo.textContent = cacChu.slice(soChu).join("");
    if (dangTheo) {
      const dong = daGo.getBoundingClientRect().bottom;          // mép dưới của dòng đang gõ
      if (dong > khung.bottom - 24 || dong < khung.top + 40) {
        toGiay.scrollTop += dong - khung.bottom + 24;            // đưa dòng đang gõ về sát đáy tờ giấy
      }
      if (soChu >= cacChu.length) toGiay.scrollTop = toGiay.scrollHeight;   // gõ xong thì hiện cả nút Đóng thư
    }
    if (soChu >= cacChu.length) clearInterval(henGioGo);
  }, 45);
}

nutThu.addEventListener("click", function () {
  laThu.classList.add("mo");
  if (conLai() > 0) {                          // chưa tới giờ: chỉ cho xem đồng hồ đếm ngược
    noiDungThu.hidden = true;
    demNguoc.hidden = false;
    capNhatDemNguoc();
  } else {
    moThu();
  }
});

document.getElementById("dongThu").addEventListener("click", function () {
  laThu.classList.remove("mo");
  clearInterval(henGioGo);
});