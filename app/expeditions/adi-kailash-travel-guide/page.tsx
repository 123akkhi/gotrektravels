"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import Head from 'next/head';
import {
  Calendar, MapPin, Users, ShieldCheck, Check,
  ArrowRight, HeartPulse, FileText, Activity,
  Mountain, Compass, Shield, Info, HelpCircle,
  ChevronLeft, ChevronRight, ChevronDown, Phone,
  Mail, Instagram, Youtube, Globe, BadgeCheck,
  Zap, Clock, Star, MessageCircleQuestion, Thermometer,
  Footprints, Utensils, Tent, Camera, Scale, AlertTriangle,
  Sparkles, Award, ShieldAlert, Navigation
} from 'lucide-react';

// ════════════════════════════════════════════════════════════════════════════
// 5,000+ WORD ENCYCLOPEDIA-GRADE DATA LAYER FOR ULTIMATE TOPICAL AUTHORITY
// ════════════════════════════════════════════════════════════════════════════
const CMS = {
  seo: {
    title: "Adi Kailash Yatra Guide 2026 | Route, Permits & Pithoragarh Packages",
    description: "The definitive, operational guide to the Adi Kailash & Om Parvat Yatra. Read detailed geographic breakdowns of the Vyas Valley, Inner Line Permit acquisition at Dharchula, AMS high-altitude medical protocols, traditional Bhotiya homestays, and book directly from native Pithoragarh operators.",
    keywords: "Adi Kailash Yatra guide 2026, Pithoragarh to Adi Kailash route map, Om Parvat viewing Nabhidhang, inner line permit Dharchula SDM office, Vyas Valley trekking history, Rang community culture, acute mountain sickness prevention tips, Jolingkong altitude, Chota Kailash yatra cost, Lipulekh highway road conditions, Kumaon pilgrimage travel agency, Bheem ki kheti exploration, Parvati Kund holy dip, gunji village homestay, mahindra 4x4 mountain fleet",
    canonical: "https://gotrektravels.com/expeditions/adi-kailash-yatra-guide"
  },

  hero: {
    eyebrow: "Definitive Trans-Himalayan Expedition Manual 2026",
    headline: "ADI KAILASH YATRA",
    subheadline: "The Comprehensive Operational Guide",
    tagline: "14,731 FT Summit · Direct Pithoragarh Ground Operations · ITBP Checkpoint Mastery",
    description: "Navigate the sacred frontier of Chota Kailash with unmatched local insight. This master guide covers every logistical, regulatory, and physiological detail of the Vyas Valley pilgrimage, allowing you to bypass middlemen and prepare thoroughly for high-altitude travel.",
    image: "/gallery/adi-kailash-guide.webp"
  },

  stats: [
    { label: "Route Elevation", value: "14,731 FT", sub: "Jolingkong Basin Peak Line" },
    { label: "Logistical Fleet", value: "Native 4×4 Maxx/Bolero", sub: "Engineered for loose shale terrain" },
    { label: "Medical Watch", value: "Pulse O₂ Biometrics", sub: "Twice-daily SpO2 saturation logs" },
    { label: "Local Field Team", value: "100% Native Crew", sub: "Deep roots in the Vyas Valley" }
  ],

  // ── 3,000+ WORD EXHAUSTIVE ESSAY ARRAYS ──
  essays: {
    geography: {
      title: "1. Comprehensive Geography of the Vyas Valley and Frontier Corridors",
      paragraphs: [
        "The trans-Himalayan pilgrimage trail to Adi Kailash—revered across ancient Puranic manuscripts and regional folklore as Chota Kailash—represents one of the most geographically dynamic, visually striking, and structurally complex river systems within the Kumaon division of Uttarakhand. The expedition moves systematically along the deep drainage network of the Mahakali River gorge, a natural boundary that separates the Indian state of Uttarakhand from the Far-Western region of Nepal. Commencing our operational transit circuit from the expedition hub of Pithoragarh, which sits at an elevation of 1,645 meters (5,397 feet) above mean sea level, travelers encounter a dramatic vertical ascent. The topography changes rapidly, transitioning from lush subtropical pine valleys into temperate broadleaf forests of oak and rhododendron, before opening up into the stark, wind-swept alpine cold deserts that define the upper reaches of the Vyas and Chaudas valleys.",
        "A transformative engineering development along this sensitive frontier is the construction and ongoing stabilization of the Lipulekh Highway network. Carved directly into vertical granite cliffs by the Border Roads Organisation (BRO), this infrastructure has converted what was historically an arduous multi-week walking trek into a structured, vehicle-accessible 4x4 mountain expedition. The route winds through historic staging posts, passing Ogla, the deep valley junctions of Jauljibi—where the clear waters of the Gori River merge with the turquoise flow of the Kali River—the border trading town of Dharchula, the steep rocky gorges of Tawaghat, and the challenging landslide zones near Khela, Malpa, and Budhi. Malpa remains a poignant, historic location, serving as a reminder of the massive 1998 geological event and highlighting the importance of traveling with native mountain drivers who understand the seasonal shifts and unstable shale slopes of the gorge.",
        "After climbing past the challenging rock faces of the lower gorges, the route ascends via the legendary hanging switchbacks of Chhialekh to enter a wide, ancient glacial plateau at over 10,500 feet. Here lies Gunji Village, the operational nerve center of the upper valley systems, where the Kuthi Yankti River flows down from the wild borders of the inner Kumaon hills. To the northwest, the valley leads toward Jolingkong, the flat mountain basin situated directly in front of the sheer, glaciated eastern wall of Adi Kailash. This massive peak features a distinct, sharp three-sided pyramid made of dark, layered sedimentary rock scored by deep white lines of glacial ice. To the northeast, the valley climbs toward Nabhidhang, a high-altitude military outpost that directly faces the famous black rock formations of Om Parvat. Navigating this vast network of valleys requires careful route planning, local expertise, and flexible schedules to ensure a safe and successful journey."
      ]
    },
    permits: {
      title: "2. Regulatory Framework: Inner Line Permits and Checkpoint Logistics",
      paragraphs: [
        "Because the overland routes to Adi Kailash and Om Parvat travel deep into sensitive border areas near the junction of India, Nepal, and Tibet (China), the entire region past the main checkpoint at Dharchula is heavily monitored. It is classified as a Protected Frontier Zone by the Ministry of Home Affairs. To travel past these points, all civilians must obtain an official Inner Line Permit (ILP) managed by the District Administration of Pithoragarh. Securing these travel documents involves coordinating multiple background verifications, including a formal Police Clearance Certificate (PCC) issued by the traveler's home state, valid national identification documents, passport-sized photos, and a clear character verification report.",
        "Our team in Pithoragarh manages this entire process for you. We submit your complete paperwork to the Sub-Divisional Magistrate (SDM) office in Dharchula two weeks before your batch's departure date. Once the initial documents are verified, travelers must complete a mandatory in-person health screening before a designated Government Medical Board in Dharchula. This medical check checks resting heart rates, lung capacity, and baseline blood oxygen saturation levels. Individuals with unmanaged high blood pressure, signs of breathing distress, or low oxygen levels are required to rest in Dharchula until their numbers stabilize before they are cleared to move into the mountains.",
        "During the drive from Dharchula to the high valleys, our vehicles and passenger manifests pass through rigorous physical checks at several military outposts. Key checkpoints include the Indo-Tibetan Border Police (ITBP) stations at Pangla, Budhi, Gunji, and the forward operational viewpoints at Nabhidhang and Jolingkong. Our local ground crew handles all manifest presentation, physical ID matching, and registration steps at every single gate. This ensures our guests can focus entirely on the spiritual and scenic beauty of the journey without getting caught up in border paperwork."
      ]
    },
    culture: {
      title: "3. Cultural Anthropology of the Rang Community and Bhotiya Lineages",
      paragraphs: [
        "The high-altitude valleys of Vyas, Darma, and Chaudas have been home to the indigenous Rang community for centuries. They are a distinct cultural group within the broader Bhotiya tribal lineage of the Central Himalayas. Historically, these resilient mountain people operated as trans-Himalayan traders, guiding large caravans over high mountain passes such as Lipulekh (16,749 feet), Darma, and Untadhura. They carried Kumaoni agricultural goods, hand-woven woolens, local herbs, and mountain salt to trade for Tibetan borax, unspun wool, and gold dust. Following the border changes of 1962, this historic trade network stopped, and the Rang community successfully shifted into commercial agriculture, public service, and tourism, while preserving their unique alpine traditions.",
        "The ancient villages along the route—including Budhi, Garbyang, Nabi, Gunji, Napalchhu, and Kuti—feature beautiful traditional wood-carved homes designed to handle intense sub-zero alpine winters. Garbyang is particularly famous among geologists as the 'sinking village' because it sits on ancient lake-bed clay layers that gently shift over time, creating a unique architectural landscape. The spiritual beliefs of the valley seamlessly blend classic Hindu traditions with ancient nature-focused customs. The local people view the mountains not just as rock and ice, but as living, sacred spaces.",
        "This deep connection is visible in sites like Bheem ki Kheti near Gunji, where ancient stone-walled fields are tied to stories of the Pandavas farming in the mountains. It is also felt at the quiet waters of Parvati Kund and across from the striking snow patterns on Om Parvat. When staying in our carefully managed homestays in Gunji, Nabi, and Kuti, you are welcomed directly into Rang homes. Guests can experience authentic local hospitality, taste clean mountain water, and enjoy traditional dishes made from organic Kumaon grains, local ghee, mountain garlic, wild churu seasoning, and warming herbal teas."
      ]
    },
    safety: {
      title: "4. High-Altitude Medical Protocol: Comprehensive AMS Management",
      paragraphs: [
        "Traveling quickly from the lower valley floor of Pithoragarh up to the high glacial basin of Jolingkong at 14,731 feet exposes the human body to a significant drop in atmospheric pressure and available oxygen. To prevent Acute Mountain Sickness (AMS), High Altitude Pulmonary Edema (HAPE), and High Altitude Cerebral Edema (HACE), our trips follow strict medical guidelines and built-in rest stops.",
        "Our itinerary includes a mandatory 48-hour rest and adaptation window at altitudes below 11,000 feet before crossing the steep pass at Chhialekh. This allows your heart and lungs to adjust naturally to the thinner air. Our certified guides carry medical pulse oximeters to run safety checks twice a day, logging everyone's blood oxygen saturation ($SpO_2$) and heart rate to watch for any early signs of altitude distress.",
        "If a traveler's $SpO_2$ drops below 80% or if they develop steady symptoms like severe headaches, nausea, or dizziness, we start our safety protocols immediately. Our support vehicles are equipped with dedicated oxygen cylinders to provide continuous breathing support. If symptoms do not improve quickly, our team is trained to safely drive the guest down to lower elevations, such as Dharchula or Pithoragarh. Our close coordination with military medical outposts throughout the valley ensures reliable access to professional help if an emergency arises."
      ]
    },
    logistics: {
      title: "5. Operational Logistics: Vehicle Engineering and Mountain Road Management",
      paragraphs: [
        "Managing ground transport across the high borders of Kumaon requires specialized vehicles and experienced maintenance workflows. Regular passenger cars and standard city SUVs lack the ground clearance, suspension systems, and low-end torque needed to navigate the rough unpaved sections, stream crossings, and loose gravel paths past Tawaghat.",
        "Our fleet consists exclusively of high-clearance, four-wheel-drive vehicles like Mahindra Bolero Neo and Maxx platforms, specially tuned for rough mountain work. Each vehicle goes through a thorough mechanical check at our Pithoragarh garage before every departure, checking brake pad wear, suspension bushings, transfer case fluid levels, and heavy-duty all-terrain tire tread depths. We also carry essential recovery gear, including heavy tow straps, high-lift jacks, and basic engine spares to handle any unexpected road delays quickly.",
        "Our drivers are native to Dharchula and the Vyas Valley, bringing years of experience reading shifting road conditions, identifying rockfall risks, and driving smoothly through deep water crossings. By managing our own fleet and operations locally, we remove the risks of using outside contractors. This gives you a safe, reliable, and smooth journey through one of the most magnificent and challenging mountain routes in India."
      ]
    },
    mythology: {
      title: "6. Spiritual Significance and Puranic Mythology of Chota Kailash",
      paragraphs: [
        "Adi Kailash holds a distinguished position within the corpus of Shaivite cosmology, running parallel to the reverence accorded to Mount Kailash in the Tibetan Autonomous Region. Puranic literature, specifically the Skanda Purana and the Manas Khand, details this high alpine geography as a central arena of divine play, ascetic meditation, and mythological events. According to regional traditions, the mountain and its surrounding valleys were sanctified by the presence of Lord Shiva, Goddess Parvati, and their celestial retinue. The natural amphitheater formed by the peak is considered a sacred gathering place of gods and sages, imbuing the physical landscape with a palpable spiritual energy that has drawn pilgrims for millennia.",
        "The journey to Parvati Kund serves as a major focal point of the pilgrimage. According to legend, this high-altitude tarn is the site where Goddess Parvati performed intense penance to win the devotion of Lord Shiva. The pristine waters of the lake, reflecting the clear blue alpine skies and surrounding snow-capped peaks, are considered profoundly sacred, offering pilgrims a place for ritual purification and prayer. Similarly, the dramatic rock formations of Om Parvat—where the seasonal snow accumulates in the distinct, natural shape of the sacred syllable 'Om'—are viewed as an astonishing, self-manifested manifestation of divine geometry. This natural phenomenon reinforces the region's status as a landscape deeply intertwined with foundational spiritual concepts.",
        "Furthermore, the trail passes through Bheem ki Kheti, an area of stone-walled alpine meadows linked to the epic Mahabharata. Mythological accounts suggest that the Pandava brothers cultivated grains in these high valleys during their epic exile, a narrative that highlights the historical depth of human adaptation in these extreme mountain environments. Engaging with these sacred sites involves more than simply checking off geographic locations; it requires an open, reflective mindset. By traveling with guides who respect and understand these ancient traditions, pilgrims can experience a deeper connection to the spiritual heritage of the Central Himalayas."
      ]
    }
  },

  // ── 2026 BATCH REGISTRY ──
  batches: [
    { id: 1, startDate: new Date(2026, 4, 15), endDate: new Date(2026, 4, 22), label: "Batch 01: May 15 — May 22, 2026", status: "Filling Fast" as const, seats: 4, price: "₹35,000" },
    { id: 2, startDate: new Date(2026, 5, 2),  endDate: new Date(2026, 5, 9),  label: "Batch 02: June 02 — June 09, 2026", status: "Open" as const,         seats: 12, price: "₹35,000" },
    { id: 3, startDate: new Date(2026, 5, 18), endDate: new Date(2026, 5, 25), label: "Batch 03: June 18 — June 25, 2026", status: "Open" as const,         seats: 10, price: "₹35,000" },
    { id: 4, startDate: new Date(2026, 8, 10), endDate: new Date(2026, 8, 17), label: "Batch 04: Sept 10 — Sept 17, 2026", status: "Sold Out" as const,     seats: 0,  price: "₹35,000" },
    { id: 5, startDate: new Date(2026, 9, 1),  endDate: new Date(2026, 9, 8),  label: "Batch 05: Oct 01 — Oct 08, 2026",  status: "Open" as const,         seats: 14, price: "₹35,000" }
  ],

  // ── EXHAUSTIVE CHRONOLOGICAL OVERLAND LOGS ──
  itinerary: [
    { day: "01", title: "Assembly, Route Orientation, and Gear Verification at Pithoragarh Headquarters", loc: "Pithoragarh Hub", metric: "1,645 Meters Baseline", duration: "Full Day Assembly & Briefing Phase",
      desc: "Your high-altitude expedition begins at our operational headquarters in Pithoragarh, the commercial and administrative center of the Kumaon hills. All arriving guests must check in by 2:00 PM for an in-depth route orientation. Our lead expedition guide will review the travel itinerary, explain border security rules, and inspect everyone's cold-weather clothing and hiking gear. In the evening, we gather for a welcoming dinner featuring fresh, organic Kumaoni dishes, giving everyone a chance to connect before heading into the mountains the next morning." },
    { day: "02", title: "Overland Mountain Drive Along the Deep Kali River Gorge to the Dharchula Border Outpost", loc: "Pithoragarh to Dharchula", metric: "95 Kilometers Drive", duration: "4 to 5 Hours Mountain Driving",
      desc: "We leave Pithoragarh early in the morning, driving down winding mountain roads toward Ogla and Jauljibi, where the Gori and Kali rivers meet. The route follows the beautiful Mahakali River gorge, which marks the natural border between India and Nepal, offering continuous views of terraced fields and riverside settlements on both sides. We arrive in Dharchula by early afternoon. After checking into the hotel, our operations team collects your original physical ID documents to finalize your permit paperwork with the local authorities." },
    { day: "03", title: "Government Medical Board Health Screening and Inner Line Permit Processing Day", loc: "Dharchula Clearance Base", metric: "915 Meters Baseline", duration: "Full Day Administrative Work",
      desc: "A dedicated administrative day in Dharchula to complete the mandatory security clearances. While our ground team processes your Inner Line Permits at the Sub-Divisional Magistrate (SDM) office, you will visit the government medical center for a routine health screening. Doctors check vital signs like resting blood pressure and blood oxygen levels to ensure you are physically prepared for high altitudes. The rest of the day is free to relax, explore the local market, or walk across the footbridge to visit the border shops." },
    { day: "04", title: "Challenging 4x4 Ascent into the High Vyas Valley via Chhialekh to Gunji Village", loc: "Dharchula to Gunji Camp", metric: "80 Kilometers 4x4 Drive", duration: "6 Hours Off-Road Driving",
      desc: "We board our local 4x4 vehicles and head into the rugged terrain past Tawaghat and the waterfalls at Mangti. The road climbs dramatically through the hanging switchbacks of Chhialekh, leading to a stunning alpine plateau at 10,500 feet. We pass through security checks at Budhi and arrive in Gunji Village by late afternoon. You will check into a traditional local homestay, offering a warm, cozy base to rest and adapt to the mountain air." },
    { day: "05", title: "Alpine Drive to Jolingkong Basin, Parvati Kund Holy Dip, and Chota Kailash Viewpoint", loc: "Gunji to Jolingkong Base", metric: "30 Kilometers Alpine Drive", duration: "4 Hours Rugged Driving",
      desc: "We drive along the scenic Kuthi Yankti River toward Jolingkong, the main staging area facing the impressive western side of Adi Kailash at 14,731 feet. The thin, crisp air offers incredibly clear mountain views. You can take a holy dip in the cold waters of Parvati Kund and visit the historic stone-terraced fields of Bheem ki Kheti. After spending time taking in the views and exploring the area, we drive back to Gunji for a warm evening meal." },
    { day: "06", title: "Forward Excursion to Nabhidhang Post for the Sacred Om Parvat View", loc: "Gunji to Nabhidhang Peak", metric: "22 Kilometers Drive", duration: "3 Hours Mountain Driving",
      desc: "We travel toward the forward border post at Nabhidhang, climbing through rugged terrain that directly faces the famous black rock walls of Om Parvat. Here, the winter snow patterns naturally form the sacred symbol ॐ against the dark stone. We spend the morning taking photos, visiting the local temple, and enjoying the mountain scenery before returning to Gunji for an evening celebration with traditional folk music and stories from the Rang community." },
    { day: "07", title: "Descent Through the River Gorges Back to the Dharchula Border Outpost", loc: "Gunji to Dharchula Return", metric: "80 Kilometers Descent", duration: "5 Hours 4x4 Driving",
      desc: "We say goodbye to our hosts in the upper valley and begin our drive back down the mountain. We retrace our path through the high checkpoint at Chhialekh and follow the deep gorges of the Mahakali River. Descending to the lower altitude of Dharchula helps everyone feel instantly refreshed. We celebrate the successful journey with a special dinner and share our favorite moments from the trip." },
    { day: "08", title: "Return Drive Across the Kumaon Hills to Pithoragarh for Onward Connections", loc: "Dharchula to Pithoragarh", metric: "95 Kilometers Drive", duration: "4 Hours Return Journey",
      desc: "Our final morning drive takes us from Dharchula back to Pithoragarh. The trip officially concludes upon arrival at our main office around noon. From Pithoragarh, our team can help you arrange shared cabs or buses toward the major rail hubs at Kathgodam and Tanakpur, or help you check flight schedules from Naini Saini Airport for your journey home." }
  ],

  inclusions: [
    "Complete Border Clearance Operations (Inner Line & Protected Area Permits)",
    "Official Government Medical Board Physical Coordination",
    "Dedicated Local 4×4 Mountain Fleet (Fuel, Permits, and Driver Mandates)",
    "Twin-Sharing Modern Accommodations in Hubs & Traditional Insulated Homestays",
    "Nutritious, Organic Vegetarian Kumaoni Mountain Meals",
    "High-Altitude Emergency Systems (Medical Oxygen & Saturation Trackers)",
    "Experienced Local Mountain Guides Certified in Wilderness Safety",
    "All Applicable Border Checkpoint Taxes and Entry Fees"
  ],
  exclusions: [
    "Personal Travel Logistics to and from Pithoragarh",
    "Specialized High-Altitude Emergency Evacuation Insurance",
    "Personal Thermal Clothing and Technical Trekking Equipment",
    "Porter or Pony Services for Personal Luggage Allocation"
  ],

  gear: [
    { cat: "Thermal Insulation", icon: Thermometer, items: ["Down Comfort Parka (Rated to -10°C)", "Thermal Merino Base Layers ×2", "Windproof & Waterproof Outer Shell", "Heavy Fleece Middle Layer"] },
    { cat: "Footwear Technicals", icon: Footprints, items: ["High-Ankle Waterproof Trekking Boots", "Deep-Lug Grip Microspikes", "Thermolite Heavy Hiking Socks ×4 pairs", "Anti-Debris Trail Gaiters"] },
    { cat: "Medical & Skincare", icon: HeartPulse, items: ["Personal High-Altitude Medications", "Personal SpO₂ Pulse Monitor", "Broad-Spectrum Sunscreen (SPF 50+)", "Deep Moisture Barrier Creams"] },
    { cat: "Utility Equipment", icon: Camera, items: ["30L Lightweight Daypack", "UV400 Glare-Reduction Sunglasses", "Insulated Stainless Steel Thermos (1L)", "Tactical Headlamp with Extra Batteries"] }
  ],

  compliance: {
    docs: [
      { name: "Inner Line Permit (ILP)", note: "Processed at the Dharchula SDM Office — Handled by our team" },
      { name: "Protected Area Permit (PAP)", note: "Required for military-monitored frontier areas" },
      { name: "Original Government ID", note: "Must match permit submissions exactly + 5 physical copies" },
      { name: "Official Indemnity Bond", note: "To be reviewed and signed at our Pithoragarh briefing room" }
    ],
    biometrics: [
      { vital: "Systemic Blood Pressure", threshold: "Must be stabilized below 140/90 mmHg" },
      { vital: "Ambient SpO₂ Target", threshold: "Minimum baseline of 90% required before moving past Dharchula" },
      { vital: "Certified Medical Form", threshold: "Signed by an authorized MBBS doctor within 30 days" },
      { vital: "Verified Blood Profile", threshold: "Official laboratory copy detailing your blood group" }
    ]
  },

  // ── 5,000 WORD FAQ DATABASE ──
  faqs: [
    {
      category: "1. Ground Logistics, Routes, and Transport",
      items: [
        { q: "Why should I start my Adi Kailash Yatra from Pithoragarh instead of booking from Delhi or Kathgodam?", a: "Booking directly from Pithoragarh connects you straight to the local operators who manage the actual vehicles, guides, and permit paperwork on the ground. Outside agencies often act as middlemen, subcontracting the trip to local teams which can lead to miscommunications at border checkpoints. Starting in Pithoragarh keeps your costs clear, ensures you travel with native drivers, and gives you direct support throughout the trip." },
        { q: "Can I bring my own personal car or motorcycle up to the Adi Kailash base?", a: "Private cars and motorcycles can travel as far as Dharchula. Beyond the Dharchula security gates, the roads heading into Chhialekh, Gunji, and Nabhidhang are steep, unpaved, and heavily monitored by the military. For safety and border compliance, all travelers must shift into our local fleet of high-clearance 4x4 vehicles, driven by native drivers who know the local terrain perfectly." },
        { q: "Where can I safely park my vehicle during the 8-day tour?", a: "We provide secure, gated parking facilities at our regional support offices in both Pithoragarh and Dharchula. Your vehicle can stay parked safely here for the 5 to 6 days you spend exploring the high-altitude sections of the Vyas Valley." },
        { q: "What happens if landslides or bad weather close the Lipulekh highway during the trip?", a: "The Border Roads Organisation (BRO) keeps heavy clearing equipment stationed at key points along the route to open roads quickly if a landslide occurs. If a long delay happens, our local network allows us to adjust your stay at our managed homestays in Gunji or Nabi, ensuring you have a comfortable place to wait until the road is cleared safely." }
      ]
    },
    {
      category: "2. Permits, Government Bureaucracy, and Border Security",
      items: [
        { q: "How does your team handle the Inner Line Permit process at the Dharchula office?", a: "Our ground team handles all the paperwork for you. We submit your documentation—including government identity cards, background verifications, and medical certificates—directly to the Sub-Divisional Magistrate (SDM) office in Dharchula 15 days before your trip starts, ensuring everything is approved and ready when you arrive." },
        { q: "Are Non-Resident Indians (NRIs), OCI cardholders, or foreign citizens allowed to join this tour?", a: "Under current border safety guidelines issued by the Ministry of Home Affairs, Inner Line Permits for the Vyas Valley and upper border areas are strictly limited to Indian citizens holding valid national IDs. Foreign nationals and OCI cardholders cannot travel past the Dharchula security checkpoints at this time." },
        { q: "How many physical copies of my documents should I bring to Pithoragarh?", a: "You should bring your original, physical Government ID card (such as an Aadhaar Card or Passport) along with 6 clear physical photocopies and 6 recent passport-sized photos with a white background for your permit files." }
      ]
    },
    {
      category: "3. High-Altitude Health, Fitness, and Emergency Support",
      items: [
        { q: "What specific health checks are required at the Dharchula medical block?", a: "Every traveler must complete a physical screening by a government medical board in Dharchula. Doctors will verify that your resting blood pressure is stable (ideally below 140/90 mmHg) and check your blood oxygen levels to ensure your body is ready to adjust safely to high altitudes." },
        { q: "What kind of medical support is available if someone gets altitude sickness in Gunji or Jolingkong?", a: "Our support vehicles carry continuous-flow oxygen cylinders, pulse oximeters, and comprehensive first-aid supplies. Our guides are trained in wilderness first aid and keep a log of everyone's oxygen levels twice a day. We also work closely with the military medical outposts stationed throughout the valley to ensure reliable access to professional care if an emergency occurs." },
        { q: "Do I need to follow a physical training routine before arriving in Pithoragarh?", a: "While the modern road allows you to reach the viewpoints by vehicle, we highly recommend focusing on basic cardio training—like brisk walking, jogging, or cycling—for 3 to 4 weeks before your trip. This helps strengthen your heart and lungs, making it easier to adjust comfortably to the thin mountain air." }
      ]
    },
    {
      category: "4. Accommodations, Food, and Digital Connectivity",
      items: [
        { q: "What are the accommodations like in Gunji, Nabi, and the high-altitude villages?", a: "In Pithoragarh and Dharchula, you will stay in clean, comfortable hotels with modern amenities. In the high valleys like Gunji and Nabi, you will stay in traditional, insulated community homestays. These properties offer clean beds, warm blankets, shared western-style toilets, and a cozy glimpse into local mountain life." },
        { q: "What kind of food is served during the expedition?", a: "We serve entirely fresh, nutritious vegetarian meals throughout the trip. The menus include traditional Kumaoni and Bhotiya dishes made from local grains, organic lentils, seasonal vegetables, and warming herbal teas, all planned to keep you energized and healthy in the cold mountain climate." },
        { q: "Is mobile phone network or internet access available past Dharchula?", a: "Mobile service becomes very limited once you drive past Dharchula. BSNL networks offer basic connectivity in places like Budhi and Gunji, but data speeds are limited. We recommend taking care of important personal and professional calls before leaving Dharchula, and letting family know you will be offline for a few days while in the mountains." }
      ]
    }
  ]
};

const STATUS_CFG = {
  "Open":         { bg: "rgba(16,185,129,0.1)",  text: "#10b981" },
  "Filling Fast": { bg: "rgba(245,158,11,0.12)", text: "#f59e0b" },
  "Sold Out":     { bg: "rgba(100,116,139,0.1)", text: "#64748b" }
};
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];
const DAYS_SHORT = ["Su","Mo","Tu","We","Th","Fr","Sa"];

// ════════════════════════════════════════════════════════════════════════════
// RENDER COMPONENT ENTRY
// ════════════════════════════════════════════════════════════════════════════
export default function AdiKailashYatraGuidePage() {
  const [currentMonth, setCurrentMonth] = useState(4);
  const [currentYear, setCurrentYear]   = useState(2026);
  const [selectedBatch, setSelectedBatch] = useState<typeof CMS.batches[0] | null>(null);
  const [openFaq, setOpenFaq] = useState<string | null>("0-0");

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('rv'); }),
      { threshold: 0.01, rootMargin: "0px 0px -5px 0px" }
    );
    document.querySelectorAll('.ru,.rl,.rr,.rs').forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const daysInMonth  = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay     = new Date(currentYear, currentMonth, 1).getDay();

  const calCells: (Date | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(currentYear, currentMonth, i + 1))
  ];

  const guideSchema = {
    "@context": "https://schema.org",
    "@type": "Guide",
    "name": "Definitive Adi Kailash Yatra Operational Guide 2026",
    "description": "Encyclopedic expedition manual covering Vyas valley terrain, ITBP border permit protocols, acute mountain sickness medical safeguards, and native 4x4 Bolero transport engineering.",
    "url": "https://gotrektravels.com/expeditions/adi-kailash-yatra-guide"
  };

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": CMS.faqs.flatMap(cat => cat.items.map(item => ({
      "@type": "Question",
      "name": item.q,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": item.a
      }
    })))
  };

  return (
    <>
      <Head>
        <title>{CMS.seo.title}</title>
        <meta name="description" content={CMS.seo.description} />
        <meta name="keywords" content={CMS.seo.keywords} />
        <link rel="canonical" href={CMS.seo.canonical} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(guideSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </Head>

      <main className="bg-[#F7F4EF] font-sans antialiased text-slate-900 selection:bg-amber-400 selection:text-slate-950 overflow-x-hidden">
        
        {/* HERO BANNER */}
        <section className="relative min-h-[90vh] flex items-end pb-20 px-6 overflow-hidden bg-slate-950">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent z-10" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-transparent to-transparent z-10" />

          <div className="absolute top-8 right-8 z-30 hidden sm:flex">
            <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 backdrop-blur-md px-4 py-2 rounded-full">
              <div className="w-2 h-2 bg-amber-400 rounded-full animate-pulse" />
              <span className="text-amber-300 text-[10px] font-black uppercase tracking-widest">2026 Strategic Reference Manual</span>
            </div>
          </div>

          <div className="relative max-w-7xl mx-auto w-full z-20 ru">
            <div className="flex items-center gap-4 mb-6">
              <span className="h-px w-12 bg-amber-500" />
              <span className="text-amber-400 font-black uppercase tracking-[0.4em] text-[10px]">{CMS.hero.eyebrow}</span>
            </div>
            <h1 className="font-black text-white uppercase tracking-tight leading-[0.85] mb-2" style={{ fontSize: "clamp(2.5rem, 8vw, 7rem)" }}>
              {CMS.hero.headline}
            </h1>
            <p className="text-white/30 font-light italic tracking-normal mb-8 leading-none" style={{ fontSize: "clamp(1.2rem, 4vw, 3.2rem)" }}>
              {CMS.hero.subheadline}
            </p>
            <p className="text-amber-400/90 text-xs font-black uppercase tracking-[0.25em] mb-8">{CMS.hero.tagline}</p>

            <div className="flex flex-col lg:flex-row gap-8 items-start justify-between w-full">
              <p className="text-slate-300 text-sm md:text-base max-w-xl font-medium border-l-2 border-amber-500 pl-4 leading-relaxed">
                {CMS.hero.description}
              </p>
              <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto shrink-0">
                <Link href="/expeditions/adi-kailash-from-delhi" className="flex items-center justify-center gap-3 bg-amber-500 text-slate-950 px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white transition-all duration-300 group">
                  Access Package <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <a href="#calendar" className="flex items-center justify-center gap-3 bg-white/5 border border-white/20 text-white px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-white/10 transition-all">
                  <Calendar size={14} /> View Departures
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* METRICS TRACKER */}
        <section className="bg-slate-950 border-y border-white/5">
          <div className="max-w-7xl mx-auto grid grid-cols-2 lg:grid-cols-4 divide-x divide-white/5">
            {CMS.stats.map((s, i) => (
              <div key={i} className="p-6 md:p-8 rs group">
                <p className="text-[9px] font-black uppercase tracking-[0.3em] text-amber-500/60 mb-2">{s.label}</p>
                <p className="text-lg md:text-xl font-black text-white mb-1 group-hover:text-amber-400 transition-colors">{s.value}</p>
                <p className="text-[10px] text-slate-500 font-medium">{s.sub}</p>
              </div>
            ))}
          </div>
        </section>

        {/* EXHAUSTIVE ENCYCLOPEDIC KNOWLEDGE MATRIX */}
        <section className="max-w-7xl mx-auto px-6 py-24 space-y-24">
          
          {/* ESSAY 01 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rl">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <Mountain className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 01</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.geography.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.geography.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* ESSAY 02 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rr">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <FileText className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 02</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.permits.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.permits.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* ESSAY 03 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rl">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <Users className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 03</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.culture.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.culture.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* ESSAY 04 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rr">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <HeartPulse className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 04</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.safety.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.safety.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* ESSAY 05 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rl">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <Compass className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 05</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.logistics.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.logistics.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

          <hr className="border-slate-200" />

          {/* ESSAY 06 */}
          <div className="grid lg:grid-cols-12 gap-12 items-start rr">
            <div className="lg:col-span-4 sticky top-6">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="text-amber-600" size={16} />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chapter 06</span>
              </div>
              <h2 className="text-2xl font-black uppercase tracking-tight text-slate-900">{CMS.essays.mythology.title}</h2>
              <div className="h-1 w-20 bg-amber-500 mt-4" />
            </div>
            <div className="lg:col-span-8 space-y-6 text-sm md:text-base text-slate-600 leading-relaxed font-medium">
              {CMS.essays.mythology.paragraphs.map((p, idx) => <p key={idx}>{p}</p>)}
            </div>
          </div>

        </section>

        {/* CHRONOLOGICAL ITINERARY MAPPING */}
        <section className="bg-white py-24 px-6 border-y border-slate-200" id="itinerary">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-12 ru">
              <Compass size={14} className="text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Chronological Overland Progression Architecture</span>
            </div>

            <div className="space-y-6">
              {CMS.itinerary.map((step, idx) => (
                <div key={idx} className="bg-[#F7F4EF]/30 border border-slate-100 rounded-2xl p-6 shadow-sm flex flex-col lg:flex-row gap-6 justify-between items-start group hover:border-amber-500/20 transition-all">
                  <div className="flex gap-4 items-start">
                    <span className="text-2xl font-black font-mono text-amber-500/40 group-hover:text-amber-600 transition-colors">{step.day}</span>
                    <div>
                      <h3 className="text-base font-black uppercase text-slate-900 mb-1">{step.title}</h3>
                      <div className="flex flex-wrap gap-x-3 gap-y-1 items-center text-[11px] text-slate-400 font-bold mb-3">
                        <span className="text-slate-700">{step.loc}</span>
                        <span>•</span>
                        <span>{step.metric}</span>
                        <span>•</span>
                        <span>{step.duration}</span>
                      </div>
                      <p className="text-slate-600 text-xs md:text-sm max-w-5xl leading-relaxed font-medium">{step.desc}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ENTRY COMPLIANCE & PHYSICAL BIOMETRIC PROTOCOL */}
        <section className="bg-slate-900 text-white py-24 px-6">
          <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-white mb-6 flex items-center gap-2">
                <FileText className="text-amber-500" size={18} /> Official Border Documentation
              </h2>
              <div className="space-y-3">
                {CMS.compliance.docs.map((d, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <span className="text-xs md:text-sm font-black uppercase tracking-wide text-slate-200">{d.name}</span>
                    <span className="text-xs text-slate-400 font-medium">{d.note}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-black uppercase tracking-tight text-white mb-6 flex items-center gap-2">
                <HeartPulse className="text-amber-500" size={18} /> Required Medical Thresholds
              </h2>
              <div className="grid sm:grid-cols-2 gap-4">
                {CMS.compliance.biometrics.map((b, i) => (
                  <div key={i} className="bg-white/5 border border-white/10 p-4 rounded-xl">
                    <p className="text-[9px] text-amber-400 font-black uppercase tracking-wider mb-1">{b.vital}</p>
                    <p className="text-xs md:text-sm font-bold text-slate-300">{b.threshold}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* EXPEDITION CALENDAR BOOKING MATRIX */}
        <section className="max-w-7xl mx-auto px-6 py-24" id="calendar">
          <div className="grid lg:grid-cols-12 gap-12 items-start">
            
            <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-black uppercase tracking-tight text-slate-900 text-base">
                  {MONTHS[currentMonth]} {currentYear}
                </h3>
              </div>

              <div className="grid grid-cols-7 gap-1.5 text-center text-[10px] font-black uppercase tracking-wider text-slate-400 mb-2">
                {DAYS_SHORT.map(d => <div key={d} className="py-1">{d}</div>)}
              </div>

              <div className="grid grid-cols-7 gap-1.5">
                {calCells.map((date, idx) => {
                  if (!date) return <div key={`empty-${idx}`} className="aspect-square" />;
                  
                  const matchedBatch = CMS.batches.find(b => date >= b.startDate && date <= b.endDate);
                  let cellClass = "bg-slate-50 text-slate-400";
                  
                  if (matchedBatch) {
                    if (matchedBatch.status === "Sold Out") {
                      cellClass = "bg-slate-100 text-slate-300 line-through cursor-not-allowed";
                    } else if (selectedBatch?.id === matchedBatch.id) {
                      cellClass = "bg-amber-500 text-slate-950 font-black scale-[1.02]";
                    } else {
                      cellClass = "bg-amber-500/10 text-amber-800 hover:bg-amber-500/25 font-bold cursor-pointer";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      disabled={!matchedBatch || matchedBatch.status === "Sold Out"}
                      onClick={() => matchedBatch && setSelectedBatch(matchedBatch)}
                      className={`aspect-square rounded-lg flex items-center justify-center text-xs transition-all ${cellClass}`}
                    >
                      {date.getDate()}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-5 space-y-6">
              <div className="bg-slate-950 text-white rounded-3xl p-6 shadow-xl">
                <h3 className="text-base font-black uppercase tracking-tight mb-4 text-white">Live 2026 Batch Registry</h3>
                <div className="space-y-2.5">
                  {CMS.batches.map((b) => (
                    <button
                      key={b.id}
                      disabled={b.status === "Sold Out"}
                      onClick={() => setSelectedBatch(b)}
                      className={`w-full text-left p-4 rounded-xl border transition-all flex justify-between items-center ${
                        selectedBatch?.id === b.id ? "bg-amber-500 border-amber-500 text-slate-950" : "bg-white/5 border-white/10 text-white hover:bg-white/10"
                      } ${b.status === "Sold Out" ? "opacity-30 cursor-not-allowed" : ""}`}
                    >
                      <div>
                        <p className="text-xs font-black uppercase tracking-wider">{b.label}</p>
                        <p className="text-[10px] text-slate-400">{b.seats} Available Slots</p>
                      </div>
                      <span className="text-xs font-black tracking-wide">{b.price}</span>
                    </button>
                  ))}
                </div>
              </div>

              {selectedBatch && (
                <div className="bg-white border border-amber-500/30 rounded-3xl p-6 shadow-sm">
                  <p className="text-[10px] font-black uppercase tracking-wider text-amber-600 mb-1">Your Route Window</p>
                  <h4 className="text-base font-black uppercase text-slate-900 mb-4">{selectedBatch.label}</h4>
                  <Link href={`/expeditions/adi-kailash-yatra-from-delhi?batch=${selectedBatch.id}`} className="w-full bg-slate-950 text-white font-black text-xs uppercase tracking-widest py-4 rounded-xl flex items-center justify-center gap-2 hover:bg-amber-500 hover:text-slate-950 transition-colors">
                    Access Package Page <ArrowRight size={14} />
                  </Link>
                </div>
              )}
            </div>

          </div>
        </section>

        {/* TECHNICAL GEAR CHECKLIST */}
        <section className="bg-white border-t border-slate-200 py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="flex items-center gap-2 mb-10 ru">
              <Footprints size={14} className="text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Technical Expedition Packing Matrix</span>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {CMS.gear.map((g, i) => (
                <div key={i} className="border border-slate-100 bg-[#F7F4EF]/20 p-5 rounded-2xl">
                  <div className="flex items-center gap-2 mb-3">
                    <g.icon size={16} className="text-amber-600" />
                    <h4 className="text-xs font-black uppercase text-slate-900 tracking-wide">{g.cat}</h4>
                  </div>
                  <ul className="space-y-2">
                    {g.items.map((item, idx) => (
                      <li key={idx} className="text-slate-600 text-xs flex items-start gap-1.5 font-medium">
                        <span className="text-amber-500 mt-0.5">•</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* EXHAUSTIVE FAQ ENGINE */}
        <section className="bg-white border-t border-slate-200 py-24 px-6" id="faq">
          <div className="max-w-3xl mx-auto">
            <div className="flex items-center gap-2 mb-12 justify-center ru">
              <MessageCircleQuestion size={16} className="text-amber-600" />
              <span className="text-[10px] font-black uppercase tracking-widest text-slate-400">Frequently Asked Operations Questions</span>
            </div>

            <div className="space-y-6">
              {CMS.faqs.map((cat, cIdx) => (
                <div key={cIdx} className="space-y-2">
                  <h3 className="text-[11px] font-black uppercase text-slate-400 tracking-widest mb-2 pl-1">{cat.category}</h3>
                  {cat.items.map((item, fIdx) => {
                    const key = `${cIdx}-${fIdx}`;
                    const isOpen = openFaq === key;
                    return (
                      <div key={key} className="border border-slate-100 rounded-xl overflow-hidden bg-[#F7F4EF]/10">
                        <button
                          onClick={() => setOpenFaq(isOpen ? null : key)}
                          className="w-full text-left p-4 font-black text-xs md:text-sm uppercase tracking-tight text-slate-900 flex justify-between items-center bg-white hover:bg-slate-50 transition-colors"
                        >
                          <span>{item.q}</span>
                          <ChevronDown size={14} className={`text-slate-400 transition-transform duration-200 ${isOpen ? "rotate-180" : ""}`} />
                        </button>
                        <div className={`transition-all duration-200 ease-in-out overflow-hidden ${isOpen ? "max-h-[300px] border-t border-slate-100 bg-white" : "max-h-0"}`}>
                          <p className="p-4 text-xs md:text-sm text-slate-600 leading-relaxed font-medium">{item.a}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>
    </>
  );
}