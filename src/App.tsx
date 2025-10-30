import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { ContentSection } from './components/ContentSection';
import { FigureCard } from './components/FigureCard';
import { Footer } from './components/Footer';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { 
  MapPin, 
  TrendingUp, 
  Home, 
  Globe, 
  Users, 
  Award,
  Book,
  Lightbulb,
  Building,
  Music,
  Palette,
  GraduationCap
} from 'lucide-react';
import { Card, CardContent } from './components/ui/card';

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <Navigation />
      <HeroSection />

      {/* Awal Masuknya Islam */}
      <ContentSection 
        id="awal-masuk" 
        title="Awal Masuknya Islam ke Asia Selatan"
        icon={MapPin}
        bgColor="bg-white"
      >
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <div>
            <ImageWithFallback
              src="https://images.unsplash.com/photo-1717700300356-2731d9ab2b56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmNpZW50JTIwbWFwJTIwYXNpYXxlbnwxfHx8fDE3NjE3ODQ1ODB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
              alt="Peta Asia Selatan Kuno"
              className="w-full h-64 md:h-80 object-cover rounded-2xl shadow-lg"
            />
          </div>
          <div className="flex flex-col justify-center">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 p-6 rounded-2xl border border-amber-200 shadow-md">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-8 h-8 bg-amber-600 rounded-lg flex items-center justify-center shadow-sm">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <span className="text-slate-800">Jalur Masuknya Islam</span>
              </div>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Perdagangan Maritim (Abad ke-7)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Ekspansi Militer (Abad ke-8)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-600 mt-1">•</span>
                  <span>Misi Dakwah Sufi</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="prose prose-lg max-w-none space-y-6">
          <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
            <p className="text-gray-700 leading-relaxed mb-4">
              Islam pertama kali masuk ke Asia Selatan melalui jalur perdagangan maritim pada abad ke-7 Masehi, ketika para pedagang Arab Muslim berlayar ke pesisir Malabar dan Gujarat untuk berdagang rempah-rempah. <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">Kontak awal</span> ini membuka jalan bagi penyebaran ajaran Islam secara damai melalui interaksi sosial dan pernikahan antara pedagang Muslim dengan penduduk lokal. Jalur perdagangan ini tidak hanya membawa barang dagangan, tetapi juga nilai-nilai spiritual dan budaya Islam yang mulai diterima oleh masyarakat pesisir. Pada masa ini, Islam berkembang secara organik tanpa paksaan, dengan penekanan pada toleransi dan dialog antaragama. Para pedagang Muslim membangun masjid-masjid kecil dan komunitas Muslim pertama di pelabuhan-pelabuhan penting seperti Calicut dan Cambay. Kehadiran mereka diterima baik oleh raja-raja lokal yang melihat manfaat ekonomi dari hubungan dagang dengan dunia Muslim. Penyebaran Islam fase awal ini meletakkan fondasi penting bagi perkembangan Islam yang lebih luas di kawasan ini.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Ekspansi Islam secara politik dan militer dimulai pada tahun 711 M ketika <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">Muhammad ibn Qasim</span>, seorang jenderal muda berusia 17 tahun yang ditunjuk oleh <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">Khalifah Al-Walid I</span> dari Dinasti Umayyah, memimpin ekspedisi militer ke Sindh (Pakistan modern). Penaklukan Sindh ini dipicu oleh serangan bajak laut terhadap kapal-kapal Muslim dan permintaan perlindungan dari komunitas Muslim lokal yang tertindas. Muhammad ibn Qasim berhasil menaklukkan kota-kota penting seperti Debal dan Multan dengan menerapkan kebijakan administrasi yang adil dan toleran terhadap penduduk non-Muslim. Ia memberikan perlindungan kepada penganut Hindu dan Buddha dengan status dhimmi, yang memungkinkan mereka menjalankan agama dengan bebas dengan membayar jizyah. Kebijakan ini menciptakan stabilitas politik dan menarik simpati penduduk lokal terhadap pemerintahan Islam. Pada abad ke-11, <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">Sultan Mahmud dari Ghazni</span> melakukan serangkaian ekspedisi ke India Utara, yang semakin memperkuat kehadiran Islam di wilayah tersebut dan membuka jalan bagi pembentukan kerajaan-kerajaan Islam yang lebih besar. Periode ini menandai transisi dari penyebaran Islam melalui perdagangan ke ekspansi politik yang lebih terorganisir dan sistematis.
            </p>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
            <p className="text-gray-700 leading-relaxed mb-4">
              Setelah fase awal penaklukan, muncul berbagai dinasti kecil yang memainkan peran penting dalam mengonsolidasasi kekuasaan Islam di berbagai wilayah Asia Selatan. Dinasti Ghaznavid (977-1186) yang berpusat di Ghazni (Afghanistan modern) membawa pengaruh budaya Persia dan Turki ke kawasan ini, menciptakan sintesis unik antara tradisi Islam dengan budaya lokal. <span className="bg-blue-200 text-blue-900 px-2 py-1 rounded">Kesultanan Delhi</span> (1206-1526) kemudian menjadi kekuatan politik dominan yang menyatukan sebagian besar India Utara di bawah pemerintahan Muslim. Kesultanan ini terdiri dari lima dinasti berbeda: Mamluk, Khalji, Tughlaq, Sayyid, dan Lodi, masing-masing membawa kontribusi unik dalam bidang administrasi, arsitektur, dan budaya. Di wilayah selatan, muncul Kesultanan Bahmani (1347-1527) yang memisahkan diri dari Delhi dan mengembangkan budaya Indo-Islam yang khas di Deccan. Kesultanan-kesultanan regional seperti Gujarat, Bengal, Kashmir, dan Malwa juga bermunculan, masing-masing mengembangkan identitas lokal yang kuat sambil mempertahankan nilai-nilai Islam. Para penguasa ini membangun infrastruktur, mendirikan madrasah, dan mempromosikan seni dan sastra dalam bahasa Persia dan bahasa lokal.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Akulturasi budaya menjadi karakteristik penting dari perkembangan Islam di Asia Selatan, menciptakan perpaduan unik antara tradisi Islam dengan budaya Hindu, Buddha, dan lokal lainnya. <span className="bg-blue-200 text-blue-900 px-2 py-1 rounded">Tarekat Sufi</span> memainkan peran krusial dalam proses ini, dengan para syekh Sufi seperti Khwaja Moinuddin Chishti, Nizamuddin Auliya, dan Baba Farid yang mengadopsi praktik-praktik lokal dan menggunakan musik qawwali serta bahasa lokal untuk menyebarkan ajaran Islam. Para Sufi ini tidak hanya fokus pada aspek formal agama, tetapi juga menekankan nilai-nilai universal seperti cinta kasih, toleransi, dan persaudaraan yang beresonansi dengan tradisi spiritual India. Dalam bidang arsitektur, muncul gaya Indo-Saracenic yang memadukan elemen-elemen arsitektur Islam (kubah, menara, kaligrafi) dengan motif Hindu (ukiran bunga teratai, pilar dengan pahatan rumit). Seni miniatur Mughal menggabungkan teknik lukisan Persia dengan tema-tema India dan warna-warna lokal. Bahasa Urdu berkembang sebagai lingua franca yang menggabungkan kosakata Arab-Persia dengan struktur tata bahasa Hindi. Sistem musik Hindustani mengintegrasikan maqam Arab-Persia dengan raga India. Kuliner juga mengalami perpaduan, dengan terciptanya masakan Mughlai yang menggabungkan teknik memasak Persia dengan bahan dan rempah India. Proses akulturasi ini menciptakan peradaban hybrid yang kaya dan kompleks, yang menjadi ciri khas Islam di Asia Selatan hingga hari ini.
            </p>
          </div>
        </div>
      </ContentSection>

      {/* Perkembangan Islam */}
      <ContentSection 
        id="perkembangan" 
        title="Perkembangan Islam di Asia Selatan"
        icon={TrendingUp}
        bgColor="bg-gradient-to-b from-slate-50 to-emerald-50"
      >
        <div className="mb-8">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1600871722299-851683b37105?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0YWolMjBtYWhhbCUyMG1vc3F1ZXxlbnwxfHx8fDE3NjE3ODQ1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Taj Mahal"
            className="w-full h-96 object-cover rounded-2xl shadow-2xl"
          />
          <p className="text-center text-gray-600 mt-3 italic">Taj Mahal - Simbol Kemegahan Arsitektur Mughal</p>
        </div>

        <div className="space-y-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg border border-emerald-100">
            <p className="text-gray-700 leading-relaxed mb-4">
              Puncak perkembangan Islam di Asia Selatan terjadi pada era <span className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded">Kekaisaran Mughal</span> (1526-1857), yang didirikan oleh <span className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded">Zahiruddin Muhammad Babur</span>, seorang keturunan Timur dari pihak ayah dan Genghis Khan dari pihak ibu. Babur, yang awalnya menguasai Fergana di Asia Tengah, terpaksa meninggalkan tanah kelahirannya akibat tekanan dari Uzbek dan memutuskan untuk mencari keberuntungan di India. Pada tahun 1526, dalam Pertempuran Panipat yang legendaris, Babur mengalahkan Sultan Ibrahim Lodi dari Kesultanan Delhi meskipun pasukannya kalah jumlah, berkat penggunaan artileri dan taktik militer superior yang dipelajari dari Kekaisaran Ottoman. Kemenangan ini menandai dimulainya era baru dalam sejarah Asia Selatan, di mana Islam tidak hanya menjadi agama penguasa tetapi juga kekuatan pemersatu yang menciptakan stabilitas politik di wilayah yang sebelumnya terpecah-pecah. Babur dikenal sebagai pemimpin yang tidak hanya mahir dalam strategi militer tetapi juga seorang penyair berbakat, penulis memoar terkenal "Baburnama", dan pecinta seni dan alam yang memperkenalkan konsep taman Persia (charbagh) ke India. Meskipun pemerintahannya di India hanya berlangsung empat tahun, fondasi yang dibangun Babur menjadi basis bagi penerusnya untuk mengembangkan salah satu kekaisaran terbesar dalam sejarah.
            </p>
            <p className="text-gray-700 leading-relaxed mb-4">
              Kaisar ketiga Mughal, <span className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded">Jalaluddin Muhammad Akbar</span> (memerintah 1556-1605), membawa Kekaisaran Mughal ke puncak kejayaannya dan diakui sebagai salah satu penguasa terhebat dalam sejarah dunia. Akbar naik tahta pada usia 13 tahun setelah ayahnya Humayun meninggal dalam kecelakaan, dan di bawah bimbingan pengasuhnya Bairam Khan, ia berhasil mengkonsolidasasi kekuasaan Mughal yang sempat goyah. Yang membedakan Akbar dari penguasa Muslim lainnya adalah kebijakan <span className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded">Sulh-e-Kul</span> (perdamaian universal) yang revolusioner, di mana ia menghapus jizyah (pajak untuk non-Muslim), menikahi putri raja Rajput Hindu untuk membangun aliansi politik, menunjuk Hindu dalam posisi-posisi tinggi pemerintahan, dan bahkan mengadakan dialog teologis dengan ulama dari berbagai agama di Ibadat Khana (rumah ibadah). Akbar menciptakan sistem administrasi yang efisien dengan membagi kekaisaran menjadi subah (provinsi), mendirikan sistem mansabdari untuk mengelola birokrasi dan militer, serta mereformasi sistem perpajakan untuk memastikan keadilan. Di bidang budaya, masa pemerintahan Akbar menyaksikan berkembangnya seni lukis miniatur Mughal, arsitektur monumental seperti Fatehpur Sikri, dan penerjemahan teks-teks Hindu klasik seperti Mahabharata dan Ramayana ke dalam bahasa Persia. Kebijakan inklusif Akbar menciptakan harmoni sosial dan stabilitas politik yang belum pernah terjadi sebelumnya, menjadikan era ini sebagai "zaman keemasan" Kekaisaran Mughal yang membawa kemakmuran ekonomi dan floruit budaya.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Era pemerintahan <span className="bg-yellow-100 text-yellow-900 px-2 py-1 rounded">Aurangzeb Alamgir</span> (1658-1707), kaisar Mughal keenam, menandai periode yang kontroversial namun signifikan dalam sejarah Islam di Asia Selatan. Aurangzeb, yang naik tahta setelah perang suksesi brutal melawan saudara-saudaranya, dikenal sebagai penguasa yang sangat taat beragama dan berkomitmen untuk menerapkan hukum Syariah secara ketat. Ia mengkompilasi Fatawa-e-Alamgiri, sebuah ensiklopedia hukum Islam yang komprehensif, dan menerapkan kebijakan-kebijakan ortodoks seperti larangan musik di istana, penutupan kedai minuman keras, dan pembatasan festival Hindu. Berbeda dengan Akbar, Aurangzeb memberlakukan kembali jizyah dan menghancurkan beberapa kuil Hindu, yang menciptakan ketegangan komunal dan perlawanan dari Maratha, Sikh, dan kerajaan-kerajaan Rajput. Namun, di balik kontroversi ini, Aurangzeb adalah administrator yang kompeten yang memperluas wilayah Kekaisaran Mughal hingga mencapai luasan maksimalnya, mencakup hampir seluruh subkontinen India kecuali ujung selatan. Ia menjalani kehidupan pribadi yang sederhana, menolak kemewahan istana, dan bahkan menjahit topi untuk dijual demi menambah penghasilan pribadinya. Ekspansi militer yang agresif ke Deccan selama 25 tahun terakhir pemerintahannya menguras perbendaharaan negara dan melemahkan struktur kekaisaran, yang setelah kematiannya pada 1707, mengalami disintegrasi cepat karena kombinasi dari pemberontakan internal, invasi asing, dan munculnya kekuatan-kekuatan regional yang kuat seperti Maratha, yang akhirnya membuka jalan bagi dominasi kolonial Inggris.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-amber-500 rounded-xl flex items-center justify-center mb-4">
                  <Building className="w-6 h-6 text-white" />
                </div>
                <div className="mb-2 text-amber-900">Kesultanan Delhi</div>
                <p className="text-gray-700 text-sm">1206-1526: Lima dinasti yang meletakkan dasar kekuasaan Islam di India Utara</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-purple-50 to-pink-50 border-purple-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-purple-500 rounded-xl flex items-center justify-center mb-4">
                  <Award className="w-6 h-6 text-white" />
                </div>
                <div className="mb-2 text-purple-900">Era Mughal</div>
                <p className="text-gray-700 text-sm">1526-1857: Zaman keemasan peradaban Islam-India dengan kemajuan budaya luar biasa</p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-teal-50 to-cyan-50 border-teal-200">
              <CardContent className="p-6">
                <div className="w-12 h-12 bg-teal-500 rounded-xl flex items-center justify-center mb-4">
                  <Palette className="w-6 h-6 text-white" />
                </div>
                <div className="mb-2 text-teal-900">Sintesis Budaya</div>
                <p className="text-gray-700 text-sm">Perpaduan harmonis antara tradisi Islam, Hindu, dan Persia menciptakan identitas unik</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </ContentSection>

      {/* Faktor Internal */}
      <ContentSection 
        id="faktor-internal" 
        title="Faktor Internal Perkembangan Islam"
        icon={Home}
        bgColor="bg-white"
      >
        <div className="grid md:grid-cols-2 gap-8">
          <Card className="border-2 border-emerald-100 hover:border-emerald-300 transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Users className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-emerald-800">Integrasi Budaya</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Islam di Asia Selatan berkembang melalui proses <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">akulturasi yang mendalam</span>, di mana ajaran Islam tidak dipaksakan tetapi disesuaikan dengan konteks lokal. Tarekat Sufi seperti Chishtiyya, Suhrawardiyya, Qadiriyya, dan Naqshbandiyya memainkan peran penting dalam menjembatani perbedaan antara Islam dengan tradisi Hindu dan Buddha.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Para ulama dan sufi menggunakan <span className="bg-emerald-100 text-emerald-800 px-2 py-1 rounded">bahasa lokal</span> seperti Hindi, Bengali, Punjabi, dan Tamil untuk dakwah, menciptakan literatur keagamaan yang dapat diakses oleh masyarakat awam. Praktik seperti ziarah ke makam wali, perayaan urs (peringatan wafat sufi), dan penggunaan musik dalam ritual keagamaan menunjukkan fleksibilitas Islam dalam beradaptasi dengan budaya lokal.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-blue-100 hover:border-blue-300 transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Award className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-blue-800">Stabilitas Politik</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Kesultanan Delhi dan Kekaisaran Mughal menciptakan <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">sistem administrasi yang efisien</span> yang memberikan stabilitas politik jangka panjang. Sistem mansabdari Mughal mengintegrasikan elit Hindu dan Muslim dalam struktur pemerintahan, menciptakan loyalitas bersama terhadap negara.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Kebijakan toleransi beragama, terutama di bawah Akbar, mengurangi konflik sektarian dan menciptakan <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">iklim koeksistensi damai</span>. Pengadilan kerajaan menjadi pusat kekuasaan yang stabil, dengan sistem hukum yang jelas, birokrasi terlatih, dan tentara profesional yang menjamin keamanan dan ketertiban.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-purple-100 hover:border-purple-300 transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <GraduationCap className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-purple-800">Pendidikan & Ilmu</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Pendirian <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">madrasah dan maktab</span> di seluruh wilayah kekuasaan Islam menyebarkan pendidikan keagamaan dan sekuler. Madrasah terkenal seperti Deoband, Firangi Mahal di Lucknow, dan berbagai institusi di Delhi menjadi pusat pembelajaran yang menarik siswa dari seluruh Asia.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Perpustakaan istana menyimpan ribuan manuskrip dalam bahasa Arab, Persia, dan bahasa lokal. Penguasa Muslim menjadi <span className="bg-purple-100 text-purple-800 px-2 py-1 rounded">patron ilmu pengetahuan</span>, mendukung ahli astronomi, matematikawan, dokter, dan filsuf. Terjemahan karya-karya klasik dari berbagai tradisi menciptakan sintesis intelektual yang kaya.
              </p>
            </CardContent>
          </Card>

          <Card className="border-2 border-amber-100 hover:border-amber-300 transition-all hover:shadow-xl">
            <CardContent className="p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Palette className="w-7 h-7 text-white" />
                </div>
                <h3 className="text-amber-800">Seni & Arsitektur</h3>
              </div>
              <p className="text-gray-700 leading-relaxed mb-4">
                Perkembangan <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">arsitektur Indo-Islam</span> yang megah, dari Qutub Minar hingga Taj Mahal, menunjukkan kemajuan teknik konstruksi dan estetika. Seni kaligrafi Arab-Persia berkembang pesat, menghiasi masjid, makam, dan istana dengan ayat-ayat Al-Quran dan puisi.
              </p>
              <p className="text-gray-700 leading-relaxed">
                Seni miniatur Mughal mencapai tingkat kehalusan luar biasa, mendokumentasikan kehidupan istana, peristiwa sejarah, dan ilustrasi manuskrip. <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">Musik klasik Hindustani</span> berkembang di bawah patronase penguasa Muslim, dengan tokoh seperti Tansen yang menjadi legenda. Kerajinan tekstil, perhiasan, dan logam mencapai standar artistik tinggi yang diekspor ke seluruh dunia.
              </p>
            </CardContent>
          </Card>
        </div>
      </ContentSection>

      {/* Faktor Eksternal */}
      <ContentSection 
        id="faktor-eksternal" 
        title="Faktor Eksternal Perkembangan Islam"
        icon={Globe}
        bgColor="bg-gradient-to-b from-blue-50 to-indigo-50"
      >
        <div className="mb-8">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1726403558249-7d9f5429e65e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkZSUyMHNoaXAlMjBoaXN0b3JpY2FsfGVufDF8fHx8MTc2MTc4NDU4MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Jalur Perdagangan Historis"
            className="w-full h-80 object-cover rounded-2xl shadow-xl"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-indigo-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-blue-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🚢</span>
              </div>
              <h3 className="text-indigo-800">Perdagangan Internasional</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Asia Selatan menjadi bagian integral dari <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded">jaringan perdagangan global</span> yang menghubungkan Timur Tengah, Asia Tengah, Asia Tenggara, dan China. Pelabuhan-pelabuhan seperti Surat, Calicut, dan Chittagong menjadi pusat perdagangan rempah-rempah, tekstil, dan barang mewah.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Pedagang Muslim dari Arab, Persia, dan Asia Tengah membawa tidak hanya barang dagangan tetapi juga ide, teknologi, dan praktik keagamaan. <span className="bg-indigo-100 text-indigo-800 px-2 py-1 rounded">Jalur Sutra</span> menghubungkan India dengan dunia Muslim yang lebih luas, memfasilitasi pertukaran budaya dan intelektual.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-rose-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">⚔️</span>
              </div>
              <h3 className="text-rose-800">Pengaruh Kolonialisme</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Kedatangan <span className="bg-rose-100 text-rose-800 px-2 py-1 rounded">kekuatan kolonial Eropa</span> (Portugis, Belanda, Prancis, dan terutama Inggris) mengubah dinamika politik dan sosial di Asia Selatan. Melemahnya Kekaisaran Mughal pasca-Aurangzeb memberikan kesempatan bagi Inggris untuk memperluas pengaruh mereka.
            </p>
            <p className="text-gray-700 leading-relaxed">
              British East India Company secara bertahap menguasai wilayah-wilayah Muslim, yang mencapai puncaknya dengan <span className="bg-rose-100 text-rose-800 px-2 py-1 rounded">penggulingan Kaisar Mughal terakhir</span> setelah Pemberontakan 1857. Kolonialisme memicu respons Islam yang beragam, dari gerakan reformasi hingga perlawanan bersenjata.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-teal-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">🤝</span>
              </div>
              <h3 className="text-teal-800">Diplomasi & Aliansi</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Penguasa Muslim di Asia Selatan menjalin <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded">hubungan diplomatik</span> dengan kerajaan-kerajaan Muslim lain, terutama Kekaisaran Ottoman, Safavid Persia, dan kerajaan-kerajaan Asia Tengah. Pertukaran duta besar dan hadiah memperkuat ikatan politik dan budaya.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Aliansi pernikahan antara dinasti Muslim dan elit lokal Hindu menciptakan <span className="bg-teal-100 text-teal-800 px-2 py-1 rounded">jaringan kekuasaan yang kompleks</span>. Kebijakan Akbar dalam menikahi putri raja Rajput adalah contoh diplomasi yang berhasil mengintegrasikan kekuatan lokal ke dalam struktur kekaisaran Mughal.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg border-2 border-amber-100">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 bg-gradient-to-br from-amber-500 to-yellow-600 rounded-xl flex items-center justify-center">
                <span className="text-2xl">💡</span>
              </div>
              <h3 className="text-amber-800">Pertukaran Ide & Inovasi</h3>
            </div>
            <p className="text-gray-700 leading-relaxed mb-4">
              Asia Selatan menjadi medan <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">pertemuan peradaban</span>, di mana ide-ide dari dunia Muslim, Hindu, Buddha, dan kemudian Eropa saling bertemu dan mempengaruhi. Penerjemahan teks filosofis dan ilmiah dari berbagai bahasa menciptakan dialog intelektual yang produktif.
            </p>
            <p className="text-gray-700 leading-relaxed">
              Teknologi baru seperti <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">senjata api, teknik metalurgi, dan arsitektur kubah</span> dibawa dari Timur Tengah dan Asia Tengah. Sebaliknya, India berkontribusi dengan sistem angka desimal, teknik pewarnaan tekstil, dan praktik medis Ayurveda yang diadopsi oleh tabib Muslim.
            </p>
          </div>
        </div>
      </ContentSection>

      {/* Tokoh-Tokoh Penting */}
      <ContentSection 
        id="tokoh" 
        title="Tokoh-Tokoh Penting Islam Asia Selatan"
        icon={Users}
        bgColor="bg-white"
      >
        <div className="space-y-8">
          <FigureCard
            name="Fazlur Rahman"
            role="Pemikir dan Cendekiawan Islam Modern"
            bio={[
              "Fazlur Rahman Malik (1919-1988) adalah salah satu pemikir Islam paling berpengaruh abad ke-20, yang lahir di Pakistan dan dikenal karena pendekatan neo-modernis terhadap interpretasi Al-Quran dan hadis. Ia belajar di Universitas Punjab dan kemudian melanjutkan studi doktoral di Oxford University, di mana ia mengembangkan metodologi hermeneutik yang menggabungkan pemahaman kontekstual teks-teks suci dengan aplikasi nilai-nilai universal Islam pada zaman modern. Rahman menjabat sebagai direktur Islamic Research Institute di Pakistan pada tahun 1960-an, di mana ia mengusulkan reformasi pendidikan Islam yang kontroversial, termasuk reinterpretasi hukum Islam klasik untuk menjawab tantangan kontemporer. Pendekatannya yang progresif menuai kritik dari ulama tradisional, yang akhirnya memaksanya untuk pindah ke Amerika Serikat pada tahun 1968.",
              "Di University of Chicago, Fazlur Rahman menjadi profesor terkemuka yang mengajar pemikiran Islam dan mempengaruhi generasi sarjana Muslim dan non-Muslim melalui karya-karyanya yang inovatif seperti 'Islam and Modernity', 'Major Themes of the Quran', dan 'Islamic Methodology in History'. Ia mengkritik baik fundamentalisme Islam yang kaku maupun sekularisme yang mengabaikan nilai-nilai agama, mengadvokasi jalan tengah yang ia sebut sebagai 'neo-modernisme' yang mengakar pada tradisi tetapi responsif terhadap perubahan zaman. Rahman menekankan pentingnya memahami konteks historis dan sosial wahyu Al-Quran untuk dapat mengaplikasikan pesannya secara relevan pada abad ke-20 dan seterusnya. Pengaruhnya sangat besar di kalangan intelektual Muslim progresif di Asia Selatan dan dunia, yang melihat karyanya sebagai model bagaimana Islam dapat tetap autentik sambil beradaptasi dengan modernitas, demokrasi, dan hak asasi manusia."
            ]}
            image="https://alif.id/storage/posts/Fazlur-Rahman-Haidar-Bagir.jpg"/>

          <FigureCard
            name="Muhammad Ali Jinnah"
            role="Pendiri Pakistan dan Pemimpin Politik"
            bio={[
              "Muhammad Ali Jinnah (1876-1948), yang dikenal sebagai 'Quaid-e-Azam' (Pemimpin Besar), adalah pengacara, politisi, dan negarawan yang memainkan peran sentral dalam pembentukan Pakistan sebagai negara Muslim merdeka di Asia Selatan. Lahir di Karachi dalam keluarga pedagang Khoja Ismaili, Jinnah belajar hukum di Lincoln's Inn, London, dan kembali ke India sebagai pengacara sukses yang dikenal karena ketajaman intelektual dan integritas moralnya. Awalnya, ia adalah anggota aktif Indian National Congress dan pendukung persatuan Hindu-Muslim, bekerja bersama pemimpin seperti Gopal Krishna Gokhale untuk mencapai self-rule India dari Inggris. Namun, seiring waktu, Jinnah menjadi kecewa dengan dominasi Hindu dalam Congress dan kurangnya perhatian terhadap kepentingan minoritas Muslim, yang mendorongnya untuk beralih fokus ke Muslim League pada tahun 1913.",
              "Sebagai pemimpin Muslim League, Jinnah mengembangkan teori 'dua bangsa' yang menyatakan bahwa Muslim dan Hindu di India adalah dua bangsa berbeda dengan identitas, budaya, dan kepentingan politik yang terpisah, sehingga memerlukan negara masing-masing. Melalui negosiasi politik yang brilian dan mobilisasi massa yang efektif, Jinnah berhasil meyakinkan Inggris dan sebagian besar komunitas Muslim tentang perlunya Pakistan. Pada 14 Agustus 1947, Pakistan menjadi kenyataan, dengan Jinnah sebagai Gubernur Jenderal pertamanya. Meskipun kesehatannya memburuk, ia bekerja tanpa lelah untuk membangun fondasi negara baru, menekankan prinsip-prinsip keadilan, toleransi beragama, dan pemerintahan yang baik. Dalam pidato pertamanya kepada Majelis Konstituante Pakistan, ia menyatakan visi negara di mana warga negara dari semua agama akan memiliki hak yang sama. Jinnah meninggal pada September 1948, hanya satu tahun setelah kemerdekaan, tetapi warisannya sebagai arsitek Pakistan tetap hidup, dan ia dikenang sebagai salah satu pemimpin politik paling signifikan dalam sejarah Islam modern di Asia Selatan."
            ]}
            image="https://www.nation.com.pk/print_images/large/2015-09-11/the-exalted-quaid-e-azam-muhammad-ali-jinnah-1441917427-3964.jpg"/>

          <FigureCard
            name="Sayyid Ahmad Khan"
            role="Reformis Islam dan Pendiri Universitas Aligarh"
            bio={[
              "Sir Sayyid Ahmad Khan (1817-1898) adalah salah satu reformis Islam paling penting di India abad ke-19, yang dikenal karena usahanya untuk memodernisasi komunitas Muslim India melalui pendidikan Barat dan reinterpretasi Islam yang rasional. Lahir dalam keluarga bangsawan Mughal di Delhi, ia menyaksikan keruntuhan Kekaisaran Mughal dan kebangkitan dominasi Inggris, termasuk Pemberontakan 1857 yang tragis. Setelah pemberontakan, di mana banyak Muslim disalahkan dan menghadapi diskriminasi, Sayyid Ahmad Khan menyadari bahwa komunitas Muslim India menghadapi krisis eksistensial: mereka tertinggal dalam pendidikan modern, terisolasi secara politik, dan rentan terhadap kemiskinan dan marginalisasi. Ia percaya bahwa satu-satunya jalan untuk kebangkitan Muslim adalah melalui adopsi pendidikan ilmu pengetahuan Barat sambil mempertahankan identitas Islam mereka.",
              "Untuk mewujudkan visinya, Sayyid Ahmad Khan mendirikan Muhammadan Anglo-Oriental College di Aligarh pada tahun 1875, yang kemudian berkembang menjadi Aligarh Muslim University, salah satu institusi pendidikan Islam terkemuka di dunia. Ia juga menulis tafsir Al-Quran yang rasionalis dan beberapa esai yang mengadvokasi kompatibilitas antara Islam dan ilmu pengetahuan modern, menantang interpretasi ortodoks yang menurutnya menghambat kemajuan. Karyanya 'Causes of the Indian Revolt' membela komunitas Muslim dan menjelaskan faktor-faktor kompleks di balik pemberontakan. Sayyid Ahmad Khan juga mempromosikan loyalitas kepada pemerintahan Inggris sebagai strategi pragmatis untuk melindungi kepentingan Muslim, meskipun pandangan ini kontroversial di kalangan nasionalis India. Warisannya yang paling bertahan adalah penekanannya pada pendidikan sebagai kunci pemberdayaan Muslim, yang menginspirasi gerakan reformasi Islam di seluruh Asia Selatan dan membentuk fondasi intelektual bagi pemikiran politik Muslim modern, termasuk gagasan yang akhirnya mengarah pada pembentukan Pakistan."
            ]}
            image="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Syed_Ahmad_Khan_1907.jpg/500px-Syed_Ahmad_Khan_1907.jpg"/>

          <FigureCard
            name="Muhammad Iqbal"
            role="Penyair-Filsuf dan Visioner Pakistan"
            bio={[
              "Allama Muhammad Iqbal (1877-1938), yang dikenal sebagai 'Mufakkir-e-Pakistan' (Pemikir Spiritual Pakistan) dan 'Shair-e-Mashriq' (Penyair Timur), adalah penyair-filsuf yang visinya tentang negara Muslim terpisah di India Utara memberikan fondasi ideologis bagi gerakan Pakistan. Lahir di Sialkot, Punjab, Iqbal belajar filsafat di Universitas Cambridge dan Munich, di mana ia terpapar pemikiran filsuf Barat seperti Nietzsche, Bergson, dan Hegel, yang ia integrasikan dengan tradisi filosofis Islam untuk mengembangkan sintesis unik. Puisinya dalam bahasa Urdu dan Persia, seperti 'Bang-e-Dara', 'Asrar-e-Khudi', dan 'Javid Nama', mengeksplorasi tema-tema seperti kebangkitan spiritual Muslim, kritik terhadap imperialisme Barat, dan pentingnya 'khudi' (kesadaran diri atau ego) sebagai kekuatan kreatif yang dapat membangkitkan individu dan masyarakat dari kejumudan.",
              "Dalam pidato presidensialnya di Muslim League pada tahun 1930 di Allahabad, Iqbal secara eksplisit mengusulkan pembentukan negara Muslim independen di wilayah barat laut India, yang mencakup Punjab, Sindh, Provinsi Perbatasan Barat Laut, dan Baluchistan. Visi ini, yang kemudian dikenal sebagai 'Allahabad Address', menjadi cetak biru intelektual untuk Pakistan dan menginspirasi Muhammad Ali Jinnah untuk memperjuangkan negara terpisah. Iqbal percaya bahwa Muslim memerlukan ruang politik mereka sendiri untuk mengembangkan potensi spiritual dan intelektual mereka tanpa dominasi mayoritas Hindu. Filsafatnya menekankan dinamisme, perubahan, dan aksi kreatif sebagai lawan dari fatalism dan kejumudan yang ia lihat telah melemahkan dunia Muslim. Meskipun meninggal sebelum Pakistan terbentuk, Iqbal diakui sebagai bapak spiritual negara tersebut, dan puisinya terus menginspirasi Muslim di Asia Selatan dan di luar untuk mengejar keunggulan spiritual dan intelektual. Lagu kebangsaan Pakistan, 'Qaumi Taranah', ditulis oleh Hafeez Jalandhari tetapi sangat dipengaruhi oleh visi Iqbal tentang negara Islam yang progresif dan adil."
            ]}
            image="https://upload.wikimedia.org/wikipedia/commons/thumb/6/61/Iqbal_2.jpg/500px-Iqbal_2.jpg"/>
        </div>
      </ContentSection>

      {/* Kemajuan Peradaban */}
      <ContentSection 
        id="kemajuan" 
        title="Kemajuan Peradaban Islam di Asia Selatan"
        icon={Award}
        bgColor="bg-gradient-to-b from-amber-50 to-orange-50"
      >
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          <Card className="bg-white border-2 border-amber-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Building className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-amber-900 mb-3">Arsitektur Monumental</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Taj Mahal:</strong> Simbol cinta dan kesempurnaan arsitektur</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Qutub Minar:</strong> Menara tertinggi di zamannya</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Fatehpur Sikri:</strong> Kota istana Akbar yang megah</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-500 mt-1">•</span>
                  <span><strong>Jama Masjid Delhi:</strong> Masjid terbesar di India</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-purple-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Palette className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-purple-900 mb-3">Seni & Kaligrafi</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span><strong>Miniatur Mughal:</strong> Seni lukis halus dengan detail luar biasa</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span><strong>Kaligrafi Arab-Persia:</strong> Menghiasi masjid dan istana</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span><strong>Tekstil Mewah:</strong> Sutra dan brokat dengan motif rumit</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-purple-500 mt-1">•</span>
                  <span><strong>Kerajinan Pietra Dura:</strong> Inlay batu mulia pada marmer</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-blue-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-400 to-indigo-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Music className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-blue-900 mb-3">Musik & Sastra</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span><strong>Musik Hindustani:</strong> Fusion raga India dan maqam Arab</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span><strong>Tansen:</strong> Musisi legendaris di istana Akbar</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span><strong>Qawwali:</strong> Musik spiritual Sufi yang populer</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-500 mt-1">•</span>
                  <span><strong>Puisi Urdu-Persia:</strong> Ghazal dan kasidah berkualitas tinggi</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-teal-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-teal-400 to-cyan-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Book className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-teal-900 mb-3">Bahasa & Literatur</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-1">•</span>
                  <span><strong>Bahasa Urdu:</strong> Sintesis Hindi, Persia, dan Arab</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-1">•</span>
                  <span><strong>Literatur Persia:</strong> Puisi dan prosa di istana Mughal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-1">•</span>
                  <span><strong>Terjemahan:</strong> Mahabharata, Ramayana ke bahasa Persia</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-teal-500 mt-1">•</span>
                  <span><strong>Historiografi:</strong> Kronikh detail tentang dinasti Muslim</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-emerald-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <Lightbulb className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-emerald-900 mb-3">Administrasi & Hukum</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span><strong>Sistem Mansabdari:</strong> Birokrasi efisien Mughal</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span><strong>Fatawa-e-Alamgiri:</strong> Kompilasi hukum Islam</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span><strong>Sistem Pajak:</strong> Zabt dan dahsala yang adil</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-emerald-500 mt-1">•</span>
                  <span><strong>Arsip Administratif:</strong> Dokumentasi rinci pemerintahan</span>
                </li>
              </ul>
            </CardContent>
          </Card>

          <Card className="bg-white border-2 border-indigo-200 hover:shadow-2xl transition-all hover:scale-105">
            <CardContent className="p-6">
              <div className="w-16 h-16 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-2xl flex items-center justify-center mb-4 mx-auto">
                <GraduationCap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-center text-indigo-900 mb-3">Pendidikan & Ilmu</h3>
              <ul className="space-y-2 text-gray-700 text-sm">
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span><strong>Madrasah:</strong> Institusi pendidikan di seluruh wilayah</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span><strong>Observatorium:</strong> Jantar Mantar untuk astronomi</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span><strong>Kedokteran:</strong> Sintesis Unani dan Ayurveda</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-indigo-500 mt-1">•</span>
                  <span><strong>Perpustakaan:</strong> Koleksi manuskrip yang luas</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-xl border-2 border-amber-200">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1597148453424-e865fe893e07?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpY2FsJTIwYm9va3MlMjBlZHVjYXRpb258ZW58MXx8fHwxNzYxNzg0NTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Pendidikan"
                className="w-full h-full object-cover rounded-xl"
              />
            </div>
            <h3 className="text-amber-900">Warisan Berkelanjutan</h3>
          </div>
          <p className="text-gray-700 leading-relaxed mb-4">
            Kemajuan peradaban Islam di Asia Selatan meninggalkan <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">warisan yang bertahan hingga hari ini</span>. Arsitektur Indo-Islam terus menginspirasi desain modern di India, Pakistan, dan Bangladesh. Taj Mahal tetap menjadi salah satu keajaiban dunia dan simbol keindahan universal yang menarik jutaan pengunjung setiap tahunnya.
          </p>
          <p className="text-gray-700 leading-relaxed mb-4">
            Bahasa Urdu, yang berkembang di bawah patronase penguasa Muslim, kini menjadi bahasa nasional Pakistan dan salah satu bahasa resmi India, dengan literatur yang kaya dan tradisi puisi yang terus hidup. <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">Musik klasik Hindustani</span>, yang mencapai kesempurnaan di istana Mughal, terus dipelajari dan dipentaskan di panggung internasional, dengan artis seperti Ravi Shankar dan Nusrat Fateh Ali Khan membawanya ke audiens global.
          </p>
          <p className="text-gray-700 leading-relaxed">
            Sistem hukum dan administrasi yang dikembangkan selama periode Islam juga mempengaruhi struktur pemerintahan modern di kawasan ini. Yang paling penting, <span className="bg-amber-100 text-amber-800 px-2 py-1 rounded">tradisi pluralisme dan toleransi</span> yang diprakarsai oleh tokoh seperti Akbar dan para sufi terus menjadi inspirasi bagi upaya membangun masyarakat yang harmonis di tengah keberagaman agama dan budaya yang kompleks di Asia Selatan kontemporer.
          </p>
        </div>
      </ContentSection>

      <Footer />
    </div>
  );
}
