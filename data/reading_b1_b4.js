/* 115學年度國中教育會考模擬測驗（範圍：1–4冊｜翰林試務中心）
 * 英語科閱讀 完整互動檢討資料（第 1–43 題）
 */
window.MOCK_EXAM = window.MOCK_EXAM || {};

window.MOCK_EXAM.reading = {
  examId: "115-mock-b1-b4",
  title: "115 學年度會考模擬測驗（B1–B4）英語科閱讀",
  subtitle: "範圍：第 1–4 冊（翰林試務中心）｜第一部分：單題 (1–20) ＆ 第二部分：題組 (21–43)，共 43 題",
  totalQuestions: 43,
  part1Groups: [
    {
      groupId: "1-5",
      part: 1,
      label: "單題 第 1–5 題",
      title: "第一部分：單題（Q1–Q5）",
      titleZh: "看圖辨義、動詞語境、冠詞、名詞片語與介系詞",
      genre: "單題｜字彙與文法",
      questions: [
        {
          id: 1,
          part: 1,
          topic: "看圖辨義・身體部位",
          image: "assets/reading/q01.jpg",
          stem: "Look at the picture. There is a bug on the boy's ______.",
          stemZh: "看這張圖片。男孩的左手臂上有一隻蟲子。",
          options: {
            A: "left arm",
            B: "left foot",
            C: "right hand",
            D: "right shoulder"
          },
          optionsZh: {
            A: "左手臂",
            B: "左腳",
            C: "右手",
            D: "右肩膀"
          },
          answer: "A",
          strategy: "【視角轉換防陷阱】男孩「正面面向我們」，所以畫面右邊才是男孩的「左邊 (left)」，畫面左邊拿花的是他的「右手 (right hand)」。再確認放大圈箭頭指在「手臂」上。",
          skill: "【解題技巧】\n• 先判斷左右：畫面右側 = 男孩的左側（left），排除 (C)(D)。\n• 再判斷部位：蟲子停在手臂（arm）上，不是腳（foot）上，排除 (B)。\n• 詞義：(A) left arm 左手臂；(B) left foot 左腳；(C) right hand 右手；(D) right shoulder 右肩膀。\n故正解為 (A)。"
        },
        {
          id: 2,
          part: 1,
          topic: "字彙測驗・動詞",
          image: null,
          stem: "Jenny ______ her neighbors' cat when they were on vacation. Every morning, she helped fill its bowl with food.",
          stemZh: "Jenny 在鄰居度假期間餵養他們的貓。每天早上，她都幫忙把貓碗裝滿食物。",
          options: {
            A: "caught",
            B: "fed",
            C: "taught",
            D: "washed"
          },
          optionsZh: {
            A: "抓（catch 的過去式）",
            B: "餵養（feed 的過去式）",
            C: "教導（teach 的過去式）",
            D: "清洗（wash 的過去式）"
          },
          answer: "B",
          strategy: "【後句定義線索】看到後句「fill its bowl with food（把牠的碗裝滿食物）」，直接對應「餵食」的動詞，並注意時態為過去式（when they were...）。",
          skill: "【解題技巧】逐一檢視動詞過去式字義：\n• (A) caught（抓）：不符合倒食物進碗。\n• (B) fed（餵養，feed 過去式）：與 fill its bowl with food 語意完全吻合！\n• (C) taught（教）：語意不合。\n• (D) washed（洗）：與食物無關。\n故選 (B)。"
        },
        {
          id: 3,
          part: 1,
          topic: "文法・冠詞與限定詞",
          image: null,
          stem: "Could you please give ______ pen back to me? You borrowed it from me last week. Remember?",
          stemZh: "可以請你把那枝筆還給我嗎？你上週向我借的，記得嗎？",
          options: {
            A: "a",
            B: "the",
            C: "one",
            D: "your"
          },
          optionsZh: {
            A: "一枝（不定冠詞）",
            B: "那枝（定冠詞，表指定）",
            C: "一個（數量代名詞）",
            D: "你的（所有格）"
          },
          answer: "B",
          strategy: "【是否為「特定指定」物件？】後句補充「You borrowed it from me last week.（你上週跟我借的那枝）」，表示雙方都知道是「哪一枝筆」，應選表指定的定冠詞 the。",
          skill: "【解題技巧】\n• (A) a：指任一、未特定的筆，與後句指定不符。\n• (B) the：表雙方已知的特定事物（你上週借的那枝筆），正確！\n• (C) one：與名詞 pen 直接連用不合語法。\n• (D) your：那枝筆是「我的（borrowed it from me）」，不是你的。\n故選 (B)。"
        },
        {
          id: 4,
          part: 1,
          topic: "字彙測驗・名詞片語",
          image: null,
          stem: "The woman did a cool ______ in the show, and no one could find out how she made the rabbit appear.",
          stemZh: "那位女士在表演中變了一個超酷的魔術，沒有人能找出她是怎麼讓兔子變出來的。",
          options: {
            A: "joke",
            B: "wish",
            C: "card game",
            D: "magic trick"
          },
          optionsZh: {
            A: "笑話",
            B: "願望",
            C: "牌類遊戲",
            D: "魔術"
          },
          answer: "D",
          strategy: "【關鍵畫面聯想】抓住「in the show（表演中）」與「made the rabbit appear（讓兔子出現）」，馬上聯想到魔術表演（magic trick）。",
          skill: "【解題技巧】\n• (A) joke（笑話）：無法讓兔子出現。\n• (B) wish（願望）：通常搭配 make a wish，非 did a wish。\n• (C) card game（紙牌遊戲）：與變出兔子無關。\n• (D) magic trick（魔術把戲）：搭配動詞 do a magic trick，語意完全符合！\n故選 (D)。"
        },
        {
          id: 5,
          part: 1,
          topic: "文法・方位介系詞",
          image: null,
          stem: "Ben: I saw a girl crying in class today.\nAmy: Yeah, I was sitting right ______ her. I could see her sad face clearly.",
          stemZh: "Ben：我今天看到一個女孩在班上哭。\nAmy：對啊，我當時就坐在她旁邊。我可以清楚看到她難過的臉。",
          options: {
            A: "above",
            B: "behind",
            C: "beside",
            D: "between"
          },
          optionsZh: {
            A: "在……正上方",
            B: "在……後面",
            C: "在……旁邊",
            D: "在……之間（需接兩者）"
          },
          answer: "C",
          strategy: "【視覺合理性判斷】後句說「I could see her sad face clearly.（我可以清楚看到她難過的臉）」，代表座位角度能看見她的臉，排除背後與上方。",
          skill: "【解題技巧】逐一代入空間位置：\n• (A) above（在……上方）：上課不可能坐在別人頭頂上方。\n• (B) behind（在……後面）：只能看到背影，無法清楚看到臉。\n• (C) beside（在……旁邊）：坐隔壁可以清楚看見她難過的表情，最合理！\n• (D) between（在……之間）：必須接「兩者」（between A and B），後只接單數 her 不合語法。\n故選 (C)。"
        }
      ]
    },
    {
      groupId: "6-10",
      part: 1,
      label: "單題 第 6–10 題",
      title: "第一部分：單題（Q6–Q10）",
      titleZh: "推測副詞、疑問詞、動詞、過去進行式與形容詞搭配",
      genre: "單題｜字彙與文法",
      questions: [
        {
          id: 6,
          part: 1,
          topic: "字彙測驗・副詞",
          image: null,
          stem: "Mom: Honey, Melissa ______ missed the train because there is no sign of her at the station yet.\nDad: We should call her to see if she caught a later one.",
          stemZh: "媽媽：親愛的，Melissa 可能錯過火車了，因為車站裡還沒有她的蹤影。\n爸爸：我們應該打電話給她，看看她是否搭了晚一點的那班。",
          options: {
            A: "commonly",
            B: "probably",
            C: "usually",
            D: "wonderfully"
          },
          optionsZh: {
            A: "常見地",
            B: "可能地",
            C: "通常地",
            D: "極好地"
          },
          answer: "B",
          strategy: "【語氣判斷：推測 vs. 頻率】從 because 後「還不見人影」及爸爸回應「打電話確認看看（see if...）」，可知媽媽現在是在「猜測、推論」，要選表可能性的副詞。",
          skill: "【解題技巧】比較四個副詞：\n• (A) commonly（常見地）：不合單次推測語境。\n• (B) probably（可能、大概）：表達有根據的合理推測，完全吻合！\n• (C) usually（通常）：頻率副詞，指平常習慣，但本句是針對今天這班車的推測。\n• (D) wonderfully（極好地）：語意矛盾。\n故選 (B)。"
        },
        {
          id: 7,
          part: 1,
          topic: "文法・疑問詞選擇",
          image: null,
          stem: "There are two dresses in your bag. ______ would you like to wear to the party?",
          stemZh: "妳包包裡有兩件洋裝。妳想穿哪一件去派對？",
          options: {
            A: "What",
            B: "Which",
            C: "Why",
            D: "How"
          },
          optionsZh: {
            A: "什麼（無限定範圍）",
            B: "哪一個（有限定範圍）",
            C: "為什麼",
            D: "如何"
          },
          answer: "B",
          strategy: "【有無「限定範圍」】前句明確給出選擇範圍「two dresses in your bag（包包裡的兩件洋裝）」，在已知範圍中挑選「哪一個」必用 Which。",
          skill: "【解題技巧】\n• (A) What：範圍開放、沒有限定選項時使用。\n• (B) Which：在有限定範圍（兩件洋裝）中挑選「哪一件」，完全正確！\n• (C) Why：問原因，與「穿……去派對」不符。\n• (D) How：問方式，句中缺少 wear 的受詞。\n故選 (B)。"
        },
        {
          id: 8,
          part: 1,
          topic: "字彙測驗・動詞",
          image: null,
          stem: "I bought a new pair of glasses. It can ______ strong sunlight and keep it from hurting my eyes.",
          stemZh: "我買了一副新眼鏡。它能阻擋強烈陽光，避免傷害我的眼睛。",
          options: {
            A: "block",
            B: "lose",
            C: "send",
            D: "shine"
          },
          optionsZh: {
            A: "阻擋",
            B: "失去",
            C: "送出",
            D: "發亮、照耀"
          },
          answer: "A",
          strategy: "【動詞搭配 + 結果呼應】後句「keep it from hurting my eyes（防止它傷害我的眼睛）」暗示眼鏡對強烈陽光採取「擋掉、隔絕」的作用。",
          skill: "【解題技巧】\n• (A) block（阻擋、遮蔽）：block strong sunlight＝阻擋強光（如太陽眼鏡的功能），正解！\n• (B) lose（遺失）：語意不通。\n• (C) send（寄送）：語意不通。\n• (D) shine（照耀）：太陽才會照耀，眼鏡無法照耀陽光。\n故選 (A)。"
        },
        {
          id: 9,
          part: 1,
          topic: "文法・過去進行式",
          image: null,
          stem: "I saw Lisa at the park yesterday. She ______ with her friends happily under the big tree when I walked by.",
          stemZh: "我昨天在公園看到 Lisa。當我經過時，她正在那棵大樹下和朋友們開心地玩。",
          options: {
            A: "plays",
            B: "is playing",
            C: "was playing",
            D: "was going to play"
          },
          optionsZh: {
            A: "玩（現在簡單式）",
            B: "正在玩（現在進行式）",
            C: "當時正在玩（過去進行式）",
            D: "當時正要去玩（過去未來式）"
          },
          answer: "C",
          strategy: "【抓時間與動作重疊】① 時間鎖定過去：`saw / yesterday / when I walked by`；② 描述「當我走過去的那一刻，她正在做的動作」→ 用過去進行式 `was / were + V-ing`。",
          skill: "【解題技巧】\n• (A) plays、(B) is playing：皆為現在式，與 yesterday 不符，先刪！\n• (C) was playing（過去進行式）：精準表達「昨天我經過時，她正和朋友玩得開心」，正確！\n• (D) was going to play（正要去玩）：不合與朋友「happily under the big tree」正在玩的情境。\n故選 (C)。"
        },
        {
          id: 10,
          part: 1,
          topic: "字彙測驗・形容詞與片語",
          image: null,
          stem: "Nick is ______ for knowledge. He wants to know everything about the world and often checks out books about different topics from the library.",
          stemZh: "Nick 渴望知識。他想了解世界上的一切事物，常常從圖書館借閱不同主題的書。",
          options: {
            A: "famous",
            B: "helpful",
            C: "hungry",
            D: "ready"
          },
          optionsZh: {
            A: "有名的（famous for）",
            B: "有幫助的",
            C: "渴望的；飢餓的（hungry for）",
            D: "準備好的（ready for）"
          },
          answer: "C",
          strategy: "【詞義延伸與介系詞搭配】後句解釋「想了解世界的一切、常去圖書館借書」，代表他對知識有極強烈的「渴求」。注意 `be hungry for + N.`＝渴望某事物。",
          skill: "【解題技巧】\n• (A) famous（有名的）：be famous for 表「因……聞名」，但 Nick 是「想了解」，非因知識出名。\n• (B) helpful（有幫助的）：不接 for knowledge 表求知。\n• (C) hungry（渴望的）：be hungry for knowledge 是經典搭配「求知若渴」，完全符合後句！\n• (D) ready（準備好的）：語意不符合常借書了解世界的熱情。\n故選 (C)。"
        }
      ]
    },
    {
      groupId: "11-15",
      part: 1,
      label: "單題 第 11–15 題",
      title: "第一部分：單題（Q11–Q15）",
      titleZh: "不定代名詞、動詞語境、虛主詞、比較級與使役動詞",
      genre: "單題｜文法與字彙",
      questions: [
        {
          id: 11,
          part: 1,
          topic: "文法・不定代名詞 the others",
          image: null,
          stem: "All the students in the classroom are studying hard now. Two-thirds of them are reading, and ______ are doing their homework.",
          stemZh: "教室裡所有的學生現在都在用功讀書。其中三分之二在看書，其餘的正在寫作業。",
          options: {
            A: "another",
            B: "the ones",
            C: "the other",
            D: "the others"
          },
          optionsZh: {
            A: "另一個（單數、未指定）",
            B: "那些（無「其餘」含義）",
            C: "另一個（單數、指定）",
            D: "其餘的全部（複數、指定）"
          },
          answer: "D",
          strategy: "【總數明確 → 剩餘全選】① 範圍限定明確（All the students in the classroom）；② 動詞為複數 `are doing` → 指「剩下那三分之一的**全部**學生（複數）」，必須用 `the others`！",
          skill: "【解題技巧】\n• 看到 `All the students` 扣掉 `Two-thirds`（三分之二），剩下的「三分之一」是**有限定範圍且為複數**。\n• (A) another、(C) the other：皆為單數，不搭配 are doing。\n• (B) the ones：缺少「其餘全部」的對比語意。\n• (D) the others（＝the other students）：指剩下的全部複數學生，完全正確！\n故選 (D)。"
        },
        {
          id: 12,
          part: 1,
          topic: "字彙測驗・動詞",
          image: null,
          stem: "Alice: Mr. Wang is not in the office. How can I ______ him?\nMiss Yang: Just leave a note on the desk. He'll be back right away.\nAlice: OK. Thanks for telling me.",
          stemZh: "Alice：王先生不在辦公室。我要怎麼聯繫他呢？\n楊小姐：留一張紙條在桌上就可以了。他馬上就會回來。\nAlice：好的，謝謝妳告訴我。",
          options: {
            A: "cover",
            B: "present",
            C: "reach",
            D: "wave"
          },
          optionsZh: {
            A: "覆蓋、涵蓋",
            B: "呈現、贈送",
            C: "聯繫到、到達",
            D: "揮手"
          },
          answer: "C",
          strategy: "【對話情境 + 一詞多義】「人不在辦公室」→ 接著回答「leave a note on the desk（在桌上留紙條）」→ 反推問句是在問「我要怎麼**聯絡到**他？」。",
          skill: "【解題技巧】`reach` 除了「到達」，在職場與電話對話中常作「**聯繫到（某人）**」（= contact / get in touch with）：\n• (A) cover（覆蓋）\n• (B) present（呈現；報告）\n• (C) reach（聯繫上）：How can I reach him? 完全道地！\n• (D) wave（揮手）\n故選 (C)。"
        },
        {
          id: 13,
          part: 1,
          topic: "文法・虛主詞 it",
          image: null,
          stem: "All the members of the team strongly agree that ______ a must to make some changes in the program to meet the needs of the public.",
          stemZh: "團隊的所有成員都強烈同意，為了滿足大眾的需求，對這項計畫進行一些改變是絕對必要的。",
          options: {
            A: "it is",
            B: "it has",
            C: "this is",
            D: "that is"
          },
          optionsZh: {
            A: "它是（虛主詞 it + be 動詞）",
            B: "它有",
            C: "這是",
            D: "那是"
          },
          answer: "A",
          strategy: "【辨識虛主詞句型】看到後面出現 `a must（一件必須的事）+ to make some changes...（不定詞真主詞）`，立刻套用公式：`It is + 名詞／形容詞 + to V`。",
          skill: "【解題技巧】\n• 本句真正的主詞是後方不定詞片語 `to make some changes in the program to meet the needs of the public`。\n• 英文中**只能用虛主詞 `it`** 代替後面的不定詞真主詞，不可用 this 或 that（排除 C、D）。\n• `a must` 為名詞補語（「必須做的事」），前面需接 be 動詞 `is`，而非 has（排除 B）。\n故選 (A) it is。"
        },
        {
          id: 14,
          part: 1,
          topic: "文法・形容詞比較級",
          image: null,
          stem: "Since Pamela spent more time with her friends, she has become much ______ than before. We all like the lighter side of her.",
          stemZh: "自從 Pamela 花更多時間和朋友在一起後，她變得比以前不那麼嚴肅了。我們都喜歡她較輕鬆的一面。",
          options: {
            A: "less careful",
            B: "more careful",
            C: "less serious",
            D: "more serious"
          },
          optionsZh: {
            A: "較不小心的",
            B: "更小心的",
            C: "較不嚴肅的",
            D: "更嚴肅的"
          },
          answer: "C",
          strategy: "【反義線索對應】後句給出關鍵字 `the lighter side of her（她較輕鬆／開朗的一面）`，反推她「變得沒那麼嚴肅」→ 鎖定 `less`（較不）＋ `serious`（嚴肅的）。",
          skill: "【解題技巧】\n• `lighter side`（輕鬆愉快的一面）與 `serious`（嚴肅的）成對比，排除談「小心」的 (A)(B)。\n• 既然大家喜歡她輕鬆的一面，表示她現在變得「比較不嚴肅」，用降等比較級 `less serious`（排除相反的 D more serious）。\n故選 (C)。"
        },
        {
          id: 15,
          part: 1,
          topic: "文法・使役動詞 let",
          image: null,
          stem: "Betty: Mom, please ______ me go shopping with my friends this weekend, will you?\nMom: Okay, but only after you finish all of the homework.",
          stemZh: "Betty：媽，拜託讓我這週末和朋友去逛街好嗎？\n媽媽：好吧，但只能在妳寫完所有作業之後。",
          options: {
            A: "let",
            B: "tell",
            C: "make",
            D: "allow"
          },
          optionsZh: {
            A: "讓、允許（接原形 V）",
            B: "告訴（接 to V）",
            C: "強迫、使（接原形 V）",
            D: "允許（接 to V）"
          },
          answer: "A",
          strategy: "【動詞句型 + 語氣雙重檢查】① 先看受詞後面是**原形動詞 `go`**（不是 to go），馬上篩掉接 `to V` 的動詞（tell / allow）；② 再依「拜託媽媽同意」的語氣判斷 `let`（讓／允許）還是 `make`（強迫）。",
          skill: "【解題技巧】\n• 句型關卡：`tell / allow + O + to V`（本題是原形 `go`，直接排除 B、D）。\n• 語意關卡：`let` 與 `make` 都接原形 V，但 Betty 說 please 並得到媽媽回應 Okay，是在徵求同意「讓我去」，而非強迫（make）。\n故選 (A) let。"
        }
      ]
    },
    {
      groupId: "16-20",
      part: 1,
      label: "單題 第 16–20 題",
      title: "第一部分：單題（Q16–Q20）",
      titleZh: "條件句時態與簡答、名詞語境、花費動詞 it took、助動詞與一詞多義",
      genre: "單題｜文法與語意判讀",
      questions: [
        {
          id: 16,
          part: 1,
          topic: "文法・條件副詞子句（現在代未來）",
          image: null,
          stem: "Anna isn't sure if she can join the school trip, but I ______ if my parents say yes.",
          stemZh: "Anna 不確定她能不能參加校外教學，但我爸媽答應的話，我會去。",
          options: {
            A: "did",
            B: "do",
            C: "have",
            D: "will"
          },
          optionsZh: {
            A: "過去式助動詞",
            B: "現在式助動詞",
            C: "現在完成式助動詞",
            D: "未來式助動詞"
          },
          answer: "D",
          strategy: "【if 條件句：主要子句用未來式】看到 `if my parents say yes` 是「現在簡單式代替未來式」的條件子句，反推前面的主要子句（I ______）應該用未來式助動詞 `will`（省略 join the school trip）。",
          skill: "【解題技巧】\n• `I will (join the school trip) if my parents say yes.`\n• 在表達未來條件時，規則為「**主要子句用未來式 (will + V)，if 子句用現在簡單式**」。\n• (A) did 過去式、(B) do 現在習慣、(C) have 完成式，皆不符合尚未發生的校外教學。\n故選 (D) will。"
        },
        {
          id: 17,
          part: 1,
          topic: "字彙測驗・名詞（等分）",
          image: null,
          stem: "There were four people at the party. I cut the cake into ______, so each of us got one piece.",
          stemZh: "派對上有四個人。我把蛋糕切成四等分，這樣我們每個人都分到了一塊。",
          options: {
            A: "halves",
            B: "kinds",
            C: "quarters",
            D: "tops"
          },
          optionsZh: {
            A: "兩半（half 的複數）",
            B: "種類",
            C: "四分之一；四等分",
            D: "頂部"
          },
          answer: "C",
          strategy: "【數字邏輯對應】先圈出關鍵數字 `four people`（四個人）與 `each of us got one piece`（每人拿到一塊），推知蛋糕被切成「四份（quarters）」。",
          skill: "【解題技巧】\n• (A) halves：切成兩半，只夠 2 人分。\n• (B) kinds（種類）：cut into kinds 語意不合。\n• (C) quarters（四分之一、四等分）：1 顆蛋糕切成 4 等分，4 人剛好每人 1 塊！\n• (D) tops（頂端）：不合題意。\n故選 (C)。"
        },
        {
          id: 18,
          part: 1,
          topic: "文法・花費動詞 take",
          image: null,
          stem: "It ______ most of Uncle Sam's life to grow the biggest and sweetest apples successfully in town.",
          stemZh: "種出鎮上最大、最甜的蘋果花了山姆叔叔大半輩子的時間。",
          options: {
            A: "cost",
            B: "paid",
            C: "spent",
            D: "took"
          },
          optionsZh: {
            A: "花費（主詞為事物，受詞為金錢）",
            B: "支付（主詞為人）",
            C: "花費（主詞為人）",
            D: "花費（虛主詞 It + took + 時間 + to V）"
          },
          answer: "D",
          strategy: "【花費四大動詞口訣】看到 `It（虛主詞）+ ______ + most of Uncle Sam's life（時間）+ to grow...（不定詞）`，直接對口訣：「**事物／It + take + 人 + 時間 + to V**」。",
          skill: "【解題技巧】比較四個花費動詞：\n• (A) cost：事物 + cost + 人 + **金錢**（本題是時間 `life`）。\n• (B) paid：主詞必須是**人**（pay + 錢 + for）。\n• (C) spent：主詞必須是**人**（spend + 時間/錢 + V-ing）。\n• (D) took：It + took + (人) + 時間 + to V，完全吻合！\n故選 (D)。"
        },
        {
          id: 19,
          part: 1,
          topic: "文法・情態助動詞 should",
          image: null,
          stem: "Ted asks himself to get the best grade in every subject, but his parents don't think he ______ be so hard on himself. They just want him to enjoy learning.",
          stemZh: "Ted 要求自己每個科目都要拿最好的成績，但他的父母不認為他應該對自己這麼嚴苛。他們只想要他享受學習。",
          options: {
            A: "should",
            B: "might",
            C: "could",
            D: "will"
          },
          optionsZh: {
            A: "應該",
            B: "可能、也許",
            C: "能夠、可以",
            D: "將會"
          },
          answer: "A",
          strategy: "【語氣判讀：建議 vs. 推測】後句說父母「just want him to enjoy learning（只希望他享受學習）」，表示前面是在表達父母的觀點與建議：「他**不應該**對自己這麼嚴苛」。",
          skill: "【解題技巧】\n• (A) should（應該）：`don't think he should be so hard on himself`＝認為他不應該對自己這麼苛刻，完全符合父母立場！\n• (B) might（也許可能）：表示推測可能性，與父母態度不合。\n• (C) could（能夠）：表能力，非建議。\n• (D) will（將會）：表未來意願，不如 should 貼切。\n故選 (A)。"
        },
        {
          id: 20,
          part: 1,
          topic: "字彙・一詞多義判讀",
          image: null,
          stem: "Billy read the following sentences in a book, “He just __brushed__ off all their sharp words. Although they really hurt, he didn't mind and still did what he wanted to do.” Which “brush” has the same meaning as the one in the sentence?",
          stemZh: "Billy 在書中讀到以下句子：「他忽視了他們所有尖銳的字眼。雖然那些話真的很傷人，但他不在意，還是做了他想做的事。」哪一個 brush 和句子中的意思相同？",
          options: {
            A: "Remember to __brush__ off the mud on your shoes.",
            B: "How could you forget to __brush__ your teeth this morning again?",
            C: "Last night, he had a __brush__ with death. He was almost hit by a car.",
            D: "I made a mistake, so my girlfriend just __brushed__ me off. She didn't answer my call."
          },
          optionsZh: {
            A: "記得把你鞋上的泥巴刷掉。",
            B: "你怎麼可以今天早上又忘記刷牙？",
            C: "昨晚他和死亡擦身而過，差點被車撞。",
            D: "我犯了一個錯，所以我女朋友就忽視我了，她不接我電話。"
          },
          answer: "D",
          strategy: "【先由上下文定義目標詞，再帶回選項替換】題幹後句解釋 `he didn't mind and still did what he wanted to do`，可知引號裡的 `brushed off` 是抽象意思：「**不理會、忽視**」，而非字面「用刷子刷」。",
          skill: "【解題技巧】逐項判讀 brush 詞義：\n• (A) brush off the mud：字面「刷掉泥巴」。\n• (B) brush your teeth：字面「刷牙」。\n• (C) have a brush with death：名詞片語「與死神擦身而過」。\n• (D) brushed me off（搭配 She didn't answer my call）：抽象「**冷落、忽視、不理會**」，與題幹完全相同！\n故選 (D)。"
        }
      ]
    }
  ],
  part2Groups: [
    {
      groupId: "21-23",
      part: 2,
      isCloze: false,
      genre: "社群對話｜跨文化節慶",
      title: "Christmas in July — Yulefest in Australia",
      titleZh: "七月聖誕節：澳洲的尤爾節 (Yulefest)",
      images: [
        { src: "assets/reading/p21_23_chat.jpg", caption: "原卷圖表：July 25 — Roy 與 Zoe 的通訊軟體對話" }
      ],
      paragraphs: [
        {
          speaker: "Roy",
          gender: "male",
          en: "Happy Christmas!",
          zh: "聖誕快樂！"
        },
        {
          speaker: "Zoe",
          gender: "female",
          en: "Hey, I know Christmas is your favorite, but I never thought you would be crazy enough to have a Christmas party on a hot summer day, even in a heavy sweater!",
          zh: "嘿，我知道聖誕節是你最喜歡的節日，但我從來沒想過你會瘋狂到在炎熱的夏天開聖誕派對，還穿著厚厚的毛衣！"
        },
        {
          speaker: "Roy",
          gender: "male",
          en: "Actually, I'm in Australia now.",
          zh: "其實，我現在在澳洲。"
        },
        {
          speaker: "Zoe",
          gender: "female",
          en: "Oh, it's winter there, but Christmas is in December, isn't it?",
          zh: "哦，那裡現在是冬天，但聖誕節不是在十二月嗎？"
        },
        {
          speaker: "Roy",
          gender: "male",
          en: "Well, they still have a Christmas holiday in December. But it is hot at that time. They want to experience a cold Christmas, too, so someone started Christmas in July in the 1980s. They chose July because it is the coldest month of the year. Now in the City of the Blue Mountains, everyone joins in the fun, and Australians call it \"Yulefest.\" And today is the day!",
          zh: "嗯，他們十二月還是有聖誕假期。但那時候很熱。他們也想體驗寒冷的聖誕節，所以在 1980 年代有人開始了七月聖誕節。他們選七月因為那是一年中最冷的月份。如今在藍山（City of the Blue Mountains），每個人都一起玩樂，澳洲人稱它為「Yulefest」。而今天剛好就是那一天！"
        },
        {
          speaker: "Zoe",
          gender: "female",
          en: "Wow, they have two very different Christmases! One is with shorts, and the other is with sweaters.",
          zh: "哇，他們有兩個完全不同的聖誕節！一個穿短褲，另一個穿毛衣。"
        },
        {
          speaker: "Roy",
          gender: "male",
          en: "That's right. It's not just on July 25th—Australia celebrates Christmas all through July. People can see Christmas trees everywhere, and they can enjoy Christmas meals or go to Christmas parties all month long.",
          zh: "沒錯。這不僅僅是在七月二十五日這一天——澳洲整個七月都在慶祝聖誕節。人們到處都能看到聖誕樹，而且一整個月都能享用聖誕大餐或參加聖誕派對。"
        },
        {
          speaker: "Zoe",
          gender: "female",
          en: "Cool. Well, Happy Yulefest!",
          zh: "好酷喔。那麼，祝你 Yulefest 快樂！"
        }
      ],
      vocab: [
        { word: "sweater", pos: "n.", zh: "毛衣" },
        { word: "Australia", pos: "n.", zh: "澳洲" },
        { word: "experience", pos: "v.", zh: "體驗" },
        { word: "celebrate", pos: "v.", zh: "慶祝" },
        { word: "month", pos: "n.", zh: "月份" },
        { word: "everywhere", pos: "adv.", zh: "到處" }
      ],
      questions: [
        {
          id: 21,
          part: 2,
          stem: "What can we know about \"Yulefest\" in Australia from the talks?",
          stemZh: "從這段對話中，我們可以得知關於澳洲「Yulefest」的什麼資訊？",
          options: {
            A: "Many people in Australia celebrate it.",
            B: "People in Australia celebrate it at church.",
            C: "The first Yulefest started a few years ago.",
            D: "People celebrate it all the winter in Australia."
          },
          optionsZh: {
            A: "澳洲有很多人慶祝它。",
            B: "澳洲人在教堂裡慶祝它。",
            C: "第一次的 Yulefest 是在幾年前開始的。",
            D: "澳洲人整個冬天都在慶祝它。"
          },
          answer: "A",
          strategy: "【細節核對 + 絕對字眼排除】逐項檢查對話中的「地點、年代、時間長度」，特別留意 `church`（未提及）、`a few years ago`（年代錯）、`all the winter`（範圍過度誇大）。",
          skill: "【解題技巧】\n• (A) 對話提到 `everyone joins in the fun`、`Australia celebrates Christmas all through July` → 許多人一起慶祝，正確！\n• (B) 文中完全沒有提到教堂（church）。\n• (C) 始於 `in the 1980s`（1980 年代），不是幾年前。\n• (D) 只在「七月（all through July）」慶祝，並非整個冬天（6–8 月）。\n故選 (A)。"
        },
        {
          id: 22,
          part: 2,
          stem: "Why did Zoe say people in Australia \"have two very different Christmases\"?",
          stemZh: "為什麼 Zoe 說澳洲人「有兩個非常不同的聖誕節」？",
          options: {
            A: "They have two kinds of Christmas trees.",
            B: "They celebrate Christmas in special ways.",
            C: "They celebrate Christmas in two different seasons.",
            D: "Some of them go to other countries during Christmas."
          },
          optionsZh: {
            A: "他們有兩種聖誕樹。",
            B: "他們用特別的方式慶祝聖誕節。",
            C: "他們在兩個不同的季節慶祝聖誕節。",
            D: "他們有些人會在聖誕節時去其他國家。"
          },
          answer: "C",
          strategy: "【前後句緊鄰解釋法】看到引號句 `have two very different Christmases!`，立刻讀緊跟在後面的補充句：`One is with shorts, and the other is with sweaters.`（穿短褲 vs. 穿毛衣 → 夏天 vs. 冬天）。",
          skill: "【解題技巧】\n• 十二月（夏天、熱、穿短褲）與七月（冬天、最冷、穿毛衣）代表**兩個不同的季節**。\n• (A) 沒說兩種聖誕樹；(B) 過於籠統，未點出穿著與季節對比；(D) 沒提去別的國家。\n故選 (C)。"
        },
        {
          id: 23,
          part: 2,
          stem: "Who may be in Australia in July?",
          stemZh: "誰可能在七月的時候身處澳洲？",
          options: {
            A: "Helen: Is it really Christmas? It is strange to see people singing Christmas songs at church on so hot a day.",
            B: "Maria: I totally forgot the weather here is different from the weather in the USA, and I was surprised to see Christmas trees!",
            C: "Ryan: I'm at a party with my friends at the beach now. We are wearing Christmas hats and taking lots of pictures. Oh, a Santa is surfing!",
            D: "Peter: I remember Mr. Hilton told us in class that the seasons are different here, so I brought heavy coats. But a guy here told me this is not the coldest month of the year."
          },
          optionsZh: {
            A: "Helen：真的是聖誕節嗎？在這麼熱的天氣看到大家在教堂唱聖誕歌好怪。",
            B: "Maria：我完全忘了這裡的天氣跟美國不一樣，而且看到聖誕樹讓我好驚訝！",
            C: "Ryan：我現在跟朋友在海邊開派對，我們戴著聖誕帽拍照，喔，還有聖誕老人在衝浪！",
            D: "Peter：我記得老師說這裡季節不同，所以我帶了厚外套，但當地人說這不是一年中最冷的月份。"
          },
          answer: "B",
          strategy: "【建立情境檢核表】題目問「**澳洲的七月**」，請抓住對話中的 3 個核心事實：① 天氣**冷**（冬天，最冷的月份）；② **不是**海邊炎熱衝浪；③ 到處能看到**聖誕樹**。",
          skill: "【解題技巧】\n• (A) `so hot a day` → 錯！澳洲七月是冬天（冷），十二月才熱。\n• (B) 北半球美國七月是夏天，澳洲七月是冬天且到處有聖誕樹 → 完全符合！\n• (C) 海邊穿聖誕帽、聖誕老人衝浪 → 是澳洲「十二月（夏天）」的場景。\n• (D) `not the coldest month` → 錯！Roy 明確說 `July ... is the coldest month of the year`。\n故選 (B)。"
        }
      ]
    },
    {
      groupId: "24-25",
      part: 2,
      isCloze: false,
      genre: "資訊告示牌｜機場通關",
      title: "Passport Check Machine — Star Nation",
      titleZh: "護照檢查機器與合格護照說明",
      images: [
        { src: "assets/reading/p24_25_passport.jpg", caption: "原卷圖表：Star Nation 機場護照檢查機器與合格護照標示" }
      ],
      paragraphs: [
        {
          en: "Passport Check Machine\nStep 1: Scan the passport → Collect the ticket\nStep 2: Go to SmartGate → Put the ticket → Enter Star Nation",
          zh: "護照檢查機器\n步驟 1：掃描護照 → 取出票券\n步驟 2：前往智慧閘門 → 放入票券 → 進入星星國"
        },
        {
          en: "Eligible Passports:\n• Ages 10+: Star Nation (star icon)\n• Ages 16+: Sun, Moon, Cloud, River, Mountain, Tree, Leaf, Flower, Grass Nations\n\nPeople with children younger than the above, go straight to the Family Line.",
          zh: "有效的護照：\n• 十歲以上：星星國（星星圖示）\n• 十六歲以上：太陽國、月亮國、雲朵國、河流國、山國、樹木國、樹葉國、花朵國、草國\n\n帶有孩子年齡小於上述年齡的人，請直接前往家庭排隊通道（Family Line）。"
        }
      ],
      vocab: [
        { word: "passport", pos: "n.", zh: "護照" },
        { word: "scan", pos: "v.", zh: "掃描" },
        { word: "eligible", pos: "adj.", zh: "合格的" },
        { word: "collect", pos: "v.", zh: "領取、收集" },
        { word: "straight", pos: "adv.", zh: "直接地" }
      ],
      questions: [
        {
          id: 24,
          part: 2,
          stem: "Who has an eligible passport to use the SmartGate?",
          stemZh: "誰持有合格的護照可以使用智慧閘門（SmartGate）？",
          options: {
            A: "A 12-year-old with a Star Nation passport.",
            B: "A 14-year-old with a Tree Nation passport.",
            C: "A 10-year-old with a Grass Nation passport.",
            D: "An 8-year-old with a Mountain Nation passport."
          },
          optionsZh: {
            A: "一位持有星星國護照的 12 歲小孩。",
            B: "一位持有樹木國護照的 14 歲少年。",
            C: "一位持有草國護照的 10 歲小孩。",
            D: "一位持有山國護照的 8 歲小孩。"
          },
          answer: "A",
          strategy: "【年齡 × 國家圖示交叉核對】先分兩組看年齡門檻：`Star Nation` 只要 **10+**；其他 9 個圖示國家（包含樹、草、山）都必須 **16+**！",
          skill: "【解題技巧】逐項代入檢查：\n• (A) 星星國（Star Nation）需 10+，12 歲達標 ✓！\n• (B) 樹木國（Tree Nation）需 16+，14 歲未滿 ✗。\n• (C) 草國（Grass Nation）需 16+，10 歲未滿 ✗。\n• (D) 山國（Mountain Nation）需 16+，8 歲未滿 ✗。\n故選 (A)。"
        },
        {
          id: 25,
          part: 2,
          stem: "Mr. and Mrs. Huang and their 15-year-old son are from the Sun Nation. They just arrived at the Star Nation Airport. What should they do next?",
          stemZh: "黃先生、黃太太和他們 15 歲的兒子來自太陽國。他們剛抵達星星國機場，接下來應該怎麼做？",
          options: {
            A: "Use the SmartGate.",
            B: "Go to the Family Line.",
            C: "Wait until their son is older.",
            D: "Scan their son's passport first."
          },
          optionsZh: {
            A: "使用智慧閘門。",
            B: "前往家庭排隊通道。",
            C: "等到兒子長大一點。",
            D: "先掃描兒子的護照。"
          },
          answer: "B",
          strategy: "【必看圖表底部小字規則】太陽國（Sun Nation）屬於右欄 `Ages 16+`，兒子 15 歲未達 16 歲 → 立刻讀右下角例外規則：`People with children younger than the above, go straight to the Family Line.`",
          skill: "【解題技巧】\n• 太陽國門檻是 16 歲以上，他們的兒子只有 15 歲（`younger than the above`）。\n• 告示牌明確指示：同行孩童低於規定年齡者，直接前往 **Family Line（家庭通道）**。\n• (A)(D) 都不適用；(C) 不合理。\n故選 (B)。"
        }
      ]
    },
    {
      groupId: "26-27",
      part: 2,
      isCloze: false,
      genre: "漫畫故事｜原住民傳說",
      title: "Siliq — The Greatest Bird",
      titleZh: "占卜鳥希利克（Siliq）：最厲害的鳥",
      images: [
        { src: "assets/reading/p26_27_comic.jpg", caption: "原卷圖表：Siliq 與泰雅族祖先傳說漫畫（1–13 格）" }
      ],
      paragraphs: [
        {
          en: "1. A long time ago, lots of animals and all kinds of birds lived happily together in the deep mountains in Taiwan.\n2. One day, a bird said something when other birds were singing happily. \"Who is the greatest bird? Do you guys want to know that? Let's see who can push that big rock down to the bottom of the mountain!\"\n3. \"Ok!\" \"Good!\" \"Go!\"\n4. \"I'll try first.\"\n5. \"Well, maybe next time.\"",
          zh: "1. 很久以前，有很多動物和各種鳥類，在臺灣的深山裡一起過著快樂的生活。\n2. 有一天，當鳥兒們在快樂歡唱時，有一隻鳥說了：「誰是最厲害的鳥？你們大家想知道嗎？我們看看誰可以把那顆巨石推下山底吧！」\n3. 「好！」「不錯！」「上吧！」\n4. 「我先來試試。」\n5. 「嗯，也許下次吧。」"
        },
        {
          en: "6. \"My turn!\"\n7. (The eagle tries to push the rock.)\n8. \"I give up. It's not possible.\"\n9. Many other birds also tried, but they all failed.\n10. Siliq: \"Let me try it!\"",
          zh: "6. 「輪到我了！」\n7. （老鷹嘗試推巨石。）\n8. 「我放棄。根本不可能啊。」\n9. 很多其它的鳥也嘗試看看，但都失敗了。\n10. 希利克鳥（Siliq）：「讓我試試吧！」"
        },
        {
          en: "11. Siliq: \"jhih- jhih-\" (It pushes the rock down!) Other bird: \"How could it be possible?\"\n12. \"God sent him here!\" \"He is the greatest bird!\"\n13. Later, Atayal ancestors learned about that, and they believed the greatest bird could help fix people's problems, too. From then on, before they did something important, they would listen to the calls of Siliq.\nsi— si— → It's OK to go.\njhih- jhih- → Don't do it.",
          zh: "11. Siliq：「吱—吱—」（把巨石推下去了！）其他鳥：「怎麼可能？」\n12. 「神派他來這裡的！」「他是最厲害的鳥！」\n13. 之後，泰雅族祖先知道了這件事，而且他們相信這隻最厲害的鳥也可以幫忙處理人類的問題。從那時起，在他們做重要的事之前，會去聽希利克鳥的叫聲。\n希—希— → 可以行動。\n吱—吱— → 不要做。"
        }
      ],
      vocab: [
        { word: "Atayal ancestor", pos: "phr.", zh: "泰雅族祖先" },
        { word: "likely", pos: "adj.", zh: "可能的" },
        { word: "describe", pos: "v.", zh: "描述" },
        { word: "greatest", pos: "adj.", zh: "最厲害的、最偉大的" },
        { word: "fail", pos: "v.", zh: "失敗" },
        { word: "give up", pos: "phr.", zh: "放棄" }
      ],
      questions: [
        {
          id: 26,
          part: 2,
          stem: "Where are we most likely to see the comic?",
          stemZh: "我們最有可能在哪裡看到這篇漫畫？",
          options: {
            A: "At a pet shop.",
            B: "At an art school.",
            C: "At a history museum.",
            D: "At a metro station in Taipei."
          },
          optionsZh: {
            A: "在寵物店。",
            B: "在藝術學校。",
            C: "在歷史博物館。",
            D: "在臺北捷運站。"
          },
          answer: "C",
          strategy: "【推論出處：抓主題核心詞】整篇漫畫聚焦在「臺灣原住民泰雅族祖先（Atayal ancestors）的傳統信仰與歷史傳說」，推斷最有可能刊登／展示的場所。",
          skill: "【解題技巧】\n• 第 13 格明確點出文化與歷史脈絡：`Later, Atayal ancestors learned about that...`（泰雅族祖先的鳥占習俗）。\n• (A) 寵物店、(B) 美術學校、(D) 臺北捷運站皆與原住民族歷史文化傳說無關。\n• (C) history museum（歷史博物館）最符合！\n故選 (C)。"
        },
        {
          id: 27,
          part: 2,
          stem: "Ricky read the comic and liked the story very much. He was thinking about which words to describe Siliq—a common one with a great mind. He asked AI, and it gave him four choices. Which one should he use to describe Siliq?",
          stemZh: "Ricky 讀了漫畫很喜歡這個故事。他在想用哪個片語來形容 Siliq——一隻外表平凡卻很有智慧的鳥。他問了 AI，AI 給他四個選項。他應該用哪一個來形容 Siliq？",
          options: {
            A: "A smart dog. It means someone is good at tricking others.",
            B: "A white elephant. It means something is expensive but not useful at all.",
            C: "A sitting duck. It means someone is weak and people like to attack him / her.",
            D: "A dark horse. It means someone looks common but is actually good at something."
          },
          optionsZh: {
            A: "聰明狗（指擅長欺騙別人的人）。",
            B: "白象（指昂貴卻完全沒用的東西）。",
            C: "待宰羔羊／坐著的鴨子（指弱小容易被攻擊的人）。",
            D: "黑馬（指看起來平凡無奇，其實卻非常擅長某事的人）。"
          },
          answer: "D",
          strategy: "【讀懂題幹同義定義】這題**不需要**背過這四個片語！題幹已經直接告訴你定義：`a common one with a great mind`（平凡但有厲害頭腦），直接對照選項中的英文解釋！",
          skill: "【解題技巧】故事中 Siliq 體型小小、大家都在笑牠，結果連老鷹都失敗了，牠卻成功推下巨石（出乎意料的強者）：\n• (A) 擅長騙人 ✗\n• (B) 昂貴沒用 ✗\n• (C) 弱小容易被攻擊 ✗\n• (D) **A dark horse**：`looks common but is actually good at something`（看似平凡卻深藏不露），完美對應！\n故選 (D)。"
        }
      ]
    },
    {
      groupId: "28-30",
      part: 2,
      isCloze: false,
      genre: "生活對話｜殺價與慣用語",
      title: "Buying a Purple Dress",
      titleZh: "買紫色長洋裝：殺價與實用慣用語",
      images: [],
      paragraphs: [
        {
          speaker: "Clerk",
          gender: "female",
          en: "Come take a look! We have many pretty dresses and skirts.",
          zh: "來看看！我們有很多漂亮的洋裝和裙子。"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "Wow! The long purple dress is so beautiful. I can wear it to my best friend's party! How much is it?",
          zh: "哇！這件紫色的長洋裝好美。我可以穿它去我好朋友的派對！多少錢？"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "Let me see, it is 85 dollars.",
          zh: "我看看喔，85 美元。"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "Wow. __The price is too steep__. Can you give me a lower price?",
          zh: "哇，這個價格太高了。你可以算我便宜一點嗎？"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "Sorry. The dress is from France, and it has the best design.",
          zh: "不行。這件洋裝來自法國，而且有最棒的設計耶。"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "That's true. It feels so great, but I have to __stick to my budget__. As a wife and mother, I have to think twice before taking action, you know. Can't the price go any lower? I just live around the corner; I come here very often.",
          zh: "沒錯。摸起來很棒，但我必須謹守預算。身為一個太太和媽媽，我得再三考慮，你知道的。價格不能再低嗎？我就住在轉角，我很常來耶。"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "Well, all right. I saw you before. Then, how about 80 dollars?",
          zh: "嗯，好吧。我以前看過妳。80 美元如何？"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "Well, that is still too high. How about 60 dollars?",
          zh: "嗯，還是太貴。60 美元呢？"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "That's __out of the question__. Do you know Cindy Claude, the actress? She wore a dress like this to the Oscar Award. The reporter said that dress was 500 dollars! Seriously speaking, you can't find a prettier dress than this.",
          zh: "那是不可能的。妳知道女演員 Cindy Claude 嗎？她穿了像這樣的洋裝去奧斯卡頒獎典禮。記者說她的禮服要 500 美元！說真的，妳找不到比這件更美的洋裝了。"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "But I am not Cindy Claude; I am just a stay-at-home mom. My husband will go crazy if he knows I spend so much money on a dress. He will __hit the roof__. Let's say... 65 dollars?",
          zh: "但我不是 Cindy Claude，我只是家庭主婦。如果我先生知道我花那麼多錢在洋裝上，他會抓狂的，他會氣翻天。我們再看看……65 美元？"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "Well, three more dollars, and it's a deal. That is the best I can do.",
          zh: "嗯，再加 3 美元，那就成交。最好只能這樣了。"
        },
        {
          speaker: "Emily",
          gender: "female",
          en: "Done! I'll take it and pay in cash. Here you go.",
          zh: "成交！我買了，付現。錢給妳。"
        },
        {
          speaker: "Clerk",
          gender: "female",
          en: "Thanks. The receipt is in the bag. Have a nice day.",
          zh: "謝謝。收據在袋子裡面。祝妳有美好的一天。"
        }
      ],
      vocab: [
        { word: "design", pos: "n.", zh: "設計" },
        { word: "cash", pos: "n.", zh: "現金" },
        { word: "receipt", pos: "n.", zh: "收據" },
        { word: "budget", pos: "n.", zh: "預算" },
        { word: "steep", pos: "adj.", zh: "（價格）過高的；陡峭的" },
        { word: "according to", pos: "phr.", zh: "根據" }
      ],
      questions: [
        {
          id: 28,
          part: 2,
          stem: "How much did Emily save in the end?",
          stemZh: "Emily 最後總共省了多少錢？",
          options: {
            A: "$17.",
            B: "$25.",
            C: "$37.",
            D: "$68."
          },
          optionsZh: {
            A: "17 美元。",
            B: "25 美元。",
            C: "37 美元。",
            D: "68 美元。"
          },
          answer: "A",
          strategy: "【數字追蹤計算 + 看清問題】問的是 **save（省下多少）**，不是最後付多少！列出「原價」與「成交價」相減：原價 `$85`，最後 Emily 出 `$65`，店員說 `three more dollars`。",
          skill: "【解題技巧】\n1. 原價：85 美元。\n2. 成交價：Emily 喊 65 美元 ＋ 店員要求再加 3 美元 = **68 美元**（小心陷阱選項 D $68 是付出去的錢！）。\n3. 省下的金額：85 − 68 = **17 美元**。\n故選 (A)。"
        },
        {
          id: 29,
          part: 2,
          stem: "Which is NOT true according to the reading?",
          stemZh: "根據這篇閱讀，下列哪一項敘述「不」正確？",
          options: {
            A: "When we say __the price is too steep__, that means the price is too high.",
            B: "If we say something is __out of the question__, it means the thing is possible.",
            C: "When Helen knew that her son cheated on the test, she really __hit the roof__.",
            D: "Rita always __sticks to her budget__, so she always makes a plan about her money at the beginning of the month."
          },
          optionsZh: {
            A: "說價格太 steep 代表價格太高。",
            B: "說某事是 out of the question 代表這件事是有可能的。",
            C: "當 Helen 知道兒子考試作弊時，她真的氣翻天（hit the roof）。",
            D: "Rita 總是遵守預算（sticks to her budget），所以她每月初都會規劃金錢。"
          },
          answer: "B",
          strategy: "【反向題 NOT true + 上下文猜慣用語】先圈出大寫 `NOT true`，再把四個劃線片語放回原對話的語氣核對意思。",
          skill: "【解題技巧】\n• (A) Emily 說 `The price is too steep. Can you give me a lower price?` → 價格太高，正確。\n• (B) 聽到殺價 60 美元，店員立刻搬出 500 美元奧斯卡禮服拒絕：`That's out of the question.` → 意思是「**不可能**」，選項卻寫 `possible`，**錯誤！**\n• (C) 前句寫 `go crazy` → `hit the roof` 意思是氣到屋頂（暴怒），正確。\n• (D) `stick to my budget` → 遵守預算、精打細算，正確。\n故選 (B)。"
        },
        {
          id: 30,
          part: 2,
          stem: "What can we know from the dialogue?",
          stemZh: "從這段對話中，我們可以得知什麼？",
          options: {
            A: "Emily bought the dress at a lower price.",
            B: "The clerk planned to sell the black skirt to Emily.",
            C: "Emily chose to pay by card, but the clerk asked her to pay in cash.",
            D: "Cindy Claude comes from France. She is good at designing clothes."
          },
          optionsZh: {
            A: "Emily 以較低的價格買下了那件洋裝。",
            B: "店員計畫要把黑色裙子賣給 Emily。",
            C: "Emily 選擇刷卡，但店員要求她付現。",
            D: "Cindy Claude 來自法國，她很擅長設計衣服。"
          },
          answer: "A",
          strategy: "【細節張冠李戴檢核】會考最愛把文章中的兩個名詞亂配（顏色、國籍、職業、付款方式），逐項回原文驗證。",
          skill: "【解題技巧】\n• (A) 原價 85 美元，最後 68 美元成交 → 以較低價買到，正確！\n• (B) 賣的是 **purple dress（紫色洋裝）**，不是黑色裙子。\n• (C) Emily 是**主動**說 `pay in cash`，文中沒提刷卡。\n• (D) 來自法國的是「洋裝」，Cindy Claude 是「女演員（actress）」，不是設計師。\n故選 (A)。"
        }
      ]
    },
    {
      groupId: "31-33",
      part: 2,
      isCloze: false,
      genre: "資訊圖表｜科普知識",
      title: "Fun Honey Facts, Benefits & History",
      titleZh: "蜂蜜小知識、益處與甜蜜歷史",
      images: [
        { src: "assets/reading/p31_33_honey.jpg", caption: "原卷圖表：蜂巢資訊圖表（Fun Honey Facts / Honey Benefits / Sweet Beginning）" }
      ],
      paragraphs: [
        {
          en: "Fun Honey Facts:\n• To make a pound of honey, a bee has to fly 50,000 miles, visiting about 2 million flowers.\n• Honey comes in different colors from light to dark. Darker honey has stronger smells and tastes.\n• If babies younger than 1 year old have honey, they can be very sick. Cats shouldn't eat honey, either.",
          zh: "有趣的蜂蜜真相：\n• 為了製作一磅的蜂蜜，一隻蜂要飛 50,000 英里，採探大約 2 百萬朵花。\n• 蜂蜜可呈現由淺到深的不同顏色。深色蜂蜜的味道和口感比較重。\n• 如果一歲以下的嬰兒食用蜂蜜，會引發嚴重身體不適。貓也不應該吃蜂蜜。"
        },
        {
          en: "Honey __Benefits__:\n• Honey brings great smells to food and stops food from losing moisture.\n• People use honey to treat a sore throat or stop coughs. It also helps treat burns or wounds.\n• Honey is good for skin, nails and hair. It keeps moisture in and makes you stay young.",
          zh: "蜂蜜的益處：\n• 蜂蜜可為食物增添風味並防止食物失去水分。\n• 人們使用蜂蜜治療喉嚨痛或止咳。蜂蜜也可以治療燙傷或傷口。\n• 蜂蜜對皮膚、指甲和頭髮有益。它可以保持水分並使人保持年輕。"
        },
        {
          en: "Sweet Beginning:\n• About 5,000 years ago, people in Egypt first kept bees for honey.\n• The Greeks started to use honey as food and medicine about 2,500 years ago.\n• Before sugar came in the 1200s, people in Europe used honey as one of the ways to make food sweet.",
          zh: "甜蜜的開始：\n• 大約在 5,000 年前，埃及人最先開始養蜂以取得蜂蜜。\n• 2,500 年前，希臘人開始將蜂蜜當作食物和藥物來使用。\n• 在西元 1200 年代糖出現之前，歐洲人用蜂蜜來讓食物變甜的一種方式。"
        }
      ],
      vocab: [
        { word: "benefit", pos: "n.", zh: "益處、好處" },
        { word: "moisture", pos: "n.", zh: "溼度、水分" },
        { word: "cough", pos: "n. / v.", zh: "咳嗽" },
        { word: "wound", pos: "n.", zh: "傷口" },
        { word: "skin", pos: "n.", zh: "皮膚" },
        { word: "medicine", pos: "n.", zh: "藥物" }
      ],
      questions: [
        {
          id: 31,
          part: 2,
          stem: "What does __benefit__ mean in the reading?",
          stemZh: "這篇閱讀中的「benefit」是什麼意思？",
          options: {
            A: "Changing the shapes of things.",
            B: "Keeping people's hair growing.",
            C: "Being good or bad at something.",
            D: "Being helpful or good for people."
          },
          optionsZh: {
            A: "改變事物的形狀。",
            B: "讓人的頭髮持續生長。",
            C: "擅長或不擅長某件事。",
            D: "對人有幫助或有益處的。"
          },
          answer: "D",
          strategy: "【標題向下歸納法】`Honey Benefits` 是第二排的小標題，快速把下面 3 個蜂巢的共同方向（增添風味、治喉嚨痛／傷口、保養皮膚保持年輕）歸納成一句核心概念。",
          skill: "【解題技巧】下面三格全部都是蜂蜜「**對人們有幫助的好處**」：\n• (A) 改形狀 ✗\n• (B) 只有提到對頭髮有益，範圍太窄且沒說生髮 ✗\n• (C) 擅長或不擅長 ✗\n• (D) `Being helpful or good for people`（對人有幫助／好處），完美概括！\n故選 (D)。"
        },
        {
          id: 32,
          part: 2,
          stem: "The use of honey has a long history. Which is true about it?",
          stemZh: "蜂蜜的使用有很長的歷史。關於這點，下列哪一項是正確的？",
          options: {
            A: "The Greeks first kept bees for honey.",
            B: "Honey was both food and medicine for the Greeks.",
            C: "People in Egypt only caught bees in plants and flowers.",
            D: "People in Europe started to use honey in cooking in the 1200s."
          },
          optionsZh: {
            A: "希臘人最先開始養蜂取蜜。",
            B: "對希臘人來說，蜂蜜既是食物也是藥物。",
            C: "埃及人只在植物和花叢中捕捉蜜蜂。",
            D: "歐洲人在 1200 年代開始將蜂蜜用於烹飪。"
          },
          answer: "B",
          strategy: "【精準定位 Sweet Beginning】抓「國家（Egypt / Greeks / Europe）× 動作 × 時間（5,000 / 2,500 / before 1200s）」三欄比對，防範 `Before` 被偷換。",
          skill: "【解題技巧】\n• (A) 最先養蜂取蜜的是 **Egypt（埃及人）**，不是希臘人。\n• (B) `The Greeks started to use honey as food and medicine` → 既是食物也是藥物，完全正確！\n• (C) 埃及人是「**kept bees**（養蜂）」，而非只抓野生蜜蜂。\n• (D) 是「**Before** sugar came in the 1200s（1200 年代糖出現**之前**）」就已使用，非 1200 年代才開始。\n故選 (B)。"
        },
        {
          id: 33,
          part: 2,
          stem: "What do we know from the reading?",
          stemZh: "從這篇閱讀中我們可以得知什麼？",
          options: {
            A: "Some animals can't eat honey because it has a strong taste.",
            B: "Honey is good for you, but the sugar in it may make you fat.",
            C: "Bees have to fly for a longer time to get honey when the weather is cold.",
            D: "If you love the strong smell and taste of honey, you can choose dark honey."
          },
          optionsZh: {
            A: "有些動物不能吃蜂蜜因為味道太強烈。",
            B: "蜂蜜對你很好，但裡面的糖可能讓你變胖。",
            C: "天氣冷時蜜蜂必須飛更長的時間才能採蜜。",
            D: "如果你喜歡氣味和味道較重的蜂蜜，可以選擇深色蜂蜜。"
          },
          answer: "D",
          strategy: "【排除「無中生有」選項】這題考「文本證據」，凡是常識看似對但**文章沒寫**的（如「糖會變胖」、「天冷飛更久」），一律劃掉！",
          skill: "【解題技巧】逐項核對 Fun Honey Facts：\n• (A) 文中只說貓不能吃，**沒寫原因**是因為味道強烈。\n• (B) 文中完全沒提蜂蜜會讓人變胖。\n• (C) 文中完全沒提天氣冷時的飛行時間。\n• (D) 原文：`Darker honey has stronger smells and tastes.`（深色蜂蜜氣味與味道較強），完全吻合！\n故選 (D)。"
        }
      ]
    },
    {
      groupId: "34-36",
      part: 2,
      isCloze: false,
      genre: "比較表格｜文化與禮儀",
      title: "Table Manners in Taiwan and Japan",
      titleZh: "臺灣與日本的餐桌禮儀比較",
      images: [
        { src: "assets/reading/p34_36_table.jpg", caption: "原卷圖表：臺灣與日本餐桌禮儀（dos & don'ts）對照表" }
      ],
      paragraphs: [
        {
          en: "Ernest just traveled back from Japan last week. When he stayed in Japan, he found Japanese table manners are special. They are different from ours in Taiwan. To know more about them, he surfed the Internet and found some interesting facts below.",
          zh: "Ernest 上週剛從日本旅行回來。當他待在日本時，他發現日本的用餐禮儀很特別，跟我們臺灣的禮儀不同。為了了解更多用餐禮儀，他上網搜尋資料，並發現了下方一些有趣的事實。"
        },
        {
          en: "Taiwan — dos:\n• Senior people eat first.\n• Share food with each other.\n• Welcome leftover packing.\n• Leftovers on Chinese New Year's Eve mean living a better life in the coming new year.\n• Feel free to talk loudly.\n\nTaiwan — don'ts:\n• Make noises while eating.\n• Knock on bowls or plates with chopsticks.\n• Turn over a fish on the plate in a fisherman's family.\n• Put your chopsticks up straight in a bowl of rice.\n• Share food with your own chopsticks.",
          zh: "臺灣 — 應做的事項 (dos)：\n• 長輩先用餐。\n• 彼此分享食物。\n• 接受打包剩菜。\n• 除夕夜留下剩菜象徵接下來的新一年生活富足。\n• 可以自在地大聲交談。\n\n臺灣 — 不應做的事項 (don'ts)：\n• 吃飯時發出聲音。\n• 用筷子敲碗或敲盤子。\n• 在漁民家庭中將盤子裡的魚翻面。\n• 把你的筷子豎直地插進一碗飯裡。\n• 用自己的筷子夾菜給別人吃。"
        },
        {
          en: "Japan — dos:\n• Say \"itadakimasu\" before meals.\n• Say \"Kanpai\" before drinking liquor.\n• Eat your own food only.\n• Make noises while eating ramen or soup.\n• Eat slowly and eat up all the food to show your respect for the cook.\n\nJapan — don'ts:\n• Pass the food on to people with chopsticks.\n• Eat while walking on the roads or streets.\n• Talk while eating.\n• Stand your chopsticks in your food.\n• Point at someone with chopsticks.\n• Pack up food for your family.",
          zh: "日本 — 應做的事項 (dos)：\n• 吃飯前說「我開動了」。\n• 喝酒前說「乾杯」。\n• 只吃屬於自己的食物。\n• 吃拉麵或喝湯時發出聲音。\n• 慢慢吃，而且食物要吃完表示對料理人員的尊重。\n\n日本 — 不應做的事項 (don'ts)：\n• 用筷子把食物直接傳給別人。\n• 在路上或街上一邊走路一邊吃東西。\n• 吃飯時講話。\n• 把筷子插進食物中。\n• 用筷子指著別人。\n• 打包食物帶回家給家人。"
        }
      ],
      vocab: [
        { word: "manners", pos: "n.", zh: "禮儀" },
        { word: "leftover", pos: "n.", zh: "剩菜" },
        { word: "liquor", pos: "n.", zh: "酒" },
        { word: "ramen", pos: "n.", zh: "拉麵" },
        { word: "respect", pos: "n.", zh: "尊敬" },
        { word: "chopsticks", pos: "n.", zh: "筷子" }
      ],
      questions: [
        {
          id: 34,
          part: 2,
          stem: "What can we know from the reading?",
          stemZh: "從這篇閱讀中我們可以得知什麼？",
          options: {
            A: "People in Taiwan like to make noises while eating soup.",
            B: "It is not polite to talk loudly while people have meals in Japan.",
            C: "Japanese people like to share food with each other at mealtime.",
            D: "It is common to see Japanese people turning over a fish during meals."
          },
          optionsZh: {
            A: "臺灣人喜歡在喝湯時發出聲音。",
            B: "在日本吃飯時大聲講話是不禮貌的。",
            C: "日本人喜歡在用餐時彼此分享食物。",
            D: "在日本用餐時很常見到大家把魚翻面。"
          },
          answer: "B",
          strategy: "【表格交叉防混淆】臺日兩國有「完全相反」的規則（出聲吃麵／講話／打包／分享），答題時務必先手指「國家欄 + dos / don'ts 欄」雙重確認。",
          skill: "【解題技巧】\n• (A) 喝湯吃麵出聲是「**日本** dos」，臺灣是 don'ts。\n• (B) 日本 don'ts 明確寫著 `Talk while eating`（吃飯時不要講話）→ 大聲交談不禮貌，正確！\n• (C) 彼此分享食物是「**臺灣** dos」，日本是 `Eat your own food only`。\n• (D) 漁民家庭魚不翻面寫在臺灣欄位，日本欄完全未提及。\n故選 (B)。"
        },
        {
          id: 35,
          part: 2,
          stem: "According to the reading, which can be put in ② ?",
          stemZh: "根據這篇閱讀，下列哪一項可以放進文氏圖的 ②（臺日共通處）？",
          image: "assets/reading/q35_venn.jpg",
          options: {
            A: "Eat quietly.",
            B: "Pack up food.",
            C: "Put chopsticks into food.",
            D: "Say something before eating or drinking."
          },
          optionsZh: {
            A: "安靜地吃（不出聲）。",
            B: "打包食物。",
            C: "把筷子插進食物裡。",
            D: "吃喝之前說一些話。"
          },
          answer: "C",
          strategy: "【文氏圖交集概念】注意上方標題寫著 **`dos and don'ts`**，也就是 ② 代表「兩國**共同的應做（都是 dos）** 或 **共同的禁忌（都是 don'ts）**」！",
          skill: "【解題技巧】逐項比對臺灣與日本的 dos / don'ts：\n• (A) 吃不出聲：臺灣 don't，日本吃拉麵湯是 do → 相反 ✗。\n• (B) 打包食物：臺灣 do，日本 don't → 相反 ✗。\n• (C) 把筷子插進食物裡：臺灣 don't（`Put your chopsticks up straight in a bowl of rice`）＆ 日本 don't（`Stand your chopsticks in your food`）→ **兩國共同禁忌 ✓！**\n• (D) 餐前說話：僅日本欄列出（itadakimasu / Kanpai），臺灣未列 ✗。\n故選 (C)。"
        },
        {
          id: 36,
          part: 2,
          stem: "Ernest learned about the Japanese table manners during his trip to Japan. Now he is writing something about that. Which of the following might he write?",
          stemZh: "Ernest 在日本旅遊期間學到了日本的餐桌禮儀，現在他正在寫心得，下列哪一段最可能是他寫的？",
          options: {
            A: "... They told me not to turn over the fish while eating with Yuko's family...",
            B: "... So many people were lining up for the popular food there. I also joined them...",
            C: "... I was surprised to hear people there eating ramen so loudly, but they seldom talk at the restaurant...",
            D: "... I visited a famous museum. I took a lot of pictures with my family. I had a great time eating delicious ramen and talking happily with my family at the same time..."
          },
          optionsZh: {
            A: "……在 Yuko 家吃飯時，他們告訴我不要把魚翻面……",
            B: "……好多人在排隊買人氣美食，我也跟著排了……",
            C: "……我很驚訝聽到那裡的人吃拉麵發出那麼大的聲音，但他們在餐廳裡很少講話……",
            D: "……我參觀了有名的博物館並拍照，同時開心地吃拉麵跟家人大聊特聊……"
          },
          answer: "C",
          strategy: "【將表格事實轉換為生活心得】找出一項**同時符合兩條日本禮儀**且沒有混入臺灣習俗的敘述！",
          skill: "【解題技巧】\n• (A) 魚不翻面是**臺灣**漁民家庭禁忌，張冠李戴。\n• (B) 只是在講排隊，跟「餐桌禮儀」無關。\n• (C) 符合日本 dos「吃拉麵出聲」＋ don'ts「吃飯不講話（seldom talk）」，完全正確！\n• (D) 邊吃拉麵邊開心聊天，違反日本 `don'ts: Talk while eating`。\n故選 (C)。"
        }
      ]
    },
    {
      groupId: "37-39",
      part: 2,
      isCloze: false,
      genre: "新聞報導｜生態與環境",
      title: "Interesting World News — Mosquitoes in Iceland?",
      titleZh: "有趣的世界新聞：冰島出現蚊子了？",
      images: [],
      paragraphs: [
        {
          en: "By Rita Jones  |  October 27, 2025\nThe cold weather in Iceland always keeps the place free from mosquitoes; however, the thing might not be the same anymore. Some experts said that they found mosquitoes there, and they are still trying hard to find out where they come from.",
          zh: "Rita Jones 報導｜2025 年 10 月 27 日\n冰島的寒冷天氣總是使冰島免於蚊子的侵擾，但是這件事可能不再相同了。有些專家說他們在冰島發現蚊子，他們仍很努力想找到蚊子的來源。"
        },
        {
          en: "Mosquitoes are __pests__—they are trouble to the world. They make people sick, like Dengue Fever and Malaria. People in Iceland are lucky to stay away from them because of its cold weather. On the morning of October 16, a man, Bjorn Hjaltason, found an insect in his yard. At first, he thought it was a fly. When he caught it and took a close look at it, he found it was not a fly but a mosquito! He shared the finding on his Facebook page and called a science group for help. Matthias Alfredsson, a science teacher, traveled about 20 miles from Reykjavik to his place and helped him catch three mosquitoes in total.",
          zh: "蚊子是害蟲，牠們是世界上的大麻煩。牠們會使人生病，像是登革熱和瘧疾。而冰島人很幸運地因為寒冷天氣，可以遠離蚊子。10 月 16 日的早上，有一位男人 Bjorn Hjaltason 在院子發現一隻昆蟲。一開始，他以為是蒼蠅。當他抓住牠並且仔細看，他發現不是蒼蠅而是蚊子！他在臉書上發表了這件事，並且打電話給一個自然團體尋求幫助。一位自然老師 Matthias Alfredsson 來到離 Reykjavik 約 20 英里的他的家，幫他一共抓到三隻蚊子。"
        },
        {
          en: "Matthias said, \"Many years ago, a mosquito took an airplane to Iceland and we found it at the airport. But this time is different. This is the first time we find mosquitoes in nature.\" He also told the reporter that this kind of mosquito can live in very cold weather. \"We will keep watching them and see if they can get through the winter successfully. If they are still safe and sound next spring, then we can say Iceland is no longer a mosquito-free place.\"",
          zh: "Matthias 說，「很多年前，有隻蚊子搭著飛機來到冰島，我們在機場發現了牠。但是這一次不一樣。我們首度在自然界發現蚊子。」他也告訴記者，這種蚊子能夠適應寒冷天氣。「我們會持續監控牠們，看看牠們可否成功撐過冬天。如果明年春天牠們無恙，我們就可以說冰島不再是無蚊之地。」"
        }
      ],
      vocab: [
        { word: "mosquito", pos: "n.", zh: "蚊子" },
        { word: "expert", pos: "n.", zh: "專家" },
        { word: "pest", pos: "n.", zh: "害蟲；討厭的人事物" },
        { word: "insect", pos: "n.", zh: "昆蟲" },
        { word: "nature", pos: "n.", zh: "自然界" },
        { word: "in total", pos: "phr.", zh: "總共" }
      ],
      questions: [
        {
          id: 37,
          part: 2,
          stem: "Which is true in the reading?",
          stemZh: "根據這篇報導，下列哪一項敘述是正確的？",
          options: {
            A: "Matthias found a fly in his yard.",
            B: "Iceland is a sunny and warm place.",
            C: "Bjorn works at the airport in Iceland.",
            D: "Iceland is not home to some insects because of its weather."
          },
          optionsZh: {
            A: "Matthias 在他的院子裡發現了一隻蒼蠅。",
            B: "冰島是一個陽光普照且溫暖的地方。",
            C: "Bjorn 在冰島的機場工作。",
            D: "因為天氣的關係，冰島不是某些昆蟲的棲息地。"
          },
          answer: "D",
          strategy: "【人物 × 事件配對 + 同義改寫】小心兩個人名（Bjorn vs. Matthias）被互換，並辨識「`free from mosquitoes because of its cold weather`」的同義改寫。",
          skill: "【解題技巧】\n• (A) 是 **Bjorn** 在院子裡發現的，而且後來確認是**蚊子**不是蒼蠅。\n• (B) 冰島是寒冷（cold weather）的地方，不是溫暖的。\n• (C) 文中未提及 Bjorn 在機場工作。\n• (D) 因寒冷天氣，冰島一向讓某些昆蟲（蚊子）無法居住，與首段完全相符！\n故選 (D)。"
        },
        {
          id: 38,
          part: 2,
          stem: "Which person is NOT a __pest__?",
          stemZh: "下列哪一個人「不是」一個 pest（討人厭的麻煩人物）？",
          options: {
            A: "Sam. He tries to do his job well and is ready to deal with problems.",
            B: "Peter. He always tells lies and always makes excuses for his mistakes.",
            C: "Jill. She works the most lazily in the office and often makes others angry.",
            D: "Gina. She never talks to others in a polite or friendly way. She only cares about herself."
          },
          optionsZh: {
            A: "Sam：他努力把工作做好，並且隨時準備解決問題。",
            B: "Peter：他總是說謊，而且常為自己的錯誤找藉口。",
            C: "Jill：她是辦公室最懶散的人，常常惹別人生氣。",
            D: "Gina：她從不有禮貌或友善地與人交談，只在乎自己。"
          },
          answer: "A",
          strategy: "【語境破折號猜詞 + 正負態度】先讀破折號後的解釋：`Mosquitoes are pests—they are trouble to the world.`（負面：大麻煩），再找唯一**正面行為**的人物！",
          skill: "【解題技巧】\n• (A) Sam 工作認真、樂於解決問題 → **正面（不是 pest）✓**。\n• (B) 說謊找藉口 → 負面。\n• (C) 最懶散、惹人生氣 → 負面。\n• (D) 沒禮貌、自私 → 負面。\n故選 (A)。"
        },
        {
          id: 39,
          part: 2,
          stem: "From the reading, which is the correct order of the following points in time?",
          stemZh: "根據這篇閱讀，下列事件依「時間先後順序」排列正確的是哪一個？\n1. People found a mosquito at the airport in Iceland.\n2. Bjorn showed others his finding on the Internet.\n3. Bjorn saw a flying insect at his place in Iceland.\n4. Iceland was once a country without mosquitoes.",
          options: {
            A: "4→1→3→2.",
            B: "4→3→2→1.",
            C: "1→3→2→4.",
            D: "1→4→3→2."
          },
          optionsZh: {
            A: "4 → 1 → 3 → 2。",
            B: "4 → 3 → 2 → 1。",
            C: "1 → 3 → 2 → 4。",
            D: "1 → 4 → 3 → 2。"
          },
          answer: "A",
          strategy: "【時間軸標記法】把 4 件事貼回原文對應的時間詞，**切勿**照文章出現順序排！特別注意第三段引號裡的 `Many years ago`（倒敘）。",
          skill: "【解題技巧】按真實時間排列：\n• **4**（最初）：冰島一直以來是無蚊之國（`always keeps the place free from mosquitoes`）。\n• **1**（多年前）：`Many years ago`, 有人在機場發現搭飛機來的蚊子。\n• **3**（10/16 早上）：Bjorn 在自家院子看見昆蟲並發現是蚊子。\n• **2**（隨後）：他將發現放上 Facebook 網路分享並求助。\n正確順序為 **4 → 1 → 3 → 2**，故選 (A)。"
        }
      ]
    },
    {
      groupId: "40-43",
      part: 2,
      isCloze: true,
      genre: "克漏字｜幽默故事",
      title: "Where Is God?",
      titleZh: "上帝在哪裡？（克漏字選填）",
      images: [],
      paragraphs: [
        {
          en: "Ian and Ted lived in a small town. [40] When anything bad happened in their town, their parents could be sure that their two sons were part of it. The parents could think of nothing to fix the problem. One day, the mother heard that a clergyman in town had successful experiences of dealing with children like hers, so she asked her husband to take the boys to talk with him.",
          zh: "Ian 和 Ted 住在一個小鎮上。他們總是愛惹麻煩。只要鎮上發生了什麼壞事，他們的父母很確定他們的兩個兒子一定有參與。父母想不出任何方法可以解決這個問題。有一天，母親聽說鎮上有一位牧師，對付像他們這樣的孩子很有一套成功的經驗，於是她要求丈夫帶兩個男孩去找那位牧師談談。"
        },
        {
          en: "The husband said to the clergyman, \" [41] We need to do something before we get crazy.\" The clergyman agreed to talk with the two boys, but he asked to see them one at a time. Ian went to meet him first. The clergyman told Ian to sit down and asked him seriously, \"Where is God?\"",
          zh: "丈夫對牧師說：「晚做總比不做好。我們得在我們發瘋前做點什麼。」那位牧師答應要和兩個男孩談談，但他要求一次只見一個人。Ian 先去見他。牧師請 Ian 坐下，然後嚴肅地問他：「上帝在哪裡？」"
        },
        {
          en: "Ian said nothing, so the clergyman [42] , \"Where is God?\" Again the boy didn't say a word. So he raised his voice even higher and shook his finger in the boy's face, \"WHERE IS GOD?\"",
          zh: "Ian 什麼也沒說。於是牧師更大聲地重複問題：「上帝在哪裡？」男孩仍然一言不發。於是他又提高音量，用手指在男孩的臉上晃了晃，問道：「上帝在哪裡？」"
        },
        {
          en: "At that moment, Ian ran out of the house, went home, and hid himself under the bed. Ted followed him and asked, \"What happened?\" Ian said, \"We are in BIG trouble this time. God [43] missing and they think we did it.\"",
          zh: "就在那一刻，Ian 衝出屋子跑回家，躲在床底下。Ted 跟過去並問他：「發生什麼事了？」Ian 說：「這次我們闖大禍了。上帝不見了，而他們覺得是我們做的。」"
        }
      ],
      vocab: [
        { word: "clergyman", pos: "n.", zh: "牧師" },
        { word: "deal with", pos: "phr.", zh: "處理、對付" },
        { word: "seriously", pos: "adv.", zh: "嚴肅地" },
        { word: "raise one's voice", pos: "phr.", zh: "提高音量" },
        { word: "missing", pos: "adj.", zh: "不見的、失蹤的" },
        { word: "get into trouble", pos: "phr.", zh: "惹麻煩" }
      ],
      questions: [
        {
          id: 40,
          part: 2,
          stem: "Choose the best answer for [40].",
          stemZh: "選出第 40 格最適合的句子。",
          options: {
            A: "They were helpful in town.",
            B: "They always got into trouble.",
            C: "They had fun playing around.",
            D: "They were usually late for school."
          },
          optionsZh: {
            A: "他們在鎮上很樂於助人。",
            B: "他們總是惹麻煩。",
            C: "他們到處玩得很開心。",
            D: "他們上學通常遲到。"
          },
          answer: "B",
          strategy: "【主題句由後句細節歸納】先看緊接在 [40] 後面的解釋：「鎮上只要發生壞事，父母都確定是兩個兒子幹的」。",
          skill: "【解題技巧】\n• 後句明確描述他們是惹禍精（`part of anything bad` / `fix the problem`）。\n• (A) 樂於助人（完全相反）；(C) 玩得開心（未點出問題）；(D) 遲到（無關）。\n• (B) `They always got into trouble.`（他們總是愛惹麻煩），承上啟下最完美！\n故選 (B)。"
        },
        {
          id: 41,
          part: 2,
          stem: "Choose the best answer for [41].",
          stemZh: "選出第 41 格最適合的諺語／句子。",
          options: {
            A: "I don't think so.",
            B: "It's a piece of cake.",
            C: "It's better late than never.",
            D: "We are as poor as church mice."
          },
          optionsZh: {
            A: "我不這麼認為。",
            B: "這簡直易如反掌。",
            C: "晚做總比不做好（亡羊補牢）。",
            D: "我們窮得像教堂裡的老鼠一樣。"
          },
          answer: "C",
          strategy: "【對話目的 + 後句呼應】媽媽已經決定請牧師幫忙管教，爸爸帶著孩子來了並說：「______ 我們得在發瘋之前做點什麼。」",
          skill: "【解題技巧】\n• (A) 我不這麼認為：與後句「We need to do something」同意行動矛盾。\n• (B) 小菜一碟：完全不合父母快崩潰的心境。\n• (C) `It's better late than never.`（晚做總比不做好）：表示雖然拖到現在才管教，總比不管好，呼應 `We need to do something before we get crazy`！\n• (D) 一貧如洗：與財富無關。\n故選 (C)。"
        },
        {
          id: 42,
          part: 2,
          stem: "Choose the best answer for [42].",
          stemZh: "選出第 42 格最適合的動作描述。",
          options: {
            A: "spoke to himself",
            B: "asked his parents",
            C: "didn't get the answer",
            D: "repeated the question even louder"
          },
          optionsZh: {
            A: "自言自語",
            B: "問了他的父母",
            C: "沒有得到答案",
            D: "更大聲地重複了問題"
          },
          answer: "D",
          strategy: "【前後層次遞進 clues】注意這段三連問的音量變化：① `asked him seriously, \"Where is God?\"` → ② `[42], \"Where is God?\"` → ③ `raised his voice even higher ... \"WHERE IS GOD?\"`",
          skill: "【解題技巧】關鍵提示是後句 `even higher`（**更**高聲），表示 [42] 已經比第一次問得更「大聲」了！\n• (A) 自言自語：不對，他是在問 Ian。\n• (B) 問他父母：當時房間裡一次只見 Ian 一人。\n• (C) 後面接引號對話 `,\"Where is God?\"`，`didn't get the answer` 後接問句語法不通。\n• (D) `repeated the question even louder`（更大聲重複問題），與下句 `even higher` 完美銜接！\n故選 (D)。"
        },
        {
          id: 43,
          part: 2,
          stem: "Choose the best answer for [43].",
          stemZh: "選出第 43 格最適合的動詞時態。",
          options: {
            A: "will be",
            B: "is",
            C: "was",
            D: "would be"
          },
          optionsZh: {
            A: "未來將是（未來式）",
            B: "現在是（現在簡單式）",
            C: "過去曾是（過去式）",
            D: "過去未來式"
          },
          answer: "B",
          strategy: "【對齊引號內直接引述時態】看緊接在後面的 `and they think we did it`（現在式 `think`），以及牧師的問句 `Where is God?`（現在式 `is`）。",
          skill: "【解題技巧】\n• Ian 誤會牧師是在追問「上帝**現在**失蹤在哪裡」，所以用現在簡單式陳述此刻狀態：`God is missing`。\n• 後半句 `and they think...` 也同樣是現在式，前後時態完全一致！\n故選 (B) is。"
        }
      ]
    }
  ]
};
