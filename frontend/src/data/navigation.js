export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  {
    label: "Services",
    href: "/services",
    children: [
      { label: "E-Waste Management", href: "/services/e-waste" },
      { label: "Plastic Waste Management", href: "/services/plastic-waste" },
      { label: "Pollution Control Devices", href: "/services/pollution-control-devices" },
      { label: "Bio Medical Waste Management", href: "/services/bio-medical-waste" },
      { label: "Extended Producer Responsibility", href: "/services/epr" },
      { label: "AMC Authorised E-Waste Recycler", href: "/services/amc-e-waste-recycler" },
      { label: "Solid Waste Management", href: "/services/solid-waste" },
    ],
  },
  { label: "Blog", href: "/insights" },
  { label: "Careers", href: "/careers" },
  { label: "Contact", href: "/contact" },
];

export const companyInfo = {
  name: "Advait Green Recycling",
  legalName: "ADVAIT GREEN RECYCLING PRIVATE LIMITED",
  tagline: "Responsible Recycling. Measurable Impact.",
  constitution: "Private Limited Company",
  tollFree: "+91 90163 33760",
  phoneEWaste: "+91 90163 33760",
  phonePlastic: "+91 90163 33760",
  email: "info@advaitgreen.com",
  // WhatsApp chat link (floating button + homepage card). Uses the toll-free / e-waste line.
  whatsapp: "https://wa.me/919016333760",
  // Google Maps search for the facility ("Locate Us" links).
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Vamaj+Road+Vamaj+Mahesana+Gujarat+382728",
  address: {
    corporate: "No. 2016 (New Survey No. 2103)/B/2, Vamaj Road, Vamaj, Mahesana, Gujarat – 382728",
    facility: "No. 2016 (New Survey No. 2103)/B/2, Vamaj Road, Vamaj, Mahesana, Gujarat – 382728",
  },
  social: {
    facebook: "#",
    instagram: "#",
    linkedin: "#",
    twitter: "#",
  },
};

export const footerLinks = {
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Careers", href: "/careers" },
    { label: "Blog", href: "/insights" },
    { label: "Contact Us", href: "/contact" },
    { label: "Privacy Policy", href: "/privacy-policy" },
  ],
  services: [
    { label: "E-Waste Management", href: "/services/e-waste" },
    { label: "Plastic Waste Management", href: "/services/plastic-waste" },
    { label: "Pollution Control Devices", href: "/services/pollution-control-devices" },
    { label: "Bio Medical Waste Management", href: "/services/bio-medical-waste" },
    { label: "Extended Producer Responsibility", href: "/services/epr" },
    { label: "AMC Authorised E-Waste Recycler", href: "/services/amc-e-waste-recycler" },
    { label: "Solid Waste Management", href: "/services/solid-waste" },
  ],
};
