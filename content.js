window.NOTES_ZH = [
  {
    "title": "CISC3012 學習筆記：Chapter 1–6",
    "sections": [
      {
        "title": "本節提要",
        "html": "<p>本筆記依課程投影片整理，涵蓋文字、圖表、公式與例子。英文術語保留投影片原詞，方便對照考試用詞。</p>\n<p>課程主線：</p>\n<ol><li><strong>Chapter 1</strong>：AI 是什麼、能做什麼、怎樣做、風險在哪裡。結論是本課把 AI 當成 <strong>rational agent（理性智能體）</strong> 來學。</li><li><strong>Chapter 2</strong>：怎樣描述一個理性智能體（理性、性能量度、PEAS、環境性質、五種 agent program）。</li><li><strong>Chapter 3</strong>：實用系統多用 goal-based agent，用 <strong>搜尋樹</strong> 找出從初始狀態到目標的動作序列；本章學 <strong>uninformed search（盲目搜尋）</strong>。</li><li><strong>Chapter 4</strong>：<strong>Informed search</strong>。Best-first、greedy、A*、admissible heuristic，然後 local search。</li><li><strong>Chapter 5</strong>：<strong>Constraint satisfaction</strong>。一種表示法，再用 backtracking、MRV、forward checking、arc consistency、min-conflicts。</li><li><strong>Chapter 6</strong>：<strong>Logical agents</strong>。Knowledge base、propositional logic，再進到 first-order logic，補上搜尋看不到的事實。</li></ol>\n<hr>",
        "id": "c1-s1",
        "exam": false
      }
    ],
    "id": "c1"
  },
  {
    "title": "Chapter 1　Artificial Intelligence (AI)",
    "sections": [
      {
        "title": "1. 這章要回答的問題",
        "html": "<ul><li>What is AI?</li><li>What can AI do?</li><li>What ways to implement AI?</li><li>What can we imagine for AI?</li></ul>",
        "id": "c2-s1",
        "exam": false
      },
      {
        "title": "2. AI 簡史（投影片時間線）",
        "html": "<div class='table-wrap'><table><thead><tr><th>時期</th><th>年份</th><th>代表</th><th>要點</th></tr></thead><tbody><tr><td>Beginnings</td><td>1943</td><td>McCulloch &amp; Pitts，Thresholded Logic Unit</td><td>用閾值邏輯單元模擬神經元；可做 AND / OR / NOT</td></tr><tr><td></td><td>1957</td><td>Rosenblatt，Perceptron</td><td>輸入 × 權重，再經單元步階函數（unit step function）</td></tr><tr><td></td><td>1960</td><td>Widrow &amp; Hoff，Adaline</td><td>自適應線性單元</td></tr><tr><td>1st Neural Winter</td><td>1969</td><td>Minsky &amp; Papert，XOR Problem</td><td>單層感知器是線性分類器，解不了 XOR，神經網路研究進入低潮</td></tr><tr><td></td><td>1982</td><td>Werbos；其後 Rumelhart, Hinton, Williams</td><td>Multilayer Backprop：誤差反向傳播，隱藏層讓網路能學非線性</td></tr><tr><td></td><td>1986</td><td>LeCun 等</td><td>CNNs（卷積神經網路）</td></tr><tr><td></td><td>1989 / 1997</td><td>Schmidhuber 等</td><td>LSTMs</td></tr><tr><td>2nd Neural Winter</td><td>1995</td><td>Cortes &amp; Vapnik，SVMs</td><td>支持向量機興起，神經網路再次相對失勢</td></tr><tr><td>GPU Era</td><td>2006</td><td>Hinton 等，Deep Nets</td><td>深度網路回潮</td></tr><tr><td></td><td>2012</td><td>Krizhevsky, Sutskever, Hinton，AlexNet</td><td>GPU 訓練大型 CNN，深度學習成為主流</td></tr></tbody></table></div>\n<h3>線性可分：AND、OR 可以，XOR 不行</h3>\n<p>AND / OR 的四個點可以用一條直線分開（輸出 1 的點在線的一側，輸出 0 在另一側），所以單層線性單元做得到。</p>\n<p>XOR 真值表：</p>\n<div class='table-wrap'><table><thead><tr><th>I1</th><th>I2</th><th>out</th></tr></thead><tbody><tr><td>0</td><td>0</td><td>0</td></tr><tr><td>0</td><td>1</td><td>1</td></tr><tr><td>1</td><td>0</td><td>1</td></tr><tr><td>1</td><td>1</td><td>0</td></tr></tbody></table></div>\n<p>(0,1) 與 (1,0) 為 1，(0,0) 與 (1,1) 為 0。這四點 <strong>不是線性可分</strong> 的，一條直線分不開，需要 <strong>nonlinear</strong> 決策邊界。這就是 1969 年 XOR 問題、以及後來多層網路存在的原因。</p>",
        "id": "c2-s2",
        "exam": false
      },
      {
        "title": "3. 兩種實現 AI 的方式",
        "html": "<p>結構都是：<strong>INPUT →（中間的處理，AI 要填的部分）→ OUTPUT</strong>。</p>\n<h3>Model-based（模型法）</h3>\n<p>人先理解問題，寫出數學模型。投影片用生長模型當例子，由一個兩參數通式往下特化：</p>\n<p>通式：<span class=\"math\">V&#x27; = aV<sup>α</sup> - bV<sup>β</sup></span></p>\n<ul><li>若 <span class=\"math\">α = β</span>：Generalized Gompertz，<span class=\"math\">V&#x27; = aV<sup>α</sup> - bV<sup>α</sup>ln V</span><ul><li>再令 <span class=\"math\">α = 1</span>：Gompertz，<span class=\"math\">V&#x27; = aV - bVln V</span></li></ul></li><li>若 <span class=\"math\">β = 1</span>：Generalized Bertalanffy-logistic<ul><li><span class=\"math\">α &lt; 1</span>：<span class=\"math\">V&#x27; = aV<sup>α</sup> - bV</span></li><li><span class=\"math\">α = 1</span>：<span class=\"math\">V&#x27; = aV - bVln V</span></li><li><span class=\"math\">α &gt; 1</span>：<span class=\"math\">V&#x27; = aV - bV<sup>α</sup></span></li><li><span class=\"math\">α = 2</span>：Logistic，<span class=\"math\">V&#x27; = aV - bV<sup>2</sup></span></li><li><span class=\"math\">α = 2/3</span>：Bertalanffy，<span class=\"math\">V&#x27; = aV<sup>2/3</sup> - bV</span></li></ul></li></ul>\n<p>要點：模型由人設計。人如果不懂這個問題，就寫不出模型。</p>\n<h3>Data-based / Statistics（數據法，當前主流）</h3>\n<ul><li>Big Data</li><li>Machine Learning (AI)</li><li>最後仍然得到一個 Model</li></ul>\n<p>數據夠，就可以在人不完全理解機制的情況下，直接從數據學出模型。模型可以是一組邏輯規則（例如樹），也可以是神經網路。</p>",
        "id": "c2-s3",
        "exam": false
      },
      {
        "title": "4. AI 能做什麼，限度在哪裡",
        "html": "<ul><li><strong>應用範圍沒有限制</strong>：哪裡有人做事，哪裡就可能用 AI。</li><li>可以取代很多 <strong>labor-intensive（勞動密集）</strong> 工作。</li><li><strong>能力有限度</strong>：目前只達到人類智能的某一層次，不是全部，也不是全面超越。</li><li><strong>intelligence-intensive / knowledge-intensive（智力或知識密集）</strong> 的工作，人仍然做得比機器好。</li></ul>\n<h3>尖端水平（state of the art）例子</h3>\n<div class='table-wrap'><table><thead><tr><th>角色</th><th>例子</th><th>要記住的點</th></tr></thead><tbody><tr><td>技工 Mechanic</td><td>火星探測器</td><td>監控、偵測、診斷、修復（monitoring, detecting, diagnosing, recovering）</td></tr><tr><td>玩家 Player</td><td>Google DeepMind 下圍棋</td><td>可以勝過人類冠軍</td></tr><tr><td>司機 Driver</td><td>自動駕駛</td><td>例：電腦駕車橫跨美國約 2,850 英里</td></tr><tr><td>規劃者 Planner</td><td>物流規劃與排程</td><td>一次處理多達約 50,000 輛車、貨物與人員；規劃時間從數週降到數小時</td></tr><tr><td>外科醫生</td><td>機器人手術</td><td>用 computer vision 協助分析</td></tr><tr><td>視覺</td><td>圖像分類 vs 目標檢測</td><td>分類：整張圖一個標籤（CAT）。檢測：框出多個物體並分別標籤（CAT, DOG, DUCK）</td></tr><tr><td>教育場景</td><td>Classroom Attention Monitoring</td><td>偵測人臉、頭部姿態／視線角度，用來判斷是否在看前方</td></tr><tr><td>安防</td><td>Video Surveillance</td><td>在畫面中框出行人並畫出移動軌跡</td></tr><tr><td>幾何</td><td>3D Modelling</td><td>單目圖像 → 立體對齊、半稠密深度圖、相機姿態、g2o 圖優化 → 半稠密三維重建</td></tr><tr><td>語言</td><td>填字遊戲、機器翻譯</td><td>用大量舊題與多種資訊源解填字，可以勝過人類；翻譯例子：English ↔ Chinese ↔ Portuguese</td></tr><tr><td>生成式</td><td>Generative AI</td><td>由文字生成畫（例：「超現實主義：牛仔站在月球表面」）、讓靜態圖動起來、Deepfake 影片、對話</td></tr></tbody></table></div>\n<p>生成式例子還包括 websim.ai：用自然語言 prompt 叫 LLM agent 直接生成可互動的網頁原型（例如 Game Boy 模擬器），人再用後續 prompt 改按鈕位置、開機方式等。</p>",
        "id": "c2-s4",
        "exam": false
      },
      {
        "title": "5. 新工作：AI prompt engineering",
        "html": "<ul><li>不再只靠寫程式，改用自然語言（英語／中文）告訴 LLM 要生成什麼，並加上約束。</li><li>LLM 先給草稿／原型，人再打磨。打磨、想像、判斷好壞，是人擅長的部分。</li><li>把花在程式細節上的力氣，轉到想像與規格上。</li></ul>\n<p>程式抽象層次的演進：</p>\n<div class='table-wrap'><table><thead><tr><th>工具</th><th>轉換</th></tr></thead><tbody><tr><td>Assembler</td><td>組合語言 → 機器碼</td></tr><tr><td>Compiler</td><td>高階語言 → 機器碼</td></tr><tr><td>AI LLM agent</td><td>自然語言 → 機器碼</td></tr></tbody></table></div>\n<p>還要不要學寫程式？要。但不必再把全部精力放在語法與實作細節上，要更專注於想法、創意，以及軟件的性質與設計。</p>",
        "id": "c2-s5",
        "exam": false
      },
      {
        "title": "6. AI 的定義：沒有統一定義",
        "html": "<p>定義依觀點而異，整理成 2×2：縱軸 <strong>Thought / Behavior</strong>，橫軸 <strong>Human / Ideal</strong>。</p>\n<div class='table-wrap'><table><thead><tr><th></th><th>Human（像人）</th><th>Ideal（理性、理想）</th></tr></thead><tbody><tr><td><strong>Thought（思考）</strong></td><td>Systems that think like humans. Haugeland (1985)：讓電腦以完整、字面的意義「有心智地思考」。Bellman (1978)：把決策、解題、學習等與人類思考相關的活動自動化。</td><td>Systems that think rationally. Charniak &amp; McDermott (1985)：用計算模型研究心智能力。Winston (1992)：研究使感知、推理、行動成為可能的計算。</td></tr><tr><td><strong>Behavior（行為）</strong></td><td>Systems that act like humans. Kurzweil (1990)：製造出在人做來需要智力的功能上也能表現的機器。Rich &amp; Knight (1991)：研究如何讓電腦做那些目前人做得更好的事。</td><td>Systems that act rationally. Schalkoff (1990)：用計算過程解釋並模擬智能行為。Luger &amp; Stubblefield (1993)：自動化智能行為的計算機科學分支。</td></tr></tbody></table></div>\n<p>由此分成兩類系統：</p>\n<h3>Humanly：像人一樣想、像人一樣做</h3>\n<ul><li>要模仿人的方法。問題是：人自己常常也不知道大腦怎麼做。</li><li>人會做不理性的事，所以「像人」本身 <strong>不可靠</strong>。</li><li>課程結論：至少在目前，<strong>像人一樣建造 AI 是做不到的</strong>，因為沒有精確的 mind theory，我們對自己了解很少。</li></ul>\n<h3>Rationally：合理地想、合理地做</h3>\n<ul><li>不計較方法是否像人，只計較結果是否正確。</li><li>通常用數學與邏輯模型。</li><li><strong>可靠</strong> = 大多數時候正確且理性。</li><li>本課採用這條路，名稱是 <strong>Rational Agent</strong>，第 2 章正式展開。</li></ul>",
        "id": "c2-s6",
        "exam": false
      },
      {
        "title": "7. Turing Test（怎樣判斷「做得像人」）",
        "html": "<p>標準：透過電傳打字（teletype），也就是像 WhatsApp、WeChat 這種遠端文字對話。若提問的人分不出回答者是電腦還是人，就認為電腦表現出智能行為。</p>\n<p>「智能行為」要求在 <strong>所有認知任務（cognitive tasks）</strong> 上都達到人的水準。四項：</p>\n<ol><li><strong>Natural language processing</strong>：English ↔ 內部資料結構，用來和人溝通。</li><li><strong>Knowledge representation</strong>：Data ↔ knowledge，有效率地儲存與取出資訊。</li><li><strong>Automated reasoning（自動推理）</strong>：用已有知識推出問題的答案。</li><li><strong>Machine learning</strong>：題目裡帶有大量資訊；對話之後，要能回答先前沒見過的問題。</li></ol>\n<h3>Total Turing Test</h3>\n<p>普通 Turing Test 只測「腦」（文字問答）。Total Turing Test 還要身體，多兩項：</p>\n<ol><li><strong>Computer vision</strong>：看見、感知物體。</li><li><strong>Robotics</strong>：移動物體（手臂、腿、聲音），也就是行動。</li></ol>\n<p>核心困難仍然是：人的思考與行動在大腦裡對應什麼邏輯／演算法？目前不知道。</p>",
        "id": "c2-s7",
        "exam": false
      },
      {
        "title": "8. Rational Agent（本章給出的工作定義）",
        "html": "<p>Agent 是任何（通常是電腦）能夠：</p>\n<ul><li>從環境 <strong>perceive（感應）</strong> 輸入；</li><li>對環境輸出正確 <strong>actions</strong>。</li></ul>\n<p>它是 rational 的條件：給定 facts（輸入），它所做的 actions（輸出）是為了達成給定的 goals。中間的推理演算法由人設計，方法不限，通常是數學與邏輯。</p>\n<p>和第 1 節的總結構對上：Facts →（推理）→ Actions。AI 要填的就是中間那一塊。</p>",
        "id": "c2-s8",
        "exam": false
      },
      {
        "title": "9. AI 的風險",
        "html": "<ol><li><strong>假新聞</strong>：人寫一段 system prompt，模型可以接出一整篇看起來像新聞的虛構文章（投影片例子：安第斯山脈裡會說英語的獨角獸）。</li><li><strong>不可靠與對抗樣本</strong>：DNN 很會認圖，也很容易被騙。<ul><li>在 Stop 標誌上貼貼紙，系統把它讀成 Speed limit 45。</li><li>人類看成抽象噪點的圖，網路卻高信心地認成 King penguin 或 Starfish。</li></ul></li><li><strong>濫用</strong>：聲音 deepfake 曾被用來詐騙，新聞例子是 CEO 被騙走 243,000 美元（模仿 Joe Rogan 聲音的研究也一併作為聲音合成的例子）。</li><li><strong>對人的挑戰</strong>：<ul><li>企業用 AI 判斷裁員。</li><li>生成式模型可以從頭到腳生成寫實時裝模特，取代部分真人拍攝。</li></ul></li></ol>",
        "id": "c2-s9",
        "exam": false
      },
      {
        "title": "10. 為什麼用 AI、用在哪裡、會不會完全取代人",
        "html": "<p>為什麼用：人力、人口老化、成本、危險環境下的安全、專業性。</p>\n<p>用在哪裡：有人的地方就有需求；尤其是大量重複工作與大數據。</p>\n<p>目的：取代或減輕人類勞動。</p>\n<p>會不會完全取代？不會完全取代，但會大幅取代，主要落在勞動密集工作。</p>\n<p>英國國家統計局（BBC 圖）中，被自動化取代機率高的多是勞動密集職位，低的多是知識密集職位：</p>\n<div class='table-wrap'><table><thead><tr><th>較高（勞動密集）</th><th>機率</th><th>較低（知識密集）</th><th>機率</th></tr></thead><tbody><tr><td>Waiters</td><td>73%</td><td>Dental practitioners</td><td>21%</td></tr><tr><td>Shelf fillers</td><td>72%</td><td>Secondary school teachers</td><td>21%</td></tr><tr><td>Elementary sales</td><td>71%</td><td>Senior professionals in education</td><td>21%</td></tr><tr><td>Bar staff</td><td>71%</td><td>Higher education teachers</td><td>20%</td></tr><tr><td>Kitchen and catering assistants</td><td>69%</td><td>Medical practitioners</td><td>18%</td></tr></tbody></table></div>\n<p>投影片把這個對比收成兩個角色：</p>\n<ul><li>Labor intensive：例如 Programmer（實作、重複編碼更容易被工具吃掉）</li><li>Intelligence or knowledge intensive：例如 System analyst（分析、判斷、定義問題）</li></ul>\n<p>另一個類比：人力車 → 汽車。技術取代的是舊的勞動方式，人轉去操作更高一層的系統。</p>",
        "id": "c2-s10",
        "exam": false
      },
      {
        "title": "11. 本章總結：AI 程式 vs 傳統演算法",
        "html": "<div class='table-wrap'><table><thead><tr><th></th><th>傳統程式</th><th>AI 程式</th></tr></thead><tbody><tr><td>本質</td><td>program = algorithm = logic</td><td>直接從數據學習／生成</td></tr><tr><td>設計者</td><td>人</td><td>數據 + 學習過程</td></tr><tr><td>人不會解時</td><td>演算法也寫不出來</td><td>只要有數據，可以在人不完全理解的情況下解題</td></tr><tr><td>產物形式</td><td>人寫的邏輯</td><td>邏輯規則（樹）或神經網路</td></tr></tbody></table></div>\n<hr>",
        "id": "c2-s11",
        "exam": false
      }
    ],
    "id": "c2"
  },
  {
    "title": "Chapter 2　Intelligent Agents",
    "sections": [
      {
        "title": "1. Agent 是什麼",
        "html": "<p>Agent 可以是人，也可以是機器人。它：</p>\n<ul><li>用 <strong>sensors</strong> 感知環境 → 輸入，叫做 <strong>percepts</strong></li><li>用 <strong>actuators</strong> 作用於環境 → 輸出，叫做 <strong>actions</strong></li></ul>\n<p>圖的四塊：Environment、Percepts（Input）、中間的 <strong>?</strong>（Processing）、Actions（Output）。</p>\n<p><strong>AI 要填的就是那個 ?。</strong></p>",
        "id": "c3-s1",
        "exam": false
      },
      {
        "title": "2. 貫穿全課的例子：Vacuum-cleaner world（真空吸塵世界）",
        "html": "<p>兩個格子 A、B。</p>\n<p>Percepts：</p>\n<ul><li>自己在哪一格（A 或 B）</li><li>當前格是 Clean 還是 Dirty</li></ul>\n<p>Actions：</p>\n<ul><li>Move left（L）</li><li>Move right（R）</li><li>Suck（S）</li><li>Do nothing / NoOp（N）</li></ul>",
        "id": "c3-s2",
        "exam": false
      },
      {
        "title": "3. 「?」不能用查找表實現",
        "html": "<p>最簡單的想法：把每一種可能的 percept 組合對到一個動作，做成 lookup table。</p>\n<p>感知序列可以任意長，組合是無限的，表永遠寫不完，實際上造不出來。</p>\n<p>所以 ? 要用 <strong>agent program</strong>（演算法、程式碼）來實現，用程式取代那張無限的表。</p>",
        "id": "c3-s3",
        "exam": false
      },
      {
        "title": "4. 做 agent program 之前要先定三件事",
        "html": "<ol><li>Concept of rationality（什麼叫理性）</li><li>Performance measure（怎樣打分）</li><li>Task environment（任務環境）</li></ol>\n<h3>理性與傳統程式的差別</h3>\n<p>傳統程式：人寫出正確演算法 → 動作正確。</p>\n<p>Agent / AI 程式：演算法本身可能是學出來的，人未必能事先保證它正確。所以改為 <strong>只檢查輸出</strong>：用 performance measure 看動作產生的結果。結果正確，這個 agent 就是 rational。</p>\n<h3>Performance measure</h3>\n<p>一個函數 <span class=\"math\">P</span>，根據結果判斷 agent 有多成功，例如 90% 或 30%。</p>\n<p>鏈條：</p>\n<p>Percepts → agent (?) → actions → 環境進入新結果 → <strong>Score = P(Result)</strong>，而 Result = action(Env)。</p>\n<p>分數高，動作就是可取的（desirable），agent 就是在正確地、理性地做事。<span class=\"math\">P</span> 必須按應用目標來設計。</p>\n<p>吸塵例子：目標是地板變乾淨。無論中間怎麼走，最後地板乾淨，這個 agent 才算理性。左右來回走卻不清掃，分數低，就不理性。</p>\n<h3>理性取決於四件事</h3>\n<ol><li><strong>Performance measure <span class=\"math\">P</span></strong>：成功的標準。</li><li><strong>Prior knowledge of the environment</strong>：事先知道環境是什麼樣、可能有哪些 percept。</li><li><strong>Actions</strong>：它實際能做哪些動作。</li><li><strong>Percept sequence to date（到目前為止的感知序列，也就是記憶）</strong>。</li></ol>\n<p>缺任何一項，都不能判斷某個動作算不算理性。理性是相對於這四項而言的，不是絕對的。</p>\n<h3>把吸塵 agent 按這四項寫完整</h3>\n<ol><li><strong>P</strong>：跑 10,000 個 time step；每步、每一格乾淨得 1 分。兩格，滿分 <span class=\"math\">10000 × 2 = 20000</span>。</li><li><strong>先驗知識</strong>：環境地理只有 2 格；percept 是 (Location, Clean or Dirty)。</li><li><strong>動作</strong>：Left, Right, Suck, NoOp，以及這些動作對世界的效果。</li><li><strong>當前感知與感知序列</strong>：現在在哪、這格有沒有灰。若兩格已經乾淨一段時間，記憶讓它可以選 NoOp，而不是繼續空轉。</li></ol>\n<p>在這四項之下，這個 agent 與其性能量度是匹配的，因此是 rational。</p>",
        "id": "c3-s4",
        "exam": false
      },
      {
        "title": "5. Task environment 與 PEAS",
        "html": "<p>理性 agent 是為某個環境設計的。描述一個任務環境用 <strong>PEAS</strong>：</p>\n<div class='table-wrap'><table><thead><tr><th>字母</th><th>含義</th><th>問的問題</th></tr></thead><tbody><tr><td><strong>P</strong></td><td>Performance measure</td><td>怎樣算成功</td></tr><tr><td><strong>E</strong></td><td>Environment</td><td>領域知識、它要面對的世界</td></tr><tr><td><strong>A</strong></td><td>Actuators</td><td>能輸出什麼動作</td></tr><tr><td><strong>S</strong></td><td>Sensors</td><td>能感知什麼</td></tr></tbody></table></div>\n<h3>自動計程車（automated taxi driver）</h3>\n<p><strong>P</strong> 要同時考慮：到達正確目的地、省油、縮短時間與費用、少違規、安全、舒適，以及圖中的 maximize profits。沒有單一指標，後面 utility 就是為了處理這種多目標。</p>\n<p><strong>E</strong>：各種道路、交通燈、其他車輛、行人、走失的動物、道路施工、警車、說不同語言的乘客。</p>\n<p><strong>A</strong>：方向盤（steering）、油門（accelerator）、煞車（brake）、轉向燈（signal）、喇叭（horn）、用來和乘客溝通的 display。</p>\n<p><strong>S</strong>：偵測其他車輛與路況的攝影機、聲納；speedometer、GPS、odometer、accelerometer、引擎感測器、keyboard（與乘客互動）。</p>\n<p>PEAS 表（Figure 2.4） compact 版：</p>\n<div class='table-wrap'><table><thead><tr><th>Agent</th><th>Performance</th><th>Environment</th><th>Actuators</th><th>Sensors</th></tr></thead><tbody><tr><td>Taxi driver</td><td>Safe, fast, legal, comfortable trip, maximize profits</td><td>Roads, other traffic, pedestrians, customers</td><td>Steering, accelerator, brake, signal, horn, display</td><td>Cameras, sonar, speedometer, GPS, odometer, accelerometer, engine sensors, keyboard</td></tr></tbody></table></div>",
        "id": "c3-s5",
        "exam": false
      },
      {
        "title": "6. 環境的 6 對性質（12 種類型）",
        "html": "<h3>(1) Fully observable vs Partially observable</h3>\n<ul><li><strong>Fully</strong>：感測器能拿到世界的完整狀態。吸塵機若同時知道兩格是否乾淨，就是 fully。</li><li><strong>Partially</strong>：只能看到局部。只有「當前格有沒有灰」的感測器，就不知道另一格。</li></ul>\n<h3>(2) Deterministic vs Stochastic（另有 Strategic）</h3>\n<ul><li><strong>Deterministic</strong>：下一狀態完全由當前狀態 + agent 的動作決定。</li><li><strong>Stochastic</strong>：有雜訊或觀察不到的因素，下一狀態不確定。計程車是 stochastic。</li><li><strong>Strategic</strong>：環境裡其他 agent 的行為不確定，但除此之外是確定的。棋鐘象棋、撲克屬於這一類（表中寫 Strategic，不是 Stochastic）。雙陸棋有骰子，所以是 Stochastic。</li></ul>\n<h3>(3) Episodic（獨立事件）vs Sequential</h3>\n<ul><li>一個 <strong>episode</strong> = 一次「感知 + 動作」。</li><li><strong>Episodic</strong>：這次動作的好壞不依賴別的 episode，彼此獨立，比較簡單。</li><li><strong>Sequential</strong>：當前動作會影響以後所有決策。棋、組裝都是 sequential。</li></ul>\n<h3>(4) Static vs Dynamic（另有 Semi）</h3>\n<ul><li><strong>Dynamic</strong>：環境自己會隨時間變，agent 還在想的時候世界已經變了。</li><li><strong>Static</strong>：不會自己變。</li><li><strong>Semi</strong>：環境狀態本身不變，但成績和時間有關（例如有棋鐘的棋、圖像分析要在時限內做完）。</li></ul>\n<h3>(5) Discrete vs Continuous</h3>\n<ul><li><strong>Discrete</strong>：percept 和 action 的個數有限且分得清。例如 2 格、乾淨或髒。</li><li><strong>Continuous</strong>：量在實數區間裡連續變化，例如 0 到 1 之間還有無窮多個實數。計程車的速度、方向是 continuous。</li></ul>\n<h3>(6) Single agent vs Multiagent</h3>\n<ul><li>填字：single。</li><li>下棋：兩個 agent，而且是 <strong>competitive（競爭式）</strong>。</li><li>自動計程車：multi，而且是 <strong>cooperative（合作式）</strong>，例如互相避撞。</li></ul>\n<h3>環境例子總表（Figure 2.6，考試常考）</h3>\n<div class='table-wrap'><table><thead><tr><th>Task environment</th><th>Observable</th><th>Deterministic</th><th>Episodic</th><th>Static</th><th>Discrete</th><th>Agents</th></tr></thead><tbody><tr><td>Crossword puzzle</td><td>Fully</td><td>Deterministic</td><td>Sequential</td><td>Static</td><td>Discrete</td><td>Single</td></tr><tr><td>Chess with a clock</td><td>Fully</td><td>Strategic</td><td>Sequential</td><td>Semi</td><td>Discrete</td><td>Multi</td></tr><tr><td>Poker</td><td>Partially</td><td>Strategic</td><td>Sequential</td><td>Static</td><td>Discrete</td><td>Multi</td></tr><tr><td>Backgammon</td><td>Fully</td><td>Stochastic</td><td>Sequential</td><td>Static</td><td>Discrete</td><td>Multi</td></tr><tr><td>Taxi driving</td><td>Partially</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td><td>Multi</td></tr><tr><td>Medical diagnosis</td><td>Partially</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td><td>Single</td></tr><tr><td>Image analysis</td><td>Fully</td><td>Deterministic</td><td>Episodic</td><td>Semi</td><td>Continuous</td><td>Single</td></tr><tr><td>Part-picking robot</td><td>Partially</td><td>Stochastic</td><td>Episodic</td><td>Dynamic</td><td>Continuous</td><td>Single</td></tr><tr><td>Refinery controller</td><td>Partially</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Continuous</td><td>Single</td></tr><tr><td>Interactive English tutor</td><td>Partially</td><td>Stochastic</td><td>Sequential</td><td>Dynamic</td><td>Discrete</td><td>Multi</td></tr></tbody></table></div>\n<p>記憶線索：</p>\n<ul><li>只有填字是「全知 + 確定 + 靜態 + 離散 + 單人」，但是 sequential（前面填的字影響後面）。</li><li>圖像分析是少數 episodic 的例子：每張圖可以獨立判斷。</li><li>撲克 partially 是因為看不到對手的牌；雙陸棋 fully 但 stochastic 是因為骰子。</li><li>互動英語導師雖然是教學，表上仍是 Multi（學生也是 agent）。</li></ul>\n<p>第 3 章的搜尋 agent 只能舒服地工作在最容易的那一端：<strong>Static、Fully observable、Discrete、Deterministic</strong>。</p>",
        "id": "c3-s6",
        "exam": false
      },
      {
        "title": "7. 五種 agent program",
        "html": "<p>由簡單到能處理更難的環境：</p>\n<ol><li>Simple reflex agents</li><li>Model-based reflex agents</li><li>Goal-based agents</li><li>Utility-based agents</li><li>Learning agents</li></ol>\n<h3>7.1 Simple reflex agents</h3>\n<p>只用 <strong>condition-action rules</strong>（也叫 production rules），形式是 if … then …。</p>\n<pre><code>function SIMPLE-REFLEX-AGENT(percept) returns action\n    static: rules\n    state  ← INTERPRET-INPUT(percept)     // percept → 內部表示：「世界現在是什麼樣」\n    rule   ← RULE-MATCH(state, rules)\n    action ← RULE-ACTION[rule]            // 「我現在該做什麼」\n    return action</code></pre>\n<p>結構：Sensors → What the world is like now →（對照 condition-action rules）→ What action I should do now → Actuators。沒有記憶。</p>\n<p>吸塵規則例子：</p>\n<div class='table-wrap'><table><thead><tr><th>Percept</th><th>Action</th></tr></thead><tbody><tr><td>[A, Clean]</td><td>Right</td></tr><tr><td>[A, Dirty]</td><td>Suck</td></tr><tr><td>[B, Clean]</td><td>Left</td></tr><tr><td>[B, Dirty]</td><td>Suck</td></tr></tbody></table></div>\n<p>特點：效率高，適用範圍窄。規則常常無法明確寫出。<strong>只在 fully observable 的環境能正常工作</strong>（例如能看到整盤棋的棋盤）。部分可觀察時，只看當前一下會做錯。</p>\n<h3>7.2 Model-based reflex agents</h3>\n<p>世界若 partially observable，就要靠 <strong>內部狀態</strong> 記住感知歷史，用它補上現在看不到的部分。</p>\n<p>需要兩種知識，合起來就是 <strong>model</strong>：</p>\n<ol><li>How the world evolves independently of the agent（世界自己怎麼變）</li><li>How the agent’s actions affect the world（我的動作會怎樣改變世界）</li></ol>\n<pre><code>function REFLEX-AGENT-WITH-STATE(percept) returns action\n    static: state, rules\n    state  ← UPDATE-STATE(state, percept)\n    rule   ← RULE-MATCH(state, rules)\n    action ← RULE-ACTION[rule]\n    state  ← UPDATE-STATE(state, action)   // 用「動作的效果」再更新記憶\n    return action</code></pre>\n<p>一句話：這個 agent <strong>有知識／有記憶（internal state）</strong>。投影片把這塊 model 對應到 system，也可以類比人腦。</p>\n<h3>7.3 Goal-based agents</h3>\n<p>在內部狀態之上再加一個 <strong>goal</strong>。理性／正確的判斷標準變成：所選動作是否朝目標前進。選擇依據是當前內部狀態 + 當前 percept。</p>\n<p>圖：從狀態問「如果我做動作 A，世界會變成什麼樣」，再看那個未來狀態是不是更接近 Goals。</p>\n<p>搜尋樹上，S0 經 A/B/C 到 S1/S2/S3，再問哪一條能到 G。很多動作要逐一檢查，所以 <strong>比 reflex agent 慢</strong>。實用系統仍多用它，因為 reflex 只夠非常簡單的應用。第 3 章就是在實現這種 agent。</p>\n<h3>7.4 Utility-based agents</h3>\n<p>只有「到不到目標」不夠，因為很多條路都能到目標，有的好、有的差。</p>\n<ul><li>Goal = 成功與否（有沒有吃飽）</li><li>Utility = 成功的程度（這餐讓我有多滿意）</li></ul>\n<p>食堂：便宜但難吃。酒店：貴但好吃。目標都是「吃飽」，utility 按錢包裡的錢做取捨。</p>\n<p>Utility 是把一個 <strong>state 映射成實數</strong> 的函數，也就是 Score = P(Result) 那一層。圖上三條路的效用可以是 0.7、0.4、0.6，於是選 0.7 那條，即使三條都能到 G。</p>\n<p>兩個好處：</p>\n<ol><li><strong>目標互相衝突、不能全達成</strong> 時，utility 給出合適的折衷。</li><li><strong>多個目標都沒有把握一定達成</strong> 時，utility 提供決策方法：選效用更高的那個。</li></ol>\n<h3>7.5 Learning agents</h3>\n<p>程式寫完當下未必就完美，會做錯。它從環境的 <strong>feedback</strong> 學習，調整以後的決策，使同一個問題下次做得更好。</p>\n<p>這比前四種更難：必須事先把學習能力寫進程式，用 machine learning。</p>\n<p>圖上可見的部分：有一個 <strong>performance standard（性能標準）</strong>，<strong>Critic（評論器）</strong> 拿感測結果和標準比較，產生 feedback，用來改進 agent。</p>\n<p>五種的遞進可以記成：</p>\n<div class='table-wrap'><table><thead><tr><th>類型</th><th>多出來的東西</th><th>能處理的情況</th></tr></thead><tbody><tr><td>Simple reflex</td><td>if-then</td><td>完全可觀察、規則寫得出</td></tr><tr><td>Model-based reflex</td><td>內部狀態 + 世界模型</td><td>部分可觀察</td></tr><tr><td>Goal-based</td><td>目標 + 對未來的考慮</td><td>要規劃動作序列</td></tr><tr><td>Utility-based</td><td>效用函數</td><td>多條路都能達標，要選較好的；目標衝突</td></tr><tr><td>Learning</td><td>從反饋中改自己</td><td>一開始不完美，要越做越好</td></tr></tbody></table></div>\n<hr>",
        "id": "c3-s7",
        "exam": false
      }
    ],
    "id": "c3"
  },
  {
    "title": "Chapter 3　Rational Agent by Searching",
    "sections": [
      {
        "title": "1. 為什麼用搜尋",
        "html": "<p>多數實用問題不用 reflex agent（快，但只適合極簡單的應用）。實用上用 <strong>goal-based</strong>（或 utility-based）agent，它可以實現成一棵 <strong>search tree</strong>。</p>\n<p>給定：</p>\n<ul><li>初始狀態 S（來自 percept）</li><li>目標狀態 G（來自 objectives），G 也可以是一組狀態</li><li>一組可做的動作，例如 up、left、down</li></ul>\n<p>目標寫成：</p>\n<p><strong>Goal = Actions(Initial state)</strong></p>\n<p>也就是找出一串動作，使初始狀態變成目標狀態。</p>",
        "id": "c4-s1",
        "exam": false
      },
      {
        "title": "2. 三步構造",
        "html": "<ol><li><strong>Goal formulation</strong>：先定義目標狀態集合 G。</li><li><strong>定義 Actions</strong>：動作是算子／函數，造成世界狀態之間的轉移。例如 up 把 S 變成另一個狀態。</li><li><strong>Problem formulation</strong>：Initial state + Actions + Goal states = 一棵搜尋樹。</li></ol>\n<p>搜尋樹 = {States, Actions}。這棵樹就是 rational agent 的 agent program 要搜的東西。</p>\n<p>小問題（例如 100 個節點）可以事先把所有狀態列出來。大問題（例如 10 億個節點）不行，必須在執行時生成：</p>\n<p><strong>新狀態 = action(舊狀態)</strong></p>\n<p>例如 <code>right([1,0,0]) → [0,1,0]</code>，以及 <code>A = up(S)</code>、<code>B = left(S)</code>、<code>C = right(S)</code>。</p>\n<h3>Solution（解）</h3>\n<p>到達同一個 G 往往有很多條路徑。在一個節點上有多個選擇時，agent 檢查不同的動作序列，選最好的那條。</p>\n<p>最好的那條是一個動作列表，叫做 <strong>solution</strong>。例如 <code>{up, left}</code>。</p>",
        "id": "c4-s2",
        "exam": false
      },
      {
        "title": "3. 這種 agent 適合的環境",
        "html": "<p>搜尋在做問題形式化與求解時，假設世界具有：</p>\n<div class='table-wrap'><table><thead><tr><th>性質</th><th>對搜尋的意義</th></tr></thead><tbody><tr><td>Static</td><td>規劃期間環境不變，不用邊算邊追變化</td></tr><tr><td>Fully observable</td><td>agent 知道自己的初始狀態</td></tr><tr><td>Discrete</td><td>動作個數有限，可以逐個定義</td></tr><tr><td>Deterministic</td><td>每個動作的效果已知且唯一。<code>up: S → A</code>，不會忽然變成別的結果</td></tr></tbody></table></div>\n<p>因此它處理的是最容易的那一類環境。後面「部分資訊的問題」就是在放寬這些假設。</p>",
        "id": "c4-s3",
        "exam": false
      },
      {
        "title": "4. Well-defined problem：四個組成",
        "html": "<p>一個問題由四樣東西定義：</p>\n<ol><li><strong>Initial state</strong>：agent 從哪裡開始。</li><li><strong>Successor function</strong>：所有可能動作。對一個狀態施加後得到後繼狀態。<ul><li>這兩項合起來定義 <strong>state space（狀態空間）</strong> = 從初始狀態能到達的全部狀態，也就是整棵搜尋樹。</li><li><strong>path</strong>：狀態空間裡的任一動作序列，例如 <code>{up, left}</code>，把一個狀態帶到另一個狀態。</li></ul></li><li><strong>Goal test</strong>：對「當前狀態」做的測試，判斷是不是已經在目標裡。<ul><li>為什麼不直接列出 goal states？因為目標有時只用性質描述，列不盡。</li><li>國際象棋：下一步能吃掉對方的王，無論對方怎麼走，都算贏。無法事先寫出每一個這樣的棋盤。</li></ul></li><li><strong>Path cost function <span class=\"math\">g</span></strong>：給每條路徑一個數值代價，就是性能量度。<ul><li>通常 <span class=\"math\">g</span> = 路徑上各步 step cost 之和。</li></ul></li></ol>\n<p><strong>解</strong>：從初始狀態走到某個通過 goal test 的狀態的一條路徑。</p>\n<p><strong>最優解（optimal solution）</strong>：所有解裡路徑代價最低的那條。</p>",
        "id": "c4-s4",
        "exam": false
      },
      {
        "title": "5. 節點、擴展、邊緣、隊列",
        "html": "<h3>搜尋策略的共同骨架</h3>\n<ul><li><strong>Expand（擴展）</strong>：選一個節點，對它套用 successor function，生成一組新狀態。例：S → {A, B, C}，A → G，B → G。</li><li>第一個選擇若不對，其餘選項留著以後再查。</li><li>所有搜尋方法都是這個骨架。差別只在：<strong>下一個擴展哪一個節點。</strong></li><li>選得靠近目標 → 做的功少 → 更快。</li></ul>\n<h3>術語</h3>\n<div class='table-wrap'><table><thead><tr><th>術語</th><th>意思</th></tr></thead><tbody><tr><td>Expanding</td><td>對當前狀態套 successor function，產生新狀態</td></tr><tr><td>Leaf node / Terminal</td><td>沒有後繼的狀態（例如已是 G），或還沒被擴展的節點</td></tr><tr><td>Fringe</td><td>尚未擴展的葉節點（unexpanded leaf nodes）</td></tr></tbody></table></div>\n<h3>一個節點的五個欄位</h3>\n<ol><li><strong>STATE</strong>：它在狀態空間裡是哪個狀態</li><li><strong>PARENT-NODE</strong>：它由哪個節點生成</li><li><strong>ACTION</strong>：對父節點施加了哪個動作才生成它</li><li><strong>PATH-COST</strong>：從初始狀態到自己的代價 <span class=\"math\">g(n)</span></li><li><strong>DEPTH</strong>：從初始狀態沿路徑走了多少步</li></ol>\n<p>例子：某節點 STATE 是一個 8-puzzle 盤面，ACTION = right，DEPTH = 6，PATH-COST = 6（每步代價為 1 時，代價等於深度）。</p>\n<h3>Queue</h3>\n<p>Fringe 用一個 <strong>queue</strong> 組織起來。每種搜尋策略都用隊列，差別是插入與取出的順序（FIFO、LIFO，或按代價排序）。</p>",
        "id": "c4-s5",
        "exam": false
      },
      {
        "title": "6. 三個例題（一定要會自己重寫 formulation）",
        "html": "<h3>6.1 Vacuum world</h3>\n<p>8 個狀態 = 2 個位置 × A 乾淨與否 × B 乾淨與否。投影片編號：</p>\n<div class='table-wrap'><table><thead><tr><th>編號</th><th>代理人位置</th><th>A</th><th>B</th><th>是否目標</th></tr></thead><tbody><tr><td>1</td><td>A（左）</td><td>Dirty</td><td>Dirty</td><td></td></tr><tr><td>2</td><td>B（右）</td><td>Dirty</td><td>Dirty</td><td></td></tr><tr><td>3</td><td>A</td><td>Dirty</td><td>Clean</td><td></td></tr><tr><td>4</td><td>B</td><td>Dirty</td><td>Clean</td><td></td></tr><tr><td>5</td><td>A</td><td>Clean</td><td>Dirty</td><td></td></tr><tr><td>6</td><td>B</td><td>Clean</td><td>Dirty</td><td></td></tr><tr><td>7</td><td>A</td><td>Clean</td><td>Clean</td><td>目標</td></tr><tr><td>8</td><td>B</td><td>Clean</td><td>Clean</td><td>目標</td></tr></tbody></table></div>\n<ul><li>Initial state：8 個裡任何一個</li><li>Actions：4 個，left, right, suck, noOp</li><li>Goal：清掉所有灰塵；goal states = {7, 8}</li><li>Path cost：每步 1，noOp 為 0</li><li>狀態數：8</li></ul>\n<p>狀態圖上的轉移：L、R 在兩格之間移動（走到牆時停在原地，圖上是自環），S 清掉當前所在格的灰。</p>\n<h3>6.2 The 8-puzzle</h3>\n<ul><li><strong>States</strong>：8 塊牌與 1 個空格在 9 個位置上的擺法</li><li><strong>Initial state</strong>：狀態空間裡任何一個狀態。投影片起始例：</li></ul>\n<pre><code>7  2  4\n5     6\n8  3  1</code></pre>\n<ul><li><strong>Successor function</strong>：空格 Left、Right、Up、Down（也就是把空格旁的牌移進空格）</li><li><strong>Goal test</strong>：當前盤面與給定的目標配置完全相同</li><li><strong>Path cost</strong>：每步 1，所以路徑代價就是路徑長度</li></ul>\n<h3>6.3 The 8-queens</h3>\n<p>兩種 formulation 的共同部分：</p>\n<ul><li>Goal test：8 個皇后都在棋盤上，且兩兩不互相攻擊（不同行、列、對角線）</li><li>Path cost：0（只在乎找到合法擺法，不在乎走了幾步）</li></ul>\n<p><strong>(1) Incremental formulation（增量式）</strong></p>\n<p>從空棋盤開始，每個動作放一隻皇后。</p>\n<ul><li>States：棋盤上 0 到 8 隻皇后的任意擺法</li><li>Initial state：空棋盤</li><li>Successor：在任意空格放一隻皇后</li><li>狀態空間大小：<span class=\"math\">64 × 63 × 62 × 61 × 60 × 59 × 58 × 57 ≈ 2<sup>48</sup> = 256</span> Tera 量級</li></ul>\n<p><strong>(2) Complete-state formulation（完整狀態式）</strong></p>\n<p>一開始 8 隻皇后就都在棋盤上，再逐隻移動。投影片的限制是：每列最多一隻，且只放在最左邊若干列這種逐步安排（標準講法是每列一隻皇后）。</p>\n<ul><li>Operators：把一隻正被攻擊的皇后移到某一行，使它不被其他皇后攻擊</li><li>狀態數：最多 <span class=\"math\">7 × 6 × 5 × 4 × 3 × 2 × 1 = 7! = 5040 ≈ 2<sup>12</sup></span></li></ul>\n<p>結論（這是這題真正要考的）：<strong>formulation 選對，搜尋空間的大小可以差非常多。</strong> 同一題，增量式是天文數字，完整狀態式只有幾千個狀態。</p>",
        "id": "c4-s6",
        "exam": true
      },
      {
        "title": "7. Uninformed search vs Informed search",
        "html": "<p><strong>Uninformed search（盲目搜尋）</strong>：沒有「離目標還有多遠、還要多少代價」的資訊，等於把樹建起來盲搜。</p>\n<p><strong>Informed / heuristic search</strong>：利用當前狀態已有的資訊，朝目標方向搜。Chapter 4 才講。</p>\n<p>本章的 uninformed 策略：</p>\n<ul><li>Breadth-first search（BFS）<ul><li>變體：Uniform cost search</li></ul></li><li>Depth-first search（DFS）<ul><li>變體：Depth-limited search</li><li>變體：Iterative deepening search</li><li>變體：Iterative lengthening search</li></ul></li><li>Bidirectional search</li></ul>",
        "id": "c4-s7",
        "exam": false
      },
      {
        "title": "8. 評價搜尋策略的四個標準",
        "html": "<div class='table-wrap'><table><thead><tr><th>標準</th><th>問的問題</th></tr></thead><tbody><tr><td>Completeness</td><td>只要有解，最終一定找得到嗎？能否避開重複狀態、迴圈</td></tr><tr><td>Optimality</td><td>找到的是所有解裡最好的嗎</td></tr><tr><td>Time complexity</td><td>要花多少時間</td></tr><tr><td>Space complexity</td><td>要花多少記憶體</td></tr></tbody></table></div>\n<p>符號（比較表與 BFS 那張時間表都用這套）：</p>\n<div class='table-wrap'><table><thead><tr><th>符號</th><th>意思</th></tr></thead><tbody><tr><td><span class=\"math\">b</span></td><td>branching factor，一個節點的平均分支數</td></tr><tr><td><span class=\"math\">d</span></td><td>最淺解的深度</td></tr><tr><td><span class=\"math\">m</span></td><td>搜尋樹的最大深度</td></tr><tr><td><span class=\"math\">ℓ</span></td><td>深度限制</td></tr><tr><td><span class=\"math\">C<sup>*</sup></span></td><td>最優解的路徑代價</td></tr><tr><td><span class=\"math\">ε</span></td><td>每步代價的正下界</td></tr></tbody></table></div>",
        "id": "c4-s8",
        "exam": false
      },
      {
        "title": "9. Breadth-first search（BFS）",
        "html": "<p>根先擴展，再擴展根生成的全部節點，再下一層，如此一層層往下。隊列是 <strong>FIFO</strong>。</p>\n<p>同一棵樹的隊列變化（先擴左邊）：</p>\n<div class='table-wrap'><table><thead><tr><th>步驟</th><th>隊列（即將擴展的在左）</th></tr></thead><tbody><tr><td>開始</td><td>{A}</td></tr><tr><td>擴展 A</td><td>{B, C}</td></tr><tr><td>擴展 B</td><td>{C, D, E}</td></tr><tr><td>擴展 C</td><td>{D, E, F, G}</td></tr></tbody></table></div>\n<h3>評價</h3>\n<ul><li><strong>Complete</strong>：有限分支時最終找得到。</li><li><strong>Optimal 的條件</strong>：路徑代價是節點深度的非遞減函數。每步代價相同（例如都是 1）時成立。</li><li>若步代價不同，BFS 找到的是 <strong>最淺</strong> 的目標，不一定是 <strong>最便宜</strong> 的。投影片的反例：從 S 出發，一條邊代價 1 卻通向較貴的目標，另一條邊代價 5 通向更便宜的目標，還有代價 15 的分支。最淺 ≠ 最優。</li></ul>\n<h3>時間與空間都是瓶頸</h3>\n<p>分支因子大時，即使問題不大（如下棋），時間和空間都會爆。</p>\n<p>假設 <span class=\"math\">b = 10</span>，每秒處理 10,000 個節點，每節點 1KB：</p>\n<div class='table-wrap'><table><thead><tr><th>Depth</th><th>Nodes</th><th>Time</th><th>Memory</th></tr></thead><tbody><tr><td>2</td><td>1,100</td><td>0.11 秒</td><td>1 MB</td></tr><tr><td>4</td><td>111,100</td><td>11 秒</td><td>106 MB</td></tr><tr><td>6</td><td><span class=\"math\">10<sup>7</sup></span></td><td>19 分鐘</td><td>10 GB</td></tr><tr><td>8</td><td><span class=\"math\">10<sup>9</sup></span></td><td>31 小時</td><td>1 TB</td></tr><tr><td>10</td><td><span class=\"math\">10<sup>11</sup></span></td><td>129 天</td><td>101 TB</td></tr><tr><td>12</td><td><span class=\"math\">10<sup>13</sup></span></td><td>35 年</td><td>10 PB</td></tr><tr><td>14</td><td><span class=\"math\">10<sup>15</sup></span></td><td>3,523 年</td><td>1 EB</td></tr></tbody></table></div>\n<p>時間、空間都是 <span class=\"math\">O(b<sup>d+1</sup>)</span>。BFS 的實用障礙首先是記憶體。</p>",
        "id": "c4-s9",
        "exam": false
      },
      {
        "title": "10. Uniform cost search（UCS）",
        "html": "<p>BFS 在步代價相等時才最優。UCS 修改 BFS：<strong>每次擴展路徑代價 <span class=\"math\">g(n)</span> 最低的節點</strong>（優先隊列，不是純 FIFO）。</p>\n<ul><li>第一個被找到的解保證是最便宜的。</li><li>深度意義上不一定最淺（這點和 BFS 不同）；在代價處處相等時，它和 BFS 一樣。</li><li>條件：路徑代價非遞減，也就是每步代價 <span class=\"math\">≥ 0</span>。</li><li><strong>負代價的動作不能用 UCS</strong>（代價可以無限降，最便宜的解沒有意義，也無法在第一次碰到目標時就停）。</li></ul>\n<p>複雜度 <span class=\"math\">O(b<sup>⌈ C<sup>*</sup>/ε ⌉</sup>)</span>，時間和空間都是。</p>",
        "id": "c4-s10",
        "exam": false
      },
      {
        "title": "11. Depth-first search（DFS）",
        "html": "<p>總是擴展樹裡 <strong>最深</strong> 的那個節點，隊列是 <strong>LIFO（堆疊）</strong>。走到死路（leaf 但不是 goal）才回溯，去擴展較淺的節點。</p>\n<p>隊列變化：</p>\n<div class='table-wrap'><table><thead><tr><th>步驟</th><th>堆疊（左端是下一個要擴展的）</th></tr></thead><tbody><tr><td>開始</td><td>{A}</td></tr><tr><td>擴展 A，先壓入 B</td><td>{B, C}</td></tr><tr><td>擴展 B</td><td>{D, E, C}</td></tr><tr><td>擴展 D</td><td>{H, I, E, C}</td></tr><tr><td>H 是死路，彈出</td><td>{I, E, C}</td></tr><tr><td>I 也是死路</td><td>{E, C}</td></tr></tbody></table></div>\n<p><strong>Backtracking search</strong>（PROLOG 的做法）是 DFS 的更省記憶體版本：擴展時一次只生成一個後繼，而不是一次生成全部後繼。</p>\n<h3>評價</h3>\n<ul><li><strong>不 complete</strong>：某一條路可能無限長或形成迴圈，於是永遠不回溯去試別的分支。</li><li><strong>不 optimal</strong>：不保證第一個找到的是最好的解。</li><li>時間、空間比 BFS 好處理得多。空間是 <span class=\"math\">O(bm)</span>：沿著一條深度為 <span class=\"math\">m</span> 的路徑，每層保留約 <span class=\"math\">b</span> 個兄弟。時間仍是 <span class=\"math\">O(b<sup>m</sup>)</span>，最壞要走到最深。</li></ul>",
        "id": "c4-s11",
        "exam": false
      },
      {
        "title": "12. Depth-limited search（DLS）",
        "html": "<p>DFS 加上事先定好的最大深度 <span class=\"math\">ℓ</span>。</p>\n<ul><li><span class=\"math\">ℓ</span> 太小：解在限制之下，找不到。</li><li><span class=\"math\">ℓ</span> 太大：和 DFS 同樣的問題又回來。</li><li>因為樹被截斷、大小有限，不會無限搜下去；投影片因此說它 complete，但 <strong>仍然不是 optimal</strong>。</li><li>考試時要補上條件：只有解的深度 <span class=\"math\">≤ ℓ</span> 時才找得到。表上的標準答案是：<strong>Complete? No</strong>（沒有這個深度保證），<strong>Optimal? No</strong>，時間 <span class=\"math\">O(b<sup>ℓ</sup>)</span>，空間 <span class=\"math\">O(bℓ)</span>。</li></ul>",
        "id": "c4-s12",
        "exam": false
      },
      {
        "title": "13. Iterative deepening search（IDS）",
        "html": "<p>深度限制不事先猜。從 <span class=\"math\">d = 0</span> 做一次 DLS，然後 <span class=\"math\">d = 1, 2, 3, …</span>，直到找到解。</p>\n<p>它把兩者的好處合在一起：</p>\n<ul><li>像 DFS：每一輪只佔 DFS 的記憶體，空間 <span class=\"math\">O(bd)</span>。</li><li>像 BFS：先檢查淺層，所以在每步代價為 1 時，第一個找到的是最淺解，因此 <strong>optimal</strong>，也 <strong>complete</strong>（<span class=\"math\">b</span> 有限時）。</li></ul>\n<p>時間 <span class=\"math\">O(b<sup>d</sup>)</span>。淺層會被重複擴展很多次，但節點數主要集中在最底層，重複的代價相對不大，所以時間和 BFS 同一個量級，空間卻小得多。</p>\n<p>適合：狀態空間很大，而且不知道解的深度 <span class=\"math\">d</span>。</p>",
        "id": "c4-s13",
        "exam": false
      },
      {
        "title": "14. Iterative lengthening search（ILS）",
        "html": "<p>IDS 的限制是深度（隱含每步代價 = 1）。ILS 的限制是 <strong>路徑代價 <span class=\"math\">p</span></strong>：代價 <span class=\"math\">&lt; p</span> 的節點才擴展，否則先放下。</p>\n<p>它是 UCS 的迭代版本：有 UCS「按代價、能找到最便宜解」的優點，同時避開 UCS 要把整層前沿都放在記憶體裡的需求。代價是計算量明顯大於直接做 UCS。</p>",
        "id": "c4-s14",
        "exam": false
      },
      {
        "title": "15. Bidirectional search（雙向搜尋）",
        "html": "<p>同時跑兩個搜尋：一個從初始狀態向前，一個從目標向後，兩者相遇就停。</p>\n<p>若兩個方向都用 BFS，時間和空間都是 <span class=\"math\">O(b<sup>d/2</sup>)</span>，比單向的 <span class=\"math\">O(b<sup>d</sup>)</span> 小一個平方根的指數。</p>\n<p>前提是反向搜尋做得到，而這常常做不到：</p>\n<ul><li>目標狀態可能非常多，不知道從哪一個往回走。</li><li>在目標狀態上，不知道是哪些動作把它生成出來的。</li><li>動作未必可逆：若 <span class=\"math\">G = f(B)</span>，需要存在 <span class=\"math\">f<sup>-1</sup></span> 才能算前驅。</li></ul>\n<p>Complete 與 Optimal 的條件：兩個方向都用 BFS，且步代價一致時才最優。</p>",
        "id": "c4-s15",
        "exam": false
      },
      {
        "title": "16. 六種策略對照（Figure 3.17，整張要背）",
        "html": "<div class='table-wrap'><table><thead><tr><th>Criterion</th><th>BFS</th><th>Uniform-Cost</th><th>DFS</th><th>Depth-Limited</th><th>Iterative Deepening</th><th>Bidirectional</th></tr></thead><tbody><tr><td>Complete?</td><td>Yes <span class=\"math\"><sup>a</sup></span></td><td>Yes <span class=\"math\"><sup>a,b</sup></span></td><td>No</td><td>No</td><td>Yes <span class=\"math\"><sup>a</sup></span></td><td>Yes <span class=\"math\"><sup>a,d</sup></span></td></tr><tr><td>Time</td><td><span class=\"math\">O(b<sup>d+1</sup>)</span></td><td><span class=\"math\">O(b<sup>⌈ C<sup>*</sup>/ε ⌉</sup>)</span></td><td><span class=\"math\">O(b<sup>m</sup>)</span></td><td><span class=\"math\">O(b<sup>ℓ</sup>)</span></td><td><span class=\"math\">O(b<sup>d</sup>)</span></td><td><span class=\"math\">O(b<sup>d/2</sup>)</span></td></tr><tr><td>Space</td><td><span class=\"math\">O(b<sup>d+1</sup>)</span></td><td><span class=\"math\">O(b<sup>⌈ C<sup>*</sup>/ε ⌉</sup>)</span></td><td><span class=\"math\">O(bm)</span></td><td><span class=\"math\">O(bℓ)</span></td><td><span class=\"math\">O(bd)</span></td><td><span class=\"math\">O(b<sup>d/2</sup>)</span></td></tr><tr><td>Optimal?</td><td>Yes <span class=\"math\"><sup>c</sup></span></td><td>Yes</td><td>No</td><td>No</td><td>Yes <span class=\"math\"><sup>c</sup></span></td><td>Yes <span class=\"math\"><sup>c,d</sup></span></td></tr></tbody></table></div>\n<p>上標：</p>\n<ul><li><span class=\"math\">a</span>：<span class=\"math\">b</span> 有限時才 complete</li><li><span class=\"math\">b</span>：每步代價 <span class=\"math\">≥ ε</span>，<span class=\"math\">ε &gt; 0</span>，才 complete</li><li><span class=\"math\">c</span>：所有步代價都相同時才 optimal</li><li><span class=\"math\">d</span>：兩個方向都使用 breadth-first 才成立</li></ul>\n<p>UCS 的 Optimal 沒有 <span class=\"math\">c</span>，因為它本來就是按代價擴展，步代價可以不同（只要非負）。</p>",
        "id": "c4-s16",
        "exam": true
      },
      {
        "title": "17. 避免重複狀態",
        "html": "<p><strong>Repeated state</strong>：這個狀態以前遇過或擴展過，哪怕是在另一條路徑上。</p>\n<p>所有策略都可能遇到。後果：路徑變成無限長，永遠打轉；即使有限，也會把搜尋變得非常沒效率（同一狀態長出一整棵重複的子樹）。</p>\n<p>三種處理，難度遞增：</p>\n<ol><li><strong>不要立刻走回剛來的狀態</strong>  </li></ol>\n<p>拒絕生成與 <strong>父節點</strong> 相同的後繼。只能擋住 A → B → A 這種一步回頭。</p>\n<ol><li><strong>不要製造有環的路徑</strong>  </li></ol>\n<p>拒絕生成與 <strong>任一祖先</strong> 相同的後繼。能擋住這條路徑上的圈，擋不住從別的分支又生成同一個狀態。</p>\n<ol><li><strong>不要再生成任何已經生成過的狀態</strong>  </li></ol>\n<p>不只比祖先，還要比對所有已經擴展過的狀態。能消掉圖中那種「左邊一棵 B，右邊又長出一棵 B」的重複子樹。檢查代價最高。</p>\n<p>實現第 3 種用 <strong>closed list</strong>：一個集合，存放至今每個已擴展節點的狀態。當前節點若已在 closed 裡，丟掉。</p>\n<p>Graph-search 就是在一般樹搜尋上加這張表：</p>\n<pre><code>function GRAPH-SEARCH(problem, fringe) returns a solution, or failure\n    closed ← empty set\n    fringe ← INSERT(MAKE-NODE(INITIAL-STATE[problem]), fringe)\n    loop do\n        if EMPTY?(fringe) then return failure\n        node ← REMOVE-FIRST(fringe)\n        if GOAL-TEST(problem)(STATE[node]) then return SOLUTION(node)\n        if STATE[node] is not in closed then\n            add STATE[node] to closed\n            fringe ← INSERT-ALL(EXPAND(node, problem), fringe)</code></pre>\n<p><code>REMOVE-FIRST</code> 的順序由 fringe 的隊列種類決定，所以這份虛擬碼同時覆蓋 BFS、DFS、UCS：換的是隊列，不是這段邏輯。</p>",
        "id": "c4-s17",
        "exam": false
      },
      {
        "title": "18. 資訊不完整時的三類問題",
        "html": "<p>前面所有 formulation 都假設：初始狀態已知（fully observable），動作效果確定（deterministic）。知識不完整時分成三種，對應拿掉哪條假設：</p>\n<div class='table-wrap'><table><thead><tr><th>類型</th><th>缺什麼</th><th>投影片標記</th></tr></thead><tbody><tr><td>Sensorless / conformant problems</td><td>沒有感測，不知道初始狀態</td><td>缺第 1 條</td></tr><tr><td>Contingency / nondeterministic problems</td><td>動作效果不確定</td><td>缺第 2 條</td></tr><tr><td>Exploration problems</td><td>狀態與動作效果都不知道</td><td>兩條都缺</td></tr></tbody></table></div>\n<h3>Sensorless（無感測）</h3>\n<p>沒有感測器就不知道初始狀態。搜尋樹 = 初始狀態 + 動作；沒有單一初始狀態，普通的樹建不起來。</p>\n<p>此時初始狀態是一個 <strong>集合</strong>。每個動作把一組狀態映到一組可能的後繼。這些後繼集合叫做 <strong>belief states（信念狀態）</strong>：我們相信 agent 可能位於其中的那些狀態。</p>\n<p>吸塵世界的圖就是在信念狀態上搜尋：一個節點裡同時畫著好幾種可能的 (位置, 灰塵) 組合；L、R、S 作用在整個集合上。無感測時仍然可以有策略，例如「先吸、再向右、再吸」，無論一開始在哪都能把兩格吸乾淨。搜尋的對象從單個狀態變成信念狀態。</p>\n<h3>Contingency（應變 / 非確定）</h3>\n<p>動作效果不確定。要建一棵能表示「同一個動作有多種可能結果」的樹，這些分支就是 contingencies。</p>\n<p>Agent 不能再「先整段搜完，再一次性執行」。它必須 <strong>search, execute, search, execute, …</strong> 交替進行：做一步，看實際發生了哪一種結果，再接著規劃。</p>\n<h3>Exploration（探索）</h3>\n<p>環境裡有哪些狀態、動作有什麼效果，兩者都不知道。Agent 必須做實驗：執行一些動作，觀察兩件事——進入了什麼狀態、動作產生了什麼效果。</p>\n<p>某些狀態裡實驗有真正的危險，動作可能損壞 agent。如果它活下來，就學到了環境與動作效果，再用這些知識解後面的問題。這已經接上第 2 章的 learning agent。</p>\n<hr>",
        "id": "c4-s18",
        "exam": false
      }
    ],
    "id": "c4"
  },
  {
    "title": "Chapter 4　Informed Search",
    "sections": [
      {
        "title": "本節提要",
        "html": "<p>Uninformed search 容易做，但搜尋樹太大，時間和空間都不划算。Informed search 用 problem-specific information 把樹縮小，從而解決 time 和 space。兩種搜尋在 completeness 和 optimality 上可以給出類似的結果，差的是樹有多大。</p>",
        "id": "c5-s1",
        "exam": false
      },
      {
        "title": "1. Best-first search 與評估函數 f(n)",
        "html": "<p>投影片上的 informed search 只用 <strong>best-first search</strong>。隊列裡的節點按「有多好」排列。這個好壞由 <strong>evaluation function</strong> <span class=\"math\">f(n)</span> 計算。擴展順序決定搜尋樹的大小：順序對了，空間更少、也更快。</p>\n<p>這個順序不保證擴到的真的是最好的節點。它只是<strong>看起來</strong>最好，因為現實裡的 <span class=\"math\">f(n)</span> 並非全能（omniscient）。</p>\n<p>節點 <span class=\"math\">n</span> 上有三樣東西：</p>\n<ul><li><strong>Path cost</strong> <span class=\"math\">g(n)</span>：已經付出的代價。</li><li><strong>Heuristic</strong> <span class=\"math\">h(n)</span>：剩下代價的估計。</li><li><strong>Evaluation</strong> <span class=\"math\">f(n)</span>：用來給隊列排序的數。</li></ul>\n<p><span class=\"math\">f(n) = g(n)</span> 時，搜尋就是 <strong>uniform-cost search</strong>。它不把搜尋拉向目標，所以還需要 heuristic。</p>",
        "id": "c5-s2",
        "exam": false
      },
      {
        "title": "2. Heuristic h(n) 與 greedy best-first search",
        "html": "<p><span class=\"math\">h(n)</span> 是 <strong>from node <span class=\"math\">n</span> to a goal state 的最便宜路徑的估計代價</strong>。擴展離目標最近的節點，也就是估計代價最小的節點。若 <span class=\"math\">n</span> 已是目標，<span class=\"math\">h(n) = 0</span>。</p>\n<p><span class=\"math\">f(n) = h(n)</span> 時稱為 <strong>greedy search</strong>（投影片寫貪心）。它只擴展「預期」離目標最近的節點，因為那樣比較快找到解。</p>\n<p>理想上很好，實務上很差，因為無法保證 <span class=\"math\">h(n)</span> 估得準。只靠估計是危險的。</p>",
        "id": "c5-s3",
        "exam": false
      },
      {
        "title": "3. 羅馬尼亞：hSLD，以及 greedy 的過程（一定要會重寫）",
        "html": "<p>例子是羅馬尼亞地圖（Figure 4.2）。<strong>Initial state is Arad. The goal is Bucharest.</strong></p>\n<p><span class=\"math\">h<sub>SLD</sub></span> 是到 Bucharest 的直線距離。它 <strong>problem-specific and from the user only</strong>。直線是兩地最短距離，所以不會高估公路距離。</p>\n<p>到 Bucharest 的 straight-line distance：</p>\n<div class='table-wrap'><table><thead><tr><th>城市</th><th><span class=\"math\">h<sub>SLD</sub></span></th><th>城市</th><th><span class=\"math\">h<sub>SLD</sub></span></th></tr></thead><tbody><tr><td>Arad</td><td>366</td><td>Bucharest</td><td>0</td></tr><tr><td>Craiova</td><td>160</td><td>Dobreta</td><td>242</td></tr><tr><td>Eforie</td><td>161</td><td>Fagaras</td><td>178</td></tr><tr><td>Giurgiu</td><td>77</td><td>Hirsova</td><td>151</td></tr><tr><td>Iasi</td><td>226</td><td>Lugoj</td><td>244</td></tr><tr><td>Mehadia</td><td>241</td><td>Neamt</td><td>234</td></tr><tr><td>Oradea</td><td>380</td><td>Pitesti</td><td>98</td></tr><tr><td>Rimnicu Vilcea</td><td>193</td><td>Sibiu</td><td>253</td></tr><tr><td>Timisoara</td><td>329</td><td>Urziceni</td><td>80</td></tr><tr><td>Vaslui</td><td>199</td><td>Zerind</td><td>374</td></tr></tbody></table></div>\n<p>推導用到的公路（公里）：Arad–Zerind 75、Arad–Sibiu 140、Arad–Timisoara 118、Sibiu–Fagaras 99、Sibiu–Oradea 151、Sibiu–Rimnicu Vilcea 80、Rimnicu Vilcea–Pitesti 97、Rimnicu Vilcea–Craiova 146、Fagaras–Bucharest 211、Pitesti–Bucharest 101、Pitesti–Craiova 138。</p>\n<p><strong>Greedy search</strong> 只按 <span class=\"math\">h</span> 排序。圖上城市下面的數字是直線距離。</p>\n<ol><li>起點 Arad，366。</li><li>擴展 Arad：Sibiu 253、Timisoara 329、Zerind 374。擴展 Sibiu。</li><li>擴展 Sibiu：Arad 366、Fagaras 176、Oradea 380、Rimnicu Vilcea 193。176 最小，擴展 Fagaras。</li><li>擴展 Fagaras：Sibiu 253、Bucharest 0。找到目標。</li></ol>\n<p>路徑是 Arad → Sibiu → Fagaras → Bucharest，公路代價 <span class=\"math\">140+99+211=450</span>。更便宜的路是 418，留給 A*。Greedy 不看 <span class=\"math\">g</span>，因為 176 比 193 更「近」就抓了 Fagaras。</p>",
        "id": "c5-s4",
        "exam": true
      },
      {
        "title": "4. Greedy search 的分析",
        "html": "<p>它和 depth-first search 類似。</p>\n<ul><li><strong>Not optimal.</strong> 找到的只是看起來最近的目標，最近是用 <span class=\"math\">h</span> 量的，不是真的路徑代價。</li><li><strong>Incomplete.</strong> 可能出現 repeated states，於是永遠找不到解。</li><li>時間和空間取決於 <span class=\"math\">h</span> 的品質。</li></ul>\n<p>投影片的結論：<strong>POOR</strong>。</p>",
        "id": "c5-s5",
        "exam": false
      },
      {
        "title": "5. A* search",
        "html": "<p>A* 是最有名的 best-first search。它把路徑代價和 heuristic 加在一起：</p>\n<p><span class=\"math\">f(n) = g(n) + h(n)</span></p>\n<ul><li><span class=\"math\">g(n)</span>：從起點到 <span class=\"math\">n</span> 已知最便宜的路徑。</li><li><span class=\"math\">h(n)</span>：從 <span class=\"math\">n</span> 到目標估計最便宜的路徑。</li><li><span class=\"math\">f(n)</span>：<strong>estimated cost of the cheapest solution through <span class=\"math\">n</span></strong>。投影片寫成 evaluated so far + estimated future。</li></ul>\n<p>Uniform-cost search 又 optimal 又 complete，它最小化至今的 <span class=\"math\">g(n)</span>，但可以非常沒效率。A* 是 greedy search 加上 uniform-cost search。</p>",
        "id": "c5-s6",
        "exam": false
      },
      {
        "title": "6. A* 在羅馬尼亞地圖上（一定要會重寫）",
        "html": "<p>這張圖上的數字是 <span class=\"math\">f = g + h</span>，不是單獨的 <span class=\"math\">h</span>。</p>\n<ol><li>起點 Arad：<span class=\"math\">366 = 0 + 366</span>。</li><li>擴展 Arad：Sibiu <span class=\"math\">393 = 140+253</span>，Timisoara <span class=\"math\">447 = 118+329</span>，Zerind <span class=\"math\">449 = 75+374</span>。擴展 Sibiu。</li><li>擴展 Sibiu：Arad <span class=\"math\">646 = 280+366</span>，Fagaras <span class=\"math\">415 = 239+176</span>，Oradea <span class=\"math\">671 = 291+380</span>，Rimnicu Vilcea <span class=\"math\">413 = 220+193</span>。413 比 415 小，所以擴展 Rimnicu Vilcea，不是 Fagaras。</li><li>擴展 Rimnicu Vilcea：Craiova <span class=\"math\">526 = 366+160</span>，Pitesti <span class=\"math\">417 = 317+100</span>，Sibiu <span class=\"math\">553 = 300+253</span>。</li><li>輪到 Fagaras：Sibiu <span class=\"math\">591 = 338+253</span>，Bucharest <span class=\"math\">450 = 450+0</span>。這是目標，但 fringe 上 Pitesti 的 <span class=\"math\">f</span> 是 417，更小，所以還不能停。</li><li>擴展 Pitesti：Bucharest <span class=\"math\">418 = 418+0</span>，Craiova <span class=\"math\">615 = 455+160</span>，Rimnicu Vilcea <span class=\"math\">607 = 414+193</span>。</li></ol>\n<p>返回的解是 Arad → Sibiu → Rimnicu Vilcea → Pitesti → Bucharest，代價 <strong>418</strong>，不是 greedy 的 450。A* 產生過那條貴的 Bucharest，但沒有在那裡停下來。</p>",
        "id": "c5-s7",
        "exam": true
      },
      {
        "title": "7. A* 何時 complete、optimal",
        "html": "<p>A* 是 <strong>complete and optimal</strong>，但 optimality 只有在 <span class=\"math\">h(n)</span> <strong>admissible</strong> 時才有保證：它 <strong>never overestimates</strong> 從 <span class=\"math\">n</span> 到目標的代價（永不高估由 n 到目標的成本）。低估可以，高估不行。</p>\n<p><span class=\"math\">h<sub>SLD</sub></span> 不會高估，因為直線是兩地最短距離。<span class=\"math\">h(n)=0</span> 的 A* 就是 uniform-cost search，0 也不會高估。Greedy 只用 <span class=\"math\">h</span>、不用 <span class=\"math\">g</span>，所以這條保證給不了它 optimality。</p>",
        "id": "c5-s8",
        "exam": false
      },
      {
        "title": "8. 記憶體與 IDA*",
        "html": "<p>除了時間，記憶體是另一個限制，而且比時間更重要。記憶體不夠就找不到解；時間很長仍然可以找到解。</p>\n<p><strong>IDA\\</strong>* = iterative deepening + A*。ID 能有效降低記憶體需求。IDA* complete 且 optimal，因為它本質上仍是 A*。</p>\n<p>Cutoff 不是深度 <span class=\"math\">d</span>，也不是路徑代價 <span class=\"math\">p</span>。<strong>IDA\\* uses <span class=\"math\">f</span>-cost <span class=\"math\">(g+h)</span> for the cutoff.</strong> 下一輪的 cutoff 是上一輪超過門檻的那些節點裡最小的 <span class=\"math\">f</span>。圖上：cost <span class=\"math\">&lt; f</span> 的節點被擴展，cost <span class=\"math\">≥ f</span> 的節點留到以後。</p>",
        "id": "c5-s9",
        "exam": false
      },
      {
        "title": "9. 八數碼的兩個 heuristic",
        "html": "<p><strong><span class=\"math\">h<sub>1</sub></span></strong> = misplaced（放錯）的格子數。它 admissible，因為每塊放錯的牌至少要動一次。投影片說 <span class=\"math\">h<sub>1</sub> = 8</span> 是（不可能更小的）最少步數，所以不會高估。後面的比較就用 <span class=\"math\">h<sub>1</sub> = 8</span>。</p>\n<p>投影片上的 start state：</p>\n<div class='table-wrap'><table><thead><tr><th>7</th><th>2</th><th>4</th></tr></thead><tbody><tr><td>5</td><td></td><td>6</td></tr><tr><td>8</td><td>3</td><td>1</td></tr></tbody></table></div>\n<p><strong><span class=\"math\">h<sub>2</sub></span></strong> = 每塊牌到目標位置的距離之和。這個距離叫 <strong>city block distance</strong> 或 <strong>Manhattan distance</strong>，只算水平加垂直。<span class=\"math\">h<sub>2</sub></span> 也 admissible。例子：</p>\n<p><span class=\"math\">h<sub>2</sub> = 3+1+2+2+2+3+3+2 = 18</span></p>\n<p>True cost = <strong>26</strong>。8 和 18 都小於 26。投影片問哪一個 heuristic 更好。</p>",
        "id": "c5-s10",
        "exam": false
      },
      {
        "title": "10. Effective branching factor（要背）",
        "html": "<p>Heuristic 的品質用 <strong>effective branching factor</strong> <span class=\"math\">b<sup></sup>*</span> 表示。</p>\n<p><span class=\"math\">N</span> 是 A* 擴展的節點總數，<span class=\"math\">d</span> 是解的深度。<span class=\"math\">b<sup></sup>*</span> 是這棵樹的平均分支因子：</p>\n<p><span class=\"math\">N = 1 + b<sup></sup>* + (b<sup></sup>*)<sup>2</sup> + ·s + (b<sup></sup>*)<sup>d</sup></span></p>\n<p><span class=\"math\">b<sup></sup>*</span> 趨近 1 時，<span class=\"math\">N</span> 最小，樹被壓到最小。</p>\n<p>投影片的表。左半是 search cost，也就是樹的大小 <span class=\"math\">N</span>；右半是 <span class=\"math\">b<sup></sup>*</span>。</p>\n<div class='table-wrap'><table><thead><tr><th><span class=\"math\">d</span></th><th>IDS</th><th>A*(<span class=\"math\">h<sub>1</sub></span>)</th><th>A*(<span class=\"math\">h<sub>2</sub></span>)</th><th>IDS</th><th>A*(<span class=\"math\">h<sub>1</sub></span>)</th><th>A*(<span class=\"math\">h<sub>2</sub></span>)</th></tr></thead><tbody><tr><td>2</td><td>10</td><td>6</td><td>6</td><td>2.45</td><td>1.79</td><td>1.79</td></tr><tr><td>4</td><td>112</td><td>13</td><td>12</td><td>2.87</td><td>1.48</td><td>1.45</td></tr><tr><td>6</td><td>680</td><td>20</td><td>18</td><td>2.73</td><td>1.34</td><td>1.30</td></tr><tr><td>8</td><td>6384</td><td>39</td><td>25</td><td>2.80</td><td>1.33</td><td>1.24</td></tr><tr><td>10</td><td>47127</td><td>93</td><td>39</td><td>2.79</td><td>1.38</td><td>1.22</td></tr><tr><td>12</td><td>3644035</td><td>227</td><td>73</td><td>2.78</td><td>1.42</td><td>1.24</td></tr><tr><td>14</td><td>—</td><td>539</td><td>113</td><td>—</td><td>1.44</td><td>1.23</td></tr><tr><td>16</td><td>—</td><td>1301</td><td>211</td><td>—</td><td>1.45</td><td>1.25</td></tr><tr><td>18</td><td>—</td><td>3056</td><td>363</td><td>—</td><td>1.46</td><td>1.26</td></tr><tr><td>20</td><td>—</td><td>7276</td><td>676</td><td>—</td><td>1.47</td><td>1.27</td></tr><tr><td>22</td><td>—</td><td>18094</td><td>1219</td><td>—</td><td>1.48</td><td>1.28</td></tr><tr><td>24</td><td>—</td><td>39135</td><td>1641</td><td>—</td><td>1.48</td><td>1.26</td></tr></tbody></table></div>\n<p><span class=\"math\">h<sub>2</sub></span> 比 <span class=\"math\">h<sub>1</sub></span> 好，因為 <span class=\"math\">b<sup></sup>*(h<sub>2</sub>) &lt; b<sup></sup>*(h<sub>1</sub>)</span>。深度 24 時，<span class=\"math\">h<sub>1</sub></span> 擴展 39135 個節點，<span class=\"math\">h<sub>2</sub></span> 只擴展 1641。IDS 在表裡已經是橫線。</p>",
        "id": "c5-s11",
        "exam": true
      },
      {
        "title": "11. Dominance：用更大、但仍 admissible 的 h",
        "html": "<p>若對任何節點 <span class=\"math\">n</span> 都有 <span class=\"math\">h<sub>2</sub>(n) ≥ h<sub>1</sub>(n)</span>，就說 <strong><span class=\"math\">h<sub>2</sub></span> dominates <span class=\"math\">h<sub>1</sub></span></strong>。例子是 <span class=\"math\">18 ≥ 8</span>，而且仍然沒有高估。投影片的結論：<strong>always use a heuristic function <span class=\"math\">h</span> with higher values, as long as it does not overestimate.</strong></p>\n<p>更大的 admissible <span class=\"math\">h</span> 更接近真代價，能剪掉更多節點。更小的 admissible <span class=\"math\">h</span> 安全，但剪得少。Inadmissible 的 <span class=\"math\">h</span> 可能把最優路徑剪掉。</p>",
        "id": "c5-s12",
        "exam": false
      },
      {
        "title": "12. 怎樣發明 admissible heuristic",
        "html": "<p><strong>Relaxed problem</strong> 是對運算子限制更少的問題。鬆弛問題的精確解代價，常常是原問題的好 heuristic。鬆弛之後只會更便宜或一樣便宜，所以不會高估。</p>\n<p>原問題：牌子能從 A 移到 B，條件是 A 與 B 上下或左右相鄰，<strong>而且</strong> B 是空格。</p>\n<p>投影片的三個鬆弛：</p>\n<ol><li>只要 A 與 B 相鄰就能移。空格的要求拿掉。這個鬆弛的精確代價就是 Manhattan distance <span class=\"math\">h<sub>2</sub></span>。</li><li>只要 B 是空格就能移。相鄰的要求拿掉。</li><li>從 A 到 B 沒有任何限制。</li></ol>\n<p>有 <span class=\"math\">h<sub>1</sub>, …, h<sub>m</sub></span> 卻看不出哪一個明顯最好時，設 <span class=\"math\">h(n) = max(h<sub>1</sub>(n), …, h<sub>m</sub>(n))</span>，交給程式在執行時決定。Admissible heuristic 的最大值仍然 admissible，而且是其中最準的。通常應選計算便宜的：不要在 <span class=\"math\">h(n)</span> 上花太多時間。</p>\n<p>Admissible heuristic 也可以來自 <strong>subproblem</strong>。只把 4 塊牌放回位置，其餘格子在圖上畫成 \\*。這個子問題最優解的代價是下界，可以當成 heuristic。</p>",
        "id": "c5-s13",
        "exam": false
      },
      {
        "title": "13. Local search：解不是那條路徑",
        "html": "<p>到目前為止，解是從初始狀態到目標的路徑。很多問題的解跟這條路徑無關。八皇后要的是<strong>最終配置</strong>，不是皇后加入或改動的順序。</p>\n<p>Local search 的地形有兩個軸：</p>\n<ul><li><strong>location</strong>：由狀態（一個向量）定義。</li><li><strong>elevation</strong>：由 objective function 定義，可以是 height 或 fitness。</li></ul>\n<p>圖上標了 global maximum、shoulder、local maximum、「flat」local maximum，以及 state space 軸上的 current state。</p>\n<p>它只操作<strong>一個</strong> current state，而不是一整棵多條路徑的樹。一般只走到當前狀態的鄰居。走過的路徑不保留，所以這個方法 <strong>not systematic</strong>。</p>\n<p>兩個好處：記憶體很少，只要常數空間放當前狀態和一點資訊；在很大或無限（連續）的狀態空間裡仍能找到合理的解，系統化演算法在那裡不適用。它也適合 operations research 的最佳化：依 objective function 找最好的狀態。</p>\n<p>投影片的分析：</p>\n<ul><li><strong>Completeness.</strong> 完整的 local search 在有目標時一定找得到。多數 local search <strong>incomplete</strong>。</li><li><strong>Optimality.</strong> 最優演算法一定找到 global maximum 或 minimum。沒有一種 local search 是 optimal。</li><li>理論上 <strong>POOR</strong>。實務上常常不錯，或至少合理。</li></ul>",
        "id": "c5-s14",
        "exam": false
      },
      {
        "title": "14. Hill-climbing 和三個陷阱",
        "html": "<p>Hill-climbing 是一種 local search，就是一個迴圈：</p>\n<ol><li>當前狀態產生多個後繼（鄰居）。投影片問 how many neighbors?</li><li>每個鄰居算出一個 evaluation value。</li><li>當前狀態改成最好的那個鄰居。</li></ol>\n<p>它一直往數值上升的方向走，也就是 uphill。不維護搜尋樹。一個節點只需要狀態和它的 evaluation（一個實數）。若有多個同樣最好的鄰居，可以隨機選一個。</p>\n<p>它又叫 <strong>greedy local search</strong>：抓住一個好鄰居，不想下一步之後要去哪。三個缺點：</p>\n<ul><li><strong>Local maxima.</strong> 比狀態空間裡最高峰更低的峰。演算法停下來，解仍然差很遠。</li><li><strong>Ridges（山脊）.</strong> 狀態格子疊在一條由左向右升高的山脊上。除非有運算子直接沿著脊頂走，搜尋會左右來回，幾乎沒有進展。</li><li><strong>Plateaux（平原）</strong> 或 shoulder。評估函數是平的，無法前進，也可能走不出這片平原。圖上的 “flat” local maximum 就是這種。</li></ul>\n<p>這些問題來自很差的初始狀態。</p>\n<p><strong>Random-restart hill-climbing (RRHC)</strong> 從隨機初始狀態一連做多次 hill-climbing，保留至今最好的結果。可以固定重啟次數，或直到最好結果連續若干輪都沒有再變好。不能保證 optimal，但能得到一個相當好的解。</p>",
        "id": "c5-s15",
        "exam": false
      },
      {
        "title": "15. Local beam search 與 stochastic beam search",
        "html": "<p>只留一個當前狀態不夠。Local beam search 同時留 <strong><span class=\"math\">k</span> 個</strong>狀態。</p>\n<ol><li>一開始隨機產生 <span class=\"math\">k</span> 個狀態。</li><li>每步每個狀態產生 <span class=\"math\">m</span> 個後繼，一共 <span class=\"math\">m × k</span> 個。</li><li>其中任何一個是目標就停。</li><li>否則從完整清單裡選最好的 <span class=\"math\">k</span> 個，再重複。</li></ol>\n<p>這和 RRHC 不同。RRHC 是 <span class=\"math\">k</span> 次<strong>各自獨立</strong>的搜尋。Local beam search 是<strong>一起做</strong>（collaboration）：<span class=\"math\">k</span> 個狀態產生的後繼放在一起，再挑最好的。</p>\n<p><strong>Stochastic beam search</strong> 不是挑最好的 <span class=\"math\">k</span> 個，而是<strong>隨機</strong>挑 <span class=\"math\">k</span> 個後繼。</p>",
        "id": "c5-s16",
        "exam": false
      },
      {
        "title": "16. Genetic algorithms",
        "html": "<p>Genetic algorithm (GA) 是 stochastic beam search 的變體。後繼不是改一個狀態，而是把<strong>兩個 parent</strong> 合成。後繼叫做 <strong>offspring（後代）</strong>。</p>\n<p>先做一個 <strong>population</strong>：<span class=\"math\">k</span> 個隨機狀態，叫做 <strong>individuals（個體）</strong>。每個個體是有限字母表上的字串，例如二進位，或 1 到 8。八皇后的圖被編成 <strong>24748552</strong>：每一欄一個數字，數字是該欄皇后的列。</p>\n<p>繁殖圖有五個階段：</p>\n<div class='table-wrap'><table><thead><tr><th>階段</th><th>投影片上的內容</th></tr></thead><tbody><tr><td>(a) Initial population</td><td>24748552、32752411、24415124、32543213</td></tr><tr><td>(b) Fitness function</td><td>24（31%）、23（29%）、20（26%）、11（14%）。總和標成 <strong>= 78</strong></td></tr><tr><td>(c) Selection</td><td>選出成對的 parent。適應度高的較容易被選到，同一個 parent 可以出現超過一次</td></tr><tr><td>(d) Crossover</td><td>在一個切點切開，交換尾巴。圖上的一對是 32752411 和 24748552，得到 32748552 和 24752411</td></tr><tr><td>(e) Mutation</td><td>以很小的機率改一個數字。圖上把改過的那一位框起來</td></tr></tbody></table></div>\n<p>運算子：</p>\n<ul><li><strong>Crossover</strong>：在字串上隨機選一個切點，把兩個 parent 接起來。</li><li><strong>Mutation（突變）</strong>：以很小的獨立機率隨機修改狀態。</li></ul>\n<p>一代的做法：隨機選 <span class=\"math\">k</span> 個 parent（可以重複），套上運算子，得到 <span class=\"math\">k</span> 個 offspring。Population 的 <span class=\"math\">k</span> 加上下一代的 <span class=\"math\">k</span> 是 <span class=\"math\">2k</span>。再依 fitness（goodness）的機率選出最好的 <span class=\"math\">k</span> 個，成為下一個 population。</p>\n<p>效率取決於狀態怎麼編碼，以及運算子的演算法。</p>",
        "id": "c5-s17",
        "exam": false
      }
    ],
    "id": "c5"
  },
  {
    "title": "Chapter 5　Constraint Satisfaction Problem",
    "sections": [
      {
        "title": "本節提要",
        "html": "<p>前幾章的狀態表示、演算法和 heuristic 都綁在特定問題上。<span class=\"math\">h<sub>SLD</sub></span> 不能搬到別的問題。CSP 是為了 generality：一種標準表示、通用演算法，搜尋的計算量也更少。</p>",
        "id": "c6-s1",
        "exam": false
      },
      {
        "title": "1. 標準表示：變數、值域、約束",
        "html": "<p>CSP 是一對 <span class=\"math\">⟨ X, C ⟩</span>。</p>\n<ul><li><span class=\"math\">X = {X<sub>1</sub>, …, X<sub>n</sub>}</span> 是變數。</li><li><span class=\"math\">C = {C<sub>1</sub>, …, C<sub>m</sub>}</span> 是約束。</li><li>每個 <span class=\"math\">X<sub>i</sub></span> 有一個非空 domain <span class=\"math\">D<sub>i</sub></span>。投影片的例子是 <span class=\"math\">D<sub>1</sub> = Dom(X<sub>1</sub>) = {1, 2, 3}</span>。</li><li>每條 <span class=\"math\">C<sub>i</sub></span> 牽涉其中一些變數，並規定哪些取值組合是允許的。例如 <span class=\"math\">C<sub>1</sub>: X<sub>1</sub> ≠ X<sub>2</sub></span>。</li></ul>\n<p><strong>Assignment</strong> 是給部分或全部變數賦值，例如 <span class=\"math\">{X<sub>1</sub>=1, X<sub>3</sub>=4, …}</span>。</p>\n<ul><li><strong>Consistent</strong>：不違反任何約束。</li><li><strong>Complete</strong>：每個變數都有值。</li><li><strong>Solution</strong>：又 complete 又 consistent。</li><li>若要最佳化，可以用 objective function 在多個解裡挑最優的。</li></ul>",
        "id": "c6-s2",
        "exam": false
      },
      {
        "title": "2. 地圖著色與 constraint graph",
        "html": "<p>每個區域塗 Red、Green 或 Blue，相鄰區域不能同色。</p>\n<ul><li><strong>7 個變數：</strong> WA、NT、Q、NSW、V、SA、T。</li><li><strong>每個變數的 domain：</strong> <span class=\"math\">{R, G, B}</span>。</li><li><strong>約束：</strong> 相鄰不同色，畫成變數之間的弧。</li><li>一個解長得像 <span class=\"math\">{WA=red, NT=green, …}</span>。解很多。</li></ul>\n<p>CSP 於是是一張 <strong>constraint graph</strong> <span class=\"math\">(N, A)</span>：節點 <span class=\"math\">N</span> 是變數，弧 <span class=\"math\">A</span> 是約束。</p>\n<p>澳洲地圖上 SA 連著 WA、NT、Q、NSW、V，degree 是 5。T 誰都不連，degree 是 0。其餘是 2 或 3。</p>\n<p>問題都變成「一組被賦值的變數」之後，successor function 和 goal test 可以寫成通用的。Heuristic 也變成 general-purpose，不再需要 domain-specific 的程序。</p>",
        "id": "c6-s3",
        "exam": false
      },
      {
        "title": "3. Incremental formulation，以及為什麼用 DFS",
        "html": "<div class='table-wrap'><table><thead><tr><th>成分</th><th>投影片怎麼寫</th></tr></thead><tbody><tr><td>Initial state</td><td>空的 assignment <span class=\"math\">{ }</span></td></tr><tr><td>Successor function</td><td>選一個尚未賦值的變數（隨機或用 heuristic），賦一個不跟已賦值衝突的值</td></tr><tr><td>Goal test</td><td>assignment 是 complete，每個變數都用過</td></tr><tr><td>Path cost</td><td>每一步的代價是常數</td></tr></tbody></table></div>\n<p>每個解都是 complete assignment，所以 <span class=\"math\">n</span> 個變數時解出現在深度 <span class=\"math\">n</span>。搜尋<strong>只</strong>延伸到深度 <span class=\"math\">n</span>。在無窮樹上不 complete 的 DFS，在這裡變成 complete。所以 CSP 常用 DFS。投影片把這個演算法叫做 <strong>backtracking search</strong>，並說它像 PROLOG。</p>\n<p>路徑不重要。要的是那個組合，不是怎麼走到的。找到所有解之後，可以用 objective function 比較並選最好的，所以 optimality 也可以做。</p>",
        "id": "c6-s4",
        "exam": false
      },
      {
        "title": "4. Complete-state formulation 與複雜度",
        "html": "<p>Complete-state 裡每個狀態都是一組完整賦值。地圖著色就是像 <span class=\"math\">(R, G, B, R, B, G, R)</span> 這樣的 7 元組，可能滿足約束，也可能不滿足。Local search 用的是這種寫法。本章的變數是最簡單的一種：<strong>discrete and finite</strong> domain（地圖著色、八皇后）。</p>\n<p>若任一變數的最大 domain 大小是 <span class=\"math\">d</span>，即 <span class=\"math\">max |D<sub>i</sub>| = d</span>，完整賦值的個數是 <span class=\"math\">O(d<sup>n</sup>)</span>，<span class=\"math\">n</span> 是變數個數。地圖著色 <span class=\"math\">|D<sub>i</sub>|=3</span>，所以是 <span class=\"math\">O(3<sup>7</sup>)</span>。複雜度對變數個數是指數。即便如此，CSP 仍能解比前幾章大得多的問題。</p>",
        "id": "c6-s5",
        "exam": false
      },
      {
        "title": "5. Unary、binary、higher-order",
        "html": "<ul><li><strong>Unary</strong> 只牽涉一個變數，例如 <span class=\"math\">SA ≠ green</span>。可以預處理（預處理）：把不允許的值從 domain 刪掉，於是 <span class=\"math\">D<sub>SA</sub>={red, blue}</span>。這也縮小 <span class=\"math\">O(d<sup>n</sup>)</span>。</li><li><strong>Binary</strong> 牽涉兩個變數，例如 <span class=\"math\">SA ≠ NSW</span>。只有二元約束的 CSP 叫 <strong>binary CSP</strong>，可以畫成普通的 constraint graph。地圖著色就是例子。</li><li><strong>Higher-order</strong> 牽涉三個或更多變數。不能畫成普通圖，要畫成 <strong>hypergraph</strong>。</li></ul>\n<p>投影片的 cryptarithmetic：</p>\n<pre><code>  T W O\n+ T W O\n-------\nF O U R</code></pre>\n<p>每個字母是不同的數字。投影片給的一個解是 <span class=\"math\">734 + 734 = 1468</span>。</p>\n<p>所有字母不同：<span class=\"math\">Alldiff(F, T, U, W, R, O)</span>。也可以拆成一堆二元約束 <span class=\"math\">F ≠ T</span>、<span class=\"math\">F ≠ U</span>、…、<span class=\"math\">T ≠ U</span>。進位的加法約束是：</p>\n<pre><code>O + O = R + 10·X1\nX1 + W + W = U + 10·X2\nX2 + T + T = O + 10·X3\nX3 = F</code></pre>\n<p>圖上字母節點 <span class=\"math\">F, T, U, W, R, O</span> 連到進位節點 <span class=\"math\">X<sub>3</sub>, X<sub>2</sub>, X<sub>1</sub></span>。</p>",
        "id": "c6-s6",
        "exam": false
      },
      {
        "title": "6. Backtracking 與三個問題",
        "html": "<p>Incremental 的 CSP 像樹一樣產生後繼。每個節點只考慮一個變數，再檢查這個賦值。</p>\n<p><strong>Backtracking</strong> 一次給一個變數選值，當某個變數沒有合法值時就回頭。一次一個是嚴格遵守的。單純的 backtracking 是 uninformed search，比較沒效率。後面的改進是 <strong>MRV</strong>、<strong>forward checking</strong>、<strong>min-conflicts</strong>。</p>\n<p>它們來自三個問題。投影片同時給了一張步數表（K 是千）：</p>\n<div class='table-wrap'><table><thead><tr><th>Problem</th><th>Backtracking</th><th>BT+MRV</th><th>Forward checking</th><th>FC+MRV</th><th>Min-conflicts</th></tr></thead><tbody><tr><td>USA</td><td>(&gt; 1,000K)</td><td>(&gt; 1,000K)</td><td>2K</td><td>60</td><td>64</td></tr><tr><td><span class=\"math\">n</span>-Queens</td><td>(&gt; 40,000K)</td><td>13,500K</td><td>(&gt; 40,000K)</td><td>817K</td><td>4K</td></tr><tr><td>Zebra</td><td>3,859K</td><td>1K</td><td>35K</td><td>0.5K</td><td>2K</td></tr><tr><td>Random 1</td><td>415K</td><td>3K</td><td>26K</td><td>2K</td><td></td></tr><tr><td>Random 2</td><td>942K</td><td>27K</td><td>77K</td><td>15K</td><td></td></tr></tbody></table></div>\n<p>三個問題，照投影片原文：</p>\n<ol><li>Which variable should be assigned next, and in what order should its values be tried?</li><li>What are the implications of the current variable assignments for the other unassigned variables?</li><li>When a path fails — that is, a state is reached in which a variable has no legal values — can the search avoid repeating this failure in subsequent paths?</li></ol>\n<p>第 1 題引出 MRV、degree heuristic、least-constraining value。第 2 題引出 forward checking 和 arc consistency。第 3 題就是：domain 空了就要立刻回頭。</p>",
        "id": "c6-s7",
        "exam": false
      },
      {
        "title": "7. MRV、degree、least-constraining value",
        "html": "<p><strong>Minimum Remaining Values (MRV)</strong> 又叫 <strong>most constrained variable</strong>，或 <strong>fail-first</strong> heuristic。選剩下合法值最少的變數。</p>\n<p>例子：WA = red、NT = green 已經固定。SA 只剩一個合法值（blue），Q 還有兩個（red、blue）。這時該選 SA。若某個 <span class=\"math\">X</span> 一個合法值都沒有，MRV 會立刻選它並發現失敗，而不是先去搜那些最後反正會失敗的變數。投影片說 <strong>BT + MRV 比只用 BT 好 3 到 3000 倍</strong>。</p>\n<p>第一步時 MRV 幫不上忙：每個區域都還有 3 個值。這時用 <strong>degree heuristic (DH)</strong>：選「對其他尚未賦值的變數約束最多」的那個。SA 的 degree 是 5，其餘是 2 或 3，T 是 0，所以先選 SA。用 degree heuristic，這張地圖可以一步不錯地解完，完全不用 backtracking。但 MRV 通常更強。Degree heuristic 只是第一步的助手。</p>\n<p>變數選好之後，<strong>least-constraining value</strong> 偏好「刪掉鄰居選項最少」的那個值。它只在部分情況有效。例子：WA = red、NT = green，下一個變數是 Q。</p>\n<ul><li>Q = blue 會讓 SA 沒有值。</li><li>Q = red 會留下 SA = blue。</li></ul>\n<p>所以偏好 Q = red。一般來說，這個 heuristic 是想為後面的賦值留下 <strong>maximum flexibility</strong>（最多的選擇）。</p>",
        "id": "c6-s8",
        "exam": false
      },
      {
        "title": "8. Forward checking（一定要）",
        "html": "<p>平常是選值的當下才看約束。若更早看，甚至在搜尋開始前就看，搜尋空間會小很多。</p>\n<p><strong>Forward checking (FC)：</strong> 每當變數 <span class=\"math\">X</span> 被賦值，對每一個用約束連到 <span class=\"math\">X</span> 的 <span class=\"math\">Y</span>，把 <span class=\"math\">Y</span> 的 domain 裡跟這個值不一致的值刪掉。</p>\n<p>投影片的表（圈起來的字母是已賦的值）：</p>\n<div class='table-wrap'><table><thead><tr><th></th><th>WA</th><th>NT</th><th>Q</th><th>NSW</th><th>V</th><th>SA</th><th>T</th></tr></thead><tbody><tr><td>一開始</td><td>RGB</td><td>RGB</td><td>RGB</td><td>RGB</td><td>RGB</td><td>RGB</td><td>RGB</td></tr><tr><td>WA = red 之後</td><td>R</td><td>GB</td><td>RGB</td><td>RGB</td><td>RGB</td><td>GB</td><td>RGB</td></tr><tr><td>Q = green 之後</td><td>R</td><td>B</td><td>G</td><td>RB</td><td>RGB</td><td>B</td><td>RGB</td></tr><tr><td>V = blue 之後</td><td>R</td><td>B</td><td>G</td><td>R</td><td>B</td><td></td><td>RGB</td></tr></tbody></table></div>\n<p>要看出的兩點：</p>\n<ol><li>WA = red 且 Q = green 之後，<span class=\"math\">Dom(NT)</span> 和 <span class=\"math\">Dom(SA)</span> 都只剩 blue。分支因子從 3 降到 1，因為資訊從 WA 和 Q 傳到了 NT 和 SA。MRV 是 FC 的搭檔：它會自動接著選 SA 或 NT，因為只剩一個值。樹變小。</li><li>再賦 V = blue 之後，<span class=\"math\">Dom(SA) = { }</span>。FC 已經發現 <span class=\"math\">{WA=red, Q=green, V=blue}</span> 不一致。立刻 backtrack。不要在沒希望的搜尋上浪費時間。這就是第 3 題的答案。</li></ol>\n<p>FC 抓不到所有不一致。WA = red、Q = green 之後，NT 和 SA 都被逼成 blue。但 NT 和 SA 相鄰，不能同色。FC 改了變數的 domain，卻沒有去看 NT 和 SA 之間那條約束。搜尋還要把資訊傳到那條約束上。</p>",
        "id": "c6-s9",
        "exam": true
      },
      {
        "title": "9. Arc consistency",
        "html": "<p><strong>Arc</strong> <span class=\"math\">(X, Y)</span> 是 constraint graph 裡的有向弧。Arc consistency 是比 FC 更強的約束傳播。</p>\n<p>這條弧一致，若且唯若：對每一個 <span class=\"math\">x ∈ Dom(X)</span>，都存在某個 <span class=\"math\">y ∈ Dom(Y)</span>，使 <span class=\"math\">y</span> 與 <span class=\"math\">x</span> 一致。投影片上此時 <span class=\"math\">Dom(SA)={blue}</span>、<span class=\"math\">Dom(NT)={blue}</span>。blue 和 blue 不一致，唯一的 <span class=\"math\">x</span> 找不到 <span class=\"math\">y</span>。這條弧不一致，blue 必須刪掉。Domain 變空，表示目前的賦值已經失敗。</p>\n<p>Arc consistency 可以在搜尋前當作 <strong>preprocessing</strong>，也可以像 FC 一樣在每次賦值後做。兩種情況都要重複做到不再有不一致。</p>",
        "id": "c6-s10",
        "exam": false
      },
      {
        "title": "10. 不拆開也能檢查的特殊約束",
        "html": "<p>Higher-order 約束通常改寫成一堆二元約束，很費工。有一個直接檢查：若一條約束裡有 <span class=\"math\">m</span> 個變數，剩下的不同值只有 <span class=\"math\">n</span> 個，而且 <span class=\"math\">m &gt; n</span>，這條約束不可能滿足。投影片的草圖是 6 個變數、5 個不同的值。</p>\n<p>例子：WA = red、NSW = red。</p>\n<ul><li><span class=\"math\">Alldiff(WA, SA, NT)</span> 在 WA = red 之後，SA 和 NT 的 domain 都是 <span class=\"math\">{green, blue}</span>。</li><li><span class=\"math\">Alldiff(NSW, Q, SA)</span> 在 NSW = red 之後，Q 和 SA 的 domain 都是 <span class=\"math\">{green, blue}</span>。</li><li>現在 NT、SA、Q 是 3 個變數，只剩 2 個值。約束被違反。</li></ul>\n<p>Higher-order 約束直接檢查，不必先拆成二元約束。</p>",
        "id": "c6-s11",
        "exam": false
      },
      {
        "title": "11. Min-conflicts",
        "html": "<p>Local search 對很多 CSP 很有效。它用 complete-state：初始狀態已經給每個變數賦值，例如 <span class=\"math\">{Q=red, SA=red, NT=blue, NSW=green, …}</span>。後繼只改一個變數的值。八皇后就是這種 CSP。</p>\n<p>Heuristic 是 <strong>min-conflicts</strong>：選跟其他變數衝突最少的那個值。圖上會數皇后若移到某一列會攻擊幾次。演算法把皇后移到衝突更少的列。</p>\n<pre><code>function MIN-CONFLICTS(csp, max_steps) returns a solution or failure\n  inputs: csp, a constraint satisfaction problem\n          max_steps, the number of steps allowed before giving up\n  current ← an initial complete assignment for csp\n  for i = 1 to max_steps do\n    if current is a solution for csp then return current\n    var ← a randomly chosen, conflicted variable from VARIABLES[csp]\n    value ← the value v for var that minimizes CONFLICTS(var, v, current, csp)\n    set var = value in current\n  return failure</code></pre>\n<p>Min-conflicts 的執行時間 <strong>independent of problem size</strong>。即使是 million-queens，平均 <strong>50 steps</strong> 就能解。另一個好處：在 <strong>dynamic</strong> 環境裡 local search 仍然好用，backtracking 則很差甚至做不到，因為它要的時間和記憶體太大。</p>",
        "id": "c6-s12",
        "exam": false
      },
      {
        "title": "12. 利用圖的結構",
        "html": "<p>把大問題分成子問題，各自解完再合併。這是 divide and conquer。</p>\n<p>澳洲地圖上 <strong>T 是獨立的</strong>。它塗什麼色都不影響別人。塗 T 和塗其餘部分是兩個子問題。複雜度從 <span class=\"math\">O(d<sup>n</sup>)</span> 變成 <span class=\"math\">O(d<sup>n-1</sup>)</span>。獨立性能從 constraint graph 上「沒有連線」看出來。</p>\n<p>每個子問題記成 <span class=\"math\">CSP<sub>i</sub></span>。若 <span class=\"math\">S<sub>i</sub></span> 是 <span class=\"math\">CSP<sub>i</sub></span> 的解，則 <span class=\"math\">∪<sub>i</sub> S<sub>i</sub></span> 是全部合併後的解。</p>\n<p>投影片的算術（括號裡是地圖的數字）：</p>\n<ul><li>整個 CSP 有 <span class=\"math\">n = 7</span> 個變數。</li><li>每個 <span class=\"math\">CSP<sub>i</sub></span> 平均有 <span class=\"math\">c = 3.5</span> 個變數。<span class=\"math\">c</span> 當成常數。</li><li>子問題個數 <span class=\"math\">n/c = 7/3.5 = 2</span>。</li><li>每個最多 <span class=\"math\">d<sup>c</sup></span> 步，<span class=\"math\">d = |D<sub>i</sub>|</span>，所以是 <span class=\"math\">3<sup>3.5</sup></span>。</li><li>總工作是 <span class=\"math\">O(d<sup>c</sup>   n / c)</span>，對 <span class=\"math\">n</span> <strong>是線性的</strong>：<span class=\"math\">3<sup>3.5</sup> × 7/3.5</span>，對比 <span class=\"math\">3<sup>7</sup></span>。</li><li>不分解則是 <span class=\"math\">O(d<sup>n</sup>)</span>，對 <span class=\"math\">n</span> <strong>是指數的</strong>。</li></ul>\n<p>最簡單的圖是 <strong>tree</strong>：任意兩個變數之間最多一條路徑。樹狀 CSP 可以在變數個數的線性時間內解完。</p>\n<p>多數 CSP 不是樹。兩種把圖收成樹的辦法：</p>\n<ol><li><strong>Removing nodes.</strong> 先給某些變數賦值，讓剩下的變數形成一棵樹。地圖上把 SA 的值固定，並從其他 domain 刪掉不一致的值，剩下的就是樹。SA 的值只是一次嘗試，可能是錯的，所以可能要試好幾次。SA = red 時，剩下的樹很容易。</li><li><strong>Combining nodes.</strong> 做 <strong>tree decomposition</strong>：把 constraint graph 收成相連的子問題。每個子問題獨立求解，再把解合併。圖上地圖著色有 <strong>5 個子問題</strong>：{WA, NT, SA}、{NT, SA, Q}、{SA, Q, NSW}、{SA, NSW, V}、{T}。</li></ol>\n<p>Tree decomposition 必須同時滿足三條：</p>\n<ol><li>原問題的每個變數至少出現在一個子問題裡。</li><li>若兩個變數在原問題裡有約束，它們必須連同那條約束一起出現在至少一個子問題裡。</li><li>若一個變數出現在樹的兩個子問題裡，它必須出現在連接這兩個子問題的路徑上的每一個子問題裡。</li></ol>\n<p>這棵樹的每個節點叫 <strong>mega-variable</strong>。投影片的例子是 <span class=\"math\">{W, SA, NT}</span>。它有 6 組不同的值，例如 <span class=\"math\">{WA=red, SA=blue, NT=green}</span>。有些組一致，有些不一致。樹演算法固定的是 mega-variable 的一組值，而不是單一變數的一個值。最後把解交出來。</p>",
        "id": "c6-s13",
        "exam": false
      }
    ],
    "id": "c6"
  },
  {
    "title": "Chapter 6　Logical Agents",
    "sections": [
      {
        "title": "本節提要",
        "html": "<p>搜尋把當下的 percept 當成初始狀態，再加上 operators，長出一棵樹。Percept 不一定直接給出需要的屬性。搜尋也不使用過去的知識，所以補不上沒觀察到的資訊。把知識拿來再用，並對知識做推理，才能產生那些事實。推理在 partially observable 的問題裡特別重要，因為動作的結果可能不知道。</p>",
        "id": "c7-s1",
        "exam": false
      },
      {
        "title": "1. Knowledge base：TELL、ASK、inference engine",
        "html": "<p>Knowledge-based agent 的記憶體是 <strong>knowledge base (KB)</strong>。KB 是一組關於世界的事實表示。每一條表示叫做一個 <strong>logical sentence</strong>。</p>\n<p>對 KB 有兩個程序：</p>\n<ul><li><strong>Tell</strong>：加入新句子。Percept 就是被 tell 進 KB 的。</li><li><strong>Ask</strong>：詢問 KB 裡有哪些句子。</li></ul>\n<p>另一個主要部件是 <strong>inference engine</strong>（投影片用 DBMS 當同類的例子）。它根據已經 tell 進去的句子，回答 ASK 的查詢。圖上是已經存著的 <span class=\"math\">1+1=2</span>、查詢 <span class=\"math\">1+1=?</span>，以及再問 <span class=\"math\">1+1+2=?</span> 時，靠推理得到 <span class=\"math\">2+2=4</span>。</p>",
        "id": "c7-s2",
        "exam": false
      },
      {
        "title": "2. Wumpus world",
        "html": "<p>例子是一個 partially observable 的環境，叫做 <strong>Wumpus world</strong>。</p>\n<div class='table-wrap'><table><thead><tr><th>投影片英文</th><th>投影片中文</th></tr></thead><tbody><tr><td>Breeze</td><td>風</td></tr><tr><td>Pit</td><td>深坑</td></tr><tr><td>Stench</td><td>臭味</td></tr></tbody></table></div>\n<p>Agent 一開始有一支箭。示例洞穴左下角是 START，裡面有 wumpus、pit、pit 旁邊的 breeze、wumpus 旁邊的 stench，以及一塊 gold。投影片也放了舊遊戲 Hunt the Wumpus 的畫面。</p>",
        "id": "c7-s3",
        "exam": false
      },
      {
        "title": "3. Wumpus world 的 PEAS",
        "html": "<p>PEAS 是 Performance、Environment、Actuators、Sensors。投影片寫成 PEAS (豆?)，用來記住這個名字。</p>\n<p><strong>Performance measure</strong></p>\n<ul><li>撿到 gold：+1000</li><li>掉進 pit，或被 wumpus 殺死：−1000</li><li>每做一個動作：−1</li><li>用掉那支箭：−10</li></ul>\n<p><strong>Environment</strong></p>\n<ul><li>4×4 的房間。玩家並不知道是 4×4，要自己探索。</li><li>Agent 永遠從 [1,1] 開始，面向右。</li><li>Gold 和 wumpus 的位置從 [1,1] 以外的格子裡均勻隨機抽取。</li><li>除了 [1,1]，每一格有 0.2 的機率是 pit。</li></ul>\n<p><strong>Actuators（動作）</strong></p>\n<ul><li>Move forward。</li><li>Turn left 或 Turn right，轉 90°。</li><li>前面是牆時，forward 沒有效果，並收到 bump。</li><li><strong>Grab</strong>：撿起同一格裡的物件。</li><li><strong>Shoot</strong>：沿著面朝的方向直線射箭。箭一直飛到打中 wumpus 或撞牆。箭只能用一次，而且扣 10 分。</li><li>走進有 pit 的格子，或有活著的 wumpus 的格子，agent 就死。Wumpus 已經死掉時，走進那一格是安全的。</li></ul>\n<p><strong>Sensors。</strong> 一共五種 percept。</p>\n<ul><li><strong>Stench（臭味）</strong>：在有 wumpus 的格子（不論死活），以及直接相鄰的格子。</li><li><strong>Breeze（風）</strong>：在與 pit 直接相鄰的格子。</li><li><strong>Glitter（耀眼）</strong>：在有 gold 的格子。</li><li><strong>Bump（撞）</strong>：走進牆。</li><li><strong>Scream（尖叫）</strong>：wumpus 被殺死時，每一格 [x, y] 都聽得到。</li></ul>",
        "id": "c7-s4",
        "exam": false
      },
      {
        "title": "4. Percept 向量，以及為什麼只是部分可觀察",
        "html": "<p>Percept 是五個元素的狀態：<strong>[St, Bz, Gtr, Bp, Scr]</strong>。</p>\n<p>示例洞穴的 [2,3] 是 <strong>[Stench, Breeze, Glitter, None, None]</strong>，因為那一格有 gold，而且同時挨著 wumpus 和 pit。</p>\n<p>Agent <strong>不能</strong>感知自己旁邊的格子，只能感知自己所在的格子。這是典型的 partially observable environment。動作是 <strong>contingent (nondeterministic)</strong>。向前走的結果不知道：安全，還是死。</p>\n<p>多數洞穴裡 agent 可以安全取回 gold。大約 <strong>21%</strong> 的環境根本不可能成功。例如 gold 四周都是 pit，或 gold 自己就在 pit 裡。</p>",
        "id": "c7-s5",
        "exam": false
      },
      {
        "title": "5. 邏輯思考是為了什麼",
        "html": "<p>圖把前幾步走出來。圖例：A = Agent，B = Breeze，G = Glitter / Gold，OK = Safe square，P = Pit，S = Stench，V = Visited，W = Wumpus。</p>\n<ul><li>在 [1,1] 沒有 breeze，所以相鄰格子是 OK。</li><li>向前走並感到 breeze 之後，某些相鄰格子標成 P?：可能有 pit，但還沒被證明。</li></ul>\n<p>投影片的結論：thinking logically (rationally) 能讓 agent 採取 <strong>proven correct</strong> 的動作。</p>",
        "id": "c7-s6",
        "exam": false
      },
      {
        "title": "6. Propositional logic 的語法",
        "html": "<p><strong>Proposition</strong> 是一個 Boolean variable。語法包括：</p>\n<ol><li>邏輯常數 <strong>True</strong> 和 <strong>False</strong>；</li><li>命題符號，例如 P 和 Q；</li><li>邏輯連接詞 <span class=\"math\">∧, ∨, ⇒, ⇔, ≠g</span>，以及括號。</li></ol>\n<p>True 和 False 是句子。命題符號本身，例如 P 或 Q，也是句子。</p>\n<p>句子也可以用五個連接詞組合而成：</p>\n<div class='table-wrap'><table><thead><tr><th>符號</th><th>投影片上的名字</th><th>讀法</th></tr></thead><tbody><tr><td><span class=\"math\">≠g</span></td><td>negation</td><td>非</td></tr><tr><td><span class=\"math\">∧</span></td><td>conjunction</td><td>且</td></tr><tr><td><span class=\"math\">∨</span></td><td>disjunction</td><td>或</td></tr><tr><td><span class=\"math\">⇒</span></td><td>implication</td><td>若 P 則 Q。左邊標成 Antecedent / Premise，右邊標成 Conclusion / Consequent</td></tr><tr><td><span class=\"math\">⇔</span></td><td>bidirectional</td><td>若且唯若</td></tr></tbody></table></div>\n<p><strong>Atomic sentence</strong> 也叫 literal，只含一個符號：P，或 <span class=\"math\">≠g Q</span>。</p>\n<p><strong>Complex sentence</strong> 是用連接詞把 atomic sentence 接起來。投影片的文法：</p>\n<pre><code>Sentence        → AtomicSentence | ComplexSentence\nAtomicSentence  → True | False | Symbol\nSymbol          → P | Q | R | ...\nComplexSentence → ¬ Sentence\n                | ( Sentence ∧ Sentence )\n                | ( Sentence ∨ Sentence )\n                | ( Sentence ⇒ Sentence )\n                | ( Sentence ⇔ Sentence )</code></pre>",
        "id": "c7-s7",
        "exam": false
      },
      {
        "title": "7. 語意與真值表（要背）",
        "html": "<p><strong>Semantics</strong> 把句子映到 {True, False}。對 propositional logic 來說，就是給符號指派 True 或 False。所有組合收成一張真值表：</p>\n<div class='table-wrap'><table><thead><tr><th>P</th><th>Q</th><th>¬P</th><th>P ∧ Q</th><th>P ∨ Q</th><th>P ⇒ Q</th><th>P ⇔ Q</th></tr></thead><tbody><tr><td>false</td><td>false</td><td>true</td><td>false</td><td>false</td><td>true</td><td>true</td></tr><tr><td>false</td><td>true</td><td>true</td><td>false</td><td>true</td><td>true</td><td>false</td></tr><tr><td>true</td><td>false</td><td>false</td><td>false</td><td>true</td><td>false</td><td>false</td></tr><tr><td>true</td><td>true</td><td>false</td><td>true</td><td>true</td><td>true</td><td>true</td></tr></tbody></table></div>\n<p>最容易記反的是這兩列。<span class=\"math\">P ⇒ Q</span> 只有在 P 真、Q 假時才是 false。<span class=\"math\">P ⇔ Q</span> 只有在兩邊一樣時才是 true。</p>",
        "id": "c7-s8",
        "exam": true
      },
      {
        "title": "8. 小型 Wumpus KB，以及為什麼放棄真值表",
        "html": "<p>這個 KB 只用 pit 和 breeze。對每一格 [i, j]：</p>\n<ul><li><span class=\"math\">P<sub>i,j</sub></span>： [i, j] 有 pit 則為真。</li><li><span class=\"math\">B<sub>i,j</sub></span>： [i, j] 有 breeze 則為真。</li></ul>\n<p>告訴 KB 的五條規則：</p>\n<ul><li>R1: <span class=\"math\">≠g P<sub>1,1</sub></span></li><li>R2: <span class=\"math\">B<sub>1,1</sub> ⇔ (P<sub>1,2</sub> ∨ P<sub>2,1</sub>)</span></li><li>R3: <span class=\"math\">B<sub>2,1</sub> ⇔ (P<sub>1,1</sub> ∨ P<sub>2,2</sub> ∨ P<sub>3,1</sub>)</span></li><li>R4: <span class=\"math\">≠g B<sub>1,1</sub></span></li><li>R5: <span class=\"math\">B<sub>2,1</sub></span></li></ul>\n<p>R2、R3 說：一格有 breeze，若且唯若某個相鄰格有 pit。R4、R5 是 agent 真正收到的 percept： [1,1] 沒有 breeze，[2,1] 有 breeze。</p>\n<p>查詢是：[1, 2] 是不是 pit？也就是 <span class=\"math\">P<sub>1,2</sub></span> 是否為真。推理會建真值表。R1 到 R5 一共 <strong>7 個符號</strong>，所以有 <span class=\"math\">2<sup>7</sup> = 128</span> 列。欄位是這七個符號、R1 到 R5，以及只有每條規則都真時才為真的 KB 欄。KB 為真的那些列裡，<span class=\"math\">P<sub>1,1</sub></span>、<span class=\"math\">P<sub>1,2</sub></span>、<span class=\"math\">P<sub>2,1</sub></span> 都是 false。所以可以結論 [1, 2] 不是 pit。這是一個 proven 的動作：走進去是安全的。</p>\n<p>KB 一大、變數上千時，這張表放不進記憶體。<span class=\"math\">n</span> 個符號有 <span class=\"math\">2<sup>n</sup></span> 列，即 <span class=\"math\">O(2<sup>n</sup>)</span>。投影片說這是 prohibited。建表和查表也很慢。所以寧可要簡單的 inference rule，不要真值表。</p>",
        "id": "c7-s9",
        "exam": false
      },
      {
        "title": "9. Inference rules 與邏輯等價（要背）",
        "html": "<p><strong>Inference rule</strong> 抓住一種推理的模式。若從句子 A 得出句子 B，寫成 <span class=\"math\">A ⊢ B</span>，或把 A 寫在橫線上、B 寫在橫線下。</p>\n<p>印出來的兩條：</p>\n<p><strong>Modus Ponens</strong>，也叫 <strong>Implication-Elimination</strong>。從一條 implication 和它的前提，推出結論。</p>\n<pre><code>α ⇒ β,   α\n-----------\n     β</code></pre>\n<p><strong>And-Elimination</strong>。從一個合取，推出其中任何一個合取項。</p>\n<pre><code>α1 ∧ α2 ∧ … ∧ αn\n----------------\n       αi</code></pre>\n<p>下面每一條邏輯等價也都可以當成 inference rule。名字照投影片。</p>\n<div class='table-wrap'><table><thead><tr><th>等價</th><th>名字</th></tr></thead><tbody><tr><td><span class=\"math\">(α ∧ β) ≡ (β ∧ α)</span></td><td>commutativity of ∧</td></tr><tr><td><span class=\"math\">(α ∨ β) ≡ (β ∨ α)</span></td><td>commutativity of ∨</td></tr><tr><td><span class=\"math\">((α ∧ β) ∧ γ) ≡ (α ∧ (β ∧ γ))</span></td><td>associativity of ∧</td></tr><tr><td><span class=\"math\">((α ∨ β) ∨ γ) ≡ (α ∨ (β ∨ γ))</span></td><td>associativity of ∨</td></tr><tr><td><span class=\"math\">≠g(≠g α) ≡ α</span></td><td>double-negation elimination</td></tr><tr><td><span class=\"math\">(α ⇒ β) ≡ (≠g β ⇒ ≠g α)</span></td><td>contraposition</td></tr><tr><td><span class=\"math\">(α ⇒ β) ≡ (≠g α ∨ β)</span></td><td>implication elimination</td></tr><tr><td><span class=\"math\">(α ⇔ β) ≡ ((α ⇒ β) ∧ (β ⇒ α))</span></td><td>biconditional elimination</td></tr><tr><td><span class=\"math\">≠g(α ∧ β) ≡ (≠g α ∨ ≠g β)</span></td><td>de Morgan</td></tr><tr><td><span class=\"math\">≠g(α ∨ β) ≡ (≠g α ∧ ≠g β)</span></td><td>de Morgan</td></tr><tr><td><span class=\"math\">(α ∧ (β ∨ γ)) ≡ ((α ∧ β) ∨ (α ∧ γ))</span></td><td>distributivity of ∧ over ∨</td></tr><tr><td><span class=\"math\">(α ∨ (β ∧ γ)) ≡ ((α ∨ β) ∧ (α ∨ γ))</span></td><td>distributivity of ∨ over ∧</td></tr></tbody></table></div>",
        "id": "c7-s10",
        "exam": true
      },
      {
        "title": "10. Propositional logic 在哪裡不夠用",
        "html": "<p>完整的 wumpus agent 還要 stench 的規則、wumpus 的規則，以及每一格 [x, y] 的規則。</p>\n<ul><li>至少有一隻 wumpus：<span class=\"math\">W<sub>1,1</sub> ∨ W<sub>1,2</sub> ∨ ·s ∨ W<sub>4,4</sub></span>。</li><li>最多一隻：任意兩格之中，至少有一格沒有 wumpus。</li></ul>\n<p>4×4 的世界大約有 <strong>120 條句子</strong>，至少 <strong>64 個不同的符號</strong>，因為每一格有很多 percept（S、B、W、P……）。</p>\n<p>位置和朝向讓事情更糟。每一格玩家可能面向上、下、左、右。Forward 因此把規則數量乘上 4。規則太多，推理就慢。</p>\n<p>4×4 還做得動。10×10、甚至 100×100 就做不動。弱點是 <strong>lack of expressiveness（表達能力）</strong>：每一個相似的變數都要逐個寫出來。投影片說，即使簡單的 4×4 也要 <strong>1000+ 條規則</strong>，因為 propositional logic 沒辦法處理一組相似的物件。每個物件單獨寫，每一格都要自己的一組命題。更強的工具是 <strong>first-order logic</strong>，也叫 <strong>predicate logic</strong>。</p>",
        "id": "c7-s11",
        "exam": false
      },
      {
        "title": "11. First-order logic 多了什麼",
        "html": "<p>Propositional logic 把每種情況各存一條：<span class=\"math\">1+1=2</span>、<span class=\"math\">2+2=4</span>、…、<span class=\"math\">1000+1000=2000</span>。First-order logic 寫成一句 <span class=\"math\">+(x, x) = 2x</span>。</p>\n<p>新的零件：</p>\n<ul><li><strong>Objects</strong>。</li><li><strong>Relations</strong>，也叫 <strong>predicates</strong>：物件之間的連結。圖上是 A 和 B 用 Friend 連起來。關聯式資料庫是同一個想法。</li><li><strong>Functions</strong>：一種給定輸入就回傳唯一物件的 relation。</li></ul>\n<p>幾乎任何事實都是物件，加上性質或關係。</p>\n<p>投影片說為什麼用 FOL：</p>\n<ul><li>幾乎任何概念或知識都能寫成 FOL。</li><li>FOL 能表達任何可以寫成程式的東西，而且能直接、容易地翻成 Prolog。</li><li>它仍然沒有三種機制：<strong>categories / classification</strong>、<strong>time</strong>（temporal logic）、<strong>events</strong>。</li></ul>\n<p>和 propositional logic 的差別：</p>\n<div class='table-wrap'><table><thead><tr><th></th><th>Propositional logic</th><th>First-order logic</th></tr></thead><tbody><tr><td>變數是什麼</td><td>一個事實，真或假。<span class=\"math\">x</span> 是 True 或 False</td><td>一個物件。<span class=\"math\">brother(x, y)</span> 為真或假，<span class=\"math\">x, y</span> 是物件</td></tr><tr><td>怎麼檢查句子</td><td>Semantic interpretation：真值表或 inference rules</td><td>同樣用 semantic interpretation，但在 relation 之下，相似物件可以一起處理</td></tr></tbody></table></div>",
        "id": "c7-s12",
        "exam": false
      },
      {
        "title": "12. Model，以及圖上的五個物件",
        "html": "<p><strong>Model</strong> 是句子裡那些變數的一組真值組合。Propositional logic 裡只有 True 和 False。</p>\n<p>First-order 的 model 還包含物件。<span class=\"math\">father(X, Y) ⇒ male(X)</span> 對某些物件為真。這些物件要到 KB 裡找，也就是 Prolog 裡現有的事實。FOL model 的 <strong>domain</strong> 是 KB 裡可能出現的物件，叫做 domain elements。</p>\n<p>圖上有 <strong>五個</strong> domain elements：Richard the Lionheart、King John、Richard 的左腿、John 的左腿、皇冠。在這五個物件上，投影片列出：</p>\n<ul><li>兩個二元 relation：<strong>brother</strong>、<strong>onhead</strong>（皇冠在 John 頭上）；</li><li>三個一元 relation：<strong>person</strong>、<strong>king</strong>、<strong>crown</strong>；</li><li>一個一元 function：<strong>left-leg</strong>。</li></ul>\n<p>Richard 是 person 但不是 king。John 既是 person 也是 king。兩人都有左腿。皇冠是另一個物件。</p>",
        "id": "c7-s13",
        "exam": false
      },
      {
        "title": "13. Terms、atomic sentences、complex sentences",
        "html": "<p><strong>Terms</strong> 是指稱物件的邏輯式：</p>\n<ul><li>常數符號：1、a、b、peter；</li><li>變數：X、Y、Human；</li><li>函數符號：fatherof(peter)、plus(1, 2)。</li></ul>\n<p><strong>Atomic sentence</strong> 是把 relation 用在物件上。這就是 Prolog 裡的事實：predicate 加上 terms。例如 <span class=\"math\">brother(richard, john)</span>，以及 <span class=\"math\">married(father(richard), mother(john))</span>。</p>\n<p><strong>Complex sentence</strong> 用和 propositional logic 相同的連接詞把 atomic sentence 接起來。</p>\n<ul><li><span class=\"math\">brother(richard, john) ∧ brother(john, richard)</span></li><li><span class=\"math\">older(john, 30) ⇒ ≠g younger(john, 30)</span></li></ul>",
        "id": "c7-s14",
        "exam": false
      },
      {
        "title": "14. 量詞，以及該配哪一個連接詞（一定要）",
        "html": "<p>量詞是對一整群物件陳述性質。</p>\n<p><strong>Universal quantification</strong> <span class=\"math\">∀</span>。意思是 KB 裡的全部 domain elements。讀成 “for all”。</p>\n<p><span class=\"math\">∀ x King(x) ⇒ Person(x)</span></p>\n<p>就是 “All kings are persons”：若 <span class=\"math\">x</span> 是 king，則 <span class=\"math\">x</span> 是 person。變數用小寫。常數是 <strong>ground term</strong>。</p>\n<p>這句為真，若且唯若把 <span class=\"math\">x</span> 換成任何一個 domain element 之後句子仍然為真。投影片的清單叫做 <strong>extended interpretation</strong>：</p>\n<ul><li><span class=\"math\">x</span> → Richard the Lionheart</li><li><span class=\"math\">x</span> → King John</li><li><span class=\"math\">x</span> → Richard’s left leg</li><li><span class=\"math\">x</span> → John’s left leg</li><li><span class=\"math\">x</span> → the crown</li></ul>\n<p>每一行都變成一條 implication，例如 “Richard the Lionheart is a king ⇒ Richard the Lionheart is a person”。全稱量詞一次產生整份清單。在 propositional logic 裡，這些句子要人自己逐條寫。</p>\n<p><strong>Existential quantification</strong> <span class=\"math\">∃</span>。意思是某些 domain element。讀成 “there exists” 或 “for some”。</p>\n<p><span class=\"math\">∃ x Crown(x) ∧ OnHead(x, John)</span></p>\n<p>只要有一個 domain element 滿足這句，這句就為真。</p>\n<p>連接詞不能隨便換：</p>\n<ul><li><span class=\"math\">∧</span> 配 <span class=\"math\">∀</span> <strong>too strong</strong>。<span class=\"math\">∀ x King(x) ∧ Person(x)</span> 會聲稱每一個物件都既是 king 又是 person，連腿和皇冠也算。</li><li><span class=\"math\">⇒</span> 配 <span class=\"math\">∃</span> <strong>too weak</strong>。</li><li>跟 <span class=\"math\">∀</span> 自然搭配的是 <span class=\"math\">⇒</span>。</li><li>跟 <span class=\"math\">∃</span> 自然搭配的是 <span class=\"math\">∧</span>。</li></ul>",
        "id": "c7-s15",
        "exam": true
      },
      {
        "title": "15. 嵌套的量詞不能交換",
        "html": "<p><span class=\"math\">∀ x ∀ y Brother(x, y) ⇒ Sibling(x, y)</span> 可以寫成 <span class=\"math\">∀ x, y</span>。</p>\n<p>不同量詞的順序不能對調。量詞 <strong>not commutative</strong>。</p>\n<ul><li><span class=\"math\">∀ x ∃ y Loves(x, y)</span>：每一個 <span class=\"math\">x</span> 都愛某一個 <span class=\"math\">y</span>。每個 <span class=\"math\">x</span> 的 <span class=\"math\">y</span> 可以不同。</li><li><span class=\"math\">∃ y ∀ x Loves(x, y)</span>：存在一個 <span class=\"math\">y</span>，每一個 <span class=\"math\">x</span> 都愛他。同一個 <span class=\"math\">y</span> 要對所有 <span class=\"math\">x</span> 成立。</li></ul>\n<p>括號用來固定優先順序，例如 <span class=\"math\">∃ y (∀ x Loves(x, y))</span>。投影片把它比成資料庫查詢：先 project 再 join，和先 join 再 project，不一樣。</p>\n<p><span class=\"math\">∀</span> 是對整個 domain 的合取。<span class=\"math\">∃</span> 是析取。De Morgan 可以用在它們身上：</p>\n<ul><li><span class=\"math\">∀ x ≠g P ≡ ≠g ∃ x P</span></li><li><span class=\"math\">∀ x P ≡ ≠g ∃ x ≠g P</span></li><li><span class=\"math\">≠g ∀ x P ≡ ∃ x ≠g P</span></li><li><span class=\"math\">∃ x P ≡ ≠g ∀ x ≠g P</span></li></ul>\n<p>兩個量詞可以互相定義，所以只需要其中一個。這就是 Prolog 只用 <span class=\"math\">∀</span> 的原因。</p>",
        "id": "c7-s16",
        "exam": false
      },
      {
        "title": "16. 用 first-order logic 寫 Wumpus world",
        "html": "<p>Percept 和時間有關，所以加上一個整數時間步：<span class=\"math\">percept([S, B, G, None, None], 5)</span>。S、B、G 是常數。動作有 <span class=\"math\">Turn(Right)</span>、<span class=\"math\">Turn(Left)</span>、Forward、Grab 等。目標是在任何時刻選出最好的動作。</p>\n<p>環境裡的物件是 squares、pits、the wumpus。任何一格命名為 <span class=\"math\">S([x, y])</span>。相鄰不用每格寫一句，用一條規則：</p>\n<p><span class=\"math\">∀ x, y, a, b Adjacent([x, y], [a, b]) ⇔ [a, b] ∈ {[x+1, y], [x-1, y], [x, y+1], [x, y-1]}</span></p>\n<p>Pit 不必各自命名。一個一元 predicate 列出哪些格子是 pit：<span class=\"math\">Pit([S([3,1]), S([3,3]), S([4,4])])</span>。</p>\n<p>Wumpus 只有一隻，而且只住在恰好一格，所以可以用函數寫它的家：<span class=\"math\">Home(wumpus) = S([1,3])</span>。若有多隻，寫法就會像 pit 的清單：<span class=\"math\">wumpus([W([1,3]), W([3,4])])</span>。</p>\n<p>Agent 移動時，位置 <span class=\"math\">L([x, y])</span> 會變。<span class=\"math\">At(agent, s, t)</span> 表示在時間 <span class=\"math\">t</span>，agent 在 <span class=\"math\">s</span>。位置的歷史會保留。環境的性質不隨時間改變。有 breeze 的格子一直 breezy：</p>\n<ul><li><span class=\"math\">∀ s, t At(agent, s, t) ∧ Breeze(t) ⇒ Breezy(s)</span></li><li><span class=\"math\">∀ s, t At(agent, s, t) ∧ Stench(t) ⇒ Smelly(s)</span></li></ul>",
        "id": "c7-s17",
        "exam": false
      }
    ],
    "id": "c7"
  },
  {
    "title": "三章串起來",
    "sections": [
      {
        "title": "本節提要",
        "html": "<pre><code>AI 沒有統一定義\n        │\n        ├─ 像人：Turing Test，但沒有 mind theory，目前做不到\n        │\n        └─ 理性：Rational Agent\n                 │\n                 ├─ PEAS 描述任務\n                 ├─ 6 對環境性質決定問題有多難\n                 │\n                 └─ 五種程式\n                      reflex：規則，只要當下\n                      model-based：加記憶\n                      goal-based：加目標 → 用搜尋樹找動作序列   ← 第 3 章\n                      utility-based：目標之外還要比較好壞\n                      learning：從環境反饋改自己\n                 │\n                 └─ 搜尋只適合 static + fully observable + discrete + deterministic\n                      四要素：初始狀態、後繼函數、目標測試、路徑代價 g\n                      盲目搜尋：BFS、UCS、DFS、DLS、IDS、ILS、雙向\n                      重複狀態用 closed list（graph-search）\n                      資訊殘缺：信念狀態 / 應變 / 探索\n\n                      Informed：greedy 用 f=h（差），A* 用 f=g+h，且 h 必須 admissible\n                      IDA* 用 f 當 cutoff。h2 ≥ h1 且不超估時 h2 dominates h1\n                      Local search：hill climbing、beam、genetic algorithms\n                 │\n                 └─ CSP：變數、值域、約束\n                      Backtracking + MRV + forward checking + arc consistency\n                      Min-conflicts。圖是樹時，工作量對 n 是線性的\n                 │\n                 └─ 邏輯：percept 沒給出的事實\n                      Tell / Ask。Propositional logic，再進 first-order logic</code></pre>",
        "id": "c8-s1",
        "exam": false
      }
    ],
    "id": "c8"
  },
  {
    "title": "容易混的對照",
    "sections": [
      {
        "title": "本節提要",
        "html": "<div class='table-wrap'><table><thead><tr><th>容易混</th><th>分開記</th></tr></thead><tbody><tr><td>Goal vs Utility</td><td>Goal 是到不到；Utility 是好到什麼程度（狀態 → 實數）</td></tr><tr><td>BFS vs UCS</td><td>BFS 擴最淺；UCS 擴 <span class=\"math\">g(n)</span> 最小。步代價相同時兩者一致</td></tr><tr><td>BFS optimal 的條件</td><td>路徑代價隨深度非遞減，通常就是每步代價相等</td></tr><tr><td>DFS 的空間</td><td><span class=\"math\">O(bm)</span>，不是 <span class=\"math\">O(b<sup>m</sup>)</span>。時間才是 <span class=\"math\">O(b<sup>m</sup>)</span></td></tr><tr><td>DLS vs IDS</td><td>DLS 的深度是人猜的；IDS 從 0 往上試所有深度</td></tr><tr><td>IDS vs ILS</td><td>IDS 限制深度；ILS 限制路徑代價，是 UCS 的迭代版</td></tr><tr><td>Complete-state vs Incremental（八皇后）</td><td>前者約 <span class=\"math\">7!</span>；後者約 <span class=\"math\">64!/(64-8)!</span>，formulation 決定空間大小</td></tr><tr><td>Strategic vs Stochastic</td><td>Strategic：不確定性只來自其他 agent（棋、撲克）。Stochastic：還有隨機因素（骰子、感測雜訊）</td></tr><tr><td>Episodic vs Sequential</td><td>填字是 sequential；圖像分析是 episodic</td></tr><tr><td>Humanly vs Rational</td><td>像人不可靠，因為人也不總是理性，而且我們不知道大腦演算法。本課學 rational</td></tr><tr><td>Model-based AI vs Data-based AI（第 1 章）</td><td>前者人寫方程；後者從大數據用機器學習得到模型</td></tr><tr><td>Model-based reflex（第 2 章）</td><td>與第 1 章的「模型法」不是同一個詞。這裡的 model 是「世界如何自行演變 + 我的動作如何改變世界」</td></tr><tr><td>Tree-search vs Graph-search</td><td>Graph-search 多一張 closed list，丟棄已擴展過的狀態</td></tr><tr><td>Sensorless vs Contingency</td><td>前者不知道自己在哪，搜尋 belief state；後者知道動作可能有多種結果，必須邊做邊重新規劃</td></tr></tbody></table></div>\n<div class='table-wrap'><table><thead><tr><th>Greedy 對 A*</th><th>Greedy 設 f(n) = h(n)，not optimal。A* 設 f(n) = g(n) + h(n)，只有 h never overestimates 才 optimal。</th></tr></thead><tbody><tr><td>Admissible 對 dominates</td><td>Admissible：h(n) 永不超估。Dominates：對每個 n 都有 h2(n) ≥ h1(n)，而且 h2 仍然 admissible。選更大的那個。</td></tr><tr><td>h1 對 h2</td><td>h1 是放錯的牌數。h2 是 Manhattan（city block）距離。投影片上是 8 對 18，真代價是 26。</td></tr><tr><td>Hill climbing、beam、GA</td><td>Hill climbing 只留一個狀態。Beam 留 k 個，並從全部後繼裡一起挑最好的 k 個。GA 把兩個 parent 合起來。</td></tr><tr><td>MRV 對 degree</td><td>MRV 選剩下合法值最少的變數。Degree 只在一開始打破平手：SA 的 degree 是 5，T 是 0。</td></tr><tr><td>Forward checking 對 arc consistency</td><td>FC 刪掉跟剛賦的值不一致的值。Arc consistency 還要求每個剩下的值在另一邊找得到搭配。它抓得到 NT 和 SA 都是 blue。</td></tr><tr><td>∀ 配 ∧，對 ∀ 配 ⇒</td><td>∧ 配 ∀ 太強：每個物件都得又是 king 又是 person。自然的搭配是 ∀ 配 ⇒，∃ 配 ∧。</td></tr><tr><td>∀x ∃y 對 ∃y ∀x</td><td>每個人愛某一個人，對比有一個人被所有人愛。量詞不能交換。</td></tr></tbody></table></div>",
        "id": "c9-s1",
        "exam": false
      }
    ],
    "id": "c9"
  },
  {
    "title": "自測題（答案都在上文）",
    "sections": [
      {
        "title": "本節提要",
        "html": "<ol><li>寫出 AI 定義的四格，並說明本課選哪一格、為什麼不選 humanly。</li><li>Turing Test 的六項認知任務裡，哪四項屬於「腦」，哪兩項是 Total Turing Test 才加的？</li><li>理性的四個依賴項是什麼？用吸塵世界各舉一例。</li><li>寫出計程車的 PEAS。為什麼它需要 utility 而不只是 goal？</li><li>不看表，判斷：撲克、雙陸棋、有棋鐘的象棋、填字、圖像分析，各是 fully 還是 partially、deterministic / stochastic / strategic、episodic 還是 sequential。</li><li>五種 agent 各自比前一種多了什麼？simple reflex 為什麼要求 fully observable？</li><li>一個 well-defined problem 的四要素是什麼？解和最優解的差別？</li><li>為什麼 goal test 不一定是一張目標狀態清單？用象棋說明。</li><li>八皇后兩種 formulation 的狀態數大約差多少？這個例子說明什麼？</li><li>默寫六種搜尋的 Complete / Time / Space / Optimal，並寫出四個上標的條件。</li><li>給 <span class=\"math\">b=10</span>，解釋為什麼 BFS 在深度 8 以後幾乎不能用。瓶頸是時間還是空間？</li><li>負邊權為什麼不能用 UCS？</li><li>IDS 為什麼時間接近 BFS、空間接近 DFS？</li><li>避免重複狀態的三個層次分別擋住什麼？closed list 存在 graph-search 的哪一步？</li><li>無感測問題裡，搜尋節點為什麼從「一個狀態」變成「一組狀態」？這組狀態叫什麼？</li><li>在羅馬尼亞地圖上，greedy 為什麼走 Arad–Sibiu–Fagaras–Bucharest？為什麼這不是最優？</li><li>寫出 A* 的 f(n)。A* 何時 optimal？IDA* 用什麼當 cutoff？</li><li>八數碼的 h1 和 h2 是什麼？「h2 dominates h1」還要滿足什麼？</li><li>Hill climbing 會卡在哪三種地方？Random-restart、beam search、genetic algorithm 有何不同？</li><li>CSP 的 solution 是什麼？為什麼 DFS 在這裡變 complete？</li><li>MRV、degree heuristic、least-constraining value 各選什麼？</li><li>WA = red、Q = green、V = blue 之後，forward checking 對 SA 發現了什麼？Arc consistency 又抓到 FC 漏掉的什麼？</li><li>為什麼 min-conflicts 解得了 million-queens？把 Tasmania 拆出去為什麼改變 O(d^n)？</li><li>寫出 Wumpus 的 R1 到 R5。為什麼 7 個符號的真值表不要用？</li><li>∀ 該配哪個連接詞，∃ 該配哪個？為什麼 ∀x ∃y Loves(x, y) 和 ∃y ∀x Loves(x, y) 不同？</li></ol>",
        "id": "c10-s1",
        "exam": false
      }
    ],
    "id": "c10"
  }
];
