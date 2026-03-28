import {
  Mail,
  Phone,
  MapPin,
  Facebook,
  Twitter,
  Instagram,
  Linkedin
} from "lucide-react";

const Footer = () => {
  const footerLinks = {
    company: [
      { name: "About", href: "#" },
      { name: "Careers", href: "#" },
      { name: "Press", href: "#" },
      { name: "Blog", href: "#" }
    ],
    support: [
      { name: "Help Center", href: "#" },
      { name: "Contact Support", href: "#" },
      { name: "Returns & Refunds", href: "#" },
      { name: "Shipping Details", href: "#" }
    ],
    legal: [
      { name: "Privacy Policy", href: "#" },
      { name: "Terms of Service", href: "#" },
      { name: "Cookie Policy", href: "#" },
      { name: "Compliance", href: "#" }
    ]
  };

  const socialLinks = [
    { icon: Facebook, href: "#", name: "Facebook" },
    { icon: Twitter, href: "#", name: "Twitter" },
    { icon: Instagram, href: "#", name: "Instagram" },
    { icon: Linkedin, href: "#", name: "LinkedIn" }
  ];

  return (
    <footer className="bg-background border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Main Footer */}
        <div className="py-20">
          <div className="grid lg:grid-cols-4 gap-14">

            {/* Brand & Contact */}
            <div className="space-y-8">
              <div>
                <div className="text-2xl font-bold text-primary">
                  QuickCart
                </div>
                <p className="mt-4 text-text-soft leading-relaxed max-w-sm">
                  A modern ecommerce platform built for speed, reliability,
                  and a seamless shopping experience.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-4 text-sm">
                <div className="flex items-center gap-3 text-text-soft">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>+1 (555) 123-4567</span>
                </div>

                <div className="flex items-center gap-3 text-text-soft">
                  <Mail className="w-4 h-4 text-primary" />
                  <span>support@quickcart.com</span>
                </div>

                <div className="flex items-center gap-3 text-text-soft">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>123 Commerce Street, NY</span>
                </div>
              </div>

              {/* Social */}
              <div className="flex gap-3">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    aria-label={social.name}
                    className="p-2 rounded-md border border-border
                               text-text-soft
                               hover:text-primary
                               hover:border-primary/30
                               hover:bg-primary/10
                               transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            {/* Links */}
            <div className="lg:col-span-3 grid sm:grid-cols-3 gap-10">

              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  Company
                </h3>
                <ul className="space-y-3">
                  {footerLinks.company.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-sm text-text-soft hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  Support
                </h3>
                <ul className="space-y-3">
                  {footerLinks.support.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-sm text-text-soft hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-semibold text-foreground mb-4">
                  Legal
                </h3>
                <ul className="space-y-3">
                  {footerLinks.legal.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="text-sm text-text-soft hover:text-primary transition-colors"
                      >
                        {link.name}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

            </div>
          </div>
        </div>

        {/* Newsletter */}
        <div className="py-10 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">

            <div>
              <h3 className="font-semibold text-foreground">
                Subscribe to updates
              </h3>
              <p className="text-sm text-text-soft mt-1">
                Product updates, offers, and platform news.
              </p>
            </div>

            <div className="flex w-full md:w-auto gap-2">
              <input
                type="email"
                placeholder="you@example.com"
                className="flex-1 md:w-64 px-4 py-2 rounded-md
                           bg-background border border-border
                           text-sm text-foreground
                           focus:outline-none
                           focus:ring-2 focus:ring-primary/20
                           focus:border-primary"
              />
              <button
                className="px-5 py-2 rounded-md
                           bg-primary text-inverse text-sm font-medium
                           hover:bg-secondary transition-colors"
              >
                Subscribe
              </button>
            </div>

          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-border">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-text-soft">
            <p>© 2024 QuickCart. All rights reserved.</p>
            <p className="opacity-80">
              Built for fast, reliable commerce
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
