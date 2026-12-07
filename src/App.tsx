import { useEffect, useState } from 'react'

const sections = ['cerita', 'narasumber', 'anggota', 'podcast', 'videografis', 'laporan', 'proposal'] as const

const members = [
  { name: 'Frederic Emmanuel', id: '2510101002', portfolioUrl: 'https://portofoliofredericemmanuel.vercel.app/' },
  { name: 'Inas Tsabitah Dien', id: '2510101005', portfolioUrl: 'https://portfolio-tsabitah.vercel.app/' },
  { name: 'Razan Rafi Akmaluzzuhair', id: '2510101014', portfolioUrl: 'https://razanprojects.online' },
  { name: 'Shantita Prometta', id: '2510101020', portfolioUrl: 'https://portofolio-shan.vercel.app/' },
  { name: 'Viren Chandru Kumar', id: '2510101021', portfolioUrl: 'https://portofolio-alpha-black-76.vercel.app/' },
  { name: 'Bijan Lungga Bhasmara', id: '2510101028', portfolioUrl: 'https://portofoliobijanlungga.vercel.app/' },
]

const Arrow = ({ diagonal = false }: { diagonal?: boolean }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    className={`size-5 transition-transform duration-300 ${diagonal ? 'group-hover:translate-x-1 group-hover:-translate-y-1' : 'group-hover:translate-x-1'}`}
  >
    <path d={diagonal ? 'M6 18 18 6M8 6h10v10' : 'M5 12h14m-5-5 5 5-5 5'} />
  </svg>
)

const Play = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="ml-0.5 size-5">
    <path d="m8.5 5.5 10 6.5-10 6.5z" />
  </svg>
)

const Download = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className="size-5">
    <path d="M12 3v12m0 0 4-4m-4 4-4-4M5 20h14" />
  </svg>
)

export default function App() {
  const [activeSection, setActiveSection] = useState('cerita')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.14 },
    )

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting)
        if (visible) setActiveSection(visible.target.id)
      },
      { rootMargin: '-30% 0px -55% 0px' },
    )

    document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element))
    sections.forEach((id) => {
      const element = document.getElementById(id)
      if (element) sectionObserver.observe(element)
    })

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  const navigate = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <div className="min-h-screen overflow-hidden bg-[#f2efe7] text-[#182421]">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/15 bg-[#0d1c20]/75 text-[#f6f0e6] backdrop-blur-xl">
        <div className="mx-auto flex h-18 max-w-[1440px] items-center justify-between px-5 md:px-10 lg:px-16">
          <button onClick={() => navigate('cover')} className="flex items-center gap-3" aria-label="Kembali ke atas">
            <span className="grid size-9 place-items-center rounded-full border border-[#cf7856] font-serif text-lg italic">A</span>
            <span className="text-xs font-bold tracking-[0.28em]">ASK / 2026</span>
          </button>

          <nav className="hidden items-center gap-7 lg:flex" aria-label="Navigasi utama">
            {sections.map((section) => (
              <button
                key={section}
                onClick={() => navigate(section)}
                className={`nav-link ${activeSection === section ? 'active' : ''}`}
              >
                {section}
              </button>
            ))}
          </nav>

          <button
            className="grid size-10 place-items-center rounded-full border border-white/20 lg:hidden"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label="Buka menu"
            aria-expanded={menuOpen}
          >
            <span className="relative h-3.5 w-4">
              <span className={`absolute left-0 top-0 h-px w-4 bg-current transition ${menuOpen ? 'translate-y-1.5 rotate-45' : ''}`} />
              <span className={`absolute left-0 top-1.5 h-px w-4 bg-current transition ${menuOpen ? 'opacity-0' : ''}`} />
              <span className={`absolute left-0 top-3 h-px w-4 bg-current transition ${menuOpen ? '-translate-y-1.5 -rotate-45' : ''}`} />
            </span>
          </button>
        </div>
        {menuOpen && (
          <nav className="border-t border-white/10 bg-[#0d1c20] px-5 py-5 lg:hidden">
            {sections.map((section) => (
              <button key={section} onClick={() => navigate(section)} className="block w-full border-b border-white/10 py-3 text-left text-xs uppercase tracking-[0.2em]">
                {section}
              </button>
            ))}
          </nav>
        )}
      </header>

      <main>
        <section id="cover" className="relative min-h-[100svh] overflow-hidden bg-[#0d1c20] text-[#f6f0e6]">
          <img src="/nyepi-hero.png" alt="Pura Bali dalam keheningan saat fajar" className="absolute inset-0 h-full w-full object-cover object-center" />
          <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(7,19,23,.92)_0%,rgba(7,19,23,.57)_42%,rgba(7,19,23,.1)_78%),linear-gradient(0deg,rgba(7,19,23,.76)_0%,transparent_45%)]" />
          <div className="grain absolute inset-0 opacity-30" />

          <div className="relative mx-auto flex min-h-[100svh] max-w-[1440px] flex-col justify-end px-5 pb-12 pt-32 md:px-10 md:pb-16 lg:px-16">
            <div className="mb-auto flex items-center gap-3 text-[10px] uppercase tracking-[0.32em] text-white/65">
              <span className="h-px w-10 bg-[#cf7856]" />
              Jurnal budaya & ruang publik
            </div>
            <div className="max-w-5xl">
              <p className="mb-4 font-serif text-xl italic text-[#e6aa86] md:text-2xl">Sebuah cerita tentang sunyi yang terusik</p>
              <h1 className="max-w-4xl font-serif text-[clamp(4rem,11vw,9.6rem)] leading-[0.76] font-medium tracking-[-0.055em]">
                SUNYI YANG <span className="text-stroke block text-transparent">DIUSIK</span>
              </h1>
              <div className="mt-9 flex flex-col gap-8 border-t border-white/20 pt-6 md:flex-row md:items-end md:justify-between">
                <p className="max-w-xl text-sm leading-7 text-white/68 md:text-base">
                  Ketika keheningan sakral Nyepi berhadapan dengan ketidakpekaan di ruang digital.
                </p>
                <button onClick={() => navigate('cerita')} className="group flex w-fit items-center gap-3 text-xs font-bold uppercase tracking-[0.2em]">
                  Mulai membaca
                  <span className="grid size-11 place-items-center rounded-full bg-[#cf7856] text-white"><Arrow /></span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section id="cerita" className="relative px-5 py-24 md:px-10 md:py-36 lg:px-16">
          <div className="pattern-band absolute right-0 top-0 h-full w-7 md:w-12" />
          <div className="mx-auto max-w-[1240px]">
            <div className="reveal grid gap-10 lg:grid-cols-[.72fr_1.6fr] lg:gap-20">
              <div>
                <p className="eyebrow">01 / Cerita</p>
                <p className="mt-8 max-w-xs font-serif text-3xl leading-tight text-[#b4573f] md:text-4xl">
                  Sehari tanpa api, kerja, perjalanan, dan hiburan.
                </p>
              </div>
              <div>
                <h2 className="font-serif text-5xl leading-[0.95] tracking-[-0.04em] md:text-7xl">
                  Dua puluh empat jam untuk <em className="text-[#b4573f]">kembali</em> ke dalam diri.
                </h2>
                <div className="mt-12 grid gap-8 text-[15px] leading-8 text-[#4c5752] md:grid-cols-2 md:text-base">
                  <p className="drop-cap">
                    Hari Raya Nyepi merupakan momen paling sakral bagi umat Hindu di Bali. Selama 24 jam, seluruh pulau memberlakukan Catur Brata Penyepian sebagai wujud refleksi diri dalam keheningan total.
                  </p>
                  <p>
                    Ketentuan ini berlaku bagi seluruh orang yang berada di Bali, termasuk wisatawan asing, sebagai bentuk penghormatan terhadap nilai spiritual masyarakat setempat.
                  </p>
                </div>
              </div>
            </div>

            <div className="reveal my-20 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {[
                ['Amati Geni', 'Tidak menyalakan api atau cahaya'],
                ['Amati Karya', 'Tidak bekerja atau berkegiatan'],
                ['Amati Lelungan', 'Tidak bepergian'],
                ['Amati Lelanguan', 'Tidak berfoya-foya'],
              ].map(([title, description], index) => (
                <article key={title} className="group min-h-56 border border-[#182421]/15 p-6 transition-colors hover:bg-[#182421] hover:text-[#f2efe7]">
                  <span className="font-serif text-2xl italic text-[#b4573f]">0{index + 1}</span>
                  <h3 className="mt-10 font-serif text-2xl">{title}</h3>
                  <p className="mt-3 text-sm leading-6 opacity-65">{description}</p>
                </article>
              ))}
            </div>

            <div className="reveal relative grid overflow-hidden bg-[#172c2f] text-[#f6f0e6] lg:grid-cols-[.82fr_1.18fr]">
              <div className="relative min-h-72">
                <img src="/nyepi-hero.png" alt="" className="absolute inset-0 h-full w-full object-cover" />
                <div className="absolute inset-0 bg-[#af563c]/35 mix-blend-color" />
                <span className="absolute bottom-6 left-6 rounded-full border border-white/40 px-4 py-2 text-[10px] uppercase tracking-[.25em] backdrop-blur">Maret—Agustus 2026</span>
              </div>
              <div className="p-7 md:p-12 lg:p-16">
                <p className="eyebrow text-[#e6aa86]">Peristiwa</p>
                <h3 className="mt-5 font-serif text-4xl leading-tight md:text-5xl">Ketika sunyi menjadi perkara hukum.</h3>
                <p className="mt-7 text-sm leading-7 text-white/65 md:text-base">
                  Pada Maret 2026, seorang wisatawan asal Swiss mengunggah makian dan penghinaan terhadap Hari Raya Nyepi setelah ditegur karena keluar ruangan. Unggahan itu viral dan memicu kemarahan publik, terutama umat Hindu di Bali.
                </p>
                <p className="mt-5 text-sm leading-7 text-white/65 md:text-base">
                  Melalui patroli siber, Direktorat Reserse Siber Polda Bali menetapkan pelaku sebagai tersangka penyebaran ujaran kebencian berbasis agama. Pada Agustus 2026, pelaku dinyatakan bersalah, divonis satu tahun penjara, dan dideportasi setelah masa pidananya selesai.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="narasumber" className="relative overflow-hidden bg-[#d6a184] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="absolute -right-24 -top-24 size-80 rounded-full border border-[#182421]/10 md:size-[34rem]" />
          <div className="absolute -right-6 top-12 size-56 rounded-full border border-[#182421]/10 md:size-[26rem]" />
          <div className="reveal relative mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[.86fr_1.14fr] lg:items-center lg:gap-20">
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden bg-[#182421]">
                <img
                  src="/ilmar-ammarullah.jpg"
                  alt="Potret Adv. Ilmar Amarullah S.H"
                  className="h-full w-full object-cover object-center grayscale transition duration-700 hover:scale-[1.02] hover:grayscale-0"
                />
              </div>
              <div className="absolute -bottom-5 -right-3 grid size-24 place-items-center rounded-full bg-[#b4573f] text-center text-[9px] font-bold uppercase leading-4 tracking-[.18em] text-white md:-right-8 md:size-28">
                Profil<br />Narasumber
              </div>
            </div>

            <div className="pt-4 lg:pt-0">
              <p className="eyebrow">02 / Profil Narasumber</p>
              <h2 className="mt-6 font-serif text-6xl leading-[.88] tracking-[-.045em] md:text-8xl">
                Adv. Ilmar<br /><em className="text-[#b4573f]">Amarullah S.H</em>
              </h2>
              <div className="mt-9 h-px w-full bg-[#182421]/25" />
              <div className="mt-8 grid gap-8 md:grid-cols-[.6fr_1.4fr]">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.22em] opacity-50">Latar belakang</p>
                  <p className="mt-2 font-serif text-2xl leading-tight">IR Specialist Manager & Advokat</p>
                </div>
                <p className="text-sm leading-7 text-[#35433f] md:text-base">
                  Adv. Ilmar Amarullah S.H adalah praktisi hubungan industrial dan sumber daya manusia yang kini menjabat sebagai IR Specialist Manager di PZ Cussons. Lulusan Sarjana Hukum Universitas Diponegoro ini memiliki pengalaman lebih dari satu dekade dalam bidang industrial relations, human resources, dan general affairs di sejumlah perusahaan, termasuk Indofood, Nabati Group, dan Mayora Group. Ia juga menyandang sertifikasi Advokat dari PERADI serta memiliki kompetensi dalam resolusi konflik, manajemen kinerja, dan pengembangan organisasi.
                </p>
              </div>
              <a
                href="https://www.linkedin.com/in/ilmar-ammarullah-0529118a/"
                target="_blank"
                rel="noreferrer"
                className="group mt-10 inline-flex items-center gap-4 rounded-full bg-[#182421] px-6 py-4 text-xs font-bold uppercase tracking-[.16em] text-[#f2efe7] transition-colors hover:bg-[#b4573f]"
              >
                Lihat profil LinkedIn <Arrow diagonal />
              </a>
            </div>
          </div>
        </section>

        <section id="anggota" className="bg-[#f2efe7] px-5 py-24 md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1240px]">
            <div className="reveal flex flex-col gap-5 border-b border-[#182421]/25 pb-8 md:flex-row md:items-end md:justify-between">
              <div>
                <p className="eyebrow">03 / Anggota</p>
                <h2 className="mt-4 font-serif text-5xl tracking-[-.04em] md:text-7xl">Enam suara, satu cerita.</h2>
              </div>
              <p className="max-w-xs text-sm leading-6 text-[#4c5752]">Tim di balik riset, penulisan, audio, dan visual proyek Sunyi Yang Diusik.</p>
            </div>
            <div className="reveal grid md:grid-cols-2">
              {members.map(({ name, id, portfolioUrl }, index) => (
                <article key={id} className="group flex items-center gap-5 border-b border-[#182421]/20 py-6 md:odd:border-r md:odd:pr-8 md:even:pl-8">
                  <span className="grid size-10 shrink-0 place-items-center rounded-full border border-[#182421]/30 font-serif italic transition-colors group-hover:bg-[#182421] group-hover:text-[#f2efe7]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <div>
                    {portfolioUrl ? (
                      <a
                        href={portfolioUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="font-serif text-2xl leading-tight underline decoration-transparent underline-offset-4 transition-colors hover:text-[#b4573f] hover:decoration-[#b4573f]"
                      >
                        {name}
                      </a>
                    ) : (
                      <h3 className="font-serif text-2xl leading-tight">{name}</h3>
                    )}
                    <p className="mt-1 text-[11px] tracking-[.18em] opacity-55">{id}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <MediaSection
          id="podcast"
          number="04"
          label="Podcast"
          title="Mendengar kembali makna keheningan."
          description="Percakapan mendalam tentang Nyepi, batas-batas kebebasan berekspresi, dan pentingnya sensitivitas budaya di ruang publik."
          videoId="O-R9jd0KgrE"
          dark
        />

        <MediaSection
          id="videografis"
          number="05"
          label="Videografis"
          title="Kronologi dalam bahasa visual."
          description="Rangkaian fakta, konteks budaya, dan proses hukum dirangkum dalam sajian visual yang ringkas dan mudah dipahami."
          videoId="RgIyE1NLkUI"
        />

        <section id="laporan" className="bg-[#172c2f] px-5 py-24 text-[#f6f0e6] md:px-10 md:py-32 lg:px-16">
          <div className="mx-auto max-w-[1240px]">
            <div className="reveal mb-12 grid gap-8 lg:grid-cols-[1fr_.75fr] lg:items-end">
              <div>
                <p className="eyebrow text-[#e6aa86]">06 / Laporan</p>
                <h2 className="mt-5 font-serif text-6xl leading-[.92] tracking-[-.04em] md:text-8xl">
                  Hasil wawancara & pembahasan.
                </h2>
              </div>
              <div>
                <p className="text-sm leading-7 text-white/65 md:text-base">
                  Baca laporan lengkap mengenai perspektif hukum atas kasus penghinaan Hari Raya Nyepi, hasil wawancara bersama narasumber, serta analisis dan rekomendasi tim.
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="/laporan.pdf"
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-center gap-4 rounded-full bg-[#e6aa86] px-6 py-4 text-xs font-bold uppercase tracking-[.16em] text-[#182421]"
                  >
                    Buka layar penuh <Arrow diagonal />
                  </a>
                  <a
                    href="/laporan.pdf"
                    download
                    className="grid size-12 place-items-center rounded-full border border-white/30 transition hover:bg-white hover:text-[#172c2f]"
                    aria-label="Unduh laporan"
                  >
                    <Download />
                  </a>
                </div>
              </div>
            </div>

            <div className="reveal overflow-hidden border border-white/20 bg-[#f2efe7] shadow-2xl">
              <div className="flex items-center justify-between border-b border-[#182421]/15 bg-[#fff8ed] px-4 py-3 text-[#182421]">
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-[#b4573f]" />
                  <span className="text-[10px] font-bold uppercase tracking-[.18em]">Laporan.pdf</span>
                </div>
                <span className="text-[9px] uppercase tracking-[.14em] opacity-50">08 halaman</span>
              </div>
              <iframe
                src="/laporan.pdf#view=FitH&toolbar=1&navpanes=0"
                title="Laporan Sunyi Yang Diusik"
                className="h-[560px] w-full bg-white md:h-[780px]"
              />
            </div>
            <p className="mt-3 text-center text-[10px] uppercase tracking-[.18em] text-white/45">
              Gulir di dalam dokumen untuk membaca laporan
            </p>
          </div>
        </section>

        <section id="proposal" className="bg-[#b4573f] px-5 py-24 text-[#fff8ed] md:px-10 md:py-32 lg:px-16">
          <div className="reveal mx-auto grid max-w-[1240px] items-center gap-14 lg:grid-cols-[1fr_.85fr]">
            <div>
              <p className="eyebrow text-white/65">07 / Proposal</p>
              <h2 className="mt-5 max-w-3xl font-serif text-6xl leading-[.92] tracking-[-.04em] md:text-8xl">Di balik proses kreatif.</h2>
              <p className="mt-7 max-w-xl text-sm leading-7 text-white/70 md:text-base">
                Baca proposal lengkap untuk menelusuri latar belakang, arah riset, dan strategi produksi proyek ini.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <a href="/proposal.pdf" target="_blank" rel="noreferrer" className="group flex items-center gap-4 rounded-full bg-[#fff8ed] px-6 py-4 text-xs font-bold uppercase tracking-[.16em] text-[#182421]">
                  Buka proposal <Arrow diagonal />
                </a>
                <a href="/proposal.pdf" download className="grid size-12 place-items-center rounded-full border border-white/40 transition hover:bg-white hover:text-[#b4573f]" aria-label="Unduh proposal">
                  <Download />
                </a>
              </div>
            </div>
            <div className="relative w-full">
              <div className="overflow-hidden border border-white/30 bg-[#f2efe7] shadow-2xl">
                <div className="flex items-center justify-between border-b border-[#182421]/15 bg-[#fff8ed] px-4 py-3 text-[#182421]">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-[#b4573f]" />
                    <span className="text-[10px] font-bold uppercase tracking-[.18em]">Proposal.pdf</span>
                  </div>
                  <span className="text-[9px] uppercase tracking-[.14em] opacity-50">08 halaman</span>
                </div>
                <iframe
                  src="/proposal.pdf#view=FitH&toolbar=1&navpanes=0"
                  title="Proposal Sunyi Yang Diusik"
                  className="h-[520px] w-full bg-white md:h-[680px]"
                />
              </div>
              <p className="mt-3 text-center text-[10px] uppercase tracking-[.18em] text-white/55">
                Gulir di dalam dokumen untuk membaca
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#0d1c20] px-5 py-10 text-[#f6f0e6] md:px-10 lg:px-16">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="font-serif text-4xl italic text-[#e6aa86]">ASK</span>
            <p className="mt-3 text-xs uppercase tracking-[.18em] text-white/45">Sunyi Yang Diusik — 2026</p>
          </div>
          <button onClick={() => navigate('cover')} className="group flex items-center gap-3 text-xs uppercase tracking-[.18em]">
            Kembali ke atas
            <span className="grid size-10 -rotate-90 place-items-center rounded-full border border-white/25"><Arrow /></span>
          </button>
        </div>
      </footer>
    </div>
  )
}

function MediaSection({
  id,
  number,
  label,
  title,
  description,
  videoId,
  dark = false,
}: {
  id: string
  number: string
  label: string
  title: string
  description: string
  videoId: string
  dark?: boolean
}) {
  return (
    <section id={id} className={`px-5 py-24 md:px-10 md:py-32 lg:px-16 ${dark ? 'bg-[#0d1c20] text-[#f6f0e6]' : 'bg-[#f2efe7]'}`}>
      <div className="reveal mx-auto grid max-w-[1240px] gap-12 lg:grid-cols-[.62fr_1.38fr] lg:items-center">
        <div>
          <p className={`eyebrow ${dark ? 'text-[#e6aa86]' : ''}`}>{number} / {label}</p>
          <h2 className="mt-6 font-serif text-5xl leading-[.95] tracking-[-.04em] md:text-6xl">{title}</h2>
          <p className={`mt-6 max-w-md text-sm leading-7 md:text-base ${dark ? 'text-white/60' : 'text-[#4c5752]'}`}>{description}</p>
          <a
            href={`https://www.youtube.com/watch?v=${videoId}`}
            target="_blank"
            rel="noreferrer"
            className="group mt-8 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[.18em]"
          >
            Tonton di YouTube <Arrow diagonal />
          </a>
        </div>
        <a
          href={`https://www.youtube.com/watch?v=${videoId}`}
          target="_blank"
          rel="noreferrer"
          className="group relative aspect-video overflow-hidden bg-black"
          aria-label={`Putar ${label}`}
        >
          <img
            src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
            alt={`Thumbnail ${label} Sunyi Yang Diusik`}
            className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-65"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <span className="absolute left-1/2 top-1/2 grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-[#d66f4f] text-white shadow-xl transition-transform duration-300 group-hover:scale-110">
            <Play />
          </span>
          <span className="absolute bottom-5 left-5 text-[10px] font-bold uppercase tracking-[.22em] text-white md:bottom-7 md:left-7">
            Putar {label}
          </span>
        </a>
      </div>
    </section>
  )
}
