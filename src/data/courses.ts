import type { Course, Lesson, LanguageCode, Level } from "@/types/core"

function makeCourse(input: {
  id: string
  language: LanguageCode
  level: Level
  title: string
  summary: string
  tags: string[]
  lessons: Array<{ id: string; title: string; blocks: Lesson["contentBlocks"] }>
}): { course: Course; lessons: Lesson[] } {
  const lessons: Lesson[] = input.lessons.map((l, idx) => ({
    id: l.id,
    courseId: input.id,
    title: l.title,
    order: idx + 1,
    contentBlocks: l.blocks,
  }))

  return {
    course: {
      id: input.id,
      language: input.language,
      level: input.level,
      title: input.title,
      summary: input.summary,
      tags: input.tags,
      totalLessons: lessons.length,
    },
    lessons,
  }
}

const seed = [
  makeCourse({
    id: "en-a1-survival",
    language: "en",
    level: "A1",
    title: "英语A1：生存口语 7 天",
    summary: "用最短时间掌握问候、点单、问路、时间表达，配套跟读与听写。",
    tags: ["travel", "speaking", "listening"],
    lessons: [
      {
        id: "en-a1-l1",
        title: "Day 1：问候与自我介绍",
        blocks: [
          { type: "dialog", text: "Hi! I'm Alex. Nice to meet you." },
          { type: "note", text: "目标：能完成基本问候与自我介绍。" },
          {
            type: "vocab",
            items: [
              { term: "nice to meet you", meaning: "很高兴见到你", example: "Nice to meet you, too." },
              { term: "I'm from...", meaning: "我来自……", example: "I'm from Shanghai." },
            ],
          },
          {
            type: "grammar",
            point: "be 动词：am/is/are",
            explanation: "用 am/is/are 描述身份、状态与地点。",
            examples: ["I am a student.", "She is from Japan.", "They are here."],
          },
        ],
      },
      {
        id: "en-a1-l2",
        title: "Day 2：在咖啡店点单",
        blocks: [
          { type: "dialog", text: "Can I get a latte, please? — Sure. Anything else?" },
          { type: "note", text: "重点：礼貌请求 + 数量表达。" },
          {
            type: "vocab",
            items: [
              { term: "Can I get...?", meaning: "我可以要……吗？" },
              { term: "anything else", meaning: "还要别的吗？" },
            ],
          },
          {
            type: "grammar",
            point: "礼貌请求",
            explanation: "Can I... / Could I... / I'd like... 都可用于点单。",
            examples: ["I'd like a black coffee.", "Could I have two muffins?"],
          },
        ],
      },
      {
        id: "en-a1-l3",
        title: "Day 3：问路与方向",
        blocks: [
          { type: "dialog", text: "Excuse me, where is the subway station? — Go straight and turn left." },
          { type: "note", text: "重点：方向词与指路句型。" },
          {
            type: "vocab",
            items: [
              { term: "go straight", meaning: "直走" },
              { term: "turn left/right", meaning: "左转/右转" },
              { term: "near", meaning: "附近的", example: "Is there a bank near here?" },
            ],
          },
          {
            type: "grammar",
            point: "Where is...?",
            explanation: "Where is + 地点？用于询问位置。",
            examples: ["Where is the restroom?", "Where is the exit?"],
          },
        ],
      },
    ],
  }),
  makeCourse({
    id: "ja-a1-kana",
    language: "ja",
    level: "A1",
    title: "日语A1：假名与基础会话",
    summary: "从假名到第一段自我介绍，配套听力与跟读练习。",
    tags: ["kana", "speaking", "starter"],
    lessons: [
      {
        id: "ja-a1-l1",
        title: "第1课：あいさつ",
        blocks: [
          { type: "dialog", text: "はじめまして。よろしくおねがいします。" },
          { type: "note", text: "目标：掌握基本寒暄并能自然开场。" },
          {
            type: "vocab",
            items: [
              { term: "はじめまして", meaning: "初次见面" },
              { term: "よろしくおねがいします", meaning: "请多关照" },
            ],
          },
          {
            type: "grammar",
            point: "です/ます 体",
            explanation: "初学阶段使用です/ます体表达礼貌。",
            examples: ["わたしは学生です。", "コーヒーをのみます。"],
          },
        ],
      },
      {
        id: "ja-a1-l2",
        title: "第2课：自己紹介",
        blocks: [
          { type: "dialog", text: "わたしはリンです。中国から来ました。" },
          { type: "note", text: "重点：身份 + 来自哪里 + 兴趣。" },
          {
            type: "vocab",
            items: [
              { term: "～から来ました", meaning: "来自～" },
              { term: "しゅみ", meaning: "兴趣爱好" },
            ],
          },
          {
            type: "grammar",
            point: "～は～です",
            explanation: "主题提示 + 断定句。",
            examples: ["わたしはリンです。", "これは本です。"],
          },
        ],
      },
    ],
  }),
  makeCourse({
    id: "ko-a1-hangul",
    language: "ko",
    level: "A1",
    title: "韩语A1：发音与第一段对话",
    summary: "从韩文字母与发音规律出发，快速进入日常对话场景。",
    tags: ["pronunciation", "speaking", "starter"],
    lessons: [
      {
        id: "ko-a1-l1",
        title: "1과：인사",
        blocks: [
          { type: "dialog", text: "안녕하세요? 만나서 반갑습니다." },
          { type: "note", text: "目标：完成问候并自然衔接对话。" },
          {
            type: "vocab",
            items: [
              { term: "안녕하세요", meaning: "你好" },
              { term: "반갑습니다", meaning: "很高兴见到你" },
            ],
          },
          {
            type: "grammar",
            point: "입니다/습니까 体",
            explanation: "正式礼貌体，适用于初次见面与较正式场合。",
            examples: ["저는 학생입니다.", "어디에서 왔습니까?"],
          },
        ],
      },
      {
        id: "ko-a1-l2",
        title: "2과：카페에서 주문하기",
        blocks: [
          { type: "dialog", text: "아메리카노 한 잔 주세요. — 네, 알겠습니다." },
          { type: "note", text: "重点：数量表达 + 주세요。" },
          {
            type: "vocab",
            items: [
              { term: "한 잔", meaning: "一杯" },
              { term: "주세요", meaning: "请给我……" },
            ],
          },
          {
            type: "grammar",
            point: "N + 주세요",
            explanation: "点单/请求时常用表达。",
            examples: ["물 한 병 주세요.", "커피 두 잔 주세요."],
          },
        ],
      },
    ],
  }),
]

export const courses: Course[] = seed.map((s) => s.course)
export const lessons: Lesson[] = seed.flatMap((s) => s.lessons)

export function getCourseById(courseId: string): Course | undefined {
  return courses.find((c) => c.id === courseId)
}

export function getLessonsByCourseId(courseId: string): Lesson[] {
  return lessons
    .filter((l) => l.courseId === courseId)
    .sort((a, b) => a.order - b.order)
}

export function getLessonById(lessonId: string): Lesson | undefined {
  return lessons.find((l) => l.id === lessonId)
}

