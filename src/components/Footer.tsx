import { SCHEDULING_URL } from "@/lib/booking";
import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";
import logo from "@/assets/logo.webp";
import facebookIcon from "@/assets/facebook-icon.webp";
import instagramIcon from "@/assets/instagram-icon.webp";
import linkedinIcon from "@/assets/linkedin-icon.webp";
import OfficeHours from "@/components/OfficeHours";

const socials = [
  { label: "Facebook", alt: "Follow Heartland Mental Health on Facebook", url: "https://www.facebook.com/HeartlandMentalHealthServices", icon: facebookIcon },
  { label: "Instagram", alt: "Follow Heartland Mental Health on Instagram", url: "https://www.instagram.com/Heartlandmhservices", icon: instagramIcon },
  { label: "LinkedIn", alt: "Follow Heartland Mental Health on LinkedIn", url: "https://www.linkedin.com/company/heart-land-mental-health-services/", icon: linkedinIcon },
];

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground">
      <div className="container-narrow mx-auto sm:px-6 lg:px-8 py-12 sm:py-16 px-[2px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <img src={logo} alt="Heartland Mental Health Services" width={1024} height={683} loading="lazy" decoding="async" className="h-28 sm:h-36 w-auto object-contain -my-2" />
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed">
              Compassionate mental health care for individuals seeking support, growth, and healing.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Quick Links</h4>
            <nav className="flex flex-col gap-2">
              {[
              { label: "Home", path: "/" },
                { label: "Conditions", path: "/conditions" },
                { label: "Services", path: "/services" },
                { label: "About", path: "/about" },
                { label: "Book Appointment", path: SCHEDULING_URL },
                { label: "Blog", path: "/blog" },
                { label: "Contact", path: "/contact" },
                { label: "Careers", path: "/careers" },
                { label: "Crisis Resources", path: "/crisis" },
              ].map((item) => (
                item.path === SCHEDULING_URL ? (
                  <a key={item.path} href={SCHEDULING_URL} className="text-sm text-primary-foreground/70 hover:text-accent transition-colors">
                    {item.label}
                  </a>
                ) : (<Link
                  key={item.path}
                  to={item.path}
                  className="text-sm text-primary-foreground/70 hover:text-accent transition-colors"
                >
                  {item.label}
                </Link>)
              ))}
              <a
                href="https://www.optimantra.com/optimus/om/patient/login?accessPoint=c0tJNlJ2Y2UrYXNXRk5CRTgvMlBOZz09"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-accent hover:text-accent/80 transition-colors font-medium"
              >
                Patient Portal ↗
              </a>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Contact</h4>
            <div className="flex flex-col gap-3 text-sm text-primary-foreground/70">
              <div className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <div>
                  <p>+1 (520) 595-5709</p>
                  <p className="text-xs">Fax: +1 (520) 595-5851</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="h-4 w-4 shrink-0 text-accent" />
                <span>infor@heartlandmhservices.com</span>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent" />
                <div>
                  <span>21168 E Ocotillo Rd #1146<br />Queen Creek, AZ 85142</span>
                  <p className="text-xs text-primary-foreground/50 mt-0.5 italic">Mailing address only</p>
                </div>
              </div>
            </div>
          </div>

          {/* Social & Hours */}
          <div>
            <h4 className="font-heading font-semibold mb-4">Office Hours</h4>
            <OfficeHours inverse />
            <h4 className="font-heading font-semibold mt-5 mb-3">Follow Us</h4>
            <div className="flex gap-4">
              {socials.map((social) => (
                <a
                  key={social.label}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity"
                  aria-label={social.label}
                >
                  <img
                    src={social.icon}
                    alt={social.alt}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-lg object-fill"
                    loading="lazy"
                  />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 p-4 rounded-xl bg-accent/10 border border-accent/20 text-sm text-primary-foreground/90 text-center">
          <strong>In a mental health crisis?</strong> Call or text{" "}
          <a href="tel:988" className="text-accent font-semibold hover:underline">988</a>{" "}
          for 24/7 support, or <Link to="/crisis" className="text-accent font-semibold hover:underline">view all crisis resources</Link>.
        </div>

        <div className="mt-8 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-primary-foreground/50">
            <p>© {new Date().getFullYear()} Heartland Mental Health Services. All rights reserved.</p>
            <div className="flex items-center gap-3">
              <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
              <span aria-hidden="true">|</span>
              <Link to="/hipaa-notice" className="hover:text-accent transition-colors">HIPAA Notice</Link>
            </div>
          </div>
          <p className="text-xs text-primary-foreground/40 mt-4 leading-relaxed">
            Disclaimer: This website is for informational purposes only and does not constitute medical advice. 
            All communications are handled in accordance with HIPAA privacy regulations.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
