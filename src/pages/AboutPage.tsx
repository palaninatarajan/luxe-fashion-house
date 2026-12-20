import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="bg-[#FAF8F5] min-h-screen">
      {/* Hero */}
      <section className="bg-[#0B0B0C] text-[#FAF8F5] py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] uppercase tracking-[0.35em] text-[#C5A059] mb-4">
            The House of LUXE
          </p>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal mb-6">
            Timeless Craftsmanship. Modern Poise.
          </h1>
          <p className="text-base text-[#B8B8C0] leading-relaxed max-w-2xl mx-auto">
            Founded with a singular devotion to architectural tailoring and
            heirloom textiles, LUXE — THE FASHION HOUSE bridges European
            savoir-faire with heritage handloom artistry.
          </p>
        </div>
      </section>

      {/* Our Story & Fashion Philosophy */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="aspect-[4/5] bg-[#F3EFE8] overflow-hidden border border-[#E6E0D6]">
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&w=1000&q=80"
            alt="LUXE Atelier Craftsmanship"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              Our Story
            </p>
            <h2 className="font-serif text-3xl text-[#0B0B0C] mb-3">
              Born in the Atelier
            </h2>
            <p className="text-sm text-[#4A4A50] leading-relaxed">
              LUXE began as an intimate bespoke salon dedicated to creating
              garments that outlast fleeting seasonal trends. Every silhouette
              is drafted by master patternmakers and finished by hand.
            </p>
          </div>

          <div>
            <p className="text-[11px] uppercase tracking-[0.28em] text-[#C5A059] mb-2">
              Fashion Philosophy
            </p>
            <h2 className="font-serif text-3xl text-[#0B0B0C] mb-3">
              Quiet Confidence
            </h2>
            <p className="text-sm text-[#4A4A50] leading-relaxed">
              We believe true luxury whispers. Clean lines, balanced
              proportions, and tactile natural fibers allow the wearer&apos;s
              presence to take center stage.
            </p>
          </div>
        </div>
      </section>

      {/* Quality, Collections & Vision */}
      <section className="bg-[#F3EFE8] py-20 px-4 sm:px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white border border-[#E6E0D6] p-8">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] mb-2">
              01 · Quality
            </p>
            <h3 className="font-serif text-2xl text-[#0B0B0C] mb-3">
              Uncompromising Materials
            </h3>
            <p className="text-sm text-[#4A4A50] leading-relaxed">
              From 30-momme mulberry silk and Super 130s virgin wool to
              handwoven Kanjeevaram zari, every textile is ethically sourced and
              rigorously inspected.
            </p>
          </div>

          <div className="bg-white border border-[#E6E0D6] p-8">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] mb-2">
              02 · Collections
            </p>
            <h3 className="font-serif text-2xl text-[#0B0B0C] mb-3">
              Four Signature Houses
            </h3>
            <p className="text-sm text-[#4A4A50] leading-relaxed">
              LUXE Atelier, LUXE Noir, LUXE Heritage, and LUXE Essentials each
              express a distinct facet of contemporary luxury dressing.
            </p>
          </div>

          <div className="bg-white border border-[#E6E0D6] p-8">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#C5A059] mb-2">
              03 · Vision
            </p>
            <h3 className="font-serif text-2xl text-[#0B0B0C] mb-3">
              A Sustainable Legacy
            </h3>
            <p className="text-sm text-[#4A4A50] leading-relaxed">
              Our vision is to champion slow fashion—producing limited,
              enduring editions that honor artisan communities and minimize
              environmental impact.
            </p>
          </div>
        </div>

        <div className="text-center mt-14">
          <Link
            to="/collections"
            className="inline-flex items-center gap-2 bg-[#0B0B0C] hover:bg-[#C5A059] text-[#FAF8F5] px-8 py-4 text-xs uppercase tracking-[0.22em] transition-colors"
          >
            <span>Explore Our Collections</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};
