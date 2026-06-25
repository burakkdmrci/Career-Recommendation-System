// Sorular ve her soruya özel 4 farklı şık
const questions = [
    // ⚡ 1. Openness (Açıklık)
    {
        text: "Yeni bir teknolojiyi (örneğin bir framework veya dil) öğrenmen gerektiğinde genelde nasıl davranırsın?",
        options: [
            { text: "Kendi başıma araştırır, deneme yaparım.", weight: 1.0 },
            { text: "Önce temel dokümantasyonu okurum, sonra uygularım.", weight: 0.75 },
            { text: "Takım arkadaşlarıma sorar, birlikte öğrenmeyi tercih ederim.", weight: 0.50 },
            { text: "Yeni şeyleri öğrenmek yerine bildiklerimi geliştirmeye odaklanırım.", weight: 0.25 }
        ]
    },
    {
        text: "Projende radikal bir fikir önerildiğinde nasıl tepki verirsin?",
        options: [
            { text: "Heyecanlanır, hemen denemek isterim.", weight: 1.0 },
            { text: "Önce risklerini analiz ederim.", weight: 0.75 },
            { text: "Önce başkalarının ne düşündüğünü dinlerim.", weight: 0.50 },
            { text: "Klasik yöntemleri tercih ederim, değişiklikten hoşlanmam.", weight: 0.25 }
        ]
    },
    {
        text: "Bir projede standart bir çözüm yerine daha yaratıcı ama riskli bir yaklaşım önerildiğinde nasıl davranırsın?",
        options: [
            { text: "Riski göze alır ve denemek isterim.", weight: 1.0 },
            { text: "Önce küçük bir prototip geliştirip test ederim.", weight: 0.75 },
            { text: "Takımın görüşünü beklerim.", weight: 0.50 },
            { text: "Riskli fikirleri pek tercih etmem.", weight: 0.25 }
        ]
    },
    {
        text: "Öğrenme stilin hangisine daha yakındır?",
        options: [
            { text: "Sürekli yeni teknoloji ve yöntemleri takip ederim.", weight: 1.0 },
            { text: "İhtiyaç oldukça öğrenirim.", weight: 0.75 },
            { text: "Çevremdekiler önerdiğinde incelerim.", weight: 0.50 },
            { text: "Mevcut bilgimi derinleştirmeyi tercih ederim.", weight: 0.25 }
        ]
    },
    {
        text: "Daha önce hiç kullanmadığın bir kütüphane veya API ile karşılaştığında ilk adımın ne olur?",
        options: [
            { text: "Hemen örnek proje yazarım.", weight: 1.0 },
            { text: "Belgelerini detaylı okurum.", weight: 0.75 },
            { text: "Videolar ve bloglara göz atarım.", weight: 0.50 },
            { text: "Zorlanmamak için mümkünse başka bir alternatif ararım.", weight: 0.25 }
        ]
    },
    {
        text: "Yeni bir proje için fikir üretmen istendiğinde nasıl bir yol izlersin?",
        options: [
            { text: "Sınırları zorlayan yenilikçi fikirler sunarım.", weight: 1.0 },
            { text: "Mevcut trendlere uygun projeler öneririm.", weight: 0.75 },
            { text: "Daha önce yapılmış projelerin geliştirilmesini öneririm.", weight: 0.50 },
            { text: "Fikir üretmek yerine teknik kısımda kalmayı tercih ederim.", weight: 0.25 }
        ]
    },

    // ⚡ 2. Conscientiousness (Öz-Disiplin)
    {
        text: "Kod yazarken düzen ve standartlara (clean code) ne kadar önem verirsin?",
        options: [
            { text: "Hatasız ve mükemmel düzenli olması için uğraşırım.", weight: 1.0 },
            { text: "Genel standartlara uymaya çalışırım.", weight: 0.75 },
            { text: "Önce çalışmasını sağlarım, sonra düzenlerim.", weight: 0.50 },
            { text: "Kodun çalışması benim için yeterlidir.", weight: 0.25 }
        ]
    },
    {
        text: "Bir görevi teslim etmeden önce ne kadar kontrol edersin?",
        options: [
            { text: "Birden fazla kez test eder, her detayı incelerim.", weight: 1.0 },
            { text: "Bir kez genel kontrol yaparım.", weight: 0.75 },
            { text: "Sadece kritik kısımları kontrol ederim.", weight: 0.50 },
            { text: "Bitirdiğim an teslim ederim.", weight: 0.25 }
        ]
    },
    {
        text: "Çalışma planını nasıl yaparsın?",
        options: [
            { text: "Günlük ve haftalık detaylı plan yaparım.", weight: 1.0 },
            { text: "Genel bir yapılacaklar listesi tutarım.", weight: 0.75 },
            { text: "İşler geldikçe sıraya koyarım.", weight: 0.50 },
            { text: "Plan yapmam, akışına bırakırım.", weight: 0.25 }
        ]
    },
    {
        text: "Zor ve sıkıcı bir problemle karşılaştığında tutumun nedir?",
        options: [
            { text: "Sonuna kadar odaklanır ve bitiririm.", weight: 1.0 },
            { text: "Parçalara bölerek ilerlerim.", weight: 0.75 },
            { text: "Sık sık ara veririm.", weight: 0.50 },
            { text: "Başka bir işe geçmeyi tercih ederim.", weight: 0.25 }
        ]
    },
    {
        text: "Hatalı bir kod yazdığını fark ettiğinde ne yaparsın?",
        options: [
            { text: "Hemen düzeltir, nedenini araştırırım.", weight: 1.0 },
            { text: "En kısa sürede düzeltmeye çalışırım.", weight: 0.75 },
            { text: "Biri fark edene kadar bekleyebilirim.", weight: 0.50 },
            { text: "Çalışıyorsa müdahale etmem.", weight: 0.25 }
        ]
    },
    {
        text: "Ödev veya projelerini genelde ne zaman tamamlarsın?",
        options: [
            { text: "Teslim tarihinden çok önce.", weight: 1.0 },
            { text: "Teslim tarihinden bir-iki gün önce.", weight: 0.75 },
            { text: "Tam zamanında.", weight: 0.50 },
            { text: "Son dakikada.", weight: 0.25 }
        ]
    },

    // ⚡ 3. Extraversion (Dışa Dönüklük)
    {
        text: "Ekip çalışması mı yoksa bireysel çalışma mı sana daha uygun?",
        options: [
            { text: "Ekip çalışması beni motive eder.", weight: 1.0 },
            { text: "Hibrit (bazen ekip, bazen bireysel) çalışmayı severim.", weight: 0.75 },
            { text: "Çoğunlukla bireysel çalışmayı tercih ederim.", weight: 0.50 },
            { text: "Tamamen yalnız çalışmaktan keyif alırım.", weight: 0.25 }
        ]
    },
    {
        text: "Toplantılarda veya sunumlarda ne kadar aktifsin?",
        options: [
            { text: "Söz alır, fikirlerimi heyecanla anlatırım.", weight: 1.0 },
            { text: "Fikrim sorulduğunda görüş bildiririm.", weight: 0.75 },
            { text: "Genelde dinleyici kalırım.", weight: 0.50 },
            { text: "Mümkünse konuşmaktan kaçınırım.", weight: 0.25 }
        ]
    },
    {
        text: "Yeni bir topluluğa (kodlama kampı, kulüp vb.) girdiğinde nasıl davranırsın?",
        options: [
            { text: "Hemen yeni insanlarla tanışmaya başlarım.", weight: 1.0 },
            { text: "Birkaç kişiyle iletişim kurarım.", weight: 0.75 },
            { text: "İnsanların bana gelmesini beklerim.", weight: 0.50 },
            { text: "Kendi başıma vakit geçiririm.", weight: 0.25 }
        ]
    },
    {
        text: "Bir problem hakkında başkalarıyla tartışmak sana nasıl hissettirir?",
        options: [
            { text: "Enerji verir, yeni bakış açıları kazandırır.", weight: 1.0 },
            { text: "Öğretici bulurum.", weight: 0.75 },
            { text: "Biraz yorucu olabilir.", weight: 0.50 },
            { text: "Zaman kaybı gibi hissederim.", weight: 0.25 }
        ]
    },
    {
        text: "Gürültülü ve kalabalık ortamlarda çalışma verimin nasıl olur?",
        options: [
            { text: "Beni etkilemez, hatta bazen motive eder.", weight: 1.0 },
            { text: "Kısmen odaklanabilirim.", weight: 0.75 },
            { text: "Verimim düşer, sessizlik ararım.", weight: 0.50 },
            { text: "Hiç çalışamam.", weight: 0.25 }
        ]
    },
    {
        text: "Fikirlerini başkalarına anlatırken ne kadar enerjiksin?",
        options: [
            { text: "Çok tutkulu ve ikna ediciyimdir.", weight: 1.0 },
            { text: "Net ve anlaşılır anlatırım.", weight: 0.75 },
            { text: "Kısa ve öz bilgi veririm.", weight: 0.50 },
            { text: "Sessiz kalmayı tercih ederim.", weight: 0.25 }
        ]
    },

    // ⚡ 4. Agreeableness (Uyumluluk)
    {
        text: "Takım arkadaşlarınla fikir ayrılığına düştüğünde ne yaparsın?",
        options: [
            { text: "Onları dinler, ortak bir noktada buluşmaya çalışırım.", weight: 1.0 },
            { text: "Mantıklı gelirse fikrimi değiştiririm.", weight: 0.75 },
            { text: "Kendi fikrimi savunmaya devam ederim.", weight: 0.50 },
            { text: "Tartışmadan çekilirim.", weight: 0.25 }
        ]
    },
    {
        text: "Bir başkasına yardım etmek mi yoksa kendi işini bitirmek mi önceliğin?",
        options: [
            { text: "Yardım etmek beni mutlu eder.", weight: 1.0 },
            { text: "İşim bitince yardım ederim.", weight: 0.75 },
            { text: "Kendi işim her zaman önceliklidir.", weight: 0.50 },
            { text: "Yardım etmeyi pek sevmem.", weight: 0.25 }
        ]
    },
    {
        text: "Grup içindeki çatışmaları çözmek için nasıl bir rol üstlenirsin?",
        options: [
            { text: "Arabulucu olur, alternatif çözümler sunarım.", weight: 1.0 },
            { text: "Orta yolu bulmaya çalışırım.", weight: 0.75 },
            { text: "Tartışmayı uzatmam.", weight: 0.50 },
            { text: "Kendi fikrimde ısrar ederim.", weight: 0.25 }
        ]
    },
    {
        text: "Başkasının kodunu incelerken yaklaşımın nasıldır?",
        options: [
            { text: "Yapıcı geri bildirim veririm.", weight: 1.0 },
            { text: "Hataları net belirtirim.", weight: 0.75 },
            { text: "Gerekli değilse yorum yapmam.", weight: 0.50 },
            { text: "Beğenmezsem açıkça söylerim.", weight: 0.25 }
        ]
    },
    {
        text: "Bir takım arkadaşın yoğun olduğunda görev paylaşımı nasıl olur?",
        options: [
            { text: "Yardım teklif ederim.", weight: 1.0 },
            { text: "Zamanım varsa destek olurum.", weight: 0.75 },
            { text: "Takımın kararını beklerim.", weight: 0.50 },
            { text: "Herkes kendi işinden sorumludur diye düşünürüm.", weight: 0.25 }
        ]
    },
    {
        text: "İş birliği mi yoksa rekabet mi seni daha çok geliştirir?",
        options: [
            { text: "İş birliği içinde çalışmak.", weight: 1.0 },
            { text: "Hafif bir rekabet ve destek.", weight: 0.75 },
            { text: "Bireysel başarı.", weight: 0.50 },
            { text: "Yoğun rekabet ortamı.", weight: 0.25 }
        ]
    },

    // ⚡ 5. Neuroticism (Duygusal Denge)
    {
        text: "Proje teslim tarihine az kaldığında stresle nasıl baş edersin?",
        options: [
            { text: "Baskı altında en iyi performansı gösteririm.", weight: 0.25 },
            { text: "Panik olmadan plan yaparım.", weight: 0.50 },
            { text: "Biraz kaygılanırım ama çözüm üretirim.", weight: 0.75 },
            { text: "Stres altında verimim düşer.", weight: 1.0 }
        ]
    },
    {
        text: "Yazılımda beklenmedik bir hata çıktığında tepkini nasıl tanımlarsın?",
        options: [
            { text: "Sakin kalır, adım adım çözerim.", weight: 0.25 },
            { text: "Gerilirim ama devam ederim.", weight: 0.50 },
            { text: "Hemen yardım isterim.", weight: 0.75 },
            { text: "Moralimi bozar.", weight: 1.0 }
        ]
    },
    {
        text: "Projede büyük bir problem çıktığında ilk tepkin nedir?",
        options: [
            { text: "Analiz eder, sakin kalırım.", weight: 0.25 },
            { text: "Kısmen gerilirim.", weight: 0.50 },
            { text: "Paniklerim ama yardım alırım.", weight: 0.75 },
            { text: "Motivasyonum düşer.", weight: 1.0 }
        ]
    },
    {
        text: "Eleştiri aldığında nasıl etkilenirsin?",
        options: [
            { text: "Rahat karşılarım.", weight: 0.25 },
            { text: "Biraz gerilirim.", weight: 0.50 },
            { text: "Moralimi bozabilir.", weight: 0.75 },
            { text: "Uzun süre kafama takarım.", weight: 1.0 }
        ]
    },
    {
        text: "Aynı anda birden fazla problemle uğraşmak seni nasıl etkiler?",
        options: [
            { text: "Soğukkanlılığımı korurum.", weight: 0.25 },
            { text: "Öncelik sırasına koyar, hafif gerilirim.", weight: 0.50 },
            { text: "Odaklanmakta zorlanırım.", weight: 0.75 },
            { text: "Bunalmış hissederim.", weight: 1.0 }
        ]
    },
    {
        text: "Gelecek planların konusunda ne kadar kaygılısın?",
        options: [
            { text: "Geleceğe güvenle bakarım.", weight: 0.25 },
            { text: "Planlarım var, bazen endişelenirim.", weight: 0.50 },
            { text: "Hangi yöne gideceğim konusunda kararsız ve kaygılıyım.", weight: 0.75 },
            { text: "Sürekli gelecekle ilgili korku yaşarım.", weight: 1.0 }
        ]
    }
];

let currentQuestionIndex = 0;
let userAnswers = [];

function showQuestion() {
    const q = questions[currentQuestionIndex];

    document.getElementById("question-text").innerText = q.text;
    document.getElementById("question-number").innerText = `Soru ${currentQuestionIndex + 1} / ${questions.length}`;

    const pct = Math.round((currentQuestionIndex / questions.length) * 100);
    document.getElementById("progress-fill").style.width = pct + "%";

    const container = document.getElementById("options-container");
    container.innerHTML = "";

    q.options.forEach((opt, i) => {
        const btn = document.createElement("button");
        btn.className = "option-btn";
        btn.innerHTML = `<span class="option-letter">${String.fromCharCode(65 + i)}</span><span class="option-text">${opt.text}</span>`;
        btn.onclick = () => {
            // Seçimi vurgula, kısa delay sonra geç
            document.querySelectorAll(".option-btn").forEach(b => b.classList.remove("selected"));
            btn.classList.add("selected");
            setTimeout(() => {
                userAnswers.push(opt.weight);
                if (currentQuestionIndex < questions.length - 1) {
                    currentQuestionIndex++;
                    showQuestion();
                } else {
                    sendResults();
                }
            }, 250);
        };
        container.appendChild(btn);
    });
}

function sendResults() {
    document.getElementById("question-card").style.display = "none";
    document.getElementById("loading-screen").style.display = "flex";

    const getAvg = (s, e) => parseFloat(
        (userAnswers.slice(s, e).reduce((a, b) => a + b, 0) / 6).toFixed(4)
    );

    const payload = {
        openness:          getAvg(0, 6),
        conscientiousness: getAvg(6, 12),
        extraversion:      getAvg(12, 18),
        agreeableness:     getAvg(18, 24),
        neuroticism:       getAvg(24, 30)
    };

    fetch("http://localhost:8080/api/v1/kariyer/tahmin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
    })
    .then(r => r.json())
    .then(data => {
        console.log("SPRING RESPONSE:", data);
        // scores'u da ekle, results sayfası OCEAN çubuklarını göstermek için kullanır
        data.scores = payload;
        localStorage.setItem("kariyerSonucu", JSON.stringify(data));
        window.location.href = "results.html";
    })
    .catch(err => {
        console.error("Hata:", err);
        document.getElementById("question-card").style.display = "block";
        document.getElementById("loading-screen").style.display = "none";
        alert("Bağlantı Hatası! Lütfen backend servisinin çalıştığından emin olun.");
    });
}

showQuestion();