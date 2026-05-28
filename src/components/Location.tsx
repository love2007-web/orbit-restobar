"use client";
import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Navigation } from "lucide-react";

export default function Location() {
  const address = "59 Samonda Road, Sango Road, Ibadan, Oyo State, Nigeria";

  return (
    <section id="location" className="relative w-full py-24 bg-neutral-950">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Left Column: Styled Address & Details Card */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="space-y-8"
        >
          <div>
            <span className="text-amber-500 text-xs font-bold uppercase tracking-[0.3em]">
              Find Us
            </span>
            <h2 className="text-3xl md:text-5xl font-black text-white uppercase mt-4 mb-4">
              The Destination
            </h2>
            <p className="text-neutral-400 font-light leading-relaxed">
              Experience upscale luxury and sensory dining in the historic core
              of Ibadan. Seamless valet parking is available on site.
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-amber-500 rounded-lg">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-1">
                  Our Space
                </h4>
                <p className="text-neutral-400 text-sm font-light">{address}</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-amber-500 rounded-lg">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-1">
                  Operating Hours
                </h4>
                <p className="text-neutral-400 text-sm font-light">
                  Open 24 Hours • 7 Days a Week
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="p-3 bg-white/5 border border-white/10 text-amber-500 rounded-lg">
                <Phone className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-sm font-semibold text-white uppercase tracking-widest mb-1">
                  Inquiries
                </h4>
                <p className="text-neutral-400 text-sm font-light">
                  0704 700 0608
                </p>
              </div>
            </div>
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-amber-500/40 text-xs font-semibold uppercase tracking-widest text-amber-500 hover:bg-amber-500 hover:text-black transition-all duration-300"
          >
            Get Directions <Navigation className="w-4 h-4" />
          </a>
        </motion.div>

        {/* Right Column: Dark Custom Map Mock/Iframe */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative h-100 md:h-125 rounded-2xl overflow-hidden border border-white/10 shadow-2xl"
        >
          {/* We embed an atmospheric maps frame, stylized dark style */}
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3956.12608405086!2d3.9038235!3d7.4513149!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x10398df981df5731%3A0xe214ef5e5c706240!2sSamonda%2C%20Ibadan!5e0!3m2!1sen!2sng!4v1716940000000!5m2!1sen!2sng"
            className="w-full h-full border-0 grayscale invert opacity-75 focus:outline-none"
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>
      </div>
    </section>
  );
}
