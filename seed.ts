import pkg from "pg"
const { Pool } = pkg

const connectionString = process.env.DATABASE_URL!
const pool = new Pool({
  connectionString: connectionString,
  ssl: { rejectUnauthorized: false },
})

const indianNames = [
  "राजेश कुमार",
  "सुनीता देवी",
  "मोहन लाल",
  "प्रवीण शर्मा",
  "आशा देवी",
  "गोपाल शर्मा",
  "कमला देवी",
  "विक्रम सिंह",
  "लता देवी",
  "सुरेंद्र यादव",
  "पवन शर्मा",
  "मीरा देवी",
  "अनिल शर्मा",
  "सीमा देवी",
  "रमेश शर्मा",
  "नीता देवी",
  "दिनेश कुमार",
  "सरिता देवी",
  "जगदीश पासवान",
  "कविता देवी",
  "संजय शर्मा",
  "मंजू देवी",
  "राकेश शर्मा",
  "पिंकी देवी",
  "विनोद शर्मा",
  "सुधा देवी",
  "अजय शर्मा",
  "बबिता देवी",
  "मनोज शर्मा",
  "अंजू देवी",
  "संतोष कुमार",
  "नेहा देवी",
  "प्रशांत शर्मा",
  "रिचा देवी",
  "आदित्य शर्मा",
  "अनुष्का देवी",
  "राहुल शर्मा",
  "दीपा देवी",
  "किरण शर्मा",
  "फातिमा देवी",
  "विजय कुमार",
  "अनीता देवी",
  "राज कुमार",
  "सुनीति देवी",
  "दर्शन शर्मा",
  "मीना देवी",
  "सचिन शर्मा",
  "रेखा देवी",
  "प्रकाश शर्मा",
  "शीला देवी",
  "तिरुवल्लुवर",
  "पार्वती देवी",
  "महेश शर्मा",
  "गीता देवी",
  "रामू शर्मा",
  "कल्पना देवी",
  "सूरज शर्मा",
  "जया देवी",
  "पिन्नी शर्मा",
  "ऋतु शर्मा",
]

const professions = [
  "scaffolding",
  "carpenter",
  "plumber",
  "electrician",
  "mason",
  "painter",
  "cleaner",
  "driver",
  "cook",
  "gardener",
  "welder",
  "mechanic",
]

const professionLabels: Record<string, { hi: string; en: string }> = {
  scaffolding: { hi: "मचान कार्य", en: "Scaffolding" },
  carpenter: { hi: "बढ़ई", en: "Carpenter" },
  plumber: { hi: "प्लंबर", en: "Plumber" },
  electrician: { hi: "इलेक्ट्रीशियन", en: "Electrician" },
  mason: { hi: "राजमिस्त्री", en: "Mason" },
  painter: { hi: "पेंटर", en: "Painter" },
  cleaner: { hi: "सफाई कार्य", en: "Cleaner" },
  driver: { hi: "ड्राइवर", en: "Driver" },
  cook: { hi: "रसोइया", en: "Cook" },
  gardener: { hi: "माली", en: "Gardener" },
  welder: { hi: "वेल्डर", en: "Welder" },
  mechanic: { hi: "मैकेनिक", en: "Mechanic" },
}

const cities = [
  { city: "Delhi", state: "Delhi", lat: 28.6139, lon: 77.209 },
  { city: "Mumbai", state: "Maharashtra", lat: 19.076, lon: 72.8777 },
  { city: "Bangalore", state: "Karnataka", lat: 12.9716, lon: 77.5946 },
  { city: "Chennai", state: "Tamil Nadu", lat: 13.0827, lon: 80.2707 },
  { city: "Kolkata", state: "West Bengal", lat: 22.5726, lon: 88.3639 },
  { city: "Hyderabad", state: "Telangana", lat: 17.385, lon: 78.4867 },
  { city: "Pune", state: "Maharashtra", lat: 18.5204, lon: 73.8567 },
  { city: "Jaipur", state: "Rajasthan", lat: 26.9124, lon: 75.7873 },
  { city: "Ahmedabad", state: "Gujarat", lat: 23.0225, lon: 72.5714 },
  { city: "Lucknow", state: "Uttar Pradesh", lat: 26.8467, lon: 80.9462 },
  { city: "Chandigarh", state: "Punjab", lat: 30.7333, lon: 76.7794 },
  { city: "Bhopal", state: "Madhya Pradesh", lat: 23.2599, lon: 77.4126 },
  { city: "Nagpur", state: "Maharashtra", lat: 21.1457, lon: 79.0822 },
  { city: "Indore", state: "Madhya Pradesh", lat: 22.7196, lon: 75.8577 },
  { city: "Surat", state: "Gujarat", lat: 21.1702, lon: 72.8311 },
  { city: "Kanpur", state: "Uttar Pradesh", lat: 26.4499, lon: 80.3319 },
  { city: "Patna", state: "Bihar", lat: 25.5941, lon: 85.1376 },
  { city: "Coimbatore", state: "Tamil Nadu", lat: 11.0168, lon: 76.9558 },
  { city: "Kochi", state: "Kerala", lat: 9.9312, lon: 76.2673 },
  { city: "Varanasi", state: "Uttar Pradesh", lat: 25.3176, lon: 82.9739 },
]

const jobTitles: Record<string, string[]> = {
  scaffolding: [
    "मचान कार्य के लिए मजदूर चाहिए",
    "बिल्डिंग मचान लगाने के लिए कामर",
    "फैक्ट्री में मचान कार्य",
    "स्काईस्क्रेपर प्रोजेक्ट के लिए मचान",
  ],
  carpenter: [
    "फर्नीचर बनाने के लिए बढ़ई चाहिए",
    "लकड़ी का काम करने वाला",
    "कुकिंग फ्रेम का कार्य",
    "प्लाईवुड और लकड़ी का काम",
  ],
  plumber: [
    "बाथरूम पाइप लगाने के लिए प्लंबर",
    "नल की मरम्मत के लिए",
    "ड्रेनेज सिस्टम का कार्य",
    "वाटर पाइप इंस्टॉलेशन",
  ],
  electrician: [
    "बिजली का कार्य करने वाला",
    "वायरिंग के लिए इलेक्ट्रीशियन",
    "इनवर्टर और बैटरी सेटअप",
    "पावर पॉइंट इंस्टॉलेशन",
  ],
  mason: [
    "ईंट गारा का काम",
    "दीवार बनाने के लिए मिस्त्री",
    "फ्लोरिंग और टाइलिंग",
    "कंक्रीट कार्य",
  ],
  painter: [
    "घर में पेंट का काम",
    "बाहरी दीवार पेंटिंग",
    "ऑयल और एमलेशन पेंटिंग",
    "पेंट और पॉलिश का काम",
  ],
  cleaner: [
    "घर की सफाई",
    "ऑफिस सफाई कार्य",
    "इंडस्ट्रियल क्लीनिंग",
    "डीप क्लीनिंग सर्विस",
  ],
  driver: [
    "ड्राइवर की जरूरत",
    "पर्सनल ड्राइवर",
    "डिलीवरी ड्राइवर",
    "ट्रक ड्राइवर",
  ],
  cook: [
    "घरेलू रसोइया",
    "ऑफिस कैंटीन कुक",
    "होटल में कुक",
    "पार्टी के लिए कुक",
  ],
  gardener: [
    "बगीचे की देखभाल",
    "लॉन मोइंग",
    "पौधों की देखभाल",
    "गार्डन मेंटेनेंस",
  ],
  welder: [
    "वेल्डिंग का काम",
    "आयरन गेट बनाने वाला",
    "स्ट्रक्चरल वेल्डिंग",
    "पाइप वेल्डिंग",
  ],
  mechanic: ["कार मैकेनिक", "बाइक मैकेनिक", "ट्रक मैकेनिक", "इंजन मरम्मत"],
}

const jobDescriptions: Record<string, string[]> = {
  scaffolding: [
    "बिल्डिंग कंस्ट्रक्शन के लिए अनुभवी मचान कारर की जरूरत है।",
    "फैक्ट्री में मचान लगाने का काम है। 6 महीने का कॉन्ट्रैक्ट।",
    "नेव बिल्डिंग प्रोजेक्ट के लिए 10 मजदूर चाहिए।",
  ],
  carpenter: [
    "आधुनिक फर्नीचर बनाने के लिए अनुभवी बढ़ई चाहिए।",
    "कुट्टो में लकड़ी का काम है। कोटिंग के साथ।",
    "बैठक कक्ष के लिए टेबल और कुर्सियां बनानी हैं।",
  ],
  plumber: [
    "बाथरूम रेनोवेशन के लिए प्लंबर चाहिए।",
    "नए बिल्डिंग में पूरी पाइपिंग सिस्टम लगानी है।",
    "किचन और बाथरूम की पाइपलाइन का काम।",
  ],
  electrician: [
    "ऑफिस की पूरी वायरिंग चाहिए।",
    "घर में नई इलेक्ट्रिकल सेटअप के लिए।",
    "इनवर्टर और सोलर पैनल इंस्टॉल करने हैं।",
  ],
  mason: [
    "नई बिल्डिंग में ईंट और कंक्रीट काम।",
    "गारेज बनाना है। मटेरियल मुहैया करवाएंगे।",
    "फाउंडेशन और दीवार का काम।",
  ],
  painter: [
    "2BHK फ्लैट की पूरी पेंटिंग चाहिए।",
    "बाहरी दीवारों की पेंटिंग और रिपेयर।",
    "ऑयल पेंटिंग के लिए अनुभवी पेंटर।",
  ],
  cleaner: [
    "रोजाना घर की सफाई चाहिए। सुबह 2 घंटे।",
    "ऑफिस की वीकली डीप क्लीनिंग।",
    "इंडस्ट्रियल यूनिट की सफाई।",
  ],
  driver: [
    "पर्सनल ड्राइवर चाहिए। पारिवारिक उपयोग।",
    "डिलीवरी वैन चलाने के लिए ड्राइवर।",
    "ट्रक ड्राइवर - लॉन्ग रूट।",
  ],
  cook: [
    "परिवार के लिए घरेलू रसोइया। दो वक्त खाना।",
    "ऑफिस कैंटीन में शेफ चाहिए।",
    "स्पेशल इवेंट के लिए कुक।",
  ],
  gardener: [
    "बगीचे की रोजाना देखभाल।",
    "लॉन कटिंग और पौधों की देखभाल।",
    "फूलों के बगीचे का मेंटेनेंस।",
  ],
  welder: [
    "गेट और रेलिंग बनाने के लिए वेल्डर।",
    "फैब्रिकेशन शॉप में वेल्डिंग काम।",
    "स्टील स्ट्रक्चर का काम।",
  ],
  mechanic: [
    "कार की मरम्मत के लिए मैकेनिक।",
    "वर्कशॉप में फुल टाइम मैकेनिक चाहिए।",
    "बाइक सर्विसिंग और रिपेयर।",
  ],
}

const budgets = [
  "500",
  "800",
  "1000",
  "1500",
  "2000",
  "2500",
  "3000",
  "5000",
  "8000",
  "10000",
]
const durations = [
  "1 दिन",
  "2 दिन",
  "3 दिन",
  "1 सप्ताह",
  "2 सप्ताह",
  "1 महीना",
  "रोज़ाना",
]
const budgetTypes = ["fixed", "hourly", "negotiable"]

function randomItem<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)]
}

function randomNumber(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min
}

function uuid() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, function (c) {
    const r = (Math.random() * 16) | 0
    const v = c === "x" ? r : (r & 0x3) | 0x8
    return v.toString(16)
  })
}

async function seed() {
  console.log("🌱 Starting database seed...")

  const client = await pool.connect()

  try {
    const workers: {
      id: string
      name: string
      profession: string
      city: string
    }[] = []
    const hirers: {
      id: string
      name: string
      companyName: string
      city: string
    }[] = []

    console.log("👷 Creating 60 workers...")
    for (let i = 0; i < 60; i++) {
      const profession = randomItem(professions)
      const location = randomItem(cities)
      const workerId = uuid()
      const phone = `+91${randomNumber(6000000000, 9999999999)}`

      await client.query(
        `
        INSERT INTO users (id, clerk_user_id, email, name, phone, role, latitude, longitude, city, state, location_enabled, profession, hourly_rate, experience, bio, is_onboarded, language, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, NOW(), NOW())
      `,
        [
          workerId,
          `worker_${Date.now()}_${i}`,
          `worker${i}@example.com`,
          indianNames[i % indianNames.length],
          phone,
          "worker",
          (location.lat + (Math.random() - 0.5) * 0.1).toString(),
          (location.lon + (Math.random() - 0.5) * 0.1).toString(),
          location.city,
          location.state,
          true,
          profession,
          randomItem(budgets),
          randomNumber(1, 15),
          `${professionLabels[profession].hi} में ${randomNumber(2, 15)} साल का अनुभव।`,
          true,
          "hi",
        ]
      )

      workers.push({
        id: workerId,
        name: indianNames[i % indianNames.length],
        profession,
        city: location.city,
      })
    }

    console.log("🏢 Creating 15 hirers...")
    const companyNames = [
      "शिवम कंस्ट्रक्शन",
      "रामा बिल्डर्स",
      "सत्यम एंटरप्राइज़",
      "विकास रियल्टी",
      "आदित्य ग्रुप",
      "प्रभु कंस्ट्रक्शन",
      "महाराणा बिल्डर्स",
      "सुबोध इंडस्ट्रीज़",
      "हरि एंटरप्राइज़",
      "गणेश प्रॉपर्टीज़",
      "राधिका बिल्डर्स",
      "विष्णु कंस्ट्रक्शन",
      "श्याम एसोसिएट्स",
      "राजकुमार ग्रुप",
      "साईं कंस्ट्रक्शन",
    ]

    for (let i = 0; i < 15; i++) {
      const location = randomItem(cities)
      const hirerId = uuid()

      await client.query(
        `
        INSERT INTO users (id, clerk_user_id, email, name, phone, role, latitude, longitude, city, state, location_enabled, company_name, address, is_onboarded, language, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, NOW(), NOW())
      `,
        [
          hirerId,
          `hirer_${Date.now()}_${i}`,
          `hirer${i}@example.com`,
          indianNames[i + 40],
          `+91${randomNumber(6000000000, 9999999999)}`,
          "hirer",
          location.lat.toString(),
          location.lon.toString(),
          location.city,
          location.state,
          true,
          companyNames[i],
          `${randomNumber(1, 500)}, ${location.city}, ${location.state}`,
          true,
          "hi",
        ]
      )

      hirers.push({
        id: hirerId,
        name: indianNames[i + 40],
        companyName: companyNames[i],
        city: location.city,
      })
    }

    console.log("📋 Creating 80 jobs...")
    const jobIds: string[] = []
    for (let i = 0; i < 80; i++) {
      const profession = randomItem(professions)
      const location = randomItem(cities)
      const hirer = randomItem(hirers)
      const status = randomItem(["open", "open", "open", "in_progress"])
      const jobId = uuid()
      jobIds.push(jobId)

      await client.query(
        `
        INSERT INTO jobs (id, hirer_id, title, description, profession, latitude, longitude, city, state, budget, budget_type, duration, workers_needed, status, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, NOW(), NOW())
      `,
        [
          jobId,
          hirer.id,
          randomItem(jobTitles[profession]),
          randomItem(jobDescriptions[profession]),
          profession,
          (location.lat + (Math.random() - 0.5) * 0.1).toString(),
          (location.lon + (Math.random() - 0.5) * 0.1).toString(),
          location.city,
          location.state,
          randomItem(budgets),
          randomItem(budgetTypes),
          randomItem(durations),
          randomNumber(1, 5),
          status,
        ]
      )
    }

    console.log("📝 Creating 120 applications...")
    for (let i = 0; i < 120; i++) {
      const worker = randomItem(workers)
      const jobId = randomItem(jobIds)
      const status = randomItem([
        "pending",
        "pending",
        "pending",
        "accepted",
        "rejected",
      ])

      await client.query(
        `
        INSERT INTO applications (id, job_id, worker_id, status, proposed_rate, message, created_at, updated_at)
        VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
      `,
        [
          uuid(),
          jobId,
          worker.id,
          status,
          randomItem(budgets),
          `नमस्ते, मैं इस काम के लिए उपलब्ध हूं। ${randomNumber(2, 15)} साल का अनुभव है।`,
        ]
      )
    }

    console.log("✅ Seed completed successfully!")
    console.log(`   - 60 workers`)
    console.log(`   - 15 hirers`)
    console.log(`   - 80 jobs`)
    console.log(`   - 120 applications`)
  } catch (error) {
    console.error("❌ Seed failed:", error)
  } finally {
    client.release()
    await pool.end()
  }
}

seed()
