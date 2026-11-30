export const CLASSES = ["cardboard", "glass", "metal", "paper", "plastic", "trash"];

export const MODELS = [
  { name: "Baseline CNN", acc: 0.7018, accSd: 0.0053, f1: 0.6895, f1Sd: 0.0077, params: 1.24, cpuMs: 43.86 },
  { name: "EfficientNetB0", acc: 0.9024, accSd: 0.007, f1: 0.8875, f1Sd: 0.0089, params: 4.06, cpuMs: 52.0 },
];

export const ABLATION = [
  { name: "Tanpa fine-tuning", f1: 0.8251 },
  { name: "Tanpa augmentasi", f1: 0.8908 },
  { name: "Model usulan penuh", f1: 0.8875 },
];

export const FIGURES = [
  { title: "Confusion matrix", src: "/figures/confusion_matrix.png" },
  { title: "Kurva pelatihan", src: "/figures/gambar4_kurva_pelatihan.png" },
  { title: "Grad-CAM", src: "/figures/gradcam.png" },
  { title: "Contoh salah prediksi", src: "/figures/contoh_salah_prediksi.png" },
  { title: "Distribusi kelas", src: "/figures/eda_distribusi_kelas.png" },
];

export const pct = (v, d = 2) =>
  (v * 100).toLocaleString("id-ID", { minimumFractionDigits: d, maximumFractionDigits: d }) + "%";

export const CLASS_INFO = {
  cardboard: "Kardus dan kemasan karton. Nilai daur ulangnya turun jika basah atau berminyak.",
  glass: "Botol dan wadah kaca. Dapat didaur ulang berulang kali tanpa kehilangan kualitas.",
  metal: "Kaleng dan logam. Mudah dipisahkan dan bernilai jual di bank sampah.",
  paper: "Kertas, koran, dan buku. Harus kering dan bersih agar bisa didaur ulang.",
  plastic: "Botol dan kemasan plastik. Terkontaminasi jenis lain membuat nilai jualnya turun.",
  trash: "Sampah residu yang tidak masuk lima kategori lain.",
};