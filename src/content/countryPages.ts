export interface CountryTimingRow {
  slot: string;
  detail: string;
}

export interface CountryPageData {
  path: string;
  countryName: string;
  title: string;
  metaDescription: string;
  intro: string[];
  timezoneLine: string;
  timingRows: CountryTimingRow[];
  timingNote: string;
  cities: string[];
  pricingTeaser: string;
  pricingCurrencyNote: string;
  faqs: Array<readonly [question: string, answer: string]>;
}

export const COUNTRY_PAGES: Record<string, CountryPageData> = {
  "/online-quran-classes-in-usa": {
    path: "/online-quran-classes-in-usa",
    countryName: "the USA",
    title: "Online Quran Classes in the USA",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across the USA. US-timezone scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across the United States. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "Families in the USA usually choose evening slots after school and work. Scheduling is arranged around US time zones, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled across Eastern, Central, Mountain, and Pacific time.",
    timingRows: [
      { slot: "Weekday evenings", detail: "Typically 4 PM – 9 PM local time — the most popular option for school-age children." },
      { slot: "Weekday mornings", detail: "Limited availability for homeschooling families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["New York", "Chicago", "Houston", "Dallas", "Los Angeles", "Atlanta", "Dearborn", "Minneapolis"],
    pricingTeaser: "Plans from $29/month",
    pricingCurrencyNote: "Billed in USD. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in the USA?", "Most US families choose weekday evening slots, typically between 4 PM and 9 PM in their local time zone — Eastern, Central, Mountain, or Pacific. Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["How much do online Quran classes cost in the USA?", "Plans start from $29/month for one class per week, up to five days per week plus weekend options. Billing is in USD and admissions confirms your plan after the trial classes."],
      ["How do we pay from the USA?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-uk": {
    path: "/online-quran-classes-in-uk",
    countryName: "the UK",
    title: "Online Quran Classes in the UK",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across the UK. After-school GMT/BST scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across the United Kingdom. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "UK families usually choose after-school slots. Scheduling follows GMT/BST, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled around UK time (GMT/BST), including after-school hours.",
    timingRows: [
      { slot: "After school", detail: "Typically 4 PM – 8 PM UK time — the most popular option for school-age children." },
      { slot: "Weekday mornings", detail: "Limited availability for home-educating families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["London", "Birmingham", "Manchester", "Bradford", "Leicester", "Luton", "Leeds", "Glasgow"],
    pricingTeaser: "Plans from £30/month",
    pricingCurrencyNote: "Billed in GBP. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in the UK?", "Most UK families choose after-school slots, typically between 4 PM and 8 PM UK time (GMT/BST). Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["How much do online Quran classes cost in the UK?", "Plans start from £30/month for one class per week, up to five days per week plus weekend options. Billing is in GBP and admissions confirms your plan after the trial classes."],
      ["How do we pay from the UK?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-canada": {
    path: "/online-quran-classes-in-canada",
    countryName: "Canada",
    title: "Online Quran Classes in Canada",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across Canada. Canadian-timezone scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across Canada. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "Canadian families usually choose evening slots after school and work. Scheduling is arranged around Canadian time zones, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled across Canadian time zones — Pacific, Mountain, Central, Eastern, Atlantic, and Newfoundland.",
    timingRows: [
      { slot: "Weekday evenings", detail: "Typically 4 PM – 9 PM local time — the most popular option for school-age children." },
      { slot: "Weekday mornings", detail: "Limited availability for homeschooling families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Toronto", "Vancouver", "Montreal", "Calgary", "Ottawa", "Edmonton", "Mississauga", "Winnipeg"],
    pricingTeaser: "Plans from $29/month",
    pricingCurrencyNote: "Billed in USD. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in Canada?", "Most Canadian families choose weekday evening slots, typically between 4 PM and 9 PM in their local time zone — Pacific, Mountain, Central, Eastern, Atlantic, or Newfoundland. Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["How much do online Quran classes cost in Canada?", "Plans start from $29/month for one class per week, up to five days per week plus weekend options. Billing is in USD and admissions confirms your plan after the trial classes."],
      ["How do we pay from Canada?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-uae": {
    path: "/online-quran-classes-in-uae",
    countryName: "the UAE",
    title: "Online Quran Classes in the UAE",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across the UAE. Gulf Standard Time scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across the United Arab Emirates. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "UAE families usually choose evening slots after school and work. Scheduling is arranged in Gulf Standard Time, which is the same across all seven emirates, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled in Gulf Standard Time (GST, UTC+4) — the same time across all seven emirates, with no daylight-saving changes to track.",
    timingRows: [
      { slot: "Weekday evenings", detail: "Typically 4 PM – 9 PM GST — the most popular option for school-age children after school." },
      { slot: "Weekday mornings", detail: "Limited availability for homeschooling families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Dubai", "Abu Dhabi", "Sharjah", "Ajman", "Ras Al Khaimah", "Fujairah", "Umm Al Quwain", "Al Ain"],
    pricingTeaser: "Plans from $29/month",
    pricingCurrencyNote: "Billed in USD. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in the UAE?", "Most UAE families choose weekday evening slots, typically between 4 PM and 9 PM Gulf Standard Time (GST, UTC+4). Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["Do you teach in all seven emirates?", "Yes — because classes are live online, families in Dubai, Abu Dhabi, Sharjah, Ajman, Umm Al Quwain, Ras Al Khaimah, and Fujairah all learn at the same Gulf Standard Time, with no travel and no time-zone juggling between emirates."],
      ["Can my daughter learn with a female teacher?", "Yes — female teachers are available on request for girls and adult women. Mention your preference when you book your free trial classes and admissions will match accordingly, subject to availability."],
      ["How much do online Quran classes cost in the UAE?", "Plans start from $29/month for one class per week, up to five days per week plus weekend options. Billing is in USD and admissions confirms your plan after the trial classes."],
      ["How do we pay from the UAE?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-london": {
    path: "/online-quran-classes-in-london",
    countryName: "London",
    title: "Online Quran Classes in London",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across London. After-school GMT/BST scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across London. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "London families usually choose after-school slots that fit around the school run. Scheduling follows London time (GMT/BST), there is no travel across the city, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled around London time (GMT/BST), including after-school hours.",
    timingRows: [
      { slot: "After school", detail: "Typically 4 PM – 8 PM London time — the most popular option for school-age children." },
      { slot: "Weekday mornings", detail: "Limited availability for home-educating families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Tower Hamlets", "Newham", "Waltham Forest", "Redbridge", "Ilford", "Wembley", "Croydon", "Harrow"],
    pricingTeaser: "Plans from £30/month",
    pricingCurrencyNote: "Billed in GBP. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in London?", "Most London families choose after-school slots, typically between 4 PM and 8 PM London time (GMT/BST). Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["Do you cover all London boroughs?", "Yes — because classes are live online, families in every London borough learn from home, from Tower Hamlets and Newham to Wembley, Croydon, and Harrow, with no travel and no waiting room."],
      ["Can my daughter learn with a female teacher?", "Yes — female teachers are available on request for girls and adult women. Mention your preference when you book your free trial classes and admissions will match accordingly, subject to availability."],
      ["My child already attends Saturday madrasah — can online classes fit around it?", "Yes. Many London families keep Saturday madrasah for community and use weekday one-to-one classes for the focused Tajweed correction a group class cannot give — the teacher hears your child recite and corrects pronunciation live in every class."],
      ["How much do online Quran classes cost in London?", "Plans start from £30/month for one class per week, up to five days per week plus weekend options. Billing is in GBP and admissions confirms your plan after the trial classes."],
      ["How do we pay from London?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-birmingham": {
    path: "/online-quran-classes-in-birmingham",
    countryName: "Birmingham",
    title: "Online Quran Classes in Birmingham",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across Birmingham. After-school GMT/BST scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across Birmingham. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "Birmingham families usually choose after-school slots that fit around the school run. Scheduling follows Birmingham time (GMT/BST), there is no travel across the city, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled around Birmingham time (GMT/BST), including after-school hours.",
    timingRows: [
      { slot: "After school", detail: "Typically 3:30 PM – 8 PM Birmingham time — the most popular option for school-age children." },
      { slot: "Weekday mornings", detail: "Limited availability for home-educating families and adult learners." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Sparkbrook", "Small Heath", "Alum Rock", "Moseley", "Kings Heath", "Handsworth", "Aston", "Erdington", "Sutton Coldfield", "Lozells"],
    pricingTeaser: "Plans from £30/month",
    pricingCurrencyNote: "Billed in GBP. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in Birmingham?", "Most Birmingham families choose after-school slots, typically between 3:30 PM and 8 PM Birmingham time (GMT/BST). Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["Do you cover all Birmingham areas?", "Yes — because classes are live online, families in every part of Birmingham learn from home, from Sparkbrook, Small Heath, and Alum Rock to Moseley, Kings Heath, Handsworth, Aston, Erdington, Sutton Coldfield, and Lozells, with no travel and no waiting room."],
      ["Can my daughter learn with a female teacher?", "Yes — female teachers are available on request for girls and adult women. Mention your preference when you book your free trial classes and admissions will match accordingly, subject to availability."],
      ["My child already attends Saturday madrasah — can online classes fit around it?", "Yes. Many Birmingham families keep Saturday madrasah for community and use weekday one-to-one classes for the focused Tajweed correction a group class cannot give — the teacher hears your child recite and corrects pronunciation live in every class."],
      ["What is the learning path — where does my child start?", "It depends on placement, not age alone. A complete beginner starts with Noorani Qaida, then moves to fluent reading (Nazra), then Tajweed, and then Hifz for those who choose memorisation. Trial 1 includes a placement assessment, so your child starts exactly where they are — including from zero."],
      ["How much do online Quran classes cost in Birmingham?", "Plans start from £30/month for one class per week, up to five days per week plus weekend options. Billing is in GBP and admissions confirms your plan after the trial classes."],
      ["How do we pay from Birmingham?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Can we pause classes for Ramadan or exams?", "Yes — talk to the admissions team in advance and they will help you plan a pause and a restart date, so your child's place and progress are not lost when family life gets busy."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-new-york": {
    path: "/online-quran-classes-in-new-york",
    countryName: "New York",
    title: "Online Quran Classes in New York",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across New York. Eastern Time after-school scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across New York. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "New York families usually choose after-school or early-evening slots that fit around school, homework, and the commute home. Scheduling follows Eastern Time, there is no travel across the city, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled in Eastern Time (EST/EDT) — your slot stays at the same New York time when the clocks change in March and November.",
    timingRows: [
      { slot: "After school", detail: "Typically 4 PM – 7 PM Eastern Time — the most popular option for school-age children, after a snack and before homework." },
      { slot: "Evenings", detail: "Typically 7 PM – 9 PM Eastern Time — teenagers, college students, and working adults after dinner." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Brooklyn", "Queens", "The Bronx", "Manhattan", "Staten Island", "Long Island", "Westchester", "Jackson Heights", "Astoria", "Bay Ridge"],
    pricingTeaser: "Plans from $29/month",
    pricingCurrencyNote: "Billed in USD. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in New York?", "Most New York families choose after-school slots, typically between 4 PM and 7 PM Eastern Time, with 7 PM – 9 PM evenings for teenagers and working adults. Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["What happens to our class time when the clocks change?", "Your class stays at the same New York time. Classes are anchored to Eastern Time, so when daylight saving starts in March or ends in November, admissions adjusts the schedule on our side — a 5 PM class in New York remains a 5 PM class."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["Do you cover all five boroughs — and the rest of New York State?", "Yes — because classes are live online, families in Brooklyn, Queens, the Bronx, Manhattan, and Staten Island learn from home, as do families on Long Island, in Westchester, and further upstate in Albany, Syracuse, Rochester, and Buffalo, all on Eastern Time with no travel and no waiting room."],
      ["Can my daughter learn with a female teacher?", "Yes — female teachers are available on request for girls and adult women. Mention your preference when you book your free trial classes and admissions will match accordingly, subject to availability."],
      ["My child already attends weekend madrasah — can online classes fit around it?", "Yes. Many New York families keep weekend madrasah for community and use weekday one-to-one classes for the focused Tajweed correction a group class cannot give — the teacher hears your child recite and corrects pronunciation live in every class."],
      ["What is the learning path — where does my child start?", "It depends on placement, not age alone. A complete beginner starts with Noorani Qaida, then moves to fluent reading (Nazra), then Tajweed, and then Hifz for those who choose memorization. Trial 1 includes a placement assessment, so your child starts exactly where they are — including from zero."],
      ["I am an adult who never learned to read Arabic — is it too late?", "No. Adult learners start privately at the letters, with no group to keep up with and no embarrassment. Many adults begin with the surahs they recite in prayer and build from there, in evening slots after work."],
      ["How much do online Quran classes cost in New York?", "Plans start from $29/month for one class per week, up to five days per week plus weekend options. Billing is in USD and admissions confirms your plan after the trial classes."],
      ["How do we pay from New York?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Can we pause classes for Ramadan, Eid, or exams?", "Yes — talk to the admissions team in advance and they will help you plan a pause and a restart date, so your child's place and progress are not lost when family life gets busy."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
  "/online-quran-classes-in-houston": {
    path: "/online-quran-classes-in-houston",
    countryName: "Houston",
    title: "Online Quran Classes in Houston",
    metaDescription:
      "Live, private 1-to-1 online Quran classes for kids and adults across Houston. Central Time after-school scheduling, verified teachers, and 3 free trial classes.",
    intro: [
      "Tajweed Scholars offers live, private one-to-one Quran classes for children and adults across Houston. Every class is taught live over Zoom by a teacher with verified Sanad/Ijazah credentials — never a recorded lesson, never a group class.",
      "Houston is spread out, and a good class can easily mean a long freeway drive each way at the busiest hour of the day. Our families learn from home instead: scheduling follows Central Time, and every new learner begins with three free trial classes before any payment is discussed.",
    ],
    timezoneLine: "Classes are scheduled in Central Time (CST/CDT) — your slot stays at the same Houston time when the clocks change in March and November.",
    timingRows: [
      { slot: "After school", detail: "Typically 4 PM – 7 PM Central Time — the most popular option for school-age children, after a snack and before homework." },
      { slot: "Evenings", detail: "Typically 7 PM – 9 PM Central Time — teenagers, college students, and working adults after dinner." },
      { slot: "Weekends", detail: "Saturday and Sunday slots, including dedicated Weekend 1-Day and 2-Day plans." },
    ],
    timingNote:
      "These are typical scheduling windows. Your exact class times are confirmed by our admissions team based on teacher availability — request your free trial and we will propose slots that fit your routine.",
    cities: ["Katy", "Sugar Land", "Cypress", "Pearland", "The Woodlands", "Spring", "Missouri City", "Humble", "Pasadena", "Clear Lake"],
    pricingTeaser: "Plans from $29/month",
    pricingCurrencyNote: "Billed in USD. Payment through Remitly, TapTap Send, or bank transfer.",
    faqs: [
      ["What times are Quran classes available in Houston?", "Most Houston families choose after-school slots, typically between 4 PM and 7 PM Central Time, with 7 PM – 9 PM evenings for teenagers and working adults. Weekend and limited morning slots are also available. Exact times are confirmed by admissions based on teacher availability."],
      ["What happens to our class time when the clocks change?", "Your class stays at the same Houston time. Classes are anchored to Central Time, so when daylight saving starts in March or ends in November, admissions adjusts the schedule on our side — a 5 PM class in Houston remains a 5 PM class."],
      ["How do the three free trial classes work?", "Every new learner receives three free trial classes with no payment details required. Trial 1 includes a placement assessment and a real mini-lesson, Trial 2 is a full learning experience, and Trial 3 ends with a progress recap and an enrollment recommendation."],
      ["Are the teachers qualified?", "Every Tajweed Scholars teacher holds verified Sanad/Ijazah credentials, checked before they are assigned to any student. The academy is led by a founder with a complete verified Sanad."],
      ["What ages do you teach?", "Our Kids Quran Classes serve ages 4–15, and we run a separate private pathway for adult learners. Teenagers are placed according to level, not just age."],
      ["Do you cover the Houston suburbs as well as the city?", "Yes — because classes are live online, families in Katy, Sugar Land, Cypress, Pearland, The Woodlands, Spring, Missouri City, Humble, Pasadena, and Clear Lake learn from home on the same Central Time schedule, with no freeway drive and no waiting room."],
      ["Can my daughter learn with a female teacher?", "Yes — female teachers are available on request for girls and adult women. Mention your preference when you book your free trial classes and admissions will match accordingly, subject to availability."],
      ["My child already attends weekend madrasah — can online classes fit around it?", "Yes. Many Houston families keep weekend madrasah for community and use weekday one-to-one classes for the focused Tajweed correction a group class cannot give — the teacher hears your child recite and corrects pronunciation live in every class."],
      ["What is the learning path — where does my child start?", "It depends on placement, not age alone. A complete beginner starts with Noorani Qaida, then moves to fluent reading (Nazra), then Tajweed, and then Hifz for those who choose memorization. Trial 1 includes a placement assessment, so your child starts exactly where they are — including from zero."],
      ["I am an adult who never learned to read Arabic — is it too late?", "No. Adult learners start privately at the letters, with no group to keep up with and no embarrassment. Many adults begin with the surahs they recite in prayer and build from there, in evening slots after work."],
      ["How much do online Quran classes cost in Houston?", "Plans start from $29/month for one class per week, up to five days per week plus weekend options. Billing is in USD and admissions confirms your plan after the trial classes."],
      ["How do we pay from Houston?", "We accept Remitly, TapTap Send, and direct bank transfer. Payment details are shared only through official Tajweed Scholars channels — card payments are never collected on this website."],
      ["What if we need to reschedule a class?", "Classes can be rescheduled with at least 24 hours notice for students under 18 (4 hours for adults) through our official WhatsApp channel — never through a teacher's personal number. Rescheduled classes carry no penalty."],
      ["Can we pause classes for Ramadan, Eid, or exams?", "Yes — talk to the admissions team in advance and they will help you plan a pause and a restart date, so your child's place and progress are not lost when family life gets busy."],
      ["Is it safe for my child to learn online?", "Safeguarding is a first-class standard here: teachers never contact students through personal numbers or social media, a parent is always the point of contact, and every teacher is vetted before teaching a child. Read our Child Safeguarding Policy for the full detail."],
      ["Do you offer weekend-only classes?", "Yes — Weekend 1-Day and Weekend 2-Day plans are designed for families who prefer Saturday and Sunday learning."],
      ["How do we start?", "Book three free trial classes through our trial form or WhatsApp. Admissions will confirm placement, timing, and teacher matching — usually within one business day."],
    ],
  },
};

export const countryPageForPath = (path: string): CountryPageData | undefined => COUNTRY_PAGES[path];
export const COUNTRY_PAGE_PATHS = Object.keys(COUNTRY_PAGES);
