export default function IslamicFooter() {
  return (
    <footer className="bg-islamic-green text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <h3 className="text-xl font-bold mb-4 flex items-center">
              <span className="w-8 h-8 bg-white text-islamic-green rounded-full flex items-center justify-center mr-2 text-sm font-bold">
                TH
              </span>
              Trading Halal
            </h3>
            <p className="text-islamic-cream/80 text-sm">
              Platform investasi syariah terpercaya yang menyediakan informasi 
              saham halal dan indikator trading real-time sesuai prinsip Ahlus Sunnah wal Jamaah.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Menu Cepat</h4>
            <ul className="space-y-2 text-islamic-cream/80 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Dashboard</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Perusahaan Halal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Indikator Trading</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Panduan Syariah</a></li>
            </ul>
          </div>

          {/* Shariah Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Informasi Syariah</h4>
            <ul className="space-y-2 text-islamic-cream/80 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Kriteria Halal</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Dewan Syariah</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Fatwa MUI</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Risiko Syariah</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontak</h4>
            <ul className="space-y-2 text-islamic-cream/80 text-sm">
              <li className="flex items-center">
                <span className="mr-2">📧</span>
                info@tradinghalal.com
              </li>
              <li className="flex items-center">
                <span className="mr-2">📞</span>
                +62 21 1234 5678
              </li>
              <li className="flex items-center">
                <span className="mr-2">📍</span>
                Jakarta, Indonesia
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-islamic-green/30 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="text-islamic-cream/80 text-sm mb-4 md:mb-0">
            <p>&copy; 2024 Trading Halal. Semua hak dilindungi.</p>
          </div>
          
          <div className="flex space-x-6 text-islamic-cream/80 text-sm">
            <a href="#" className="hover:text-white transition-colors">Kebijakan Privasi</a>
            <a href="#" className="hover:text-white transition-colors">Syarat & Ketentuan</a>
            <a href="#" className="hover:text-white transition-colors">Disclaimer</a>
          </div>
        </div>

        {/* Islamic Disclaimer */}
        <div className="mt-8 p-4 bg-islamic-green/20 rounded-lg text-center">
          <p className="text-islamic-cream text-sm">
            <span className="font-semibold">Disclaimer Syariah:</span> 
            Platform ini hanya menyediakan informasi dan tidak memberikan nasihat investasi. 
            Setiap keputusan investasi adalah tanggung jawab investor dan sebaiknya 
            dikonsultasikan dengan ahli keuangan syariah.
          </p>
          <p className="text-islamic-cream text-xs mt-2">
    "Dan janganlah kamu memakan harta sebagian kamu di antara kamu dengan jalan yang bathil, 
    dan janganlah kamu membunuh dirimu. Sesungguhnya Allah adalah Maha Penyayang kepadamu." 
    (QS. An-Nisa: 29)
          </p>
        </div>
      </div>
    </footer>
  )
}