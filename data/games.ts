import type { Game } from "@/types/game";

export const games: Game[] = [
  {
    slug: "werewolf",
    name: "Werewolf",
    description: "เกมแห่งการหลอกลวงและตรรกะ — หาตัว Werewolf ที่ซ่อนอยู่ในหมู่บ้านก่อนที่จะสายเกินไป",
    image: "/games/werewolf.jpg",
    difficulty: "medium",
    playerCount: { min: 7, max: 20 },
    duration: 30,
    tags: ["ทีม", "พูดคุย", "กลุ่มใหญ่"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "เลือก Moderator 1 คน — คนนี้จะไม่เล่น แต่ทำหน้าที่ควบคุมเกม",
          note: "Moderator ควรเป็นคนที่เคยเล่นเกมนี้มาก่อน",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่บทบาทให้ผู้เล่นทุกคน — ห้ามให้คนอื่นเห็น",
          note: "ปรับจำนวน Werewolf ตามขนาดกลุ่ม",
          warning: "",
          subSteps: [
            { text: "ผู้เล่น 7-9 คน: Werewolf 2 ตัว", note: "", warning: "" },
            { text: "ผู้เล่น 10-15 คน: Werewolf 3 ตัว", note: "", warning: "" },
            { text: "ผู้เล่น 16+ คน: Werewolf 4 ตัว", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นทุกคนดูบทบาทของตัวเองแล้วซ่อนไพ่ไว้",
          note: "",
          warning: "ห้ามเปิดเผยบทบาทของตัวเองให้ใครรู้ก่อนที่เกมจะบอก",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Phase กลางคืน — Moderator บอกให้ทุกคนหลับตา",
          note: "",
          warning: "ห้ามแอบเปิดตาดูคนอื่น",
          subSteps: [
            { text: "Werewolf ลืมตา — มองหน้ากัน แล้วชี้เหยื่อที่ต้องการกำจัด", note: "Moderator จดชื่อเหยื่อ", warning: "" },
            { text: "Werewolf หลับตา", note: "", warning: "" },
            { text: "Seer ลืมตา (ถ้ามี) — ชี้ผู้เล่นคนใดก็ได้ Moderator พยักหน้า/ส่ายหัวตามความจริง", note: "", warning: "" },
          ],
        },
        {
          text: "Phase กลางวัน — Moderator ประกาศชื่อผู้เสียชีวิต ผู้เล่นคนนั้นถูกกำจัดออกจากเกม",
          note: "ผู้ถูกกำจัดไม่สามารถพูดหรือให้ข้อมูลใดๆ ได้อีก",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นที่เหลือถกเถียงและโหวตกำจัดผู้ต้องสงสัย 1 คน",
          note: "ระยะเวลาถกเถียงแนะนำ 5 นาที",
          warning: "",
          subSteps: [
            { text: "ผู้เล่นทุกคนชี้มือพร้อมกันเมื่อ Moderator นับ 3", note: "", warning: "" },
            { text: "ผู้ที่ได้โหวตสูงสุดถูกกำจัดออกจากเกม", note: "กรณีเสมอ ให้โหวตใหม่รอบ 2", warning: "" },
          ],
        },
        {
          text: "เกมดำเนินต่อไปจนกว่าฝ่ายใดฝ่ายหนึ่งชนะ",
          note: "ชาวบ้านชนะเมื่อกำจัด Werewolf ทั้งหมด / Werewolf ชนะเมื่อจำนวนเท่ากับหรือมากกว่าชาวบ้าน",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "uno",
    name: "UNO",
    description: "เกมไพ่สำหรับทุกวัย — ทิ้งไพ่ให้หมดมือก่อนเพื่อนและอย่าลืมร้อง UNO!",
    image: "/games/uno.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 10 },
    duration: 20,
    tags: ["ครอบครัว", "ไพ่", "ทุกวัย"],
    minAge: 7,
    sections: {
      setup: [
        {
          text: "สับไพ่และแจกให้ผู้เล่นคนละ 7 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "วางกองไพ่คว่ำไว้กลาง พลิกไพ่บนสุด 1 ใบเป็น starter",
          note: "ถ้าไพ่บนสุดเป็น Wild ให้พลิกใหม่",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นวนทิ้งไพ่ตามสีหรือตัวเลขของไพ่กองกลาง",
          note: "",
          warning: "",
          subSteps: [
            { text: "ทิ้งไพ่สีเดียวกัน", note: "", warning: "" },
            { text: "ทิ้งไพ่ตัวเลขเดียวกัน", note: "", warning: "" },
            { text: "ทิ้งไพ่ Wild ได้เสมอ", note: "", warning: "" },
          ],
        },
        {
          text: "ถ้าไม่มีไพ่ทิ้งได้ ให้หยิบไพ่จากกองกลาง 1 ใบ",
          note: "ถ้าหยิบมาแล้วทิ้งได้ ทิ้งได้เลย",
          warning: "",
          subSteps: [],
        },
        {
          text: "เมื่อเหลือไพ่ 1 ใบ ต้องร้อง UNO! ก่อนทิ้ง",
          note: "",
          warning: "ถ้าลืมร้อง UNO ต้องหยิบไพ่เพิ่ม 2 ใบ",
          subSteps: [],
        },
        {
          text: "ผู้เล่นคนแรกที่ทิ้งไพ่หมดมือชนะรอบนั้น",
          note: "นับคะแนนจากไพ่ที่เหลืออยู่ในมือของผู้แพ้ — ชนะครบ 500 คะแนนจบเกม",
          warning: "",
          subSteps: [
            { text: "ไพ่ตัวเลข: คะแนนตามหน้าไพ่", note: "", warning: "" },
            { text: "ไพ่พิเศษ (Skip, Reverse, Draw Two): 20 คะแนน", note: "", warning: "" },
            { text: "Wild และ Wild Draw Four: 50 คะแนน", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "charades",
    name: "Charades",
    description: "ใบ้คำผ่านท่าทางเท่านั้น — ห้ามพูด ห้ามชี้ ให้ทีมทายให้ได้มากที่สุด",
    image: "/games/charades.jpg",
    difficulty: "easy",
    playerCount: { min: 4, max: 20 },
    duration: 15,
    tags: ["ทีม", "สนุกสนาน", "ไม่ต้องอุปกรณ์"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "แบ่งผู้เล่นออกเป็น 2 ทีมเท่าๆ กัน",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "เตรียมคำหรือวลีสำหรับใบ้ (เขียนในกระดาษหรือใช้แอพ)",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นรับคำลับแล้วใบ้ท่าทางให้ทีมทายภายใน 60 วินาที",
          note: "",
          warning: "ห้ามพูด ห้ามชี้ตัวอักษร ห้ามปากเงียบ",
          subSteps: [],
        },
        {
          text: "ทีมที่ทายถูกได้ 1 คะแนน สลับทีมเล่น",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ทีมที่มีคะแนนสูงสุดเมื่อครบรอบที่กำหนดชนะ",
          note: "แนะนำ 3-5 รอบต่อทีม",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "jenga",
    name: "Jenga",
    description: "ดึงไม้ออกทีละชิ้นโดยไม่ให้หอพัง — เกมทักษะและประสาทที่ทุกคนชื่นชอบ",
    image: "/games/jenga.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 8 },
    duration: 20,
    tags: ["ทักษะ", "ครอบครัว", "ทุกวัย"],
    minAge: 6,
    sections: {
      setup: [
        {
          text: "เรียงไม้ทั้ง 54 ชิ้นให้เป็นหอสูง 18 ชั้น",
          note: "แต่ละชั้นวางไม้ 3 ชิ้นตั้งฉากกับชั้นก่อน",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้สร้างหอเป็นคนเล่นก่อน",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นใช้มือข้างเดียวดึงไม้ออกจากชั้นใดก็ได้ยกเว้นชั้นบนสุด",
          note: "ใช้มือข้างหนึ่งจับหอไว้ได้ แต่ห้ามใช้สองมือพร้อมกัน",
          warning: "ห้ามดึงไม้จากชั้นบนสุด",
          subSteps: [
            { text: "สัมผัสไม้เพื่อทดสอบก่อนได้ แต่ถ้าขยับแล้วต้องวางกลับหรือดึงออก", note: "", warning: "" },
            { text: "ดึงไม้ออกมาแล้ววางบนยอดหอ", note: "วางตั้งฉากกับชั้นก่อนหน้า", warning: "" },
          ],
        },
        {
          text: "เล่นวนไปจนกว่าหอจะพัง",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นที่ทำให้หอพังแพ้เกม",
          note: "ผู้ที่เล่นก่อนผู้แพ้ถือเป็นผู้ชนะ",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "dobble",
    name: "Dobble",
    description: "จับคู่สัญลักษณ์ที่เหมือนกันให้เร็วที่สุด — เกมตาไวมือเร็วสำหรับทุกคน",
    image: "/games/dobble.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 8 },
    duration: 15,
    tags: ["ตาไว", "ครอบครัว", "รวดเร็ว"],
    minAge: 6,
    sections: {
      setup: [
        {
          text: "แจกไพ่ให้ผู้เล่นคนละ 1 ใบ คว่ำหน้าไว้",
          note: "ไพ่ที่เหลือวางตรงกลางโต๊ะเป็น 'กองกลาง'",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "พลิกไพ่กองกลางพร้อมกัน — ทุกคนหาสัญลักษณ์ที่ตรงกับไพ่ตัวเองให้เจอ",
          note: "ในไพ่ Dobble ทุกใบจะมีสัญลักษณ์ร่วมกับไพ่อื่นทุกใบเสมอ ครั้งละ 1 ตัว",
          warning: "",
          subSteps: [],
        },
        {
          text: "คนที่พบและเรียกชื่อสัญลักษณ์ก่อนได้รับไพ่กองกลาง",
          note: "ผู้ที่มีไพ่มากที่สุดเมื่อกองกลางหมดชนะ",
          warning: "เรียกชื่อสัญลักษณ์ให้ถูกต้อง — เรียกผิดต้องหยิบไพ่กองกลางใส่คืน",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "pictionary",
    name: "Pictionary",
    description: "วาดรูปให้ทีมทาย — ห้ามพูด ห้ามชี้ตัวอักษร แค่ดินสอกับจินตนาการ",
    image: "/games/pictionary.jpg",
    difficulty: "easy",
    playerCount: { min: 4, max: 16 },
    duration: 30,
    tags: ["ทีม", "วาดรูป", "สร้างสรรค์"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "แบ่งเป็น 2 ทีมขึ้นไป แต่ละทีมมีกระดานและปากกา",
          note: "ทีมละ 2-6 คนดีที่สุด",
          warning: "",
          subSteps: [],
        },
        {
          text: "เตรียมการ์ดคำ — แต่ละใบมีคำที่ต้องวาด",
          note: "ถ้าไม่มีการ์ดสำเร็จรูป เตรียมคำไว้ล่วงหน้าแล้วพับกระดาษใส่ถ้วย",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "คนวาดจับไพ่คำแล้ววาดรูปโดยไม่บอกคำให้ทีมทายภายใน 60 วินาที",
          note: "",
          warning: "ห้ามพูด ห้ามทำเสียง ห้ามชี้ ห้ามเขียนตัวอักษรหรือตัวเลข",
          subSteps: [
            { text: "ทีมทายได้ไม่จำกัดครั้ง", note: "", warning: "" },
            { text: "ถ้าทายถูกในเวลา ได้ 1 คะแนน", note: "", warning: "" },
          ],
        },
        {
          text: "หมุนเวียนคนวาดภายในทีม เล่นจนครบรอบหรือถึงคะแนนที่กำหนด",
          note: "แนะนำเป้าหมาย 10 คะแนน",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "taboo",
    name: "Taboo",
    description: "อธิบายคำโดยห้ามใช้คำต้องห้าม 5 คำ — ทีมไหนทายได้มากกว่าชนะ",
    image: "/games/taboo.jpg",
    difficulty: "easy",
    playerCount: { min: 4, max: 12 },
    duration: 25,
    tags: ["ทีม", "คำพูด", "สนุกสนาน"],
    minAge: 13,
    sections: {
      setup: [
        {
          text: "แบ่งเป็น 2 ทีม เลือกผู้เล่นคนแรกจากทีม A",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ทีมตรงข้ามส่งตัวแทน 1 คนทำหน้าที่ 'ผู้คุม' คอยดูการ์ดและจับโกง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นพลิกการ์ด — อธิบายคำหลักให้ทีมทายโดยห้ามใช้คำต้องห้าม 5 คำด้านล่าง",
          note: "ใช้ประโยค ตัวอย่าง หรือคำพ้องอื่นได้",
          warning: "ห้ามใช้ส่วนใดส่วนหนึ่งของคำต้องห้าม ห้ามทำเสียง ห้ามทำท่าทาง",
          subSteps: [
            { text: "ถ้าทีมทายถูก ได้ 1 คะแนน พลิกการ์ดใบต่อไปได้เลย", note: "", warning: "" },
            { text: "ถ้าพลิกการ์ดข้าม (-1 คะแนน) หรือผู้คุมจับได้ว่าพูดคำต้องห้าม (-1 คะแนน)", note: "", warning: "" },
          ],
        },
        {
          text: "เมื่อหมดเวลา 90 วินาที สลับทีม",
          note: "เล่น 3-5 รอบต่อทีม ทีมที่ได้คะแนนสูงสุดชนะ",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "exploding-kittens",
    name: "Exploding Kittens",
    description: "หลีกเลี่ยงไพ่ระเบิดแมวด้วยไพ่พิเศษต่างๆ — ใครอยู่รอดสุดท้ายชนะ",
    image: "/games/exploding-kittens.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 5 },
    duration: 20,
    tags: ["ไพ่", "กลยุทธ์", "ตลก"],
    minAge: 7,
    sections: {
      setup: [
        {
          text: "นำไพ่ Exploding Kitten ออก (ไว้ใช้ทีหลัง) สับไพ่ที่เหลือ แจกคนละ 7 ใบ + Defuse 1 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ใส่ไพ่ Exploding Kitten กลับเข้าสำรับ (จำนวน = ผู้เล่น - 1) สับและวางคว่ำกลาง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นเล่นไพ่จากมือได้กี่ใบก็ได้ (หรือไม่เล่นเลย) แล้วจบด้วยการจั่วไพ่ 1 ใบ",
          note: "",
          warning: "",
          subSteps: [
            { text: "จั่วได้ Exploding Kitten — ระเบิด! ต้องใช้ Defuse หรือตกรอบ", note: "", warning: "" },
            { text: "ถ้ามี Defuse ให้ใช้แล้วซ่อนไพ่ระเบิดกลับสำรับตำแหน่งใดก็ได้", note: "", warning: "" },
            { text: "ถ้าไม่มี Defuse — ตายออกจากเกม", note: "", warning: "" },
          ],
        },
        {
          text: "ไพ่พิเศษสำคัญ",
          note: "",
          warning: "",
          subSteps: [
            { text: "Skip: ข้ามเทิร์นโดยไม่ต้องจั่ว", note: "", warning: "" },
            { text: "Attack: บังคับคนถัดไปเล่น 2 เทิร์น", note: "", warning: "" },
            { text: "See The Future: แอบดูไพ่บนสุด 3 ใบ", note: "", warning: "" },
            { text: "Shuffle: สับสำรับใหม่", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นคนสุดท้ายที่ยังไม่ระเบิดชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "never-have-i-ever",
    name: "Never Have I Ever",
    description: "เปิดเผยประสบการณ์ที่ไม่เคยทำ — เกมสังสรรค์ที่ทำให้รู้จักเพื่อนลึกขึ้น",
    image: "",
    difficulty: "easy",
    playerCount: { min: 3, max: 20 },
    duration: 20,
    tags: ["สังสรรค์", "รู้จักกัน", "ไม่ต้องอุปกรณ์"],
    minAge: 13,
    sections: {
      setup: [
        {
          text: "ผู้เล่นทุกคนยื่น 5 นิ้วออกมา",
          note: "ยิ่งคนเยอะยิ่งสนุก",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นผลัดกันพูด 'Never Have I Ever...' ตามด้วยสิ่งที่ตัวเองไม่เคยทำ",
          note: "ตัวอย่าง: 'Never Have I Ever ไปต่างประเทศคนเดียว'",
          warning: "",
          subSteps: [
            { text: "ใครที่เคยทำสิ่งนั้น ต้องพับนิ้วลง 1 นิ้ว", note: "", warning: "" },
            { text: "ใครพับนิ้วหมดก่อนแพ้ (หรือต้องทำโทษตามที่ตกลง)", note: "", warning: "" },
          ],
        },
        {
          text: "เล่นจนครบรอบหรือจนมีคนพับนิ้วหมด",
          note: "สามารถกำหนดธีมคำถาม เช่น เที่ยว อาหาร ความรัก ฯลฯ ให้สนุกขึ้น",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "two-truths-and-a-lie",
    name: "Two Truths and a Lie",
    description: "บอกความจริง 2 อย่างและโกหก 1 อย่าง — ให้คนอื่นทายว่าอันไหนเป็นเรื่องโกหก",
    image: "",
    difficulty: "easy",
    playerCount: { min: 3, max: 20 },
    duration: 20,
    tags: ["รู้จักกัน", "สังสรรค์", "ไม่ต้องอุปกรณ์"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "ผู้เล่นแต่ละคนคิดข้อความ 3 ประโยค — ความจริง 2 ข้อ โกหก 1 ข้อ",
          note: "แนะนำให้คิดล่วงหน้าสัก 2-3 นาที",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นบอกประโยคทั้ง 3 โดยไม่บอกว่าอันไหนจริงหรือโกหก",
          note: "เรียงลำดับแบบไหนก็ได้",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นคนอื่นโหวตว่าอันไหนเป็นคำโกหก",
          note: "",
          warning: "",
          subSteps: [
            { text: "ผู้ทายถูกได้ 1 คะแนน", note: "", warning: "" },
            { text: "ถ้าไม่มีใครทายถูก ผู้เล่นที่บอกได้ 2 คะแนน", note: "", warning: "" },
          ],
        },
        {
          text: "หมุนเวียนจนครบทุกคน ผู้ที่มีคะแนนสูงสุดชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "codenames",
    name: "Codenames",
    description: "เจ้าหน้าที่ลับต้องให้คำใบ้ 1 คำเพื่อให้ทีมหาสายลับจากตารางคำ — เกมคำที่ต้องใช้ทั้งสมองและทีมเวิร์ค",
    image: "/games/codenames.jpg",
    difficulty: "medium",
    playerCount: { min: 4, max: 8 },
    duration: 20,
    tags: ["ทีม", "คำ", "กลยุทธ์"],
    minAge: 14,
    sections: {
      setup: [
        {
          text: "วางการ์ดคำ 25 ใบเป็นตาราง 5×5",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "แบ่งเป็น 2 ทีม แต่ละทีมเลือก Spymaster 1 คน",
          note: "Spymaster เห็น 'Key Card' ที่บอกว่าคำไหนเป็นของทีมไหน",
          warning: "",
          subSteps: [],
        },
        {
          text: "Spymaster ทั้งสองฝั่งเห็น Key Card ร่วมกัน — ทีมอื่นห้ามดู",
          note: "Key Card กำหนดว่าทีมแดงหรือทีมน้ำเงินเริ่มก่อน (ทีมที่มีสายลับมากกว่า 1 คน)",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Spymaster ให้คำใบ้ 1 คำ + ตัวเลขจำนวนการ์ดที่เกี่ยวข้อง",
          note: "คำใบ้ต้องไม่ตรงกับคำบนโต๊ะ",
          warning: "Spymaster ห้ามให้ข้อมูลอื่นนอกจากคำใบ้และตัวเลข",
          subSteps: [
            { text: "ตัวอย่าง: 'ทะเล 3' หมายถึงมี 3 การ์ดในตารางที่เกี่ยวกับทะเล", note: "", warning: "" },
          ],
        },
        {
          text: "สมาชิกทีมพูดคุยกันและชี้การ์ดที่คิดว่าใช่",
          note: "ทายได้สูงสุด (ตัวเลข + 1) ครั้งต่อเทิร์น",
          warning: "",
          subSteps: [
            { text: "ถูกต้อง: พลิกการ์ดสีทีม เล่นต่อหรือหยุดได้", note: "", warning: "" },
            { text: "ผิด: พลิกการ์ดเป็นสีที่ถูก หมดเทิร์นทันที", note: "", warning: "" },
            { text: "โดนการ์ดนักฆ่า (Assassin): แพ้ทันที!", note: "", warning: "" },
          ],
        },
        {
          text: "ทีมที่พลิกการ์ดครบก่อนชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "coup",
    name: "Coup",
    description: "โกหก หลอกลวง และกำจัดคู่แข่ง — เกม bluffing สั้นๆ ที่ดุเดือดและเต็มไปด้วยกลยุทธ์",
    image: "",
    difficulty: "medium",
    playerCount: { min: 2, max: 6 },
    duration: 15,
    tags: ["Bluffing", "กลยุทธ์", "เร็ว"],
    minAge: 13,
    sections: {
      setup: [
        {
          text: "สับไพ่ตัวละครและแจกให้ผู้เล่นคนละ 2 ใบ (วางคว่ำ)",
          note: "ตัวละคร 5 ประเภท: Duke, Assassin, Captain, Ambassador, Contessa",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจก Coin คนละ 2 เหรียญ วาง Bank ไว้กลาง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นทำ Action 1 อย่างต่อเทิร์น — อ้างได้ว่าตัวเองมีตัวละครใดก็ได้ (แม้ว่าจะไม่มีจริง)",
          note: "",
          warning: "",
          subSteps: [
            { text: "Income: รับ 1 Coin (ไม่มีใครขัดได้)", note: "", warning: "" },
            { text: "Foreign Aid: รับ 2 Coins (Duke ขัดได้)", note: "", warning: "" },
            { text: "Coup: จ่าย 7 Coins กำจัดไพ่ของคนอื่น 1 ใบ (ห้ามขัด)", note: "", warning: "" },
            { text: "Duke: รับ 3 Coins / Captain: ขโมย 2 Coins จากคนอื่น", note: "", warning: "" },
            { text: "Assassin: จ่าย 3 Coins ฆ่าไพ่ของคนอื่น (Contessa ขัดได้)", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นคนอื่น 'ท้าทาย' ได้ถ้าสงสัยว่าโกหก",
          note: "",
          warning: "",
          subSteps: [
            { text: "ถ้าโกหก: ผู้ถูกท้าทายเสียไพ่ 1 ใบ", note: "", warning: "" },
            { text: "ถ้าจริง: ผู้ท้าทายเสียไพ่ 1 ใบ", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นที่เสียไพ่ทั้ง 2 ใบตกรอบ ผู้เล่นคนสุดท้ายชนะ",
          note: "",
          warning: "ถ้ามี Coin 10 เหรียญต้อง Coup ในเทิร์นนั้นทันที",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "skull",
    name: "Skull",
    description: "เดิมพันว่าจะพลิกดอกไม้ได้โดยไม่โดนกะโหลก — เกม bluffing ที่ง่ายที่สุดแต่ลึกที่สุด",
    image: "",
    difficulty: "medium",
    playerCount: { min: 3, max: 6 },
    duration: 20,
    tags: ["Bluffing", "จิตวิทยา", "เรียบง่าย"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "ผู้เล่นแต่ละคนมีแผ่น 4 ใบ — ดอกไม้ 3 ใบ กะโหลก 1 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นทุกคนวางแผ่น 1 ใบคว่ำหน้าไว้หน้าตัวเอง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "รอบ 1 — ผลัดกันเลือก: วางแผ่นเพิ่มหรือเริ่มเดิมพัน",
          note: "",
          warning: "",
          subSteps: [
            { text: "วางแผ่นเพิ่ม: วางคว่ำซ้อนกันบนกองของตัวเอง", note: "", warning: "" },
            { text: "เริ่มเดิมพัน: ประกาศตัวเลขว่าจะพลิกดอกไม้ได้กี่ใบ", note: "", warning: "" },
          ],
        },
        {
          text: "เมื่อมีคนเริ่มเดิมพัน คนอื่นเพิ่มราคาหรือพาส",
          note: "คนสุดท้ายที่เสนอราคาสูงสุดต้องพิสูจน์",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้ชนะการเดิมพันพลิกแผ่นจากกองของตัวเองก่อน แล้วกองคนอื่น",
          note: "",
          warning: "",
          subSteps: [
            { text: "พลิกครบโดยไม่เจอกะโหลก: ชนะ 1 คะแนน (ชนะ 2 คะแนนชนะเกม)", note: "", warning: "" },
            { text: "พลิกเจอกะโหลก: เสียแผ่น 1 ใบแบบสุ่ม (เหลือ 0 ใบ = ตกรอบ)", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "sushi-go",
    name: "Sushi Go!",
    description: "เลือกไพ่ซูชิและส่งต่อให้คนถัดไป — สะสมชุดที่ให้คะแนนสูงสุดก่อนซูชิหมด",
    image: "/games/sushi-go.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 5 },
    duration: 20,
    tags: ["ไพ่", "Draft", "ครอบครัว"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "สับไพ่และแจกตามจำนวนผู้เล่น",
          note: "",
          warning: "",
          subSteps: [
            { text: "2 คน: 10 ใบ", note: "", warning: "" },
            { text: "3 คน: 9 ใบ", note: "", warning: "" },
            { text: "4 คน: 8 ใบ", note: "", warning: "" },
            { text: "5 คน: 7 ใบ", note: "", warning: "" },
          ],
        },
      ],
      gameplay: [
        {
          text: "ทุกคนเลือกไพ่ 1 ใบวางหน้าตัวเอง แล้วส่งมือไพ่ที่เหลือให้คนถัดไป",
          note: "ทำพร้อมกันทุกคน",
          warning: "",
          subSteps: [],
        },
        {
          text: "เล่นซ้ำจนไพ่หมด แล้วนับคะแนนประเภทต่างๆ",
          note: "",
          warning: "",
          subSteps: [
            { text: "Maki Roll: ผู้ที่สะสมมากที่สุด 6 คะแนน รองลงมา 3 คะแนน", note: "", warning: "" },
            { text: "Tempura: ทุกคู่ 5 คะแนน", note: "", warning: "" },
            { text: "Sashimi: ทุกชุด 3 ใบ 10 คะแนน", note: "", warning: "" },
            { text: "Dumpling: 1, 3, 6, 10, 15 คะแนนตามจำนวน 1-5 ใบ", note: "", warning: "" },
            { text: "Pudding: นับตอนท้ายเกม — มากสุด +6 น้อยสุด -6", note: "", warning: "" },
          ],
        },
        {
          text: "เล่น 3 รอบ ผู้ที่รวมคะแนนสูงสุดชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "secret-hitler",
    name: "Secret Hitler",
    description: "เกมสังคมการเมืองสุดเข้มข้น — Liberal ต้องหยุด Fascist ไม่ให้ Hitler ขึ้นมามีอำนาจ",
    image: "/games/secret-hitler.png",
    difficulty: "hard",
    playerCount: { min: 5, max: 10 },
    duration: 45,
    tags: ["Social Deduction", "การเมือง", "กลุ่มใหญ่"],
    minAge: 17,
    sections: {
      setup: [
        {
          text: "แจกการ์ดบทบาทลับให้ทุกคน: Liberal, Fascist, หรือ Hitler (ตามสัดส่วนผู้เล่น)",
          note: "",
          warning: "ห้ามเปิดเผยบทบาทของตัวเอง",
          subSteps: [
            { text: "5-6 คน: Fascist 1, Hitler 1, Liberal ที่เหลือ", note: "", warning: "" },
            { text: "7-8 คน: Fascist 2, Hitler 1, Liberal ที่เหลือ", note: "", warning: "" },
            { text: "9-10 คน: Fascist 3, Hitler 1, Liberal ที่เหลือ", note: "", warning: "" },
          ],
        },
        {
          text: "Fascists หลับตา — Hitler ยกมือ แต่ยังหลับตา — Fascists ลืมตาเพื่อดูว่าใครคือ Hitler",
          note: "ใน 5-6 คน Hitler ก็เห็น Fascist ได้",
          warning: "",
          subSteps: [],
        },
        {
          text: "วาง Policy ใน Draw Pile: Liberal 6 ใบ Fascist 11 ใบ สลับสับ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "เลือก President วนตามลำดับ President เลือก Chancellor (ต้องผ่านการโหวตเสียงข้างมาก)",
          note: "",
          warning: "",
          subSteps: [
            { text: "ถ้าโหวตผ่าน: รัฐบาลเริ่มทำงาน", note: "", warning: "" },
            { text: "ถ้าโหวตไม่ผ่าน 3 ครั้งติด: นโยบายบนสุดถูกบังคับประกาศใช้", note: "", warning: "" },
          ],
        },
        {
          text: "President จั่ว Policy 3 ใบ ทิ้ง 1 ใบ ส่งที่เหลือให้ Chancellor",
          note: "",
          warning: "",
          subSteps: [
            { text: "Chancellor ทิ้ง 1 ใบ ประกาศใช้ Policy ที่เหลือ", note: "", warning: "" },
          ],
        },
        {
          text: "Liberal ชนะ: ประกาศ Liberal Policy ครบ 5 ใบ หรือ ลอบสังหาร Hitler สำเร็จ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Fascist ชนะ: ประกาศ Fascist Policy ครบ 6 ใบ หรือ Hitler ได้เป็น Chancellor หลัง Fascist Policy 3 ใบขึ้นไป",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "the-resistance",
    name: "The Resistance",
    description: "สายลับหรือนักต้านทาน? สร้างทีม Mission ให้สำเร็จโดยไม่ให้สายลับก่อวินาศกรรม",
    image: "",
    difficulty: "hard",
    playerCount: { min: 5, max: 10 },
    duration: 30,
    tags: ["Social Deduction", "ทีม", "กลุ่มใหญ่"],
    minAge: 13,
    sections: {
      setup: [
        {
          text: "แจกการ์ดบทบาทลับ: Resistance (ฝ่ายดี) หรือ Spy (ฝ่ายร้าย)",
          note: "",
          warning: "",
          subSteps: [
            { text: "5 คน: Spy 2 คน", note: "", warning: "" },
            { text: "6 คน: Spy 2 คน", note: "", warning: "" },
            { text: "7-8 คน: Spy 3 คน", note: "", warning: "" },
            { text: "9-10 คน: Spy 4 คน", note: "", warning: "" },
          ],
        },
        {
          text: "Spy ทั้งหมดหลับตา แล้วลืมตาพร้อมกันเพื่อรู้จักกัน",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Leader เสนอชื่อผู้เล่นสำหรับ Mission (จำนวนตามตาราง) ทุกคนโหวตเห็นด้วย/ไม่เห็นด้วย",
          note: "ถ้าโหวตไม่ผ่าน 5 ครั้งติด: Spy ชนะทันที",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นใน Mission ส่งการ์ด Success หรือ Fail (Spy เท่านั้นส่ง Fail ได้)",
          note: "ผสมและเปิดพร้อมกัน",
          warning: "",
          subSteps: [
            { text: "ถ้ามี Fail ≥ 1 (ใน Mission 4 บางตาราง ≥ 2): Mission ล้มเหลว", note: "", warning: "" },
            { text: "ถ้าไม่มี Fail: Mission สำเร็จ", note: "", warning: "" },
          ],
        },
        {
          text: "Resistance ชนะ Mission 3 ครั้ง / Spy ชนะ Mission ล้มเหลว 3 ครั้ง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  // ── Board Games ──────────────────────────────────────────
  {
    slug: "dixit",
    name: "Dixit",
    description: "เล่าเรื่องจากภาพในไพ่ให้คนอื่นทาย — เกมจินตนาการที่ไม่ชัดเจนเกินไปแต่ก็ไม่คลุมเครือเกินไป",
    image: "/games/dixit.jpg",
    difficulty: "easy",
    playerCount: { min: 3, max: 6 },
    duration: 30,
    tags: ["จินตนาการ", "ครอบครัว", "ศิลปะ"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "แจกไพ่ให้ผู้เล่นคนละ 6 ใบ แต่ละคนได้รับโทเค็นโหวต",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "วางกระดานคะแนนกลางโต๊ะ แต่ละคนเลือกสีตัวหมาก",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Storyteller เลือกไพ่จากมือ 1 ใบ แล้วบอก 'คำบอกใบ้' (คำ วลี เสียง หรือท่าทาง) โดยไม่เปิดไพ่",
          note: "คำบอกใบ้ต้องไม่ชัดเจนเกินไปจนทุกคนเดาถูก และไม่คลุมเครือเกินไปจนไม่มีใครเดาถูกเลย",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นอื่นเลือกไพ่จากมือ 1 ใบที่ตรงกับคำบอกใบ้มากที่สุด วางคว่ำ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "สับไพ่ทั้งหมดและเปิดพร้อมกัน ทุกคนโหวตว่าไพ่ไหนเป็นของ Storyteller",
          note: "Storyteller ห้ามโหวต",
          warning: "",
          subSteps: [
            { text: "ถ้าทุกคนหรือไม่มีใครทายถูก: Storyteller ไม่ได้คะแนน ทุกคนอื่นได้ 2 คะแนน", note: "", warning: "" },
            { text: "ถ้าบางคนทายถูก: Storyteller และผู้ทายถูกได้ 3 คะแนน", note: "", warning: "" },
            { text: "ทุกคนที่มีคนอื่นโหวตไพ่ตัวเองได้ 1 คะแนนต่อโหวต", note: "", warning: "" },
          ],
        },
        {
          text: "หมุนเวียน Storyteller ไปทุกคน ผู้เล่นที่ถึง 30 คะแนนก่อนชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "catan",
    name: "Catan",
    description: "สร้างถนน เมือง และนิคมบนเกาะ Catan — แลกเปลี่ยนทรัพยากรและขยายอาณาจักรให้ถึง 10 คะแนนก่อน",
    image: "/games/catan.jpg",
    difficulty: "medium",
    playerCount: { min: 3, max: 4 },
    duration: 90,
    tags: ["บอร์ดเกม", "กลยุทธ์", "การค้า"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "จัดแผ่น Hexagon สุ่มเป็นแผนที่เกาะ วางตัวเลขบนแต่ละที่ดิน",
          note: "มีที่ดิน 5 ประเภท: ป่า ทุ่งหญ้า ภูเขา ทุ่งนา และดินเหนียว",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นแต่ละคนวาง 2 นิคมและ 2 ถนนเริ่มต้นบนจุดตัดของ Hexagon",
          note: "นิคมต้องห่างจากนิคมอื่นอย่างน้อย 2 ถนน",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ทอยลูกเต๋า 2 ลูก ผู้เล่นทุกคนที่มีนิคมอยู่บน Hex ที่ตรงกับตัวเลขรับทรัพยากร",
          note: "",
          warning: "ถ้าทอยได้ 7: Robber เคลื่อนที่ ผู้ที่ถือไพ่เกิน 7 ใบต้องทิ้งครึ่งหนึ่ง",
          subSteps: [],
        },
        {
          text: "แลกเปลี่ยนทรัพยากรกับผู้เล่นอื่นหรือ Bank แล้วสร้างสิ่งต่างๆ",
          note: "",
          warning: "",
          subSteps: [
            { text: "ถนน: ไม้ 1 + ดินเหนียว 1", note: "", warning: "" },
            { text: "นิคม: ไม้ 1 + ดินเหนียว 1 + ขนสัตว์ 1 + ข้าว 1 = 1 คะแนน", note: "", warning: "" },
            { text: "เมือง: แร่ 3 + ข้าว 2 = 2 คะแนน (แทนที่นิคม)", note: "", warning: "" },
            { text: "Development Card: แร่ 1 + ขนสัตว์ 1 + ข้าว 1", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นคนแรกที่ถึง 10 Victory Points ชนะทันที",
          note: "คะแนนพิเศษจาก Longest Road (2 คะแนน) และ Largest Army (2 คะแนน)",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "clue",
    name: "Clue (Cluedo)",
    description: "สืบสวนว่าใครฆ่า ด้วยอาวุธอะไร ที่ห้องไหน — เกมนิรนัยคลาสสิกที่ต้องจดบันทึกให้แม่น",
    image: "/games/clue.jpg",
    difficulty: "medium",
    playerCount: { min: 3, max: 6 },
    duration: 60,
    tags: ["บอร์ดเกม", "สืบสวน", "ครอบครัว"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "สุ่มหยิบไพ่ผู้ต้องสงสัย 1 ใบ อาวุธ 1 ใบ ห้อง 1 ใบ ใส่ซองลับ — นี่คือคำตอบ",
          note: "ห้ามให้ใครเห็น",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่ที่เหลือทั้งหมดให้ผู้เล่นแต่ละคนอย่างเท่าเทียม",
          note: "บันทึกไพ่ในมือตัวเองลงในสมุดสืบสวน",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ทอยลูกเต๋าและเดินตัวหมากไปยังห้องต่างๆ ในคฤหาสน์",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "เมื่ออยู่ในห้อง ตั้ง 'Suggestion' — ระบุผู้ต้องสงสัย อาวุธ และห้องที่อยู่",
          note: "ผู้เล่นถัดไปต้องแสดงไพ่ที่ตรงกัน 1 ใบ (ถ้ามี) ให้เห็นเฉพาะผู้ถาม",
          warning: "",
          subSteps: [],
        },
        {
          text: "เมื่อมั่นใจแล้ว ประกาศ 'Accusation' — ระบุผู้ต้องสงสัย อาวุธ และห้อง แล้วเปิดซองลับ",
          note: "",
          warning: "ถ้า Accusation ผิด ผู้เล่นนั้นตกรอบ แต่ยังต้องช่วยตอบ Suggestion ของคนอื่น",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "king-of-tokyo",
    name: "King of Tokyo",
    description: "เป็นมอนสเตอร์ยึดกรุงโตเกียวและสร้างความหายนะ — ทอยลูกเต๋าโจมตี สะสมพลัง และอยู่รอดเป็นคนสุดท้าย",
    image: "/games/king-of-tokyo.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 6 },
    duration: 30,
    tags: ["บอร์ดเกม", "ลูกเต๋า", "สนุกสนาน"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "แต่ละคนเลือกมอนสเตอร์ รับแผ่นคะแนน (ตั้งต้น 10 HP, 0 Star)",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "วางบอร์ดกรุงโตเกียวกลางโต๊ะ เปิด Power Card 3 ใบหงาย",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ทอยลูกเต๋า 6 ลูก ได้ทอยซ้ำสูงสุด 2 ครั้ง (เลือกเก็บลูกใดก็ได้)",
          note: "",
          warning: "",
          subSteps: [
            { text: "Energy: รับ Energy Token 1 อัน ใช้ซื้อ Power Card", note: "", warning: "" },
            { text: "Heart: รักษา HP 1 (ไม่ได้ถ้าอยู่ใน Tokyo)", note: "", warning: "" },
            { text: "Star: รับ 1 Victory Point", note: "", warning: "" },
            { text: "Claw: โจมตีผู้เล่นอื่น — อยู่นอก Tokyo โจมตีคนใน / อยู่ใน Tokyo โจมตีทุกคนนอก", note: "", warning: "" },
            { text: "1, 2, 3: ออกเลขเดียวกัน 3 ลูกขึ้นไป รับคะแนนตามเลข + 1 ต่อลูกที่เกิน", note: "", warning: "" },
          ],
        },
        {
          text: "มอนสเตอร์ใน Tokyo ไม่สามารถรักษา HP ได้ แต่รับ 1 Star ต่อเทิร์นที่ยังอยู่ใน Tokyo",
          note: "เมื่อถูกโจมตีสามารถยอมออกจาก Tokyo ได้ ผู้โจมตีเข้ามาแทน",
          warning: "",
          subSteps: [],
        },
        {
          text: "ชนะเมื่อถึง 20 Victory Points หรือเป็นมอนสเตอร์คนสุดท้ายที่ยังมีชีวิตอยู่",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "7-wonders",
    name: "7 Wonders",
    description: "สร้างอารยธรรมโบราณผ่าน 3 ยุค — Draft ไพ่ทรัพยากร วิทยาศาสตร์ การทหาร เพื่อสะสมคะแนนสูงสุด",
    image: "/games/7-wonders.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 7 },
    duration: 30,
    tags: ["บอร์ดเกม", "Draft", "กลยุทธ์"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "แจก Wonder Board ให้ผู้เล่นแต่ละคน แจกเหรียญ 3 เหรียญต่อคน",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่ Age I ให้คนละ 7 ใบ",
          note: "จำนวนไพ่ขึ้นอยู่กับจำนวนผู้เล่น",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ทุกคนเลือกไพ่ 1 ใบพร้อมกัน แล้วส่งมือไพ่ที่เหลือตามทิศที่กำหนด",
          note: "Age I และ III ส่งซ้าย / Age II ส่งขวา",
          warning: "",
          subSteps: [
            { text: "สร้างการ์ด: จ่ายทรัพยากรและวางหน้าตัวเอง", note: "", warning: "" },
            { text: "สร้าง Wonder Stage: จ่ายทรัพยากรและวางไพ่คว่ำใต้ Wonder Board", note: "", warning: "" },
            { text: "ทิ้งไพ่: รับ 3 เหรียญ", note: "", warning: "" },
          ],
        },
        {
          text: "เมื่อไพ่เหลือ 2 ใบ เทิร์นนั้นจบ ใบสุดท้ายทิ้งโดยไม่ได้เหรียญ",
          note: "เล่น 3 ยุค แต่ละยุคจบด้วยการรบกับเพื่อนบ้านสองข้าง",
          warning: "",
          subSteps: [],
        },
        {
          text: "หลัง Age III นับคะแนนทุกประเภท ผู้ที่ได้คะแนนสูงสุดชนะ",
          note: "คะแนนจาก: เหรียญ, การรบ, Wonder, ไพ่สีน้ำเงิน, วิทยาศาสตร์, การค้า, กิลด์",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "azul",
    name: "Azul",
    description: "เลือกกระเบื้องจากโรงงานมาตกแต่งพระราชวัง — วางให้เป็นแถวสมบูรณ์และหลีกเลี่ยงของเสีย",
    image: "/games/azul.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 4 },
    duration: 45,
    tags: ["บอร์ดเกม", "Abstract", "กลยุทธ์"],
    minAge: 8,
    sections: {
      setup: [
        {
          text: "วาง Factory Displays กลางโต๊ะตามจำนวนผู้เล่น",
          note: "2 คน: 5 Factory / 3 คน: 7 Factory / 4 คน: 9 Factory",
          warning: "",
          subSteps: [],
        },
        {
          text: "สุ่มวาง Tile 4 ใบในแต่ละ Factory Display",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผลัดกันหยิบ Tile ทั้งหมดของสีที่เลือกจาก Factory Display หรือจากกลางโต๊ะ",
          note: "Tile ที่ไม่ถูกเลือกจาก Factory Display ถูกย้ายไปกลางโต๊ะ",
          warning: "",
          subSteps: [],
        },
        {
          text: "วาง Tile ในแถว Pattern Lines บนกระดานส่วนตัว",
          note: "แถวเดียวกันวางสีเดียวเท่านั้น Tile ส่วนเกินตกลงใน Floor Line",
          warning: "Tile ใน Floor Line หักคะแนน -1 ถึง -3 ต่อใบ",
          subSteps: [],
        },
        {
          text: "เมื่อ Factory และกลางโต๊ะหมด: ย้าย Tile ที่แถวเต็มไปยังผนัง นับคะแนน เติม Factory ใหม่",
          note: "",
          warning: "",
          subSteps: [
            { text: "ถ้าผู้เล่นใดมีแถวแนวนอนบนผนังครบ 1 แถว เกมจบทันที", note: "", warning: "" },
            { text: "คะแนนพิเศษ: ครบแถว +2 / ครบคอลัมน์ +7 / ครบสี +10", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "love-letter",
    name: "Love Letter",
    description: "ส่งจดหมายรักให้ถึงเจ้าหญิงผ่านข้าราชสำนัก — เกมไพ่ 16 ใบที่เล็กแต่เต็มไปด้วยกลยุทธ์",
    image: "/games/love-letter.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 6 },
    duration: 20,
    tags: ["ไพ่", "กลยุทธ์", "เร็ว"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "สับไพ่ 16 ใบ วางคว่ำ 1 ใบออก (ไม่รู้ว่าเป็นไพ่อะไร) แจกให้ผู้เล่นคนละ 1 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นจั่วไพ่ 1 ใบแล้วเลือกเล่น 1 ใบจากมือ 2 ใบ",
          note: "",
          warning: "",
          subSteps: [
            { text: "Guard (1): เดาไพ่ในมือผู้เล่นอื่น ถ้าถูกผู้นั้นตกรอบ", note: "", warning: "" },
            { text: "Priest (2): แอบดูไพ่ในมือผู้เล่นอื่น", note: "", warning: "" },
            { text: "Baron (3): เปรียบไพ่กับผู้เล่นอื่น ไพ่ต่ำกว่าตกรอบ", note: "", warning: "" },
            { text: "Handmaid (4): ป้องกันตัวเองจากการ์ดอื่นจนถึงเทิร์นถัดไป", note: "", warning: "" },
            { text: "Prince (5): บังคับผู้เล่น (รวมตัวเอง) ทิ้งไพ่และจั่วใหม่", note: "", warning: "" },
            { text: "King (6): สลับไพ่กับผู้เล่นอื่น", note: "", warning: "" },
            { text: "Countess (7): ต้องทิ้งถ้ามือมี King หรือ Prince", note: "", warning: "" },
            { text: "Princess (8): ถ้าต้องทิ้งหรือเล่น — ตกรอบทันที", note: "", warning: "" },
          ],
        },
        {
          text: "รอบจบเมื่อไพ่หมดกอง หรือเหลือผู้เล่นคนเดียว — ผู้ที่ถือไพ่สูงสุดชนะรอบ",
          note: "ชนะ Token ตามจำนวนที่กำหนดเพื่อชนะเกม (2 คน = 7 Token, 3 คน = 5, 4-6 คน = 4)",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "bang",
    name: "Bang!",
    description: "Sheriff ต้องกำจัด Outlaw และ Renegade ก่อนถูกกำจัด — เกมไพ่ Wild West ที่บทบาทลับทำให้ไม่รู้ใจใคร",
    image: "/games/bang.jpg",
    difficulty: "medium",
    playerCount: { min: 4, max: 7 },
    duration: 40,
    tags: ["ไพ่", "Bluffing", "บทบาท"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "แจกไพ่บทบาทลับ: Sheriff (เปิดเผย), Deputy, Outlaw, Renegade",
          note: "4 คน: Sheriff+Outlaw×2+Renegade / 5 คน: +Deputy / 6 คน: +Outlaw / 7 คน: +Deputy",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่ตัวละคร (Character Card) ให้แต่ละคน ตั้ง HP ตามตัวละคร",
          note: "Sheriff มี HP เพิ่ม 1",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่มือเริ่มต้นเท่ากับจำนวน HP",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "จั่วไพ่ 2 ใบ แล้วเล่นไพ่จากมือได้ไม่จำกัด จากนั้นทิ้งไพ่จนเหลือเท่า HP",
          note: "",
          warning: "",
          subSteps: [
            { text: "BANG!: โจมตีผู้เล่นในระยะ (เล่นได้ 1 ครั้งต่อเทิร์นถ้าไม่มีอาวุธพิเศษ)", note: "", warning: "" },
            { text: "MISSED!: หลบ BANG! ของคนอื่น", note: "", warning: "" },
            { text: "Beer: รักษา 1 HP (ไม่ได้ถ้าเหลือผู้เล่น 2 คน)", note: "", warning: "" },
          ],
        },
        {
          text: "ชัยชนะตามบทบาท",
          note: "",
          warning: "",
          subSteps: [
            { text: "Sheriff + Deputy: กำจัด Outlaw และ Renegade ทั้งหมด", note: "", warning: "" },
            { text: "Outlaw: กำจัด Sheriff", note: "", warning: "" },
            { text: "Renegade: เป็นผู้เล่นคนสุดท้ายที่อยู่กับ Sheriff แล้วกำจัดเขา", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "sheriff-of-nottingham",
    name: "Sheriff of Nottingham",
    description: "ลักลอบนำสินค้าผ่านด่านโดยโกหก Sheriff — ผลัดกันเป็นนายอำเภอและจับพ่อค้าโกง",
    image: "",
    difficulty: "medium",
    playerCount: { min: 3, max: 5 },
    duration: 60,
    tags: ["บอร์ดเกม", "Bluffing", "การค้า"],
    minAge: 13,
    sections: {
      setup: [
        {
          text: "แจกเหรียญเริ่มต้นและถุงสินค้าให้แต่ละคน",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นแต่ละคนใส่ไพ่สินค้าในถุงและประกาศชนิดสินค้า (โกหกก็ได้) แล้วยื่นให้ Sheriff",
          note: "สินค้าถูกกฎหมาย: แอปเปิ้ล ชีส ขนมปัง ไก่ / สินค้าผิดกฎหมาย: พริกไทย ไวน์ ผ้าไหม",
          warning: "",
          subSteps: [],
        },
        {
          text: "Sheriff ตัดสินใจตรวจหรือปล่อยผ่านแต่ละถุง",
          note: "",
          warning: "",
          subSteps: [
            { text: "ปล่อยผ่าน: ผู้เล่นนำสินค้าในถุงไปวางที่แผงขาย", note: "", warning: "" },
            { text: "ตรวจและจับได้โกหก: ผู้เล่นจ่ายค่าปรับตามสินค้าผิดกฎหมายให้ Sheriff", note: "", warning: "" },
            { text: "ตรวจและพูดจริง: Sheriff จ่ายค่าชดเชยให้ผู้เล่น", note: "", warning: "" },
          ],
        },
        {
          text: "หลัง 2 รอบต่อคน นับมูลค่าสินค้าในแผง + เหรียญ ผู้ที่มีทรัพย์มากสุดชนะ",
          note: "Sheriff ที่สะสมสินค้าสูงสุด/ต่ำสุดได้โบนัสพิเศษ",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  // ── ไพ่ไทย ───────────────────────────────────────────────
  {
    slug: "pok-deng",
    name: "ป็อกเด้ง",
    description: "แข่งไพ่กับเจ้ามือโดยนับแต้มหลักสิบ — ได้ 8-9 (ป็อก) ชนะทันที มีโบนัสเมื่อไพ่ดอกเดียวกัน",
    image: "/games/pok-deng.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 17 },
    duration: 20,
    tags: ["ไพ่ไทย", "ไพ่", "สังสรรค์"],
    minAge: 15,
    sections: {
      setup: [
        {
          text: "เลือกเจ้ามือ 1 คน แจกไพ่ให้ทุกคนคนละ 2 ใบ (รวมเจ้ามือ)",
          note: "ใช้ไพ่สำรับมาตรฐาน 52 ใบ",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "นับแต้มไพ่ รวมกันแล้วเอาเฉพาะหลักหน่วย",
          note: "J Q K = 0 / A = 1 / ตัวเลขนับตามหน้า — ตัวอย่าง: ไพ่ 7+8 = 15 → แต้ม 5",
          warning: "",
          subSteps: [
            { text: "ป็อก: ไพ่ 2 ใบรวมได้ 8 หรือ 9 → เปิดทันที ไม่จั่วเพิ่ม", note: "", warning: "" },
            { text: "แต้ม 0–5: ขอจั่วเพิ่มได้ 1 ใบ / แต้ม 6–7: ไม่จั่ว", note: "", warning: "" },
          ],
        },
        {
          text: "เจ้ามือเปิดไพ่เปรียบเทียบกับผู้เล่นทีละคน ใครแต้มสูงกว่าชนะ",
          note: "",
          warning: "",
          subSteps: [
            { text: "เดิมพันปกติ: จ่าย 1 เท่า", note: "", warning: "" },
            { text: "เด้ง 2 (คู่ไพ่ดอกเดียวกัน 2 ใบ): จ่าย 2 เท่า", note: "", warning: "" },
            { text: "เด้ง 3 (ไพ่ 3 ใบดอกเดียวกัน): จ่าย 3 เท่า", note: "", warning: "" },
            { text: "ตอง (ไพ่ 3 ใบเลขเดียวกัน): ชนะทุกมือ จ่าย 5 เท่า", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "9k",
    name: "เก้าเก",
    description: "แข่งไพ่ 2 ใบกับคนอื่น — นับแต้มหลักหน่วย ใครได้ 9 ชนะ ไพ่คู่ชนะมือธรรมดาทุกมือ",
    image: "/games/9k.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 9 },
    duration: 20,
    tags: ["ไพ่ไทย", "ไพ่", "สังสรรค์"],
    minAge: 15,
    sections: {
      setup: [
        {
          text: "เลือกเจ้ามือ แต่ละคนวางเดิมพัน แจกไพ่คนละ 2 ใบ",
          note: "ใช้ไพ่ 40 ใบ (นำ J Q K ออก) หรือสำรับมาตรฐาน 52 ใบก็ได้",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "นับแต้มไพ่รวมกัน เอาเฉพาะหลักหน่วย — ใครได้ 9 ชนะ",
          note: "ตัวอย่าง: ไพ่ 6+7 = 13 → แต้ม 3",
          warning: "",
          subSteps: [
            { text: "ไพ่คู่ (เลขเดียวกัน 2 ใบ): ชนะมือธรรมดาทุกมือ", note: "", warning: "" },
            { text: "แต้มเท่ากัน: ดอกสูงกว่าชนะ (โพธิ์ > ข้าว > หัวใจ > จาว)", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้แต้มสูงกว่าชนะเดิมพัน หมุนเวียนเจ้ามือหรือผู้ชนะเป็นเจ้ามือรอบถัดไป",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "dummy",
    name: "ดัมมี่",
    description: "จัดไพ่ในมือเป็นชุดเรียง (Sequence) และหมวด (Set) แล้วทิ้งให้หมด — เกมไพ่ไทยที่ต้องใช้กลยุทธ์",
    image: "/games/dummy.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 4 },
    duration: 45,
    tags: ["ไพ่ไทย", "ไพ่", "กลยุทธ์"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "สับไพ่ 2 สำรับ (104 ใบ รวม Joker 2 ใบ) แจกคนละ 13 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "พลิกไพ่บนสุดของกองตั้งไว้เป็นกองทิ้ง ไพ่ที่เหลือเป็นกองจั่ว",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ในเทิร์นของตัวเอง จั่วไพ่จากกองจั่วหรือหยิบไพ่บนสุดจากกองทิ้ง",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "จัดไพ่ในมือเป็นชุด แล้วทิ้งไพ่ 1 ใบ",
          note: "",
          warning: "",
          subSteps: [
            { text: "เรียง (Sequence): ไพ่ดอกเดียวกัน 3 ใบขึ้นไปเรียงลำดับ", note: "", warning: "" },
            { text: "หมวด (Set): ไพ่เลขเดียวกัน 3–4 ใบ ต่างดอก", note: "", warning: "" },
            { text: "Joker: ใช้แทนไพ่ใดก็ได้ใน Sequence หรือ Set", note: "", warning: "" },
          ],
        },
        {
          text: "เมื่อจัดไพ่ได้ครบทั้งมือ 'น็อก' ชนะรอบนั้น",
          note: "คะแนนไพ่ที่ค้างอยู่ในมือของผู้แพ้ถูกนับเป็นแต้มลบ",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "khang",
    name: "ไพ่แคง",
    description: "จัดมือให้สมบูรณ์ก่อนด้วยชุดเรียง 3 ชุด + คู่ 1 คู่ — ประกาศ 'แคง' เมื่อมีไพ่ 4 ใบเหมือนกันเพื่อข้อได้เปรียบ",
    image: "/games/khang.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 4 },
    duration: 30,
    tags: ["ไพ่ไทย", "ไพ่", "กลยุทธ์"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "สับไพ่สำรับมาตรฐาน แจกคนละ 13 ใบ วางกองจั่ว",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "จั่วไพ่จากกองหรือรับจากที่คนอื่นทิ้ง แล้วทิ้ง 1 ใบ",
          note: "เป้าหมายคือจัดมือเป็นชุดเรียง 3 ชุด + คู่ 1 คู่",
          warning: "",
          subSteps: [
            { text: "แคง: มีไพ่ 4 ใบเหมือนกัน ประกาศ 'แคง' และจั่วไพ่พิเศษ 1 ใบ", note: "", warning: "" },
            { text: "โป: ไพ่ 3 ใบเหมือนกัน ขโมยจากกองทิ้งได้เพื่อจัดชุด", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นที่จัดมือครบสมบูรณ์ก่อน 'อู' ชนะรอบ",
          note: "นับคะแนนจากไพ่ค้างในมือผู้แพ้",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  // ── ไพ่สากล ──────────────────────────────────────────────
  {
    slug: "poker",
    name: "Poker (Texas Hold'em)",
    description: "เดิมพันจากไพ่ 2 ใบในมือ + 5 ใบกองกลาง — จัดไพ่ 5 ใบดีที่สุดหรือโน้มน้าวให้คนอื่นพับไพ่",
    image: "/games/poker.jpg",
    difficulty: "hard",
    playerCount: { min: 2, max: 10 },
    duration: 60,
    tags: ["ไพ่", "กลยุทธ์", "เดิมพัน"],
    minAge: 16,
    sections: {
      setup: [
        {
          text: "กำหนด Dealer (ปุ่ม D), Small Blind, Big Blind วางเดิมพันบังคับ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "แจกไพ่คนละ 2 ใบ (Hole Cards) คว่ำหน้า",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "Pre-Flop: ผู้เล่นดูไพ่ในมือแล้วเดิมพัน (Call / Raise / Fold)",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Flop: เปิดไพ่กองกลาง 3 ใบ — รอบเดิมพันที่ 2",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Turn: เปิดไพ่กองกลางเพิ่ม 1 ใบ — รอบเดิมพันที่ 3",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "River: เปิดไพ่กองกลางใบสุดท้าย — รอบเดิมพันสุดท้าย",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "Showdown: เปิดไพ่เปรียบเทียบ ผู้ที่จัดไพ่ 5 ใบดีที่สุดชนะ",
          note: "",
          warning: "",
          subSteps: [
            { text: "Royal Flush > Straight Flush > Four of a Kind > Full House > Flush", note: "", warning: "" },
            { text: "Straight > Three of a Kind > Two Pair > One Pair > High Card", note: "", warning: "" },
          ],
        },
      ],
    },
  },
  {
    slug: "blackjack",
    name: "Blackjack (21)",
    description: "รวมแต้มไพ่ให้ใกล้ 21 มากที่สุดโดยไม่เกิน — ชนะเจ้ามือหรือรอให้เจ้ามือ Bust",
    image: "/games/blackjack.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 7 },
    duration: 20,
    tags: ["ไพ่", "เดิมพัน", "ครอบครัว"],
    minAge: 12,
    sections: {
      setup: [
        {
          text: "เลือกเจ้ามือ 1 คน ผู้เล่นทุกคนวางเดิมพัน",
          note: "A = 1 หรือ 11 / J Q K = 10",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "แจกไพ่ 2 ใบให้ทุกคน — ผู้เล่นเห็นหน้าทั้งหมด เจ้ามือเห็น 1 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นเลือก Hit (จั่วเพิ่ม) หรือ Stand (หยุด) ทีละคน",
          note: "",
          warning: "ถ้ารวมแต้มเกิน 21 (Bust) แพ้ทันที",
          subSteps: [
            { text: "Double Down: เพิ่มเดิมพัน 2 เท่าแล้วจั่วอีก 1 ใบเท่านั้น", note: "", warning: "" },
            { text: "Split: ถ้ามีไพ่คู่ แยกเป็น 2 มือ วางเดิมพันเพิ่ม", note: "", warning: "" },
            { text: "Blackjack (A + ไพ่ 10): ชนะทันที จ่าย 3:2 ยกเว้นเจ้ามือก็ได้ Blackjack", note: "", warning: "" },
          ],
        },
        {
          text: "เจ้ามือ Hit จนถึงอย่างน้อย 17 แล้วเปรียบเทียบกับผู้เล่น",
          note: "ผู้เล่นที่ใกล้ 21 กว่าเจ้ามือ (โดยไม่ Bust) ชนะ",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "rummy",
    name: "Rummy",
    description: "จัดไพ่ในมือเป็นชุดเรียง (Run) หรือหมวด (Set) และทิ้งให้หมดมือก่อน",
    image: "/games/rummy.jpg",
    difficulty: "medium",
    playerCount: { min: 2, max: 6 },
    duration: 40,
    tags: ["ไพ่", "กลยุทธ์", "ครอบครัว"],
    minAge: 10,
    sections: {
      setup: [
        {
          text: "แจกไพ่ตามจำนวนผู้เล่น: 2 คน = 10 ใบ, 3-4 คน = 7 ใบ, 5-6 คน = 6 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "วางไพ่ที่เหลือเป็นกองจั่ว พลิก 1 ใบเป็นกองทิ้ง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "จั่วไพ่จากกองจั่วหรือกองทิ้ง 1 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "วาง Meld (ชุดไพ่สำเร็จ) ลงบนโต๊ะถ้ามี",
          note: "",
          warning: "",
          subSteps: [
            { text: "Set: ไพ่เลขเดียวกัน 3-4 ใบ ต่างดอก", note: "", warning: "" },
            { text: "Run: ไพ่ดอกเดียวกัน 3 ใบขึ้นไปเรียงลำดับ", note: "", warning: "" },
          ],
        },
        {
          text: "ทิ้งไพ่ 1 ใบ — ผู้เล่นที่วาง Meld ครบทุกใบก่อนชนะรอบ",
          note: "นับคะแนนจากไพ่ค้างในมือผู้แพ้ สะสมจนถึงคะแนนที่กำหนด (มักใช้ 100 คะแนน)",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "go-fish",
    name: "Go Fish",
    description: "รวบรวมไพ่ให้ครบ 4 ใบ (Book) ให้ได้มากที่สุด — ถามขอไพ่จากเพื่อน ถ้าไม่มีบอก Go Fish!",
    image: "/games/go-fish.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 10 },
    duration: 15,
    tags: ["ไพ่", "ครอบครัว", "เด็ก"],
    minAge: 4,
    sections: {
      setup: [
        {
          text: "แจกไพ่ตามจำนวนผู้เล่น: 2-3 คน = 7 ใบ, 4+ คน = 5 ใบ",
          note: "ไพ่ที่เหลือวางกลางเป็น 'บ่อน้ำ'",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นเลือกผู้เล่นอื่นและถามว่า 'คุณมีไพ่ [เลข] ไหม?'",
          note: "ต้องมีไพ่นั้นในมืออย่างน้อย 1 ใบก่อนถาม",
          warning: "",
          subSteps: [
            { text: "ถ้ามี: ต้องยื่นไพ่นั้นทั้งหมด ผู้ถามถามต่อได้", note: "", warning: "" },
            { text: "ถ้าไม่มี: บอก 'Go Fish!' ผู้ถามหยิบไพ่จากบ่อ 1 ใบ หมดเทิร์น", note: "", warning: "" },
          ],
        },
        {
          text: "เมื่อครบ 4 ใบ (Book) วางหน้าตัวเองและเล่นต่อ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "เกมจบเมื่อไพ่ในมือและบ่อหมด ผู้ที่มี Book มากสุดชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "old-maid",
    name: "Old Maid (ผู้เฒ่าแก่)",
    description: "จับคู่ไพ่ให้หมดมือ อย่าเป็นคนสุดท้ายที่ถือ Old Maid — เกมไพ่คลาสสิกสำหรับทุกวัย",
    image: "/games/old-maid.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 8 },
    duration: 15,
    tags: ["ไพ่", "ครอบครัว", "เด็ก"],
    minAge: 4,
    sections: {
      setup: [
        {
          text: "นำไพ่ Q ดำ 1 ใบออก (เหลือ Q แดง-ดำไม่เท่ากัน) แจกไพ่ทั้งหมดให้ผู้เล่น",
          note: "บางรูปแบบใช้ไพ่ Old Maid สำเร็จรูปพิเศษ",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นทุกคนเปิดไพ่คู่ (เลขเดียวกันสีต่างกัน) ทิ้งก่อนเริ่ม",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นดึงไพ่ 1 ใบจากมือผู้เล่นทางซ้ายโดยไม่เห็นหน้า",
          note: "ถ้าจับคู่ได้ ทิ้งคู่นั้น",
          warning: "",
          subSteps: [],
        },
        {
          text: "เล่นวนจนทุกคนหมดมือ ยกเว้นผู้ที่ถือ Old Maid อยู่",
          note: "ผู้ที่เหลือ Old Maid ในมือ = แพ้",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "snap",
    name: "Snap",
    description: "ตีมือก่อนเมื่อเห็นไพ่หน้าเดียวกัน 2 ใบซ้อนกัน — เกมตาไวมือเร็วสำหรับทุกวัย",
    image: "/games/snap.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 8 },
    duration: 10,
    tags: ["ไพ่", "ตาไว", "เด็ก"],
    minAge: 4,
    sections: {
      setup: [
        {
          text: "แจกไพ่ทั้งหมดให้ผู้เล่นเท่าๆ กัน วางคว่ำเป็นกองส่วนตัว",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นวนพลิกไพ่บนสุดของตัวเองลงกองกลาง ทีละคน",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "เมื่อไพ่ 2 ใบบนสุดมีหน้าเดียวกัน คนแรกที่ตะโกน 'Snap!' และตีมือได้รับไพ่กองกลางทั้งหมด",
          note: "",
          warning: "ตะโกน Snap ผิดต้องให้ไพ่ผู้เล่นทุกคน 1 ใบ",
          subSteps: [],
        },
        {
          text: "ผู้เล่นที่รวบไพ่ได้ทั้งหมดชนะ ถ้าไพ่หมดมือตกรอบ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "war",
    name: "War",
    description: "แข่งไพ่ตัวต่อตัว — พลิกไพ่พร้อมกัน ใครสูงกว่าได้ไพ่ไป รวบไพ่ทั้งหมดชนะ",
    image: "/games/war.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 2 },
    duration: 20,
    tags: ["ไพ่", "เด็ก", "ง่าย"],
    minAge: 4,
    sections: {
      setup: [
        {
          text: "แจกไพ่ครึ่งสำรับให้ผู้เล่นแต่ละคน วางคว่ำเป็นกองส่วนตัว",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นทั้งคู่พลิกไพ่บนสุดพร้อมกัน ไพ่สูงกว่าได้ไพ่ทั้งคู่",
          note: "ลำดับ: 2 < 3 < ... < 10 < J < Q < K < A",
          warning: "",
          subSteps: [],
        },
        {
          text: "ถ้าไพ่เท่ากัน (War!): วางไพ่คว่ำ 3 ใบ แล้วพลิก 1 ใบ ไพ่สูงกว่าได้ไพ่ทั้งหมด",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นที่รวบไพ่ทั้ง 52 ใบชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "crazy-eights",
    name: "Crazy Eights",
    description: "ทิ้งไพ่ให้หมดมือก่อน — จับคู่ตามเลขหรือดอก และใช้ไพ่ 8 เปลี่ยนดอกได้ตามใจ",
    image: "/games/crazy-eights.jpg",
    difficulty: "easy",
    playerCount: { min: 2, max: 8 },
    duration: 20,
    tags: ["ไพ่", "ครอบครัว", "ทุกวัย"],
    minAge: 6,
    sections: {
      setup: [
        {
          text: "แจกไพ่คนละ 5-8 ใบ (ปรับตามจำนวนผู้เล่น) วางกองจั่วและพลิก 1 ใบเป็นกองทิ้ง",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้เล่นทิ้งไพ่ที่ตรงดอกหรือตรงเลขกับไพ่บนสุดกองทิ้ง",
          note: "",
          warning: "",
          subSteps: [
            { text: "ไพ่ 8: ทิ้งได้เสมอ และเลือกดอกที่ต้องการให้คนถัดไปตาม", note: "", warning: "" },
            { text: "ถ้าไม่มีไพ่ทิ้ง: จั่วจากกองจั่วจนได้ไพ่ที่ทิ้งได้หรือหมดกอง", note: "", warning: "" },
          ],
        },
        {
          text: "ผู้เล่นคนแรกที่หมดมือชนะ — นับคะแนนจากไพ่ค้างในมือผู้แพ้",
          note: "ไพ่ 8 = 50 คะแนน / J Q K = 10 คะแนน / A = 1 คะแนน / ตัวเลขตามหน้า",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "hearts",
    name: "Hearts",
    description: "หลีกเลี่ยงไพ่หัวใจและ Q♠ — เกมไพ่ 4 คนที่ต้องหลบแต้มเสียหรือทำ Shoot the Moon",
    image: "/games/hearts.jpg",
    difficulty: "medium",
    playerCount: { min: 4, max: 4 },
    duration: 45,
    tags: ["ไพ่", "กลยุทธ์", "คลาสสิก"],
    minAge: 12,
    sections: {
      setup: [
        {
          text: "แจกไพ่ทั้ง 52 ใบให้ผู้เล่น 4 คน คนละ 13 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
        {
          text: "ผู้เล่นแต่ละคนส่งไพ่ 3 ใบให้ผู้เล่นอื่น (วนซ้าย/ขวา/ข้ามสลับกันแต่ละรอบ)",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "ผู้ที่มือ 2♣ เริ่มก่อน ทุกคนทิ้งไพ่ตามดอก (ถ้ามี) คนทิ้งสูงสุดได้รับ Trick",
          note: "หัวใจห้ามทิ้งจนกว่าจะมีคนทิ้งหัวใจแล้ว (Heart Breaking)",
          warning: "",
          subSteps: [],
        },
        {
          text: "เมื่อไพ่หมด นับคะแนน: ไพ่หัวใจ = 1 คะแนน / Q♠ = 13 คะแนน",
          note: "",
          warning: "",
          subSteps: [
            { text: "Shoot the Moon: ได้ไพ่หัวใจทั้งหมด + Q♠ ผู้นั้น 0 คะแนน คนอื่น +26 คะแนน", note: "", warning: "" },
          ],
        },
        {
          text: "เกมจบเมื่อผู้เล่นคนใดถึง 100 คะแนน — ผู้ที่คะแนนต่ำสุดชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
  {
    slug: "spades",
    name: "Spades",
    description: "จับคู่ทีม 2 ต่อ 2 เสนอราคา Trick ที่จะชนะ — ดอกโพธิ์เป็น Trump เสมอ ทำให้ได้ตาม Bid ชนะ",
    image: "/games/spades.jpg",
    difficulty: "medium",
    playerCount: { min: 4, max: 4 },
    duration: 45,
    tags: ["ไพ่", "ทีม", "กลยุทธ์"],
    minAge: 12,
    sections: {
      setup: [
        {
          text: "แบ่งทีม 2 ทีม ทีมละ 2 คน นั่งสลับกัน แจกไพ่ทั้งหมดคนละ 13 ใบ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
      gameplay: [
        {
          text: "แต่ละคนเสนอราคา (Bid) จำนวน Trick ที่คิดว่าจะชนะ",
          note: "Bid รวมของทีมคือเป้าหมายที่ต้องทำให้ได้",
          warning: "",
          subSteps: [
            { text: "Nil Bid (0): ไม่ชนะ Trick เลยได้ +100 / ชนะแม้ 1 ใบลบ -100", note: "", warning: "" },
          ],
        },
        {
          text: "เล่นไพ่ตามดอก — ดอกโพธิ์ (♠) เป็น Trump ชนะทุกดอก",
          note: "ผู้ที่ทิ้งสูงสุดหรือโพธิ์สูงสุดได้ Trick",
          warning: "",
          subSteps: [],
        },
        {
          text: "ทีมที่ได้ Trick ถึงหรือเกิน Bid รวม ได้ 10 คะแนนต่อ Bid",
          note: "Trick เกิน Bid เรียก 'Bag' — สะสม 10 Bag ลบ 100 คะแนน",
          warning: "ถ้าได้ Trick ต่ำกว่า Bid ลบ 10 คะแนนต่อ Bid",
          subSteps: [],
        },
        {
          text: "ทีมแรกที่ถึง 500 คะแนนชนะ",
          note: "",
          warning: "",
          subSteps: [],
        },
      ],
    },
  },
];
