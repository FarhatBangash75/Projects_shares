import Hero from "../Components/Auth/Hero";

const WHY_CHOOSE = [
  { label: "Premium Quality:", text: "We use the finest fabrics and materials." },
  { label: "Authentic Designs:", text: "Inspired by tradition, crafted for today." },
  { label: "Handmade Excellence:", text: "Every piece reflects superior craftsmanship." },
  { label: "Customer Satisfaction:", text: "We prioritize your comfort and style." },
];

export default function AboutPage() {

  return (
  <div className="min-h-screen bg-white font-sans" style={{ marginTop: "30px", fontSize: "16px" }}>
  <Hero title="About" breadcrumb="About" />


      {/* MAIN CONTENT */}
      <main className="max-w-[1100px] px-4 py-10 ">

        {/* Heading */}
        <h1 className="text-[24px] md:text-[24px] font-bold text-[#111] leading-[1.35] mb-5">
          Welcome to K. by Karan Khan – A Symbol of Tradition & Elegance
        </h1>

        <p className="text-[14.5px] text-[#333] leading-[1.75]">
          At <strong>K. by Karan Khan</strong>, we celebrate the timeless elegance of traditional craftsmanship,
          blending cultural heritage with modern sophistication. Our brand is dedicated to providing high-quality
          <strong> waistcoats, shawls, mufflers, footwear, and apparel</strong>, crafted to perfection for those
          who appreciate style, comfort, and authenticity.
        </p>

        {/* Our Story */}
        <h2 className="text-[20px] font-bold text-[#111] mt-9 mb-3">
          Our Story
        </h2>

        <p className="text-[14.5px] text-[#333] leading-[1.75]">
          Founded with a passion for preserving the rich traditions of South Asian fashion,
          <strong> K. by Karan Khan</strong> is more than just a brand—it's a commitment to excellence.
          Our journey began with the vision of offering premium, handcrafted clothing and accessories
          that honor our cultural roots while embracing contemporary trends.
        </p>

        {/* Craftsmanship */}
        <h2 className="text-[20px] font-bold text-[#111] mt-9 mb-3">
          Our Craftsmanship
        </h2>

        <p className="text-[14.5px] text-[#333] leading-[1.75]">
          Every product at <strong>K. by Karan Khan</strong> is designed with meticulous attention to
          detail, using the finest materials and expert tailoring. Whether it's a classic
          <strong> waistcoat for a formal occasion</strong>, a luxurious
          <strong> shawl to complete your look</strong>, or
          <strong> stylish footwear to make a statement</strong>, we ensure that each piece
          embodies sophistication and quality.
        </p>

        {/* Why Choose */}
        <h2 className="text-[20px] font-bold text-[#111] mt-9 mb-3">
          Why Choose Us?
        </h2>

        <ul className="space-y-2">
          {WHY_CHOOSE.map((item) => (
            <li key={item.label} className="flex gap-2 text-[14.5px] text-[#333] leading-[1.7]">
              <span className="font-bold text-black">✓</span>
              <span>
                <strong>{item.label}</strong> {item.text}
              </span>
            </li>
          ))}
        </ul>

        {/* Join */}
        <h2 className="text-[20px] font-bold text-[#111] mt-9 mb-3">
          Join the K. by Karan Khan Family
        </h2>

        <p className="text-[14.5px] text-[#333] leading-[1.75]">
          We believe in making every customer feel special. Our collections are designed
          to complement your personality, making you stand out with elegance and grace.
          <strong> Discover the perfect blend of tradition and fashion with us!</strong>
        </p>

        {/* Contact */}
        <h2 className="text-[20px] font-bold text-[#111] mt-9 mb-3">
          Contact Us
        </h2>

        <div className="flex flex-col gap-3">

          <div className="flex items-center gap-2 text-[14.5px] text-[#333]">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8">
              <rect x="2" y="3" width="20" height="14" rx="2"/>
              <polyline points="8,9 12,13 16,9"/>
            </svg>

            <span>
              <strong>Email:</strong>
              <a
                href="mailto:info@karankhan.com.pk"
                className="ml-1 border-b border-gray-300 hover:text-[#c41e3a] hover:border-[#c41e3a]"
              >
                info@karankhan.com.pk
              </a>
            </span>
          </div>

          <div className="flex items-center gap-2 text-[14.5px] text-[#333]">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.58 3.38 2 2 0 0 1 3.54 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 8.91a16 16 0 0 0 6.29 6.29l.75-.75a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
            </svg>

            <span><strong>Phone:</strong> 0336-4494752</span>
          </div>

          <div className="flex items-center gap-2 text-[14.5px] text-[#333]">
            <svg viewBox="0 0 24 24" width={16} height={16} fill="none" stroke="currentColor" strokeWidth="1.8">
              <circle cx="12" cy="12" r="10"/>
              <line x1="2" y1="12" x2="22" y2="12"/>
              <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/>
            </svg>

            <span>
              <strong>Website:</strong>
              <a
                href="https://www.karankhan.com.pk"
                className="ml-1 border-b border-gray-300 hover:text-[#c41e3a] hover:border-[#c41e3a]"
              >
                www.karankhan.com.pk
              </a>
            </span>
          </div>

        </div>

      </main>

    </div>
  );
}