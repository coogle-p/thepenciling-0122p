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
        philosopherDetail: "기원전 469-399, 그리스",
        philosopherBio: "대화법을 통해 진리를 탐구한 고대 그리스 철학자",
        insight: "겸손함은 사유의 출발점입니다. 모른다는 사실을 인정할 때 질문이 열립니다.",
        prompt: "오늘은 모르는 것을 모른다고 말할 용기를 가져보세요.",
        tags: ["자기성찰", "겸손", "배움"]
    },
    {
        quote: "성찰하지 않는 삶은 살 가치가 없다.",
        philosopher: "소크라테스",
        philosopherDetail: "기원전 469-399, 그리스",
        philosopherBio: "인간의 삶을 깊이 묻고 덕을 강조한 사상가",
        insight: "반복되는 일상에서도 자신을 돌아보는 시간이 삶의 방향을 바꿉니다.",
        prompt: "오늘 밤, 하루를 돌아보며 한 가지 배움을 기록해 보세요.",
        tags: ["자기성찰", "삶의방향"]
    },
    {
        quote: "행복은 최고의 선이다.",
        philosopher: "아리스토텔레스",
        philosopherDetail: "기원전 384-322, 그리스",
        philosopherBio: "행복과 덕을 체계적으로 연구한 고대 그리스 철학자",
        insight: "행복은 목적이자 기준입니다. 선택의 결과가 나를 더 나아지게 하는지 살펴보세요.",
        prompt: "오늘은 스스로에게 작은 친절을 베풀어 보세요.",
        tags: ["행복", "목표"]
    },
    {
        quote: "교육받은 마음의 표지는 생각을 받아들이지 않고도 사유할 수 있는 것이다.",
        philosopher: "아리스토텔레스",
        philosopherDetail: "기원전 384-322, 그리스",
        philosopherBio: "논리와 과학적 사고의 토대를 만든 철학자",
        insight: "비판적 사고는 동의 여부와 별개로 이해하려는 태도에서 시작됩니다.",
        prompt: "오늘은 반대 의견을 한 번 더 공정하게 정리해 보세요.",
        tags: ["사유", "비판적사고"]
    },
    {
        quote: "인간은 의미를 찾는 존재다.",
        philosopher: "플라톤",
        philosopherDetail: "기원전 427-347, 그리스",
        philosopherBio: "이데아를 통해 본질을 탐구한 고대 그리스 철학자",
        insight: "의미는 우연히 주어지기보다 스스로 만드는 과정에서 발견됩니다.",
        prompt: "오늘 의미 있는 한 가지 행동을 선택해 보세요.",
        tags: ["의미", "자기성찰"]
    },
    {
        quote: "어둠을 두려워하는 아이는 쉽게 용서할 수 있지만, 빛을 두려워하는 어른이야말로 비극이다.",
        philosopher: "플라톤",
        philosopherDetail: "기원전 427-347, 그리스",
        philosopherBio: "진리와 정의를 탐구한 이상주의 철학자",
        insight: "성장은 불편한 진실을 마주하는 용기에서 시작됩니다.",
        prompt: "오늘은 작은 진실 하나를 정면으로 바라보세요.",
        tags: ["용기", "성장"]
    },
    {
        quote: "위대한 일을 하는 유일한 방법은 하는 일을 사랑하는 것이다.",
        philosopher: "공자",
        philosopherDetail: "기원전 551-479, 중국",
        philosopherBio: "인과 예를 강조하며 공동체의 조화를 추구한 사상가",
        insight: "지속 가능한 성과는 열정에서 나옵니다. 일의 의미를 다시 정의해 보세요.",
        prompt: "오늘은 좋아하는 일을 10분이라도 더 해보세요.",
        tags: ["열정", "일"]
    },
    {
        quote: "우리의 영광은 결코 넘어지지 않는 데 있지 않고, 넘어질 때마다 일어서는 데 있다.",
        philosopher: "공자",
        philosopherDetail: "기원전 551-479, 중국",
        philosopherBio: "끈기와 배움을 중시한 동양 철학의 대표 인물",
        insight: "실패는 과정의 일부입니다. 회복 탄력성이 성장을 만듭니다.",
        prompt: "오늘은 한 번 더 시도해 볼 용기를 내보세요.",
        tags: ["회복", "도전"]
    },
    {
        quote: "삶은 정말 단순하지만, 우리는 그것을 복잡하게 만든다.",
        philosopher: "공자",
        philosopherDetail: "기원전 551-479, 중국",
        philosopherBio: "삶의 균형을 강조하며 핵심 가치를 중시한 사상가",
        insight: "불필요한 선택과 정보가 마음을 흐립니다. 핵심을 남겨보세요.",
        prompt: "오늘은 하나를 덜어내는 선택을 해보세요.",
        tags: ["단순함", "마음"]
    },
    {
        quote: "같은 강에 두 번 발을 담글 수 없다. 강도, 그도 같지 않기 때문이다.",
        philosopher: "헤라클레이토스",
        philosopherDetail: "기원전 535-475, 그리스",
        philosopherBio: "만물의 변화와 흐름을 강조한 자연철학자",
        insight: "변화는 필연입니다. 지금의 나를 고정된 존재로 두지 마세요.",
        prompt: "오늘은 변화에 열린 태도를 유지해 보세요.",
        tags: ["변화", "시간"]
    },
    {
        quote: "변화만이 삶의 유일한 상수다.",
        philosopher: "헤라클레이토스",
        philosopherDetail: "기원전 535-475, 그리스",
        philosopherBio: "변화의 철학으로 잘 알려진 고대 그리스 사상가",
        insight: "변화에 저항하기보다 대비하고 수용하는 태도가 필요합니다.",
        prompt: "오늘은 새로운 선택을 하나 시도해 보세요.",
        tags: ["변화", "준비"]
    },
    {
        quote: "마음이 모든 것이다. 당신이 생각하는 대로 당신이 된다.",
        philosopher: "붓다",
        philosopherDetail: "기원전 563-483, 인도",
        philosopherBio: "고통의 원인과 해탈의 길을 설한 수행자",
        insight: "마음의 방향이 행동을 결정합니다. 오늘의 생각을 가볍게 정리해 보세요.",
        prompt: "오늘은 긍정적인 생각을 한 줄 적어보세요.",
        tags: ["마음", "행동"]
    },
    {
        quote: "과거에 머물지 말고, 미래를 꿈꾸지 말고, 현재에 마음을 모아라.",
        philosopher: "붓다",
        philosopherDetail: "기원전 563-483, 인도",
        philosopherBio: "현재에 머무는 수행의 가치를 강조한 사상가",
        insight: "현재에 집중하면 불안이 줄고 몰입이 깊어집니다.",
        prompt: "오늘은 한 가지에만 집중해 보세요.",
        tags: ["현재", "집중"]
    },
    {
        quote: "행복은 준비된 것이 아니다. 그것은 당신의 행동에서 나온다.",
        philosopher: "달라이 라마",
        philosopherDetail: "1935-, 티베트",
        philosopherBio: "자비와 평화를 강조한 현대의 영적 지도자",
        insight: "행동이 곧 감정을 바꿉니다. 작은 행동을 먼저 실행해 보세요.",
        prompt: "오늘은 누군가에게 따뜻한 말을 전해 보세요.",
        tags: ["행복", "행동"]
    },
    {
        quote: "고통의 뿌리는 집착이다.",
        philosopher: "붓다",
        philosopherDetail: "기원전 563-483, 인도",
        philosopherBio: "집착에서 벗어나는 길을 제시한 수행자",
        insight: "집착을 내려놓으면 관계와 삶의 균형이 회복됩니다.",
        prompt: "오늘은 하나를 내려놓는 연습을 해보세요.",
        tags: ["집착", "균형"]
    }
];

function generateQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    const details = [];
    if (randomQuote.philosopherDetail) {
        details.push(randomQuote.philosopherDetail);
    }
    if (randomQuote.philosopherBio) {
        details.push(randomQuote.philosopherBio);
    }
    const detailText = details.length ? ` (${details.join(", ")})` : "";
    quoteDisplay.innerHTML = `<p>"${randomQuote.quote}"</p><p class="philosopher">- ${randomQuote.philosopher}${detailText}</p>`;
    if (quoteInsight) {
        quoteInsight.textContent = randomQuote.insight || "";
    }
    if (quotePrompt) {
        quotePrompt.textContent = randomQuote.prompt || "";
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
