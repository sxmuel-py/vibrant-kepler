import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = ({ product }) => {
  const phoneNumber = "2340000000000";
  const message = `Hello! I'm interested in the *${product.name}* (${product.price}). Please provide more details and availability.`;
  const url = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;

  return (
    <a href={url} target="_blank" rel="noreferrer" className="btn btn-whatsapp">
      <MessageCircle size={22} />
      Enquire via WhatsApp
    </a>
  );
};

export default WhatsAppButton;
