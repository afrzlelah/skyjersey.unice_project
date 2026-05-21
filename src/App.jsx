// SKYJERSEY.UNICE WEBSITE
// READY FOR VERCEL DEPLOY
//
// Cara upload ke Vercel:
// 1. Download project ini
// 2. Upload ke GitHub
// 3. Login ke vercel.com
// 4. Import repository GitHub
// 5. Klik Deploy
//
// Framework: React + TailwindCSS
// Recommended: Next.js / Vite
//
// Domain suggestion:
// skyjerseyunice.com
// skyjersey.id
//
// Payment gateway recommendation:
// Midtrans / Xendit
//
// Contact:
// WA: 0882003307764
// Email: jerserkaosunice@gmail.com

export default function App() {
  const products = [
    {
      name: "Paket Jersey Setelan",
      price: "Rp 110.000",
      image:
        "https://images.unsplash.com/photo-1577212017184-80cc0da11082?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Jersey Full Printing Custom",
      price: "Mulai 65K",
      image:
        "https://images.unsplash.com/photo-1577212017184-80cc0da11082?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Kaos DTF Cotton Combed 24s",
      price: "Mulai 65K",
      image:
        "https://images.unsplash.com/photo-1577212017184-80cc0da11082?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Kaos Polos Premium",
      price: "Rp 45.000",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-950 via-blue-900 to-slate-950 text-white">
      <header className="sticky top-0 z-50 backdrop-blur-md bg-blue-950/70 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3">
              <img
                src="/logo.jpg"
                alt="Skyjersey Logo"
                className="w-14 h-14 rounded-full object-cover border border-white/10"
              />
              <div>
                <h1 className="text-2xl font-black tracking-wide">
                  SKYJERSEY.UNICE
                </h1>
                <p className="text-sm text-blue-200">
                  Custom Jersey & Apparel
                </p>
              </div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a href="#produk" className="hover:text-cyan-300 transition">
              Produk
            </a>
            <a href="#custom" className="hover:text-cyan-300 transition">
              Custom Design
            </a>
            <a href="#testimoni" className="hover:text-cyan-300 transition">
              Testimoni
            </a>
            <a href="#order" className="hover:text-cyan-300 transition">
              Order
            </a>
          </nav>
        </div>
      </header>

      <section className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-10 items-center">
        <div>
          <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-300/20 rounded-full px-4 py-2 text-cyan-200 text-sm mb-6">
            🔥 Custom Jersey & Kaos Premium
          </div>

          <h2 className="text-5xl md:text-6xl font-black leading-tight">
            Website Official
            <span className="block text-cyan-300">Skyjersey.unice</span>
          </h2>

          <p className="mt-6 text-lg text-slate-300 leading-relaxed max-w-xl">
            Pesan jersey, kaos DTF, dan apparel custom dengan desain bebas.
            Bisa upload desain sendiri dan langsung checkout online.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold px-6 py-4 rounded-2xl shadow-2xl transition">
              Shop Now
            </button>

            <button className="border border-white/20 hover:border-cyan-300 px-6 py-4 rounded-2xl transition">
              Upload Design
            </button>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-4 text-center">
            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <h3 className="text-2xl font-black">1K+</h3>
              <p className="text-sm text-slate-300">Customer</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <h3 className="text-2xl font-black">24H</h3>
              <p className="text-sm text-slate-300">Fast Response</p>
            </div>

            <div className="bg-white/5 rounded-2xl p-4 border border-white/10">
              <h3 className="text-2xl font-black">100%</h3>
              <p className="text-sm text-slate-300">Custom Design</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute inset-0 bg-cyan-400 blur-3xl opacity-20 rounded-full"></div>

          <img
            src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=1200&auto=format&fit=crop"
            alt="jersey"
            className="relative rounded-[32px] shadow-2xl border border-white/10 object-cover h-[600px] w-full"
          />
        </div>
      </section>

      <section id="produk" className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-4xl font-black">Produk Terlaris</h2>
            <p className="text-slate-300 mt-2">
              Pilihan apparel custom terbaik untuk tim dan komunitas.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white/5 rounded-[28px] overflow-hidden border border-white/10 hover:-translate-y-2 transition duration-300 shadow-2xl"
            >
              <img
                src={product.image}
                alt={product.name}
                className="h-72 w-full object-cover"
              />

              <div className="p-6">
                <h3 className="text-2xl font-bold">{product.name}</h3>
                <p className="text-cyan-300 mt-2 font-black text-xl">
                  {product.price}
                </p>

                <div className="mt-6 flex gap-3">
                  <button className="flex-1 bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-bold py-3 rounded-xl transition">
                    Checkout
                  </button>

                  <button className="border border-white/20 px-4 rounded-xl hover:border-cyan-300 transition">
                    Detail
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        id="custom"
        className="max-w-7xl mx-auto px-6 py-16 grid lg:grid-cols-2 gap-10 items-center"
      >
        <div>
          <h2 className="text-4xl font-black leading-tight">
            Upload Desain Custom Kamu
          </h2>

          <p className="mt-5 text-slate-300 leading-relaxed">
            Customer bisa langsung upload desain jersey atau kaos sendiri,
            pilih ukuran, warna, dan langsung lanjut ke pembayaran online.
          </p>

          <div className="mt-8 space-y-4">
            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              ✅ Upload file PNG / JPG / PDF
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              ✅ Pilih size dan jumlah order
            </div>

            <div className="bg-white/5 rounded-2xl p-5 border border-white/10">
              ✅ Checkout otomatis & payment gateway
            </div>
          </div>
        </div>

        <div className="bg-white/5 border border-white/10 rounded-[32px] p-8 shadow-2xl">
          <h3 className="text-2xl font-bold mb-6">Custom Order Form</h3>

          <div className="space-y-5">
            <input
              type="text"
              placeholder="Nama Lengkap"
              className="w-full bg-slate-900/60 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-300"
            />

            <input
              type="file"
              className="w-full bg-slate-900/60 border border-white/10 rounded-2xl p-4 outline-none"
            />

            <select className="w-full bg-slate-900/60 border border-white/10 rounded-2xl p-4 outline-none">
              <option>Pilih Ukuran</option>
              <option>S</option>
              <option>M</option>
              <option>L</option>
              <option>XL</option>
            </select>

            <textarea
              rows="4"
              placeholder="Catatan tambahan"
              className="w-full bg-slate-900/60 border border-white/10 rounded-2xl p-4 outline-none focus:border-cyan-300"
            ></textarea>

            <button className="w-full bg-cyan-400 hover:bg-cyan-300 text-slate-900 font-black py-4 rounded-2xl transition">
              Lanjut Pembayaran
            </button>
          </div>
        </div>
      </section>

      <section id="testimoni" className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-black text-center mb-12">
          Apa Kata Customer?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            "Bahannya adem dan print tajam banget 🔥",
            "Admin fast respon dan hasil jersey keren.",
            "Custom desain jadi lebih mudah dan cepat.",
          ].map((text, i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-[28px] p-6"
            >
              <div className="text-yellow-300 text-xl mb-4">★★★★★</div>
              <p className="text-slate-300 leading-relaxed">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="order" className="px-6 py-20">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-cyan-400 to-blue-500 rounded-[40px] p-12 text-center text-slate-900 shadow-2xl">
          <h2 className="text-5xl font-black leading-tight">
            Siap Order Jersey Custom?
          </h2>

          <p className="mt-5 text-lg font-medium">
            Upload desainmu sekarang dan lakukan pembayaran langsung secara
            online.
          </p>

          <button className="mt-8 bg-slate-950 hover:bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold transition">
            Mulai Pesan
          </button>
        </div>
      </section>

      <footer className="border-t border-white/10 py-12 text-slate-300">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="Skyjersey Logo"
                className="w-12 h-12 rounded-full object-cover"
              />
              <div>
                <h3 className="font-black text-white text-xl">
                  SKYJERSEY.UNICE
                </h3>
                <p className="text-sm text-slate-400">
                  Custom Jersey & Kaos
                </p>
              </div>
            </div>

            <p className="text-sm leading-relaxed text-slate-400">
              Skyjersey.unice melayani pembuatan jersey, kaos DTF,
              dan apparel custom dengan kualitas premium.
            </p>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Kontak</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p>📍 Patemon, Gunungpati, Kota Semarang</p>
              <p>📞 0882003307764</p>
              <p>✉️ jerserkaosunice@gmail.com</p>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Pembayaran</h4>
            <div className="space-y-3 text-sm text-slate-400">
              <p>🏦 SeaBank: 901230897419</p>
              <p>🏦 BRI: 127001021820</p>
              <p>💳 DANA / ShopeePay: 087713604798</p>
            </div>
          </div>
        </div>

        <div className="text-center text-sm text-slate-500 mt-10 border-t border-white/10 pt-6">
          © 2026 SKYJERSEY.UNICE — All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
