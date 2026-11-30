// Replace the clearly marked placeholders with the clinic's verified details.
export const clinicConfig = {
  name: 'Al Aziz Dental Clinic',
  tagline: 'Trusted dental care since 1984',
  logo: '/images/al-aziz-dental-logo.jpg',
  whatsappNumber: '923332122617', // 0333 2122617 converted to international format
  whatsappDefaultMessage: 'Assalam-o-Alaikum, Al Aziz Dental Clinic. I would like to ask about your dental services. Please guide me, and have your team contact me as soon as possible. Thank you.',
  onlineConsultationMessage: 'Assalam-o-Alaikum, Al Aziz Dental Clinic. I would like to request a 15-minute online dental consultation (Rs 1,500). Please let me know the available times and contact me to arrange it. Thank you.',
  appointmentRequestIntro: 'Assalam-o-Alaikum, Al Aziz Dental Clinic. I would like to request an appointment. Please review my details and contact me to confirm the visit.',
  whatsappBusinessAutoReply: 'Assalam-o-Alaikum! Thank you for contacting Al Aziz Dental Clinic — caring for your smile since 1984. We have received your message, and our team will contact you as soon as possible during clinic hours. Please share your name and the dental service you are interested in.',
  phone: '+92 333 2122617',
  email: 'azizdental00@gmail.com',
  address: 'Model Colony Block 16, Model Colony, Karachi 75100, Pakistan',
  hours: [
    { days: 'Monday – Thursday', time: '2:00–4:00 PM, 8:00–10:00 PM' },
    { days: 'Friday', time: 'Closed' },
    { days: 'Saturday', time: '2:00–4:00 PM, 8:00–10:00 PM' },
    { days: 'Sunday', time: '12:00–6:00 PM' },
  ],
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=W53Q%2BFV3+Karachi+Pakistan',
  googleReviewUrl: 'https://www.google.com/search?q=Al+Aziz+Dental+Clinic&kgmid=%2Fg%2F11z_dwvczp',
  socials: {
    Instagram: 'https://www.instagram.com/al.azizdentalclinic/',
    Facebook: 'https://www.facebook.com/share/1EbbdAvnss/?mibextid=wwXIfr',
  },
  dentists: [
    {
      name: 'Dr. Azhar M. Aziz',
      qualifications: 'BDS, C-Implant',
      experience: '',
      specialty: 'Consultant Dental Surgeon · Clinic owner and senior dentist',
      bio: 'Owner and senior dentist at Al Aziz Dental Clinic.',
      languages: '',
      photo: '/images/dr-azhar-m-aziz.jpg',
    },
    {
      name: 'Dr. M. Hassan Khursheed',
      qualifications: 'BDS (DUHS), MDS (DUHS), CHPE',
      experience: '',
      specialty: 'Root canal and implant specialist',
      bio: 'Senior Registrar, Jinnah Medical and Dental College Karachi.',
      languages: '',
      photo: '/images/dr-m-hassan-khursheed.jpg',
    },
    {
      name: 'Assistant Dr. Amir Khan',
      qualifications: '',
      experience: '',
      specialty: 'Dental Assistant',
      bio: 'Assistant at Al Aziz Dental Clinic.',
      languages: '',
      photo: '/images/assistant-dr-amir-khan.jpg',
    },
  ],
}

export const whatsappLink = (message = clinicConfig.whatsappDefaultMessage) =>
  `https://wa.me/${clinicConfig.whatsappNumber}?text=${encodeURIComponent(message)}`
