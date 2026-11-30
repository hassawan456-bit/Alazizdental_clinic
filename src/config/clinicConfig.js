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
  smileResults: [
    {
      title: 'Teeth whitening',
      description: 'Professional whitening may reduce certain stains. Results depend on the cause of discoloration and individual tooth shade.',
      comparisonImage: 'https://i0.wp.com/athenaeumpub.com/wp-content/uploads/Before-lower-and-after-upper-intraoral-photographs-obtained-using-mobile-dental-photography-with-a-dental-contrastor.-The-contrastor-isolates-the-teeth-from-surrounding-tissues.png?resize=750%2C422&ssl=1',
      imageAlt: 'Before and after whitening example from a published dental case report.',
      imageCredit: 'Rim Bourgi et al.', sourceUrl: 'https://athenaeumpub.com/in-office-tooth-whitening-using-6-hydrogen-peroxide-a-case-report-emphasizing-digital-shade-analysis-and-optical-magnification/', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    {
      title: 'Cleaning & scaling',
      description: 'Professional cleaning removes plaque and tartar buildup to support healthier gums and a fresher smile.',
      comparisonImage: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Gingivitis-before-and-after-3.jpg/1280px-Gingivitis-before-and-after-3.jpg',
      imageAlt: 'Gum health before and after scaling example.',
      imageCredit: 'Onetimeuseaccount', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Gingivitis-before-and-after-3.jpg', license: 'CC0 1.0', licenseUrl: 'https://creativecommons.org/publicdomain/zero/1.0/',
    },
    {
      title: 'Root canal care',
      description: 'These dental X-rays show a tooth before root canal treatment and after the canal was filled.',
      before: 'https://upload.wikimedia.org/wikipedia/commons/4/4b/ZMO0582-R01.jpg',
      after: 'https://upload.wikimedia.org/wikipedia/commons/6/68/ZMO0582-R03.jpg',
      imageAlt: 'Root canal X-ray example, before treatment and after filling.',
      imageCredit: 'Michael Ottenbruch', sourceUrl: 'https://commons.wikimedia.org/wiki/File:ZMO0582-R01.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    {
      title: 'Dental implants',
      description: 'An example of full-arch rehabilitation with immediate-loading dental implants.',
      comparisonImage: 'https://upload.wikimedia.org/wikipedia/commons/2/28/Caso_real_implantes_dentales_carga_inmediata_Jesus_Palma_Ortiz2.jpg',
      imageAlt: 'Before and after dental implant rehabilitation example.',
      imageCredit: 'GrupoMedicodental', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Caso_real_implantes_dentales_carga_inmediata_Jesus_Palma_Ortiz2.jpg', license: 'CC BY 4.0', licenseUrl: 'https://creativecommons.org/licenses/by/4.0/',
    },
    {
      title: 'Braces & alignment',
      description: 'An example of orthodontic treatment with removable braces.',
      comparisonImage: 'https://upload.wikimedia.org/wikipedia/commons/4/4f/Before_and_After_Photos_following_Orthodontic_Treatment_-_Teeth_Braces.jpg',
      imageAlt: 'Before and after orthodontic treatment example.',
      imageCredit: 'Jeffrey Dorfman', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Before_and_After_Photos_following_Orthodontic_Treatment_-_Teeth_Braces.jpg', license: 'CC BY-SA 3.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0/',
    },
    {
      title: 'General dentistry',
      description: 'An example showing crown replacement and restorative dental care.',
      comparisonImage: 'https://upload.wikimedia.org/wikipedia/commons/6/6f/Feldspathic_VM9_Porcelain_Crowns.jpg',
      imageAlt: 'Before and after crown restoration example.',
      imageCredit: 'AmirAttallah', sourceUrl: 'https://commons.wikimedia.org/wiki/File:Feldspathic_VM9_Porcelain_Crowns.jpg', license: 'CC BY-SA 4.0', licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0/',
    },
  ],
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
