// 占卜結果資料集，集中管理方便後續修改
const fortunes = [
    {
        title: "✨ 大吉 ✨",
        desc: "靈感爆發，諸事順遂的一天！你的能量正處於巔峰狀態。",
        work: "提案容易被採納，遇到困難也能迎刃而解。",
        study: "記憶力驚人，學習新知識事半功倍！",
        love: "魅力四射，單身者有機會遇到心儀對象；有伴者感情升溫。",
        money: "有意外之財的潛力，投資眼光精準。",
        quote: "「順風順水，勇敢去實現你的夢想吧！」"
    },
    {
        title: "🌟 中吉 🌟",
        desc: "穩步向前的日子，付出會有相應的回報。",
        work: "雖然忙碌，但都在掌握之中，成果受到肯定。",
        study: "按部就班就能有好成績，適合複習舊知識。",
        love: "平淡中見真情，一個小驚喜能讓對方很感動。",
        money: "收支平衡，適合規劃長期理財目標。",
        quote: "「穩紮穩打，每一步都算數！」"
    },
    {
        title: "☀️ 小吉 ☀️",
        desc: "平凡但充滿微小幸福的一天，保持微笑會有好事發生。",
        work: "例行公事順利完成，可提早下班休息。",
        study: "遇到不懂的地方不要害怕發問，會得到很好的解答。",
        love: "順其自然，不要給自己和對方太大壓力。",
        money: "可以買個小點心犒賞自己，會有滿滿幸福感。",
        quote: "「小確幸也是大美好，享受當下吧！」"
    },
    {
        title: "🌈 吉 🌈",
        desc: "將迎來柳暗花明的一天，保持樂觀的心態。",
        work: "卡關的專案會有新的突破口出現，靈感湧現。",
        study: "找到適合自己的學習方法，茅塞頓開。",
        love: "多溝通能化解誤會，坦誠相待是感情升溫的關鍵。",
        money: "有小筆進帳，或買到物超所值的商品。",
        quote: "「轉角遇到好運氣，保持笑容迎接它！」"
    },
    {
        title: "🌤️ 末吉 🌤️",
        desc: "運勢平平，需要多一點耐心與細心。",
        work: "注意文件細節，避免粗心帶來的小失誤。",
        study: "容易分心，建議找個安靜的地方專注學習。",
        love: "保持適當距離，給彼此一點空間呼吸會更好。",
        money: "控制購買慾望，避免衝動消費。",
        quote: "「平平淡淡才是真，平安即是福。」"
    },
    {
        title: "🍁 凶 🍁",
        desc: "充滿挑戰的一天，稍微有些不順心，但能從中學習。",
        work: "計劃趕不上變化，考驗你的臨場反應與智慧。",
        study: "遇到瓶頸，建議先放鬆一下再繼續，不要死磕。",
        love: "容易因小事發生口角，記得退一步海闊天空。",
        money: "小心破財，出門看緊錢包，勿聽信小道消息。",
        quote: "「逆境是成長的養分，挺過去就會更強大！」"
    },
    {
        title: "🌪️ 大凶 🌪️",
        desc: "今天還是低調一點比較好，適合沉澱自我。",
        work: "少說多做，避免捲入不必要的辦公室或人際紛爭。",
        study: "效率較低，不要熬夜，早點休息保養精神。",
        love: "情緒波動大，容易把氣出在親近的人身上，請深呼吸。",
        money: "避免任何重大的財務決策，保守為上。",
        quote: "「蹲得越低，是為了跳得更高！早點睡覺明天會更好！」"
    },
    {
        title: "🍀 驚喜吉 🍀",
        desc: "不按牌理出牌的一天，有超乎預期的事情發生！",
        work: "會接到意想不到的有趣任務，讓你大展身手。",
        study: "偶然讀到的課外知識，剛好在關鍵時刻派上用場！",
        love: "偶遇舊識或有戲劇化的浪漫發展。",
        money: "可能在舊外套口袋裡發現忘記的鈔票！",
        quote: "「保持開放的心態，迎接宇宙為你準備的驚喜盲盒！」"
    },
    {
        title: "🔮 神秘吉 🔮",
        desc: "直覺特別敏銳的一天，相信你的第六感。",
        work: "你的直覺能帶領團隊避開隱藏的風險，做出好決策。",
        study: "猜題命中率極高，但還是要靠平時累積！",
        love: "心有靈犀一點通，不用多說對方也就懂你的心思。",
        money: "憑直覺抽獎或買張彩券，或許有意想不到的收穫。",
        quote: "「傾聽內心的聲音，它是你最好的導航。」"
    },
    {
        title: "💪 奮鬥吉 💪",
        desc: "先苦後甘，付出多少就會收穫多少的一天。",
        work: "接下最具挑戰的任務，完成後將獲得巨大的成就感與讚賞。",
        study: "解開一道困難的題目，實力大增，充滿自信。",
        love: "主動出擊，用你的誠意與實際行動打動對方。",
        money: "努力加班或是付出勞力，換來實質且豐厚的回報。",
        quote: "「越努力，越幸運！你的汗水絕對不會白流。」"
    }
];

// 取得 DOM 元素
const drawBtn = document.getElementById('draw-btn');
const redrawBtn = document.getElementById('redraw-btn');
const drawSection = document.getElementById('draw-section');
const resultSection = document.getElementById('result-section');

// 取得結果卡片內的文字元素
const resultTitle = document.getElementById('result-title');
const resultDesc = document.getElementById('result-desc');
const resultWork = document.getElementById('result-work');
const resultStudy = document.getElementById('result-study');
const resultLove = document.getElementById('result-love');
const resultMoney = document.getElementById('result-money');
const resultQuote = document.getElementById('result-quote');

// 執行占卜動作
function drawFortune() {
    // 檢查是否正在動畫中，避免重複點擊
    if (drawBtn.classList.contains('shaking')) return;

    // 加入搖晃水晶球的動畫
    drawBtn.classList.add('shaking');
    
    // 設定動畫時間結束後顯示結果 (1000毫秒 = 1秒)
    setTimeout(() => {
        // 從資料集中隨機抽取一個運勢
        const randomIndex = Math.floor(Math.random() * fortunes.length);
        const fortune = fortunes[randomIndex];

        // 將抽出的資料填入對應的 HTML 元素中
        resultTitle.textContent = fortune.title;
        resultDesc.textContent = fortune.desc;
        resultWork.textContent = fortune.work;
        resultStudy.textContent = fortune.study;
        resultLove.textContent = fortune.love;
        resultMoney.textContent = fortune.money;
        resultQuote.textContent = fortune.quote;

        // 移除動畫效果，並切換顯示區塊
        drawBtn.classList.remove('shaking');
        
        drawSection.classList.remove('active');
        drawSection.classList.add('hidden');
        
        resultSection.classList.remove('hidden');
        resultSection.classList.add('active');
        
    }, 1000); // 動畫持續 1 秒
}

// 重新占卜
function redrawFortune() {
    // 隱藏結果區，顯示占卜區
    resultSection.classList.remove('active');
    resultSection.classList.add('hidden');
    
    drawSection.classList.remove('hidden');
    drawSection.classList.add('active');
}

// 綁定事件監聽器
drawBtn.addEventListener('click', drawFortune);

// 支援鍵盤操作(按下 Enter 或 Space 也可以占卜)
drawBtn.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        drawFortune();
    }
});

redrawBtn.addEventListener('click', redrawFortune);
