/* 115學年度國中教育會考模擬測驗（範圍：1–4冊｜翰林試務中心）
 * 英語科聽力 完整互動檢討資料（第 1–21 題）
 */
window.MOCK_EXAM = window.MOCK_EXAM || {};

window.MOCK_EXAM.listening = {
  examId: "115-mock-b1-b4",
  title: "115 學年度會考模擬測驗（B1–B4）英語科聽力",
  subtitle: "第一部分：辨識句意 (1–3) ・ 第二部分：基本問答 (4–11) ・ 第三部分：言談理解 (12–21)，共 21 題",
  totalQuestions: 21,
  parts: [
    {
      part: 1,
      label: "第一部分：辨識句意",
      range: "第 1–3 題",
      instruction: "每題均有三張圖片，請依據所聽到的句子，選出符合描述的圖片，每題播放兩次。",
      introEn: "Part 1. Choose the picture that best matches the sentence you hear. Each question will be read twice."
    },
    {
      part: 2,
      label: "第二部分：基本問答",
      range: "第 4–11 題",
      instruction: "每題均有三個選項，請依據所聽到的內容，選出一個最適合的回應，每題播放兩次。",
      introEn: "Part 2. Choose the best response to what you hear. Each question will be read twice."
    },
    {
      part: 3,
      label: "第三部分：言談理解",
      range: "第 12–21 題",
      instruction: "每題均有三個選項，請依據所聽到的對話或短文內容，選出一個最適合的答案，每題播放兩次。",
      introEn: "Part 3. Choose the best answer based on the conversation or short talk you hear. Each question will be read twice."
    }
  ],
  questions: [
    {
      id: 1,
      part: 1,
      partLabel: "一、辨識句意",
      questionImages: {
        A: "assets/listening/q01_a.jpg",
        B: "assets/listening/q01_b.jpg",
        C: "assets/listening/q01_c.jpg"
      },
      options: {
        A: "一個大圓形周圍有幾個小方塊的洋裝。",
        B: "一個大方塊周圍有幾個小圓形的洋裝。",
        C: "一個方塊和一個圓形並排的洋裝。"
      },
      optionsZh: {
        A: "中間大圓形 ＋ 周圍小方塊",
        B: "中間大方塊 ＋ 周圍小圓形",
        C: "一塊方塊 ＋ 一塊圓形並排"
      },
      script: [
        { speaker: "Narrator", gender: "female", en: "My sister likes the dress with a big circle and a few squares around it.", zh: "我妹妹喜歡圖案是一個大圓周圍有幾個小方塊的那件洋裝。" }
      ],
      answer: "A",
      strategy: "【辨識句意：抓「中心圖形」與「around it」】播音前快速辨識三圖差異：(A) 圓在內、方在周圍；(B) 方在內、圓在周圍；(C) 一方一圓並排。聽清 **a big circle** 後面接著 **a few squares around it**！",
      skill: "【解題技巧】\n• 核心詞組：`a big circle`（一個大圓形）＋ `a few squares around it`（幾個小方塊圍繞著它）。\n• (B) 順序顛倒（大方塊在中間）；(C) 只有兩個圖形並排，沒有 around。\n故正解為 (A)。"
    },
    {
      id: 2,
      part: 1,
      partLabel: "一、辨識句意",
      questionImages: {
        A: "assets/listening/q02_a.jpg",
        B: "assets/listening/q02_b.jpg",
        C: "assets/listening/q02_c.jpg"
      },
      options: {
        A: "Mike 比 Tom 強壯，而且 Mike 比 Tom 高。",
        B: "Mike 比 Tom 強壯，而且兩人差不多高。",
        C: "Mike 比 Tom 強壯，但是 Tom 比 Mike 高許多。"
      },
      optionsZh: {
        A: "Mike 壯且高",
        B: "Mike 壯，兩人同高",
        C: "Mike 壯，但 Tom 高許多"
      },
      script: [
        { speaker: "Narrator", gender: "female", en: "Mike is stronger than Tom, but Tom is a lot taller than Mike.", zh: "Mike 比 Tom 強壯，但是 Tom 比 Mike 高許多。" }
      ],
      answer: "C",
      strategy: "【辨識句意：注意轉折詞 but 與兩個比較級】三張圖 Mike 都比較壯，真正的勝負關鍵在下半句 **Tom is a lot taller than Mike**（身高差很多！）。",
      skill: "【解題技巧】\n• 條件 1：`Mike is stronger than Tom`（三圖都符合）。\n• 條件 2：`Tom is a lot taller than Mike`（Tom 比 Mike **高許多**）。\n• (A) Mike 比較高 ✗；(B) 兩人一樣高 ✗；(C) Tom 明顯高出很多 ✓！\n故選 (C)。"
    },
    {
      id: 3,
      part: 1,
      partLabel: "一、辨識句意",
      questionImages: {
        A: "assets/listening/q03_a.jpg",
        B: "assets/listening/q03_b.jpg",
        C: "assets/listening/q03_c.jpg"
      },
      options: {
        A: "媽媽在鍋子旁煮飯，Judy 在砧板前幫忙切菜。",
        B: "媽媽在切菜，Judy 在鍋子旁拿湯杓煮湯。",
        C: "媽媽在煮飯，Judy 在水槽洗碗盤。"
      },
      optionsZh: {
        A: "媽媽煮飯 ＋ Judy 切菜",
        B: "媽媽切菜 ＋ Judy 煮飯",
        C: "媽媽煮飯 ＋ Judy 洗碗"
      },
      script: [
        { speaker: "Narrator", gender: "female", en: "Judy's mother is cooking in the kitchen and Judy is helping her cut the vegetables.", zh: "Judy 的媽媽正在廚房煮飯，而 Judy 正在幫忙她切菜。" }
      ],
      answer: "A",
      strategy: "【辨識句意：人物與動作配對】先看誰穿圍裙（媽媽），誰是小女孩（Judy）。聽音時抓準「**誰做什麼動作**」：mother → cooking；Judy → cut the vegetables。",
      skill: "【解題技巧】\n• (A) 媽媽（穿圍裙）在煮湯、Judy 在切蔬菜 → 兩項全符合 ✓！\n• (B) 角色互換（媽媽在切菜、Judy 在煮湯）✗。\n• (C) Judy 在洗碗盤（wash the dishes），不是切菜 ✗。\n故選 (A)。"
    },
    {
      id: 4,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "No problem. Here it is.",
        B: "Pink is not my favorite color.",
        C: "I can't find my markers."
      },
      optionsZh: {
        A: "沒問題，給妳。",
        B: "粉紅色不是我最喜歡的顏色。",
        C: "我找不到我的彩色筆。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "I need a pink marker to finish my work.", zh: "我需要一枝粉紅色彩色筆來完成作品。" }
      ],
      answer: "A",
      strategy: "【基本問答：辨識「請求借物／需求陳述」】對方說 `I need a pink marker...`（我需要一枝粉紅色筆），最自然的回應是拿給對方或說明沒有。",
      skill: "【解題技巧】\n• (A) `No problem. Here it is.`（沒問題，這支給妳）：自然回應對方需求，**it** 指 a pink marker，正確！\n• (B) 講個人喜好，未回應對方需求。\n• (C) 答非所問，且用複數 `markers` 不合。\n故選 (A)。"
    },
    {
      id: 5,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "This is a new school.",
        B: "It's on the third floor.",
        C: "The test is quite easy."
      },
      optionsZh: {
        A: "這是一所新學校。",
        B: "它在三樓。",
        C: "這次考試滿簡單的。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "Excuse me. Where is the classroom for the English test?", zh: "不好意思。英語考試的教室在哪裡？" }
      ],
      answer: "B",
      strategy: "【基本問答：鎖定開頭疑問詞 Where】一聽到 `Where is the classroom...?` 就知道一定要回答「**地點／樓層**」，不要被句尾的 English test 騙去選 (C)！",
      skill: "【解題技巧】\n• 疑問詞為 **Where**（哪裡）。\n• (B) `It's on the third floor.`（它在三樓）直接回答地點！\n• (A) 介紹學校；(C) 談論考試難度（陷阱字 test）。\n故選 (B)。"
    },
    {
      id: 6,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "But it's your turn today!",
        B: "I hate wiping the windows.",
        C: "Look! The mop isn't on the floor."
      },
      optionsZh: {
        A: "可是今天輪到你了啊！",
        B: "我討厭擦窗戶。",
        C: "你看！拖把不在地板上。"
      },
      script: [
        { speaker: "Boy", gender: "male", en: "Don't make me mop the floor, please!", zh: "不要叫我拖地，拜託啦！" }
      ],
      answer: "A",
      strategy: "【基本問答：生活打掃情境回應】對方抱怨不想拖地（`Don't make me mop the floor`），最適合的對話反擊是「可是今天輪到你（`your turn`）！」。",
      skill: "【解題技巧】\n• (A) `But it's your turn today!`（但是今天輪到你值日了！）：自然反駁對方的撒嬌逃避。\n• (B) 提到不相關的擦窗戶。\n• (C) 看到關鍵字 mop 的陷阱選項，語意奇怪。\n故選 (A)。"
    },
    {
      id: 7,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "She just ate a delicious cake.",
        B: "She didn't do well on the test.",
        C: "She's cleaning the classroom by herself."
      },
      optionsZh: {
        A: "她剛吃了一塊好吃的蛋糕。",
        B: "她這次考試沒考好。",
        C: "她正在自己一個人打掃教室。"
      },
      script: [
        { speaker: "Girl", gender: "female", en: "What's wrong with Betty? I saw her crying by herself in the classroom.", zh: "Betty 怎麼了？我看到她自己在教室裡哭。" }
      ],
      answer: "B",
      strategy: "【基本問答：抓情緒線索 crying】聽到 `What's wrong...?` ＋ `crying`（在哭），預測回應是解釋她**發生了什麼難過的事**。",
      skill: "【解題技巧】\n• (A) 吃好吃的蛋糕不會讓人難過哭泣。\n• (B) `She didn't do well on the test.`（她考砸了）：合理說明她在哭的原因！\n• (C) 陷阱字 classroom / by herself，但單獨打掃不是難過哭泣的直接原因。\n故選 (B)。"
    },
    {
      id: 8,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "Really? That sounds great.",
        B: "Yes. I agree with you.",
        C: "No, it's at ten tomorrow morning."
      },
      optionsZh: {
        A: "真的嗎？聽起來很棒。",
        B: "是的，我同意你。",
        C: "不，會議是在明天早上十點。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "Jessica, why are you still at home? Don't you have a meeting at 9:00 this morning?", zh: "Jessica，妳怎麼還在家？妳不是今天早上九點有會議嗎？" }
      ],
      answer: "C",
      strategy: "【基本問答：辨識否認／更正時間】聽到 `Don't you have a meeting at 9:00...?` 是確認時間的是非疑問句，注意答句是否用 `No` 來更正時間。",
      skill: "【解題技巧】\n• (A) 聽起來很棒：不合被提醒遲到的緊張語境。\n• (B) 我同意你：無法回答「有沒有會議」。\n• (C) `No, it's at ten tomorrow morning.`（不，改在明早十點）：直接澄清為何現在還在家，完全正確！\n故選 (C)。"
    },
    {
      id: 9,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "She is going to keep a bird.",
        B: "Me too. She usually doesn't eat that much.",
        C: "The food on the plate was not delicious."
      },
      optionsZh: {
        A: "她打算要養一隻鳥。",
        B: "我也是。她平常不會吃那麼多。",
        C: "盤子上的食物不好吃。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "I am surprised that Amy ate up all the food on the plate because she always eats like a bird.", zh: "我很訝異 Amy 把盤子上的食物全部吃完了，因為她總是吃很少（像小鳥一樣）。" }
      ],
      answer: "B",
      strategy: "【基本問答：熟悉慣用語 eat like a bird】`eat like a bird`＝**食量很小（像小鳥一樣吃不多）**。不要聽到 bird 就掉進 (A) 的養鳥陷阱！",
      skill: "【解題技巧】\n• 說話者說「我很驚訝她全部吃光（`I am surprised...`）」，因為她平常食量很小。\n• (A) 養鳥（`bird` 同字干擾陷阱）。\n• (B) `Me too. She usually doesn't eat that much.`（我也很驚訝，她平常吃不了那麼多）：完美呼應！\n• (C) 覺得難吃就不會全部吃光。\n故選 (B)。"
    },
    {
      id: 10,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "I'm going on a business trip next week.",
        B: "I have a meeting every Wednesday morning.",
        C: "Everybody will be home on December 25."
      },
      optionsZh: {
        A: "我下週要去出差。",
        B: "我每個星期三早上都有會議。",
        C: "十二月二十五日大家都會在家。"
      },
      script: [
        { speaker: "Girl", gender: "female", en: "What date in December will you be home, Dad?", zh: "爸，十二月哪一天你會在家？" }
      ],
      answer: "C",
      strategy: "【基本問答：鎖定 What date】問「**幾月幾號（date）**」會在家，答案中一定要出現明確的「日期（如 December 25）」。",
      skill: "【解題技巧】\n• (A) 只講 `next week`（下週出差），沒回答十二月幾號在家。\n• (B) `every Wednesday` 是星期幾，不是日期，也沒回答十二月哪天在家。\n• (C) `December 25`（十二月二十五日）精準回應 `What date in December`！\n故選 (C)。"
    },
    {
      id: 11,
      part: 2,
      partLabel: "二、基本問答",
      options: {
        A: "I heard he bought a new bike.",
        B: "Poor Larry! Did he get hurt?",
        C: "Did anyone take him to the hospital?"
      },
      optionsZh: {
        A: "我聽說他買了一台新腳踏車。",
        B: "可憐的 Larry！他有沒有受傷？",
        C: "有人送他去醫院嗎？"
      },
      script: [
        { speaker: "Man", gender: "male", en: "Larry hit a big tree and broke his arm when he was riding his bike last night.", zh: "Larry 昨晚騎腳踏車撞上一棵大樹並且摔斷了他的手。" }
      ],
      answer: "C",
      strategy: "【基本問答：小心聽清「已經說出來的資訊」】原句**已經**明確說 `broke his arm`（手摔斷了＝已經受傷了），所以再問 `Did he get hurt?` 就重複不合理！",
      skill: "【解題技巧】\n• (A) 只是聽到 `bike` 的離題回應。\n• (B) 陷阱選項！原句已經講明「摔斷手臂」，代表一定受傷了，不會再反問「他有受傷嗎？」。\n• (C) `Did anyone take him to the hospital?`（有人帶他去醫院了嗎？）：最合情理的關心追問！\n故選 (C)。"
    },
    {
      id: 12,
      part: 3,
      partLabel: "三、言談理解",
      options: {
        A: "A lawyer.",
        B: "A clerk.",
        C: "A teacher."
      },
      optionsZh: {
        A: "律師。",
        B: "店員。",
        C: "老師。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "Good morning, Mr. Lin. How may I help you?", zh: "林先生，早安。有什麼我能幫您的嗎？" },
        { speaker: "Man", gender: "male", en: "Good morning. Well, I want to take my apartment back.", zh: "早安。嗯，我想把我的公寓要回來。" },
        { speaker: "Woman", gender: "female", en: "I'm listening.", zh: "請說。" },
        { speaker: "Man", gender: "male", en: "Two years ago, my friend lost a lot of money, and he even lost his house. I felt sorry for him, so I let him stay at one of my apartments until he found a place to live in. But every time I asked him about it, he just said he was still looking for an apartment.", zh: "兩年前，我朋友賠了很多錢，甚至連房子都沒了。我很替他難過，所以讓他先住在我的一間公寓裡，直到他找到地方住。但每次我問他這件事，他都說他還在找公寓。" },
        { speaker: "Woman", gender: "female", en: "I see. Did you ask him to leave?", zh: "我明白了。您有請他離開嗎？" },
        { speaker: "Man", gender: "male", en: "Of course, but he said no! And he even stops answering my phone!", zh: "當然有，但他竟然不肯！而且他還不接我的電話了！" },
        { speaker: "Woman", gender: "female", en: "OK, I'll try my best to help you get the apartment back. Now please tell me more...", zh: "好的，我會盡力幫您把公寓拿回來。現在請您告訴我更多細節……" },
        { speaker: "Question", gender: "narrator", en: "What does the woman do?", zh: "這位女子的職業是什麼？" }
      ],
      answer: "A",
      strategy: "【言談理解：從求助內容推論職業】男子的公寓被朋友霸占不肯搬走，甚至拒接電話，女子最後說 `I'll try my best to help you get the apartment back.` → 這是典型的法律糾紛諮詢！",
      skill: "【解題技巧】\n• 核心事件：房屋財產被朋友侵占要不回來（`take my apartment back` / `he said no`）。\n• 女子回應將協助把公寓討回並詢問更多細節 → 職業為 **(A) A lawyer（律師）**。\n• (B) 店員、(C) 老師皆不符情境。\n故選 (A)。"
    },
    {
      id: 13,
      part: 3,
      partLabel: "三、言談理解",
      options: {
        A: "Eason's.",
        B: "Henry's.",
        C: "Will's."
      },
      optionsZh: {
        A: "Eason 的。",
        B: "Henry 的。",
        C: "Will 的。"
      },
      script: [
        { speaker: "Girl", gender: "female", en: "Eason, is this your notebook?", zh: "Eason，這是你的筆記本嗎？" },
        { speaker: "Boy", gender: "male", en: "No. Mine is this one. See? My name is on it.", zh: "不是。我的是這本。你看？上面有我的名字。" },
        { speaker: "Girl", gender: "female", en: "Really? You are right.", zh: "真的嗎？你說得對。" },
        { speaker: "Boy", gender: "male", en: "Are you giving these notebooks back to everyone?", zh: "妳在幫忙大家發還筆記本嗎？" },
        { speaker: "Girl", gender: "female", en: "Yeah, Ms. Chen had me do this. However, not all the students write their names on the covers of their notebooks.", zh: "對啊，陳老師叫我做的。可是，不是所有學生都在筆記本封面上寫名字。" },
        { speaker: "Boy", gender: "male", en: "I know this one with a bear. It's Henry's.", zh: "這本有熊的我知道，是 Henry 的。" },
        { speaker: "Girl", gender: "female", en: "How about this one? There's a mountain on the cover.", zh: "那這本呢？封面有一座山。" },
        { speaker: "Boy", gender: "male", en: "It's Will's! He loves mountains.", zh: "是 Will 的！他超愛山的。" },
        { speaker: "Girl", gender: "female", en: "Thank you for your help!", zh: "非常謝謝你的幫忙！" },
        { speaker: "Question", gender: "narrator", en: "Whose notebook has a mountain on the cover?", zh: "誰的筆記本封面上有一座山？" }
      ],
      answer: "C",
      strategy: "【言談理解：多人配對做速記】出現 3 個人名時，邊聽邊配對特徵：\n• Eason → 有寫名字\n• Henry → `bear`（熊）\n• Will → `mountain`（山）",
      skill: "【解題技巧】\n• 關鍵問句鎖定 `mountain on the cover`（封面上有山）。\n• 男孩回答：`It's Will's! He loves mountains.` → 故選 **(C) Will's**。\n• (A) Eason 的有寫名字；(B) Henry 的是熊圖案。\n故選 (C)。"
    },
    {
      id: 14,
      part: 3,
      partLabel: "三、言談理解",
      options: {
        A: "They took a walk in the rain.",
        B: "Both of them watched the stars last night.",
        C: "They shared pictures with each other yesterday."
      },
      optionsZh: {
        A: "他們在雨中散步。",
        B: "他們兩人昨晚都看了星星。",
        C: "他們昨天互相分享照片。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "Did you watch the stars last night? They were so bright!", zh: "你昨晚有看星星嗎？它們好亮！" },
        { speaker: "Man", gender: "male", en: "Yes, I watched them from my balcony. The sky was so clear after the rain.", zh: "有啊，我在陽臺上看的。雨後的天空特別清澈。" },
        { speaker: "Woman", gender: "female", en: "Also, although it rained a lot yesterday, there was a rainbow after the rain in the late afternoon. It was beautiful.", zh: "而且，雖然昨天下很大雨，但傍晚雨後出現了一道彩虹。它很漂亮。" },
        { speaker: "Man", gender: "male", en: "That's true.", zh: "的確如此。" },
        { speaker: "Woman", gender: "female", en: "Did you take any pictures of it?", zh: "昨天有拍彩虹的照片嗎？" },
        { speaker: "Woman", gender: "female", en: "Of course! Look! Here are my works. The rainbow after the rain was so beautiful! And I also took some pictures of the bright stars with my new cellphone.", zh: "當然有！你看！這是我的作品。雨後的彩虹好美！我也用我的新手機拍了些明亮星星的照片。" },
        { speaker: "Man", gender: "male", en: "Great! Show me more. I didn't take any pictures of the bright stars.", zh: "太棒了！給我看更多照片。我沒有拍到任何明亮星星的照片。" },
        { speaker: "Question", gender: "narrator", en: "What did the man and the woman do yesterday?", zh: "昨天男子和女子做了什麼？" }
      ],
      answer: "B",
      strategy: "【言談理解：確認「兩人都做過」的事】題目問 `the man and the woman`（兩人共同行為），注意誰有拍照片、誰沒拍，避免誤選單方行為！",
      skill: "【解題技巧】\n• (A) 沒提到在雨中散步。\n• (B) 女子問 `Did you watch the stars last night?` 男子答 `Yes, I watched them from my balcony.`，且女子也有拍星星 → **兩人都看了星星 ✓！**\n• (C) 男子「沒拍彩虹也沒拍星星」，所以不是「互相」分享，而是女子單方面給他看，而且是**今天**看。\n故選 (B)。"
    },
    {
      id: 15,
      part: 3,
      partLabel: "三、言談理解",
      sceneNote: "超市賣場的聲音",
      options: {
        A: "Make some noodles.",
        B: "Buy some beef.",
        C: "Cook some rice."
      },
      optionsZh: {
        A: "煮一些麵。",
        B: "買一些牛肉。",
        C: "煮一些飯。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "Look, the beef is on sale now.", zh: "妳看，牛肉正在特價。" },
        { speaker: "Woman", gender: "female", en: "Really? Let's take a look.", zh: "真的嗎？我們去看看吧。" },
        { speaker: "Man", gender: "male", en: "The beef still looks fresh. We can buy it and make some beef noodles.", zh: "牛肉看起來還很新鮮。我們可以買回去煮牛肉麵。" },
        { speaker: "Woman", gender: "female", en: "No way! I don't like noodles. How about beef rice?", zh: "不行！我不喜歡麵。牛肉飯怎麼樣？" },
        { speaker: "Man", gender: "male", en: "Sounds great. Then, just get it. I'll make it for you.", zh: "好主意。那就買吧。我來煮給妳吃。" },
        { speaker: "Question", gender: "narrator", en: "What are the man and the woman going to do next?", zh: "男子和女子接下來即將要做什麼？" }
      ],
      answer: "B",
      strategy: "【言談理解：鎖定問題時間詞 next】地點在「超市賣場」，兩人剛決定好菜單（牛肉飯），接下來**立刻（next）**要做的事是「把牛肉買回家」，而不是當場煮飯！",
      skill: "【解題技巧】\n• 最後一句：`Then, just get it. I'll make it for you.`（那就買下它，我回去煮給妳吃）。\n• (A) 女子明確拒絕麵（`I don't like noodles`）。\n• (B) **Buy some beef**（買牛肉）是當下在超市「接下來」馬上要做的事 ✓！\n• (C) 回家之後才煮飯，不是在超市的下一步。\n故選 (B)。"
    },
    {
      id: 16,
      part: 3,
      partLabel: "三、言談理解",
      options: {
        A: "It's better for the woman not to keep her ticket in the book.",
        B: "The woman can't be at her father's birthday party.",
        C: "The woman should book the ticket for the slow train."
      },
      optionsZh: {
        A: "女子最好不要把車票夾在書裡。",
        B: "女子無法參加爸爸的生日派對。",
        C: "女子應該訂那張慢車的票。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "Oh, no!", zh: "噢，不！" },
        { speaker: "Man", gender: "male", en: "What? What happened?", zh: "怎麼了？發生什麼事了？" },
        { speaker: "Woman", gender: "female", en: "I forgot to book a train ticket for this Saturday!", zh: "我忘了訂這週六的火車票！" },
        { speaker: "Man", gender: "male", en: "Are you going home this weekend?", zh: "妳這週末要回家嗎？" },
        { speaker: "Woman", gender: "female", en: "Yeah, we are going to celebrate my father's birthday.", zh: "對啊，我們要幫我爸慶生。" },
        { speaker: "Man", gender: "male", en: "Oh, then you should book a ticket now.", zh: "噢，那妳現在應該快點訂票。" },
        { speaker: "Woman", gender: "female", en: "Let me see. No... only tickets for a slow train.", zh: "我看看。不……只剩下慢車的票。" },
        { speaker: "Man", gender: "male", en: "Well, better than nothing. You can read a book on the train to kill time.", zh: "嗯，總比沒有好。妳可以在火車上看書打發時間。" },
        { speaker: "Woman", gender: "female", en: "That's the only way.", zh: "也只能這樣了。" },
        { speaker: "Question", gender: "narrator", en: "What does the man mean by saying \"better than nothing\"?", zh: "當男子說「better than nothing」是指什麼？" }
      ],
      answer: "C",
      strategy: "【言談理解：從後句理解慣用語】`better than nothing`＝「有總比沒有好」。接在「只剩慢車票（`only tickets for a slow train`）」之後，意思是勸她還是先訂下去。",
      skill: "【解題技巧】\n• 女子查到只剩下慢車的車票。\n• 男子說 `Well, better than nothing. You can read a book on the train to kill time.` → 建議她訂慢車票，坐車時可以看書消磨時間。\n• 對應 **(C) The woman should book the ticket for the slow train.**\n• (A) 只是 `book` 陷阱；(B) 她還是能回家慶生。\n故選 (C)。"
    },
    {
      id: 17,
      part: 3,
      partLabel: "三、言談理解",
      options: {
        A: "It was so much fun.",
        B: "It was not simple.",
        C: "It was not good."
      },
      optionsZh: {
        A: "它非常有趣。",
        B: "它並不簡單。",
        C: "它並不好。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "You look sad, Judy. What's up?", zh: "Judy，妳看起來很難過。怎麼了？" },
        { speaker: "Woman", gender: "female", en: "Mary and I were working together on a report this week. I told her my idea this morning, and she just smiled and didn't say anything.", zh: "Mary 和我這週一起做報告。今天早上我告訴她我的主意，她只是微笑什麼都沒說。" },
        { speaker: "Man", gender: "male", en: "And?", zh: "然後呢？" },
        { speaker: "Woman", gender: "female", en: "Didn't you get it? My idea was really bad, and she knew it was. However, she was just being polite.", zh: "你沒聽出來嗎？我的主意真的很糟，而且她也知道。然而她只是客氣的表達。" },
        { speaker: "Man", gender: "male", en: "She just didn't want to hurt your feelings. I know she is always very kind.", zh: "她只是不想傷了妳的感受。我知道她一向仁慈。" },
        { speaker: "Woman", gender: "female", en: "I would not be so sad if she could tell me clearly why my idea was not good.", zh: "如果她可以清楚地告訴我為什麼我的主意不好，我就不會這麼難過。" },
        { speaker: "Man", gender: "male", en: "Did you tell her this?", zh: "妳告訴她妳的想法了嗎？" },
        { speaker: "Woman", gender: "female", en: "Of course not.", zh: "當然沒有。" },
        { speaker: "Question", gender: "narrator", en: "What did Mary think of Judy's idea?", zh: "Mary 認為 Judy 的主意如何？" }
      ],
      answer: "C",
      strategy: "【言談理解：讀懂言外之意】Mary 沒有直接批評，而是 `just smiled and didn't say anything`（只笑不語）。抓住 Judy 和男子的共同結論：`really bad` / `didn't want to hurt your feelings`。",
      skill: "【解題技巧】\n• Judy 說明：`My idea was really bad, and she knew it was. However, she was just being polite.`\n• 男子也認同 Mary 只是不想傷她的心。\n• 因此 Mary 認為那個主意 **(C) It was not good.**（並不好）。\n故選 (C)。"
    },
    {
      id: 18,
      part: 3,
      partLabel: "三、言談理解",
      sceneNote: "車輛雜沓聲",
      options: {
        A: "Catherine still lives in Hope Town now.",
        B: "They were classmates twenty years ago.",
        C: "Michael lives with his sister in Red Town."
      },
      optionsZh: {
        A: "Catherine 現在仍住在希望鎮。",
        B: "他們二十年前是同班同學。",
        C: "Michael 和妹妹住在紅鎮。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "Excuse me. Are you Catherine from Hope Town?", zh: "請問一下，妳是從希望鎮來的 Catherine 嗎？" },
        { speaker: "Woman", gender: "female", en: "Yes. And you are...", zh: "是的。那你是……" },
        { speaker: "Man", gender: "male", en: "Michael. We went to Hope High School together twenty years ago, remember?", zh: "Michael。我們二十年前一起在 Hope 中學讀書，記得嗎？" },
        { speaker: "Woman", gender: "female", en: "Michael Wells, the boy sitting on my left for three years?", zh: "Michael Wells，就是坐在我左手邊三年的男孩？" },
        { speaker: "Man", gender: "male", en: "That's right. How are you doing, Catherine?", zh: "沒錯。妳好嗎，Catherine？" },
        { speaker: "Woman", gender: "female", en: "I'm doing well, and you?", zh: "我很好，那妳呢？" },
        { speaker: "Man", gender: "male", en: "Just fine. I'm visiting my sister here in Red Town. She lives with her husband here now. You live in Red Town, too?", zh: "還可以。我來拜訪紅鎮的妹妹。她現在和她丈夫住在這裡。妳也是住在紅鎮嗎？" },
        { speaker: "Woman", gender: "female", en: "Yes. Are you free this Saturday, Michael? We can have lunch together.", zh: "是啊。Michael，這週六你有空嗎？我們可以一起吃午餐。" },
        { speaker: "Man", gender: "male", en: "Of course!", zh: "當然！" },
        { speaker: "Question", gender: "narrator", en: "What do we know about the man and the woman?", zh: "關於這位男子和女子，我們知道什麼？" }
      ],
      answer: "B",
      strategy: "【言談理解：確認兩人的關係與現居地】特別留意「誰住在 Red Town」以及「`twenty years ago` + `sitting on my left for three years`」的線索！",
      skill: "【解題技巧】\n• 對話重點：`went to Hope High School together twenty years ago`＋`the boy sitting on my left for three years` → 兩人 20 年前是高中同班同學！\n• (A) Catherine 現在住在 **Red Town**，不是 Hope Town。\n• (C) Michael 只是去「拜訪（visiting）」妹妹，沒有和她同住。\n故選 **(B) They were classmates twenty years ago.**"
    },
    {
      id: 19,
      part: 3,
      partLabel: "三、言談理解",
      sceneNote: "學校課間廣播聲",
      options: {
        A: "At 8:30.",
        B: "At 9:00.",
        C: "At 10:30."
      },
      optionsZh: {
        A: "在 8:30。",
        B: "在 9:00。",
        C: "在 10:30。"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "The 400m running race will start at 9:00 and end before 10:30 tomorrow morning. All the runners must check in at the starting line half an hour before the race. Each of the twenty-four runners will get a number card. It shows your group and your number in the group. After checking in tomorrow, the runners have to follow the signs on the ground, find your place, and stay there. If you have any questions, go to the PE office and ask Mr. Yang or Miss Liu.", zh: "400 公尺接力賽即將在明天早上九點開始，並在十點半前結束。所有參賽者一定要在比賽開始前半小時在起跑線報到。所有 24 位參賽者都會拿到一張號碼牌，它會標示你的組別和號碼。明天在報到後，參賽者必須遵從場地所有標示，找到你的起跑點並就位。如果你有任何問題，請來體育組詢問楊老師或劉老師。" },
        { speaker: "Question", gender: "narrator", en: "What time do the runners have to finish checking in?", zh: "跑者必須在幾點前完成報到？" }
      ],
      answer: "A",
      strategy: "【言談理解：廣播時間加減題】廣播會一口氣丟出很多數字（400m、9:00、10:30、24），立刻記錄每個數字的標籤：比賽開始 `9:00`；報到時間 `half an hour before`！",
      skill: "【解題技巧】\n• 比賽開始時間：**9:00**。\n• 報到時間規定：`check in at the starting line half an hour before the race`（開賽前**半小時**）。\n• 9:00 − 30 分鐘 = **8:30**。\n• (B) 9:00 是起跑時間；(C) 10:30 是結束時間。\n故選 (A)。"
    },
    {
      id: 20,
      part: 3,
      partLabel: "三、言談理解",
      sceneNote: "浪漫背景音樂",
      options: {
        A: "Ask Elsa to be his girlfriend.",
        B: "Thank Elsa for cooking a wonderful dinner.",
        C: "Teach Elsa how to be a good actress."
      },
      optionsZh: {
        A: "請 Elsa 當他的女朋友。",
        B: "感謝 Elsa 煮了一頓美好的晚餐。",
        C: "教 Elsa 如何成為一名好演員。"
      },
      script: [
        { speaker: "Man", gender: "male", en: "How did you like the dinner, Elsa? I know you always wanted to have a meal here, so I asked my friend to book a table for me. I really want to thank you for helping me a lot. When I was down, you were there for me. And we shared a lot of ups and downs. Well... I would love to go to many beautiful places with you, enjoy life with you, and see your smile every day. I can't live without you now...", zh: "Elsa，妳覺得晚餐如何？我知道妳一直想來這裡吃飯，所以我請朋友幫我訂了位。我真的很想感謝妳幫了我那麼多。當我情緒低落時，妳就在我身邊。我們一起經歷了許多起起伏伏。嗯……我很想和妳去很多美麗的地方，和妳一起享受生命，並且每天都看見妳的笑容。現在我已經離不開妳了……" },
        { speaker: "Question", gender: "narrator", en: "What might the man be trying to do?", zh: "這位男子可能正試著做什麼？" }
      ],
      answer: "A",
      strategy: "【言談理解：抓住「後半段核心告白」】前半段都在鋪陳感謝，聽到結尾 `enjoy life with you, and see your smile every day. I can't live without you now...` 就立刻知道他在告白！",
      skill: "【解題技巧】\n• 男生特意請朋友訂位帶 Elsa 來她一直想吃的餐廳，最後深情表達「離不開妳、想每天看到妳的笑容」→ 正是 **(A) Ask Elsa to be his girlfriend.**（向她告白）。\n• (B) 晚餐是訂餐廳吃的，不是 Elsa 煮的。\n• (C) 完全未提及演戲。\n故選 (A)。"
    },
    {
      id: 21,
      part: 3,
      partLabel: "三、言談理解（看圖選答）",
      questionImages: {
        A: "assets/listening/q21_a.jpg",
        B: "assets/listening/q21_b.jpg",
        C: "assets/listening/q21_c.jpg"
      },
      options: {
        A: "下午 2:00 在臺灣東南部，晚上 11:10 在西北部外海。",
        B: "下午 2:00 在臺灣南部登陸，沿西部地區北上，晚上 11:10 離開。",
        C: "下午 2:00 在臺灣東北部，橫穿北部到西北部。"
      },
      optionsZh: {
        A: "2:00 p.m. 東南部登陸",
        B: "2:00 p.m. 南部登陸 → 沿西部移動",
        C: "2:00 p.m. 東北部登陸"
      },
      script: [
        { speaker: "Woman", gender: "female", en: "Good evening, my friends. Welcome back to Nice News. Let's listen to the weather report first. A strong typhoon, Narnia, is coming to Taiwan. The wind begins to blow hard. The typhoon will hit the south of Taiwan at about 2:00 p.m. and move along the west areas. Besides, the typhoon will leave before 11:30 p.m. Remember to store enough water and food. Stay home and we will be with you!", zh: "朋友們，晚安。歡迎收聽《Nice News》。我們先來聽氣象報告。一個強烈的颱風 Narnia 即將襲臺。風速已經開始變強。颱風將於下午 2 點左右在臺灣南部登陸，並沿著西部地區移動。此外，颱風會在晚上 11 點 30 分前離開。記得儲備足夠的水和食物。待在家裡，我們會陪伴大家！" },
        { speaker: "Question", gender: "narrator", en: "How does Narnia go through Taiwan?", zh: "Narnia 颱風如何橫掃臺灣？" }
      ],
      answer: "B",
      strategy: "【言談理解看圖題：抓兩個地理方位詞】看懂三張臺灣地圖的 `2:00 p.m.` 登陸點與虛線路徑，播音時專心鎖定兩個詞：**south of Taiwan**（臺灣南部）與 **along the west areas**（沿著西部地區）！",
      skill: "【解題技巧】\n• 關鍵路徑 1：`hit the south of Taiwan at about 2:00 p.m.`（下午 2 點在南部）→ 排除在東北部的 (C)。\n• 關鍵路徑 2：`move along the west areas`（沿著**西部**移動）→ (A) 斜穿中央山脈往西北；**(B) 從南部沿著西海岸北上**，完全符合！\n• 離開時間：`before 11:30 p.m.`（圖中 11:10 p.m. 符合）。\n故選 (B)。"
    }
  ]
};
