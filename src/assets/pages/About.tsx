import { Link } from "react-router-dom";
import { FiArrowRight, FiHeart, FiShield, FiSmile } from "react-icons/fi";

const values = [
  {
    icon: FiHeart,
    title: "Made with care",
    text: "Every product is chosen with your skin and hair in mind.",
  },
  {
    icon: FiShield,
    title: "Quality you can trust",
    text: "We work with original, carefully selected products.",
  },
  {
    icon: FiSmile,
    title: "Real results",
    text: "Simple routines that help you feel confident every day.",
  },
];

export default function About() {
  return (
    <div>
      {/* Title strip */}
      <section className="bg-brand/50">
        <div className="mx-auto max-w-7xl px-4 py-14 text-center md:px-8 md:py-20">
          <p className="text-xs font-medium uppercase tracking-widest text-gray-600">
            About us
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl font-display text-4xl font-semibold leading-tight md:text-5xl">
            Gentle care, made for you
          </h1>
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 md:grid-cols-2 md:gap-16 md:px-8 md:py-20">
        <div className="relative">
          <div className="aspect-[4/5] overflow-hidden rounded-3xl bg-gray-100">
            <img
              src="https://picsum.photos/seed/about-story/800/1000"
              alt="The Lulita story"
              className="h-full w-full object-cover"
            />
          </div>
          {/* decorative block */}
          <div className="absolute -bottom-4 -right-4 -z-10 hidden h-full w-full rounded-3xl bg-brand md:block" />
        </div>

        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-gray-500">
            Our story
          </p>
          <h2 className="mt-3 font-display text-3xl font-semibold leading-snug md:text-4xl">
            It started with a simple idea
          </h2>
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-gray-600 md:text-base">
            <p>
              Lulita began with a simple belief: caring for your skin and hair
              should feel easy, not complicated. Replace this text with the
              real story of the brand.
            </p>
            <p>
              We bring together products we trust, so you can build a routine
              that fits your day and feels good. Tell your customers who you
              are and what you stand for.
            </p>
          </div>

          <Link
            to="/shop"
            className="group mt-8 inline-flex items-center gap-2 rounded-full bg-black px-7 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            Explore the shop
            <FiArrowRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </section>

      {/* Values */}
      <section className="bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
          <h2 className="text-center font-display text-3xl font-semibold">
            What we believe in
          </h2>

          <div className="mt-10 grid gap-5 sm:grid-cols-3">
            {values.map(({ icon: Icon, title, text }) => (
              <div
                key={title}
                className="rounded-2xl bg-white p-7 text-center transition-shadow duration-300 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-brand">
                  <Icon size={22} />
                </div>
                <h3 className="mt-4 font-semibold">{title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-8 md:py-20">
        <div className="rounded-3xl bg-brand px-6 py-12 text-center md:py-16">
          <h2 className="mx-auto max-w-xl font-display text-3xl font-semibold leading-snug md:text-4xl">
            Have a question? We'd love to hear from you
          </h2>
          <Link
            to="/contact"
            className="mt-7 inline-block rounded-full bg-black px-8 py-3.5 text-sm font-medium text-white transition-colors duration-300 hover:bg-gray-800"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  );
}
