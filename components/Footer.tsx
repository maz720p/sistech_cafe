import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#FF74B1" }}>
      <div
        className="flex flex-col items-center"
        style={{ padding: "10px", gap: "10px" }}
      >
        {/* Social Icons */}
        <div
          style={{
            width: "244px",
            height: "88px",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px",
            gap: "10px",
          }}
        >
          {[
            { href: "https://instagram.com", src: "/icons/instagram.svg", alt: "Instagram" },
            { href: "https://twitter.com", src: "/icons/twitter.svg", alt: "Twitter" },
            { href: "https://wa.me/", src: "/icons/whatsapp.svg", alt: "WhatsApp" },
          ].map((social) => (
            <Link
              key={social.alt}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:opacity-75 transition-opacity duration-200"
              aria-label={social.alt}
              style={{
                width: "68px",
                height: "68px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Image
                src={social.src}
                alt={social.alt}
                width={48}
                height={48}
              />
            </Link>
          ))}
        </div>

        {/* Made with Love */}
        <div
          style={{
            width: "405px",
            height: "56px",
            display: "flex",
            flexDirection: "row",
            alignItems: "center",
            justifyContent: "center",
            padding: "10px",
            gap: "10px",
          }}
        >
          <p
            style={{
              width: "385px",
              height: "36px",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 500,
              fontSize: "24px",
              lineHeight: "100%",
              letterSpacing: "0%",
              textAlign: "center",
              color: "#FFFFFF",
            }}
          >
            Made with Love by Azazah
          </p>
        </div>
      </div>
    </footer>
  );
}