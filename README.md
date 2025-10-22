# Trading Halal Apps

Platform trading indicator realtime untuk perusahaan halal sesuai manhaj Ahlus Sunnah wal Jamaah.

## 🕌 Tentang Project

Trading Halal Apps adalah aplikasi web yang menyediakan informasi saham syariah dan indikator trading real-time. Aplikasi ini dirancang khusus untuk investor Muslim yang ingin berinvestasi sesuai prinsip syariah Islam.

### ✨ Fitur Utama

- 📊 **Dashboard Trading** - Monitor portfolio dan market overview secara real-time
- 🏢 **Database Perusahaan Halal** - Informasi lengkap perusahaan yang telah discreening syariah
- 📈 **Indikator Trading Real-Time** - Analisis teknikal dengan berbagai indikator populer
- 🕌 **Kriteria Syariah** - Screening berdasarkan manhaj Ahlus Sunnah wal Jamaah
- 📱 **Responsive Design** - Tampilan optimal di desktop dan mobile

### 🛠️ Teknologi

- **Frontend**: Next.js 14, React 18, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes
- **Styling**: Tailwind CSS dengan tema islamic
- **Icons**: Emoji & SVG Icons

## 📋 Kriteria Halal Compliance

### Kriteria Finansial:
- Rasio utang < 45% dari total aset
- Bunga < 10% dari total pendapatan
- Tidak terlibat dalam aktivitas ribawi

### Kriteria Bisnis:
- Bebas dari produk haram (alkohol, babi, perjudian)
- Tidak terlibat dalam aktivitas maisir (judi)
- Tidak mengandung unsur gharar (ketidakpastian)

## 🚀 Instalasi

1. Clone repository
```bash
git clone <repository-url>
cd trading-halal-apps
```

2. Install dependencies
```bash
npm install
```

3. Jalankan development server
```bash
npm run dev
```

4. Buka [http://localhost:3000](http://localhost:3000) di browser

## 📁 Struktur Project

```
trading-halal-apps/
├── src/
│   ├── app/
│   │   ├── api/          # API Routes
│   │   │   ├── stocks/   # Stocks API
│   │   │   ├── companies/ # Companies API
│   │   │   └── indicators/ # Indicators API
│   │   ├── globals.css   # Global styles
│   │   ├── layout.tsx    # Root layout
│   │   └── page.tsx      # Main page
│   ├── components/       # React components
│   │   ├── Header.tsx
│   │   ├── Dashboard.tsx
│   │   ├── HalalCompanyList.tsx
│   │   ├── TradingIndicators.tsx
│   │   └── IslamicFooter.tsx
│   ├── lib/             # Utility functions
│   └── types/           # TypeScript types
├── public/              # Static assets
├── tailwind.config.js   # Tailwind configuration
├── next.config.js       # Next.js configuration
└── package.json         # Dependencies
```

## 🔧 API Endpoints

### Stocks API
- `GET /api/stocks` - Get all halal stocks
- `GET /api/stocks?symbol=BBCA` - Get specific stock
- `POST /api/stocks` - Process buy/sell order

### Companies API
- `GET /api/companies` - Get all halal companies
- `GET /api/companies?sector=Perbankan` - Filter by sector
- `POST /api/companies` - Company screening

### Indicators API
- `GET /api/indicators?symbol=BBCA` - Get stock indicators
- `POST /api/indicators` - Calculate custom indicators

## 🎨 Tema & Design

Aplikasi menggunakan warna islamic:
- **Primary Green**: `#2d5016` - Hijau islami
- **Gold**: `#f4c430` - Emas
- **Cream**: `#fef3e2` - Krim

## 📱 Screenshots

*(Tambahkan screenshots aplikasi)*

## 🔒 Keamanan

- Input validation pada semua API endpoints
- CORS configuration
- Rate limiting (dapat ditambahkan)
- Sanitization data input

## 🌐 Deployment

### Vercel (Recommended)
1. Push ke GitHub
2. Connect ke Vercel
3. Auto-deployment

### Docker
```bash
docker build -t trading-halal-apps .
docker run -p 3000:3000 trading-halal-apps
```

## 🤝 Kontribusi

1. Fork repository
2. Buat feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push ke branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📝 License

Project ini dilisensikan under MIT License - lihat [LICENSE](LICENSE) file untuk details.

## 🙏 Disclaimer

- Platform ini hanya menyediakan informasi dan tidak memberikan nasihat investasi
- Setiap keputusan investasi adalah tanggung jawab investor
- Sebaiknya dikonsultasikan dengan ahli keuangan syariah
- Data harga bersifat simulasi dan tidak real-time

## 📞 Kontak

- Email: info@tradinghalal.com
- Website: [tradinghalal.com](https://tradinghalal.com)

## 🕌 Ayat Al-Qur'an

> "Dan janganlah kamu memakan harta sebagian kamu di antara kamu dengan jalan yang bathil, 
> dan janganlah kamu membunuh dirimu. Sesungguhnya Allah adalah Maha Penyayang kepadamu." 
> (QS. An-Nisa: 29)

---

**Trading Halal Apps - Investasi Syariah, Berkah Dunia Akhirat** 🕌