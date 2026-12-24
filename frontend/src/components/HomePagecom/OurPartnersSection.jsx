import { useState } from "react";
import googlelogo from "../../assets/download.png";
import amazonlogo from "../../assets/amazon.png";
import facebooklogo from "../../assets/facebook.png";
import microsoftlogo from "../../assets/microsoft.png";

const partners = [
  { name: "Google", logo: googlelogo },
  { name: "Amazon", logo: amazonlogo },
  { name: "Facebook", logo: facebooklogo },
  { name: "Microsoft", logo: microsoftlogo },
];

const PartnerLogo = ({ partner }) => {
  const [failed, setFailed] = useState(false);
  return (
    <div className="bg-white rounded-lg shadow-lg p-6 flex items-center justify-center min-h-[112px]">
      {failed ? (
        <span className="text-2xl font-extrabold text-slate-700">{partner.name}</span>
      ) : (
        <img src={partner.logo} alt={partner.name} className="h-16 object-contain" loading="lazy" onError={() => setFailed(true)} />
      )}
    </div>
  );
};

const OurPartnersSection = () => {
  return (
    <div className="py-16 px-6 md:px-16">
      <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
        Our <span className="text-[#F83002]">Partners</span>
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 items-center">
        {partners.map((partner) => (
          <PartnerLogo key={partner.name} partner={partner} />
        ))}
      </div>
    </div>
  );
};

export default OurPartnersSection;
