import { Info, Heart } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-16">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
          <Info size={24} className="text-emerald-700" />
        </div>
        <div>
          <h1 className="text-3xl font-bold text-emerald-900">About Us</h1>
          <p className="text-emerald-600 text-sm mt-0.5">Our Mission & Vision</p>
        </div>
      </div>
      <div className="bg-white rounded-xl border border-emerald-100 shadow-sm p-8 space-y-6">
        <div>
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">Who We Are</h2>
          <p className="text-gray-600 leading-relaxed">
            Islami Hub is a dedicated platform for spreading authentic Islamic knowledge,
            built with sincerity and a desire to make learning accessible to every Muslim
            around the world.
          </p>
        </div>
        <div>
          <h2 className="text-xl font-semibold text-emerald-800 mb-2">Our Mission</h2>
          <p className="text-gray-600 leading-relaxed">
            To provide a clean, easy-to-use space for accessing the Quran, Hadeeth, Fiqah,
            Aqeedah, and the virtues of righteous deeds — grounded in scholarship and
            accessible to all.
          </p>
        </div>
        <div className="flex items-center gap-2 text-emerald-700 text-sm font-medium pt-2">
          <Heart size={16} />
          <span>Built with love for the sake of Allah.</span>
        </div>
      </div>
    </div>
  );
}
