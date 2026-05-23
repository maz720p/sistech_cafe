"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionTitle from "@/components/SectionTitle";
import Image from "next/image";
import { motion } from "framer-motion";

const values = [
  {
    iconSrc: "/icons/icon-empowerment.svg",
    title: "Empowerment",
    desc: "Kami percaya setiap perempuan Indonesia mampu memimpin, menciptakan, dan menginspirasi.",
  },
  {
    iconSrc: "/icons/icon-local.svg",
    title: "Local First",
    desc: "Mengutamakan biji kopi lokal Nusantara dari petani perempuan di seluruh kepulauan Indonesia.",
  },
  {
    iconSrc: "/icons/icon-community.svg",
    title: "Community",
    desc: "Membangun komunitas yang saling mendukung, hangat, dan inklusif untuk semua.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <Navbar />
      <section
        className="w-full min-h-screen"
        style={{ paddingTop: "103px", backgroundColor: "#FFFFFF" }}
      >
        <div className="w-full px-5 lg:px-20 py-14 flex flex-col gap-20">

          {/* Header */}
          <motion.div
            className="text-center flex flex-col items-center gap-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <SectionTitle
              title="About Us"
              subtitle="SISTECH CAFE lahir dari keyakinan bahwa secangkir kopi bisa mengubah dunia, jika diseduh oleh tangan-tangan yang tepat."
            />
          </motion.div>

          {/* Story Section */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              className="flex-1 rounded-3xl overflow-hidden flex items-center justify-center"
              style={{ backgroundColor: "#FFF0F7", minHeight: "320px" }}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Image
                src="/icons/icon-coffee-story.svg"
                alt="Coffee Story"
                width={180}
                height={180}
              />
            </motion.div>
            <motion.div
              className="flex-1 flex flex-col gap-5"
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <h3
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  color: "#FF74B1",
                }}
              >
                Cerita Kami
              </h3>
              <p style={{ fontFamily: "Poppins, sans-serif", color: "#464545", lineHeight: 1.8 }}>
                SISTECH CAFE didirikan dengan satu mimpi sederhana: menciptakan ruang di mana perempuan Indonesia bisa berkembang sebagai pemimpin, barista, dan agen perubahan. Kami memulai dari dapur kecil dengan biji kopi pilihan dari Aceh, Toraja, dan Flores.
              </p>
              <p style={{ fontFamily: "Poppins, sans-serif", color: "#464545", lineHeight: 1.8 }}>
                Kini, SISTECH CAFE hadir sebagai simbol bahwa kopi bukan sekadar minuman. Ini adalah gerakan. Sebuah ruang aman yang hangat, inklusif, dan penuh semangat feminine yang kuat.
              </p>
            </motion.div>
          </div>

          {/* Vision & Mission */}
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div
              className="flex-1 flex flex-col gap-5 order-2 lg:order-1"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h3
                style={{
                  fontFamily: "Poppins, sans-serif",
                  fontWeight: 700,
                  fontSize: "24px",
                  color: "#FF74B1",
                }}
              >
                Visi &amp; Misi
              </h3>
              <div className="flex flex-col gap-4">
                <div className="p-5 rounded-2xl" style={{ backgroundColor: "#FFF0F7" }}>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, color: "#FF74B1", marginBottom: "6px" }}>
                    Visi
                  </p>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", color: "#464545", lineHeight: 1.7 }}>
                    Menjadi local coffee brand paling inspiratif di Indonesia yang dipimpin dan dikelola oleh perempuan luar biasa.
                  </p>
                </div>
                <div className="p-5 rounded-2xl" style={{ backgroundColor: "#FFF0F7" }}>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, color: "#FF74B1", marginBottom: "6px" }}>
                    Misi
                  </p>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "14px", color: "#464545", lineHeight: 1.7 }}>
                    Memberdayakan perempuan Indonesia melalui industri kopi lokal, menciptakan komunitas yang inklusif, dan memperkenalkan cita rasa Nusantara ke dunia.
                  </p>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="flex-1 rounded-3xl overflow-hidden flex items-center justify-center order-1 lg:order-2"
              style={{ backgroundColor: "#FFF0F7", minHeight: "280px" }}
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              <Image
                src="/icons/icon-vision.svg"
                alt="Vision"
                width={160}
                height={160}
              />
            </motion.div>
          </div>

          {/* Team Values */}
          <div className="flex flex-col gap-8">
            <SectionTitle title="Our Values" />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {values.map((v, i) => (
                <motion.div
                  key={v.title}
                  className="p-8 rounded-2xl text-center flex flex-col items-center gap-4"
                  style={{ backgroundColor: "#FFF0F7" }}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <Image src={v.iconSrc} alt={v.title} width={48} height={48} />
                  <h4 style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, color: "#FF74B1" }}>
                    {v.title}
                  </h4>
                  <p style={{ fontFamily: "Poppins, sans-serif", fontSize: "13px", color: "#464545", lineHeight: 1.7 }}>
                    {v.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </section>
      <Footer />
    </main>
  );
}
