/*
  EDIT CONTENT HERE.
  Videos, FAQ, and resources all live in this one file so the chapter can
  update them without touching the page layout.
*/

// ---- VIDEOS (newest first) ----
// Tip: if the 2024 Facebook video shows up blank, open it on a computer,
// copy the full facebook.com/.../videos/... link, and paste it below.
const VIDEOS = [
  {
    year: "2025",
    title: "World AIDS Day 2025",
    platform: "YouTube",
    embed: "https://www.youtube-nocookie.com/embed/73UwiYOAezw",
    link: "https://youtu.be/73UwiYOAezw"
  },
  {
    year: "2024",
    title: "World AIDS Day 2024",
    platform: "Facebook",
    embed: "https://www.facebook.com/plugins/video.php?href=" +
      encodeURIComponent("https://fb.watch/LbhvmFZObm/") + "&show_text=false",
    link: "https://fb.watch/LbhvmFZObm/"
  }
];

// ---- FAQ ----
const FAQ = [
  ["What is World AIDS Day?",
   "Observed every December 1 since 1988, World AIDS Day is a day to unite in the fight against HIV, support people living with HIV, and remember those we have lost."],
  ["What is the 2026 theme?",
   "The global World AIDS Day theme from UNAIDS is \"Ending AIDS Starts with Access\": access to services, rights, resources, and political leadership. Delta Sigma Theta chapters are observing the day with this theme alongside \"Rethink. Rebuild. Rise.\", a call to reflect on current approaches, rebuild support systems, and rise together so care reaches everyone."],
  ["What is the difference between HIV and AIDS?",
   "HIV is the virus that attacks the immune system. AIDS is the most advanced stage of untreated HIV infection. With treatment, most people with HIV never develop AIDS."],
  ["How is HIV spread?",
   "Through certain body fluids: blood, semen, pre-seminal fluid, rectal fluids, vaginal fluids, and breast milk. Mainly through sex without a condom or PrEP, and sharing needles. It is NOT spread by hugging, kissing on the cheek, sharing dishes or toilets, or mosquitoes."],
  ["Who should get tested?",
   "Everyone ages 13 to 64 should be tested at least once as part of routine care. People with ongoing risk should test at least once a year. In LA County, anyone 12 and older can get tested."],
  ["Where can I get a free test?",
   "Visit <a href=\"https://www.getprotectedla.com\" target=\"_blank\" rel=\"noopener\">GetProtectedLA.com</a> for free or low-cost confidential testing in LA County, or order a free self-test kit at <a href=\"https://takemehome.org\" target=\"_blank\" rel=\"noopener\">TakeMeHome.org</a>. See the resource sections below."],
  ["What is PrEP?",
   "Pre-exposure prophylaxis is medicine (a daily pill or a long-acting shot) that greatly reduces the chance of getting HIV. In LA County it is covered by Medi-Cal and many insurance plans."],
  ["What is PEP?",
   "Post-exposure prophylaxis is emergency medicine that must be started within 72 hours of a possible exposure. Call the LA County PEP/PrEP Warmline at <a href=\"tel:2133517699\">(213) 351-7699</a>."],
  ["What does U=U mean?",
   "Undetectable = Untransmittable. A person living with HIV who takes treatment and keeps an undetectable viral load does not transmit HIV through sex."],
  ["Why does this matter to our community?",
   "HIV continues to affect Black women and communities of color at disproportionate rates. Testing, PrEP, and treatment are tools of empowerment, and stigma is a barrier we can remove together."],
  ["Why is Delta Sigma Theta involved?",
   "Physical and Mental Health is one of Delta Sigma Theta's Five-Point Programmatic Thrust areas. Our chapter uses World AIDS Day to educate, uplift, and connect our community to care."],
  ["How can I help today?",
   "Wear red, get tested, learn about PrEP, check on a loved one, share this page, and speak up against stigma."]
];

// ---- LOS ANGELES RESOURCES ----
const LA_RESOURCES = [
  { name: "LA County Public Health, Division of HIV and STD Programs",
    desc: "County HIV/STD prevention, testing, and care hub.",
    phone: "(213) 351-8000", url: "http://publichealth.lacounty.gov/dhsp/",
    tags: ["Care & Support"] },
  { name: "LA County PEP/PrEP Warmline",
    desc: "Help starting PrEP or emergency PEP.",
    phone: "(213) 351-7699", url: "https://www.getprepla.com",
    tags: ["PrEP/PEP", "Hotlines"] },
  { name: "LA County STD Hotline",
    desc: "Information and referrals to free and low-cost testing.",
    phone: "1-800-758-0880", url: "",
    tags: ["Hotlines", "Testing"] },
  { name: "California AIDS Hotline",
    desc: "HIV information and referrals. Mon to Fri, 9 a.m. to 5 p.m.",
    phone: "1-800-367-2437", url: "",
    tags: ["Hotlines"] },
  { name: "Get Protected LA",
    desc: "Find free, confidential HIV/STD testing sites across LA County.",
    phone: "", url: "https://www.getprotectedla.com",
    tags: ["Testing"] },
  { name: "Tarzana Treatment Centers (SFV)",
    desc: "HIV testing, specialty medical care, and case management.",
    address: "18646 Oxnard St, Tarzana, CA 91356",
    phone: "(888) 777-8565", url: "https://www.tarzanatc.org/services/hiv-services/",
    tags: ["Testing", "Care & Support"] },
  { name: "Northeast Valley Health Corporation (SFV)",
    desc: "Confidential HIV testing, treatment, PrEP/PEP, and case management, including the Van Nuys HIV division.",
    phone: "", url: "https://nevhc.org",
    tags: ["Testing", "PrEP/PEP", "Care & Support"] },
  { name: "Valley Community Healthcare (SFV)",
    desc: "HIV testing, counseling, and case management for ages 12 and up.",
    phone: "", url: "https://www.valleycommunityhealthcare.org",
    tags: ["Testing", "Care & Support"] },
  { name: "Black AIDS Institute: A Clinic For Us",
    desc: "Culturally affirming HIV services for Black Angelenos.",
    address: "4249 Crenshaw Blvd, Los Angeles, CA",
    phone: "(213) 353-3610", url: "https://blackaids.org",
    tags: ["Testing", "PrEP/PEP"] },
  { name: "Los Angeles LGBT Center",
    desc: "HIV testing, PrEP, and full HIV medical care.",
    phone: "(323) 860-5855", url: "https://lalgbtcenter.org",
    tags: ["Testing", "PrEP/PEP", "Care & Support"] },
  { name: "APLA Health",
    desc: "Comprehensive services for people living with HIV.",
    phone: "", url: "https://aplahealth.org",
    tags: ["Care & Support"] },
  { name: "AIDS Healthcare Foundation (AHF)",
    desc: "Healthcare centers across LA County.",
    phone: "(323) 860-5200", url: "https://www.aidshealth.org",
    tags: ["Testing", "Care & Support"] },
  { name: "211 LA",
    desc: "24/7 referrals to health and social services. Dial 2-1-1.",
    phone: "211", url: "https://211la.org",
    tags: ["Hotlines"] }
];

// ---- NATIONAL RESOURCES ----
const NATIONAL_RESOURCES = [
  { name: "HIV.gov Services Locator",
    desc: "Find testing, PrEP, care, and housing by ZIP code.",
    url: "https://locator.hiv.gov" },
  { name: "CDC Get Tested",
    desc: "National HIV, STI, and hepatitis testing site finder.",
    url: "https://gettested.cdc.gov" },
  { name: "CDC-INFO",
    desc: "24-hour HIV and STD information line.",
    phone: "1-800-232-4636", url: "https://www.cdc.gov/hiv/" },
  { name: "TakeMeHome",
    desc: "Free HIV self-test kits by mail.",
    url: "https://takemehome.org" },
  { name: "HIV.gov",
    desc: "Official federal HIV information.",
    url: "https://www.hiv.gov" },
  { name: "UNAIDS World AIDS Day 2026",
    desc: "Global theme and campaign: Ending AIDS Starts with Access.",
    url: "https://www.unaids.org/en/2026-world-aids-day" },
  { name: "Black AIDS Institute (National)",
    desc: "Advocacy and mobilization to end HIV in Black America.",
    url: "https://blackaids.org" },
  { name: "NMAC",
    desc: "National leadership on HIV and racial equity.",
    url: "https://www.nmac.org" }
];
