const quoteDisplay = document.getElementById('quote-display');
const generateQuoteBtn = document.getElementById('generate-quote-btn');
const quoteForm = document.getElementById('quote-form');
const formStatus = document.getElementById('form-status');
const quoteInsight = document.getElementById('quote-insight');
const quotePrompt = document.getElementById('quote-prompt');
const topicTags = document.getElementById('topic-tags');

const quotes = [
    {
        quote: "참된 지혜는 자신이 아무것도 모른다는 것을 아는 데 있다.",
        philosopher: "소크라테스",
        philosopherLife: "기원전 469~399",
        philosopherOrigin: "그리스",
        philosopherTrait: "문답법으로 덕과 지식을 탐구한 윤리 사상가",
        insight: "겸손을 인정할 때 배움의 문이 열립니다. 앎의 한계를 깨닫는 순간이 성장의 출발점입니다.",
        prompt: "오늘은 모르는 것을 솔직히 인정하고 질문 하나를 더 던져보세요.",
        tags: ["자기성찰", "겸손", "배움"]
    },
    {
        quote: "성찰하지 않는 삶은 살 가치가 없다.",
        philosopher: "소크라테스",
        philosopherLife: "기원전 469~399",
        philosopherOrigin: "그리스",
        philosopherTrait: "자기 성찰을 통해 덕을 찾는 삶을 강조",
        insight: "자신을 돌아보는 순간이 삶의 방향을 조정합니다. 성찰은 반복을 의미로 바꿉니다.",
        prompt: "오늘 하루 중 가장 의미 있었던 순간을 한 줄로 기록해 보세요.",
        tags: ["자기성찰", "삶의방향"]
    },
    {
        quote: "행복은 최고의 선이다.",
        philosopher: "아리스토텔레스",
        philosopherLife: "기원전 384~322",
        philosopherOrigin: "그리스",
        philosopherTrait: "행복과 덕의 균형을 강조한 실천적 윤리학자",
        insight: "행복은 우연이 아니라 선택의 결과입니다. 작은 선택이 삶의 질을 결정합니다.",
        prompt: "오늘은 나를 건강하게 만드는 선택 한 가지를 실천해 보세요.",
        tags: ["행복", "목표"]
    },
    {
        quote: "교육받은 마음의 표지는 생각을 받아들이지 않고도 사유할 수 있는 것이다.",
        philosopher: "아리스토텔레스",
        philosopherLife: "기원전 384~322",
        philosopherOrigin: "그리스",
        philosopherTrait: "논리와 비판적 사고의 토대를 마련한 사상가",
        insight: "생각을 이해하는 능력은 동의보다 먼저 옵니다. 열린 사유가 판단을 단단하게 합니다.",
        prompt: "오늘은 반대 의견을 한 번 더 공정하게 정리해 보세요.",
        tags: ["사유", "비판적사고"]
    },
    {
        quote: "인간은 의미를 찾는 존재다.",
        philosopher: "플라톤",
        philosopherLife: "기원전 427~347",
        philosopherOrigin: "그리스",
        philosopherTrait: "이데아를 통해 본질을 탐구한 철학자",
        insight: "의미는 찾는 것이 아니라 만들어가는 과정에서 드러납니다. 행동이 의미를 완성합니다.",
        prompt: "오늘 의미 있는 한 가지 행동을 선택해 보세요.",
        tags: ["의미", "자기성찰"]
    },
    {
        quote: "어둠을 두려워하는 아이는 쉽게 용서할 수 있지만, 빛을 두려워하는 어른이야말로 비극이다.",
        philosopher: "플라톤",
        philosopherLife: "기원전 427~347",
        philosopherOrigin: "그리스",
        philosopherTrait: "진리와 정의의 가치를 탐구한 이상주의 철학자",
        insight: "성장은 불편한 진실을 마주하는 순간 시작됩니다. 빛을 피하지 않을 때 길이 보입니다.",
        prompt: "오늘은 미뤄둔 진실 하나를 정면으로 바라보세요.",
        tags: ["용기", "성장"]
    },
    {
        quote: "위대한 일을 하는 유일한 방법은 하는 일을 사랑하는 것이다.",
        philosopher: "공자",
        philosopherLife: "기원전 551~479",
        philosopherOrigin: "중국",
        philosopherTrait: "인과 예로 조화로운 공동체를 강조한 사상가",
        insight: "좋아하는 마음이 지속력을 만듭니다. 의미를 발견할 때 성취가 따라옵니다.",
        prompt: "오늘은 좋아하는 일을 10분이라도 더 해보세요.",
        tags: ["열정", "일"]
    },
    {
        quote: "우리의 영광은 결코 넘어지지 않는 데 있지 않고, 넘어질 때마다 일어서는 데 있다.",
        philosopher: "공자",
        philosopherLife: "기원전 551~479",
        philosopherOrigin: "중국",
        philosopherTrait: "끈기와 배움의 가치를 강조한 동양 사상가",
        insight: "실패는 과정의 일부입니다. 다시 일어서는 힘이 곧 성장의 증거입니다.",
        prompt: "오늘은 한 번 더 시도해 볼 용기를 내보세요.",
        tags: ["회복", "도전"]
    },
    {
        quote: "삶은 정말 단순하지만, 우리는 그것을 복잡하게 만든다.",
        philosopher: "공자",
        philosopherLife: "기원전 551~479",
        philosopherOrigin: "중국",
        philosopherTrait: "삶의 균형과 핵심 가치를 중시한 철학자",
        insight: "복잡함은 선택에서 시작됩니다. 핵심을 남길수록 마음은 가벼워집니다.",
        prompt: "오늘은 하나를 덜어내는 선택을 해보세요.",
        tags: ["단순함", "마음"]
    },
    {
        quote: "같은 강에 두 번 발을 담글 수 없다. 강도, 그도 같지 않기 때문이다.",
        philosopher: "헤라클레이토스",
        philosopherLife: "기원전 535~475",
        philosopherOrigin: "그리스",
        philosopherTrait: "만물의 흐름과 변화를 강조한 자연철학자",
        insight: "모든 것은 흐르고 변합니다. 나 역시 지금의 흐름을 받아들일 때 성장합니다.",
        prompt: "오늘은 변화에 열린 태도를 유지해 보세요.",
        tags: ["변화", "시간"]
    },
    {
        quote: "변화만이 삶의 유일한 상수다.",
        philosopher: "헤라클레이토스",
        philosopherLife: "기원전 535~475",
        philosopherOrigin: "그리스",
        philosopherTrait: "변화의 철학으로 잘 알려진 고대 그리스 사상가",
        insight: "변화를 받아들이는 순간 길이 넓어집니다. 유연함이 기회를 만듭니다.",
        prompt: "오늘은 새로운 선택을 하나 시도해 보세요.",
        tags: ["변화", "준비"]
    },
    {
        quote: "마음이 모든 것이다. 당신이 생각하는 대로 당신이 된다.",
        philosopher: "붓다",
        philosopherLife: "기원전 563~483",
        philosopherOrigin: "인도",
        philosopherTrait: "고통의 원인과 해탈의 길을 설한 수행자",
        insight: "마음의 방향이 행동을 결정합니다. 마음을 정리하면 하루의 리듬이 달라집니다.",
        prompt: "오늘은 긍정적인 생각을 한 줄 적어보세요.",
        tags: ["마음", "행동"]
    },
    {
        quote: "과거에 머물지 말고, 미래를 꿈꾸지 말고, 현재에 마음을 모아라.",
        philosopher: "붓다",
        philosopherLife: "기원전 563~483",
        philosopherOrigin: "인도",
        philosopherTrait: "현재에 머무는 수행의 가치를 강조한 사상가",
        insight: "현재에 집중하면 마음이 평온해집니다. 지금 이 순간이 가장 확실한 기반입니다.",
        prompt: "오늘은 한 가지에만 집중해 보세요.",
        tags: ["현재", "집중"]
    },
    {
        quote: "행복은 준비된 것이 아니다. 그것은 당신의 행동에서 나온다.",
        philosopher: "달라이 라마",
        philosopherLife: "1935~",
        philosopherOrigin: "티베트",
        philosopherTrait: "자비와 평화를 강조한 현대의 영적 지도자",
        insight: "행동이 감정을 바꿉니다. 작은 친절이 하루의 방향을 바꿉니다.",
        prompt: "오늘은 누군가에게 따뜻한 말을 전해 보세요.",
        tags: ["행복", "행동"]
    },
    {
        quote: "고통의 뿌리는 집착이다.",
        philosopher: "붓다",
        philosopherLife: "기원전 563~483",
        philosopherOrigin: "인도",
        philosopherTrait: "집착에서 벗어나는 길을 제시한 수행자",
        insight: "집착을 내려놓을수록 마음의 공간이 넓어집니다. 균형은 비움에서 시작됩니다.",
        prompt: "오늘은 하나를 내려놓는 연습을 해보세요.",
        tags: ["집착", "균형"]
    }
];

function generateQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const details = [];
    if (randomQuote.philosopherLife) {
        details.push(randomQuote.philosopherLife);
    }
    if (randomQuote.philosopherOrigin) {
        details.push(randomQuote.philosopherOrigin);
    }
    if (randomQuote.philosopherTrait) {
        details.push(randomQuote.philosopherTrait);
    }
    const detailText = details.length ? ` (${details.join(", ")})` : "";
    quoteDisplay.innerHTML = `<p>"${randomQuote.quote}"</p><p class="philosopher">- ${randomQuote.philosopher}${detailText}</p>`;
    if (quoteInsight) {
        quoteInsight.textContent = randomQuote.insight || "이 명언의 핵심을 천천히 곱씹어 보세요.";
    }
    if (quotePrompt) {
        quotePrompt.textContent = randomQuote.prompt || "오늘 하루를 한 가지 작은 실천으로 시작해 보세요.";
    }
    if (topicTags) {
        topicTags.innerHTML = "";
        (randomQuote.tags || []).forEach((tag) => {
            const span = document.createElement("span");
            span.textContent = tag;
            topicTags.appendChild(span);
        });
    }
}

// Generate a quote on initial page load
generateQuote();

// Add a click event listener to the button to generate a new quote
generateQuoteBtn.addEventListener('click', generateQuote);

if (quoteForm) {
    quoteForm.addEventListener('submit', async (event) => {
        event.preventDefault();

        const formData = new FormData(quoteForm);
        formStatus.textContent = "전송 중...";

        try {
            const response = await fetch(quoteForm.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                formStatus.textContent = "등록 완료! 소중한 명언 감사합니다.";
                quoteForm.reset();
                return;
            }

            formStatus.textContent = "전송에 실패했습니다. 잠시 후 다시 시도해 주세요.";
        } catch (error) {
            formStatus.textContent = "네트워크 오류가 발생했습니다. 다시 시도해 주세요.";
        }
    });
}
