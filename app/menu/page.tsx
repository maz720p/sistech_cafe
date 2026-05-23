import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import MenuCard from "@/components/MenuCard";
import SectionTitle from "@/components/SectionTitle";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Menu - SISTECH CAFE",
  description: "Explore our signature Indonesian coffee menu brewed by extraordinary women.",
};

const menuItems = [
  {
    name: "Aren Latte",
    price: "Rp 32.000",
    description: "Espresso bertemu manisnya gula aren Nusantara. Creamy, bold, dan autentik.",
    category: "Signature",
    iconSrc: "/icons/menu-aren.svg",
  },
  {
    name: "Kopi Susu Nusantara",
    price: "Rp 28.000",
    description: "Paduan kopi robusta lokal dengan susu segar. Sederhana namun penuh karakter.",
    category: "Classic",
    iconSrc: "/icons/menu-kopsu.svg",
  },
  {
    name: "Pandan Coffee",
    price: "Rp 30.000",
    description: "Aroma pandan segar yang berpadu dengan espresso. Unik, wangi, dan menggoda.",
    category: "Fusion",
    iconSrc: "/icons/menu-pandan.svg",
  },
  {
    name: "Vanilla Espresso",
    price: "Rp 29.000",
    description: "Espresso double shot dengan sentuhan vanilla Bourbon yang lembut dan elegan.",
    category: "Classic",
    iconSrc: "/icons/menu-vanilla.svg",
  },
  {
    name: "Caramel Latte",
    price: "Rp 31.000",
    description: "Latte sutra dengan drizzle karamel manis. Nyaman di setiap tegukan.",
    category: "Favorite",
    iconSrc: "/icons/menu-caramel.svg",
  },
  {
    name: "Signature Mocha",
    price: "Rp 34.000",
    description: "Cokelat premium bertemu espresso kuat. Minuman para pekerja keras dan pemimpi.",
    category: "Signature",
    iconSrc: "/icons/menu-mocha.svg",
  },
];

export default function MenuPage() {
  return (
    <main>
      <Navbar />
      <section
        className="w-full min-h-screen"
        style={{ paddingTop: "103px", backgroundColor: "#FFFFFF" }}
      >
        <div className="w-full px-5 py-12" style={{ maxWidth: "none" }}>
          <div className="mb-12">
            <SectionTitle
              title="Our Menu"
              subtitle="Setiap cangkir adalah cerita. Dipilih dengan cinta, diseduh dengan bangga oleh perempuan-perempuan luar biasa Indonesia."
            />
          </div>

          <div
            className="grid gap-6 px-4 lg:px-20"
            style={{ gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))" }}
          >
            {menuItems.map((item, index) => (
              <MenuCard key={item.name} {...item} index={index} />
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
