const quoteDisplay = document.getElementById('quote-display');
const generateQuoteBtn = document.getElementById('generate-quote-btn');
const quoteForm = document.getElementById('quote-form');
const formStatus = document.getElementById('form-status');

const quotes = [
    {
        quote: "참된 지혜는 자신이 아무것도 모른다는 것을 아는 데 있다.",
        philosopher: "소크라테스"
    },
    {
        quote: "성찰하지 않는 삶은 살 가치가 없다.",
        philosopher: "소크라테스"
    },
    {
        quote: "행복은 최고의 선이다.",
        philosopher: "아리스토텔레스"
    },
    {
        quote: "교육받은 마음의 표지는 생각을 받아들이지 않고도 사유할 수 있는 것이다.",
        philosopher: "아리스토텔레스"
    },
    {
        quote: "인간은 의미를 찾는 존재다.",
        philosopher: "플라톤"
    },
    {
        quote: "어둠을 두려워하는 아이는 쉽게 용서할 수 있지만, 빛을 두려워하는 어른이야말로 비극이다.",
        philosopher: "플라톤"
    },
    {
        quote: "위대한 일을 하는 유일한 방법은 하는 일을 사랑하는 것이다.",
        philosopher: "공자"
    },
    {
        quote: "우리의 영광은 결코 넘어지지 않는 데 있지 않고, 넘어질 때마다 일어서는 데 있다.",
        philosopher: "공자"
    },
    {
        quote: "삶은 정말 단순하지만, 우리는 그것을 복잡하게 만든다.",
        philosopher: "공자"
    },
    {
        quote: "같은 강에 두 번 발을 담글 수 없다. 강도, 그도 같지 않기 때문이다.",
        philosopher: "헤라클레이토스"
    },
    {
        quote: "변화만이 삶의 유일한 상수다.",
        philosopher: "헤라클레이토스"
    },
    {
        quote: "마음이 모든 것이다. 당신이 생각하는 대로 당신이 된다.",
        philosopher: "붓다"
    },
    {
        quote: "과거에 머물지 말고, 미래를 꿈꾸지 말고, 현재에 마음을 모아라.",
        philosopher: "붓다"
    },
    {
        quote: "행복은 준비된 것이 아니다. 그것은 당신의 행동에서 나온다.",
        philosopher: "달라이 라마"
    },
    {
        quote: "고통의 뿌리는 집착이다.",
        philosopher: "붓다"
    }
];

function generateQuote() {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteDisplay.innerHTML = `<p>"${randomQuote.quote}"</p><p class="philosopher">- ${randomQuote.philosopher}</p>`;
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
