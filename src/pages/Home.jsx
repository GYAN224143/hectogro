import React from "react";

const Home = () => {
  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32 relative z-10">
          <div className="max-w-3xl">
            <p className="text-orange-400 font-semibold tracking-widest uppercase text-sm mb-4">
              Unlocking Potential, Delivering Results
            </p>
            <h1 className="text-4xl md:text-6xl font-extrabold leading-tight mb-6">
              Boost Operational Efficiency with{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-yellow-400">
                HECTO GRO®
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-300 mb-8 leading-relaxed">
              An Indian consulting firm focused on boosting operational
              efficiency and providing executive search services to help
              organizations fill key roles.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#services"
                className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-3.5 rounded-full font-bold shadow-lg transition-all transform hover:-translate-y-1 text-center"
              >
                Explore Our Services
              </a>
              <a
                href="#contact"
                className="bg-white/10 hover:bg-white/20 backdrop-blur-sm text-white border border-white/20 px-8 py-3.5 rounded-full font-bold transition-all transform hover:-translate-y-1 text-center"
              >
                Get in Touch
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About & Founder Section */}
      <section id="about" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
                About Us & Our Vision
              </h2>
              <p className="text-lg text-slate-600 mb-6">
                Founded in 2021, HECTO GRO® is dedicated to being a trustworthy
                and ethical business associate in the management and HR
                consulting field.
              </p>
              <div className="bg-slate-50 border-l-4 border-orange-500 p-6 rounded-r-xl mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-2">
                  Our Mission
                </h3>
                <p className="text-slate-600 italic">
                  "To recommend and provide optimal solutions within a set time
                  frame to our clients for their key challenges in production,
                  quality, maintenance, and HR functions."
                </p>
              </div>

              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Founder's Profile
              </h3>
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                <h4 className="text-xl font-bold text-orange-600">
                  Puneet Mehendiratta
                </h4>
                <p className="text-sm font-medium text-slate-500 mb-4 pb-4 border-b border-slate-100">
                  Operations | Quality | NPD | Casting | Machining | Automotive
                  | Green Field
                </p>
                <p className="text-slate-600 text-sm leading-relaxed mb-4">
                  An Engineering graduate with 30+ years of rich professional
                  experience in the manufacturing industry with expertise in the
                  Japanese system, including work with Automotive OEM and Tier
                  1.
                </p>
                <p className="text-slate-600 text-sm leading-relaxed">
                  He held senior positions and excelled in organizational
                  dynamics, plant setup, and supplier management strategies.
                  Started his career in 1994 with Continental Engines, followed
                  by Hero Honda Motors, Subros, Trelleborg, Schaeffler (FAG),
                  Calsonic Kansei Motherson, and two more organizations till
                  mid-2021.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-tr from-orange-200 to-yellow-100 rounded-3xl transform rotate-3 scale-105"></div>
              <div className="relative bg-slate-900 text-white p-8 md:p-12 rounded-3xl shadow-xl flex flex-col justify-center h-full">
                <svg
                  className="w-12 h-12 text-orange-500 mb-6"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-2xl md:text-3xl font-light italic leading-relaxed mb-6">
                  "Efficiency is doing things right; Effectiveness is doing the
                  right things."
                </p>
                <p className="text-orange-400 font-bold text-lg">
                  - Peter Drucker
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Our Services
            </h2>
            <p className="text-lg text-slate-600">
              Delivering sustainable solutions and a better value proposition to
              unlock your organization's potential.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Manufacturing */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-14 h-14 bg-orange-100 text-orange-500 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Manufacturing Consulting
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Production:</strong>{" "}
                    Productivity Enhancement, Process Cost Optimization, Muda
                    Elimination.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-green-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Quality:</strong> Quality
                    Advancement, Error Proofing (Poke-Yoke), COPQ Reduction.
                  </span>
                </li>
              </ul>
            </div>

            {/* Human Resources */}
            <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-slate-100">
              <div className="w-14 h-14 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6">
                <svg
                  className="w-8 h-8"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-4">
                Executive Search & Placement
              </h3>
              <ul className="space-y-3 text-slate-600">
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Professionals:</strong> 3
                    to 30 Years of Experience across all functions.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Industry:</strong>{" "}
                    Automotive, Industrial, Electronics.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Companies:</strong> MNC &
                    JV, Tier 1, OEM.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <svg
                    className="w-5 h-5 text-blue-500 mt-0.5 shrink-0"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span>
                    <strong className="text-slate-800">Range:</strong>{" "}
                    Candidates from PAN India, serving clients in 5 States.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section id="industries" className="py-20 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Industries We Serve
            </h2>
            <p className="text-slate-400">
              OEM and Tier 1 expertise across multiple process and product
              types.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-orange-400 mb-6 border-b border-slate-700 pb-2">
                Process Types
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Stamping",
                  "Welding",
                  "Casting",
                  "Forging",
                  "Machining",
                  "Painting",
                  "Heat Treatment",
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700 hover:border-orange-500 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-orange-400 mb-6 border-b border-slate-700 pb-2">
                Product Types
              </h3>
              <div className="flex flex-wrap gap-3">
                {[
                  "Frame / Chassis",
                  "Bearing",
                  "Gears / Sprocket",
                  "Radiator / Condenser",
                  "A C Compressor",
                  "Shock Absorber",
                  "Drive Chain",
                  "2 Wheeler",
                  "Castor Wheel",
                  "Brakes",
                  "Transmission",
                  "Air Conditioner",
                ].map((item) => (
                  <span
                    key={item}
                    className="bg-slate-800 text-slate-200 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700 hover:border-orange-500 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Us Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Why Us?
            </h2>
            <p className="text-lg text-slate-600">
              Partnering with us brings distinct advantages to your business.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 text-center">
            {[
              {
                title: "30 Years of Rich Industrial Experience",
                icon: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Sustainable Solutions",
                icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Healthy Network",
                icon: "M13 7h8m0 0v8m0-8l-8 8-4-4-6 6",
              },
              {
                title: "International Business Exposure",
                icon: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
              {
                title: "Reliable",
                icon: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z",
              },
              {
                title: "Better Value Proposition",
                icon: "M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 mx-auto bg-orange-100 text-orange-500 rounded-full flex items-center justify-center mb-4">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="2"
                      d={feature.icon}
                    />
                  </svg>
                </div>
                <h4 className="font-bold text-slate-800">{feature.title}</h4>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              Testimonials
            </h2>
            <p className="text-lg text-slate-600">
              What our clients say about us.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="text-orange-400 mb-4">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-slate-600 italic flex-grow mb-6">
                "Mr. Puneet Mehendiratta provided the consultation to our
                organization, with numerous improvement proposals demonstrated
                to our manufacturing team. Reduced cutting tool costs, power
                costs in the utility, and Poke-Yoke implementation are a few
                that have been put into practice. We value his input and wish
                him Good Luck in all his future endeavors."
              </p>
              <div>
                <p className="font-bold text-slate-900">Kuldeep Singh Rathee</p>
                <p className="text-sm text-slate-500">
                  Chairman and Managing Director, ASK Automotive Ltd
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="text-orange-400 mb-4">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-slate-600 italic flex-grow mb-6">
                "We thank you and appreciate your great support guidance and
                help in hiring professionals with the utmost Efficiency for our
                business. Looking forward to establishing a continued business
                relationship with your organization in the future."
              </p>
              <div>
                <p className="font-bold text-slate-900">Amit Solanki</p>
                <p className="text-sm text-slate-500">
                  Director, India Operation, JSTI Transformers
                </p>
              </div>
            </div>

            <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 flex flex-col">
              <div className="text-orange-400 mb-4">
                <svg
                  className="w-8 h-8"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>
              <p className="text-slate-600 italic flex-grow mb-6">
                "A training session full with fun and enjoyment has ultimately
                resulted into augmented cohesiveness among our team members.
                Thanks, HECTO GRO for organizing such a great session."
              </p>
              <div>
                <p className="font-bold text-slate-900">Deepak Upreti</p>
                <p className="text-sm text-slate-500">
                  Director, India Operation TCCI Manufacturing India
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Clients */}
      <section id="clients" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-12">
            Our Valued Clients
          </h2>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {/* Replacing logos with text for now, but in a real app you'd use img tags */}
            {[
              "TCCI",
              "JSTI",
              "NBC (CK Birla)",
              "ALP Overseas",
              "Beam Infotech",
              "ARK",
              "Knorr-Bremse",
              "Sandhar",
              "Amo",
              "Motherson",
              "Trendzlink",
              "Sujan Group",
              "Mahavir",
              "Sigma Materials",
              "Sona Mandhira",
            ].map((client, i) => (
              <span
                key={i}
                className="text-xl md:text-2xl font-bold text-slate-400 hover:text-orange-500 transition-colors cursor-pointer"
              >
                {client}
              </span>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
