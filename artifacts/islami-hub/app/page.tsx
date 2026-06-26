import Link from "next/link";
import { BookOpen, BookMarked, Scale, Shield, Star, Info } from "lucide-react";

const sections = [
  {
    href: "/quran",
    label: "Quran",
    icon: BookOpen,
    description: "Explore the words of Allah — browse surahs, ayahs, and tafsir.",
    color: "emerald",
  },
  {
    href: "/hadeeth",
    label: "Hadeeth",
    icon: BookMarked,
    description: "Authentic narrations of the Prophet ﷺ and their explanations.",
    color: "emerald",
  },
  {
    href: "/fiqah",
    label: "Fiqah",
    icon: Scale,
    description: "Islamic jurisprudence — rulings and guidance for daily life.",
    color: "emerald",
  },
  {
    href: "/aqeedah",
    label: "Aqeedah",
    icon: Shield,
    description: "Strengthen your creed with foundational Islamic beliefs.",
    color: "emerald",
  },
  {
    href: "/fazail",
    label: "Fazail",
    icon: Star,
    description: "Virtues and merits of deeds, du'as, and times of worship.",
    color: "emerald",
  },
  {
    href: "/about",
    label: "About Us",
    icon: Info,
    description: "Learn about our mission to spread authentic Islamic knowledge.",
    color: "emerald",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-emerald-800 text-white py-20 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-emerald-300 text-lg font-arabic mb-2 tracking-widest">
            بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
          </p>
          <h1 className="text-4xl sm:text-5xl font-bold mb-4 mt-4">
            Welcome to Islami Hub
          </h1>
          <p className="text-emerald-100 text-lg sm:text-xl leading-relaxed">
            Your trusted gateway to authentic Islamic knowledge — Quran, Hadeeth, Fiqah, Aqeedah, and more.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16">
        <h2 className="text-2xl font-bold text-emerald-900 text-center mb-10">
          Explore Our Sections
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {sections.map(({ href, label, icon: Icon, description }) => (
            <Link
              key={href}
              href={href}
              className="group bg-white rounded-xl border border-emerald-100 shadow-sm hover:shadow-md hover:border-emerald-400 transition-all duration-200 p-6 flex flex-col gap-3"
            >
              <div className="w-11 h-11 rounded-lg bg-emerald-100 flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                <Icon size={22} className="text-emerald-700" />
              </div>
              <h3 className="text-lg font-semibold text-emerald-900">
                {label}
              </h3>
              <p className="text-sm text-gray-500 leading-relaxed">
                {description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <footer className="bg-emerald-900 text-emerald-300 text-center py-6 text-sm mt-8">
        <p>Islami Hub &mdash; Spreading authentic knowledge with sincerity.</p>
      </footer>
    </div>
  );
}
