import { BookOpen } from "lucide-react";

export default function QuranPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
          <BookOpen size={24} className="text-emerald-700" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-emerald-900">Quran</h1>
          <p className="text-emerald-600 text-sm mt-0.5">The Book of Allah</p>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-emerald-100 shadow-sm p-8 text-center">
        <p className="text-emerald-300 text-2xl mb-4">﴿ بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ ﴾</p>
        <p className="text-gray-500 text-base leading-relaxed">
          This section will feature Quranic surahs, ayahs, translations, and tafsir.
          Content coming soon, in sha Allah.
        </p>
      </div>
    </div>
  );
}
