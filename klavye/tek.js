// Sabitler
const TEST_DURATION = 60; 
const ALL_TURKISH_LETTERS = "abcçdefgğhıijklmnoöprsştuüvyz";
const GEMINI_TEXT_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=';
const IMAGEN_API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/imagen-4.0-generate-001:predict?key=';
// Not: apiKey değişkeninin runtime ortamınız tarafından sağlanması gerekir.
const apiKey = ""; 

// --- TEST METİN VE KELİME VERİLERİ ---
const ALL_SENTENCE_TEXTS = [
    "Güneşli bir günde deniz kenarında yürüyüş yapmak her zaman ruhumu dinlendirir. Akşam yemeği için taze sebzeler ve hafif bir salata hazırlamayı düşünüyorum.",
    "Teknoloji hızla gelişiyor ve bu da günlük yaşantımızı derinden etkiliyor. Bu zorlu görevi başarıyla tamamlamak için ekip olarak daha sıkı çalışmalıyız.",
    "Kitap okumak, hayal gücümüzü genişletmenin ve yeni dünyalar keşfetmenin en güzel yoludur. Kış aylarında sıcak bir kahve ile camın önünde oturmak gibisi yoktur.",
    "Yapay zeka uygulamaları, gelecekte birçok sektörde köklü değişikliklere neden olacak gibi görünüyor. Öğrenme sürecinin hiç bitmeyen bir macera olduğunu unutmamalıyız.",
    "Anadolu'nun zengin mutfağı, dünyanın dört bir yanından gelen turistleri kendine hayran bırakıyor. Geleneksel lezzetlerimizi korumak hepimizin görevidir."
];
const COMMON_200_WORDS = [
    "ve", "bu", "bir", "de", "da", "ki", "mi", "sen", "ben", "o", "git", "gel", "al", "ver", "yap", "ol", "çok", "az", 
    "ne", "kim", "nasıl", "nerede", "neden", "zaman", "bugün", "yarın", "dün", "önce", "sonra", "şimdi", "hemen", 
    "belki", "ancak", "fakat", "ile", "için", "gibi", "kadar", "doğru", "yanlış", "güzel", "çirkin", "iyi", "kötü", 
    "büyük", "küçük", "uzun", "kısa", "yeni", "eski", "sıcak", "soğuk", "hızlı", "yavaş", "açık", "kapalı", "dolu", 
    "boş", "ev", "okul", "iş", "para", "su", "hava", "toprak", "deniz", "güneş", "ay", "yıldız", "dünya", "yaşam", 
    "ölüm", "sevgi", "nefret", "mutluluk", "hüzün", "ışık", "ses", "renk", "sayı", "söz", "yazı", "okuma", "dinleme", 
    "konuşma", "görme", "yürüme", "koşma", "durma", "başlama", "bitirme", "çalışma", "dinlenme", "yardım", "sorun", 
    "çözüm", "farklı", "aynı", "her", "hiç", "bazı", "tüm", "yok", "var", "alan", "ara", "artık", "aşk", "baba", 
    "baş", "cilt", "demir", "fırsat", "gece", "genç", "ihtiyaç", "isim", "iz", "kol", "kuş", "makas", "masa", "oda", 
    "resim", "sandalye", "son", "tarla", "tatil", "top", "umut", "ütü", "yol", "ziya", "çizgi", "ördek", "üşümek", 
    "önce", "kilo", "yüz", "el", "göz", "dil", "diş", "saat", "gün", "hafta", "ayrı", "birlikte", "sadece", "özgür",
    "rüya", "şarkı", "türk", "ulus", "vatan", "şehir", "dağ", "göl", "ırmak", "orman", "kış", "yaz", "bahar", "güz",
    "yemek", "içmek", "uyumak", "uyanmak", "oturmak", "kalkmak", "düşünmek", "anlamak", "söylemek", "istemek",
    "göndermek", "beklemek", "unutmak", "hatırlamak", "denemek", "öğrenmek", "bilmek", "sormak", "cevap", "tebrik",
    "teşekkür", "affet", "lütfen", "elbette", "tabii", "asla", "daima", "bazen", "kesin", "olasılık", "zor", "kolay",
    "gerçek", "hayal", "doğa", "sanat", "bilim", "edebiyat", "tarih", "spor", "oyun", "kural"
];
const LARGER_1000_WORDS = [
    ...COMMON_200_WORDS, 
    "mükemmel", "gelişme", "fırsatlar", "karmaşık", "uluslararası", "organizasyon", "stratejik", "potansiyel", 
    "etkileşim", "uygulama", "yönetim", "sürdürülebilirlik", "teknoloji", "üretkenlik", "dijitalleşme", "inovasyon", 
    "araştırma", "deneyim", "iletişim", "misafirperverlik", "çözümleme", "değerlendirme", "elektronik", "bağımsızlık",
    "ekonomi", "politika", "sosyal", "kültürel", "eğitim", "gösterge", "maliyet", "gelir", "verimlilik", "sektör",
    "proje", "kaynak", "zorluk", "avantaj", "dezavantaj", "şeffaflık", "sorumluluk", "gerekli", "genişletmek",
    "standart", "çeşitlilik", "yaratıcılık", "faaliyet", "hizmet", "tasarım", "kurumsal", "bölgesel", "evrensel",
    "güçlü", "huzur", "denge", "ilham", "tepki", "yargı", "başlangıç", "sistem", "işlem", "gelişim", "kayıt", 
    "hukuk", "yasa", "sözleşme", "siyaset", "askeri", "eğlence", "sanayi", "tarım", "turizm"
];
const MEDICAL_TERMS = [
    "anatomi", "fizyoloji", "patoloji", "semptom", "ameliyat", "anestezi", "diyagnoz", 
    "antibiyotik", "dehidrasyon", "inflamasyon", "kardiyoloji", "nöroloji", "endokrinoloji", 
    "hematoloji", "pediatri", "ortopedi", "radyoloji", "psikiyatri", "rehabilitasyon", 
    "metabolizma", "immünoloji", "biyopsi", "genetik", "epidemiyoloji", "virüs", 
    "bakteri", "parazit", "aşı", "ventilatör", "intravenöz", "hipoglisemi", "hipertansiyon",
    "nefroloji", "onkoloji", "dermatoloji", "oftalmoloji", "otorinolaringoloji", "farmakoloji"
];
const GEOGRAPHY_NAMES = [
    "İstanbul", "Ankara", "İzmir", "Bursa", "Antalya", "Adana", "Konya", "Gaziantep", 
    "Şanlıurfa", "Diyarbakır", "Mersin", "Kocaeli", "Kayseri", "Samsun", "Erzurum", 
    "Muğla", "Aydın", "Balıkesir", "Manisa", "Tekirdağ", "Eskişehir", "Trabzon", 
    "Çankaya", "Kadıköy", "Bornova", "Osmangazi", "Kepez", "Seyhan", "Karatay", 
    "Akdeniz", "Ege", "Marmara", "Karadeniz", "İç Anadolu", "Doğu Anadolu", "Güneydoğu Anadolu",
    "Boğaziçi", "Kapadokya", "Pamukkale", "Nemrut Dağı", "Uludağ", "Van Gölü", "Tuz Gölü"
];

// Yeni Kategori Verileri
const AI_TERMS = [
    "yapay zeka", "makine öğrenimi", "derin öğrenme", "sinir ağı", "algoritma", 
    "veri bilimi", "büyük veri", "doğal dil işleme", "görüntü tanıma", "sınıflandırma", 
    "regresyon", "eğitim verisi", "test verisi", "model", "chatbot", "otonom",
    "pekiştirmeli öğrenme", "denetimli öğrenme", "denetimsiz öğrenme", "öznitelik",
    "hiperparametre", "optimizasyon", "tensör"
];

const FOOTBALL_SENTENCES = [
    "Hücum oyuncusu ofsayt pozisyonunda kaleye doğru hareketlendiği için gol geçersiz sayıldı.",
    "Orta saha, takımın oyun kurucu beyni olarak topu çok hızlı bir şekilde kanatlara dağıttı ve pozisyon yarattı.",
    "Stoper, son anda yaptığı kritik müdahaleyle rakibin net gol pozisyonunu önledi ve takımını kurtardı.",
    "Köşe vuruşundan gelen topa iyi yükselen forvet, kafa vuruşuyla meşin yuvarlağı ağlara gönderdi.",
    "Hakem, faul sonrasında oyuncuya direkt kırmızı kart göstererek tartışmalı bir karara imza attı."
];


// DOM Elementleri
const testTextEl = document.getElementById('test-text');
const textInputEl = document.getElementById('text-input');
const timerEl = document.getElementById('timer');
const wpmDisplayEl = document.getElementById('wpm-display');
const errorDisplayEl = document.getElementById('error-display');
const resultModalEl = document.getElementById('result-modal');
const categoryOptionsContainerEl = document.getElementById('category-options-container');

// Gemini DOM Elementleri
const definitionModalEl = document.getElementById('definition-modal');
const definitionContextEl = document.getElementById('definition-context');
const definitionTextEl = document.getElementById('definition-text');
const definitionSourcesEl = document.getElementById('definition-sources');
const definitionLoaderEl = document.getElementById('definition-loader');
const definitionImageEl = document.getElementById('definition-image');
const imageLoaderEl = document.getElementById('image-loader');
const imageErrorEl = document.getElementById('image-error');
const imagePlaceholderEl = document.getElementById('image-placeholder');

const generatorModalEl = document.getElementById('generator-modal');
const generatorPromptEl = document.getElementById('generator-prompt');
const generatedOutputEl = document.getElementById('generated-output');
const generatedTextContentEl = document.getElementById('generated-text-content');
const generatorLoaderEl = document.getElementById('generator-loader');
const loadGeneratedButtonEl = document.getElementById('load-generated-button');

// Test Durumu
let currentCategory = 'sentences'; 
let wordListLevel = 200; 
let requiredLetters = ''; // Harf filtresi için tutulan string
let currentTestText = ""; 
let textToType = [];
let currentInputIndex = 0;
let errors = 0;
let timer = TEST_DURATION;
let timerInterval = null;
let testActive = false;
let totalTypedCharacters = 0;
let correctTypedCharacters = 0;
let generatedTextCache = "";
let currentTargetWord = ""; // Görsel üretimi için kelimeyi tutmak

// =========================================================================
// YARDIMCI FONKSİYONLAR
// =========================================================================

/**
 * Belirli bir aralıktaki rastgele bir tamsayı döndürür.
 * @param {number} min Minimum değer (dahil)
 * @param {number} max Maksimum değer (dahil)
 * @returns {number} Rastgele tamsayı
 */
function getRandomInt(min, max) {
    min = Math.ceil(min);
    max = Math.floor(max);
    return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Dizideki öğeleri karıştırır (Fisher-Yates algoritması).
 * @param {Array<any>} array Karıştırılacak dizi
 * @returns {Array<any>} Karıştırılmış dizi
 */
function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// =========================================================================
// KATEGORİ VE METİN SEÇİMİ
// =========================================================================

/**
 * Seçilen kategoriye göre metin/kelime listesi oluşturur.
 * @returns {string} Test için hazırlanan metin
 */
function generateTestText() {
    let text = "";
    let sourceArray;

    switch (currentCategory) {
        case 'sentences':
            text = ALL_SENTENCE_TEXTS[getRandomInt(0, ALL_SENTENCE_TEXTS.length - 1)];
            break;
        case 'words':
            sourceArray = wordListLevel === 200 ? COMMON_200_WORDS : LARGER_1000_WORDS;
            // 30 kelime seç ve aralarına boşluk koy
            const selectedWords = shuffleArray([...sourceArray]).slice(0, 30);
            text = selectedWords.join(' ') + ' ';
            break;
        case 'medical':
            sourceArray = MEDICAL_TERMS;
            const medicalWords = shuffleArray([...sourceArray]).slice(0, 15);
            text = medicalWords.join(' ') + ' ';
            break;
        case 'geography':
            sourceArray = GEOGRAPHY_NAMES;
            const geoWords = shuffleArray([...sourceArray]).slice(0, 15);
            text = geoWords.join(' ') + ' ';
            break;
        case 'ai':
            sourceArray = AI_TERMS;
            const aiWords = shuffleArray([...sourceArray]).slice(0, 15);
            text = aiWords.join(' ') + ' ';
            break;
        case 'football':
            text = FOOTBALL_SENTENCES[getRandomInt(0, FOOTBALL_SENTENCES.length - 1)];
            break;
        case 'generated':
             // Özel üretilmiş metni kullanır
            text = generatedTextCache.trim() + ' '; 
            break;
        default:
            text = "Kategori seçilmedi veya geçersiz.";
            break;
    }

    // Harf filtresi varsa uygula (Şimdilik sadece 'words' kategorisinde varsayalım)
    if (currentCategory === 'words' && requiredLetters.length > 0) {
        const requiredChars = new Set(requiredLetters.toLowerCase().split(''));
        let filteredWords = [];
        let count = 0;
        
        // Sadece istenen harfleri içeren kelimeleri seç
        const filteredSource = sourceArray.filter(word => {
            return [...new Set(word.toLowerCase())].every(char => requiredChars.has(char));
        });

        // 30 kelime seç
        filteredWords = shuffleArray(filteredSource).slice(0, 30);
        text = filteredWords.join(' ') + ' ';
        if (filteredWords.length < 10) {
            text = 'Yeterli sayıda kelime bulunamadı. Filtreyi azaltın. ' + text;
        }
    }
    
    // Metin boşlukla bitmeli
    return text.trim() + ' ';
}

/**
 * Kategoriye özgü seçenekler için HTML oluşturur.
 * @param {string} category Seçilen kategori
 */
function renderCategoryOptions(category) {
    let html = '';
    const activeWordLevelBtn = wordListLevel === 200 ? 'bg-blue-600' : 'bg-gray-600';
    const activeWordLevelBtn1000 = wordListLevel === 1000 ? 'bg-blue-600' : 'bg-gray-600';

    switch (category) {
        case 'words':
            html = `
                <div class="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div class="flex items-center space-x-2">
                        <span class="text-gray-400 text-sm">Kelime Seviyesi:</span>
                        <button onclick="setWordListLevel(200)" class="py-1 px-3 rounded text-sm font-bold transition duration-200 ${activeWordLevelBtn} hover:bg-blue-700">
                            Yaygın (200)
                        </button>
                        <button onclick="setWordListLevel(1000)" class="py-1 px-3 rounded text-sm font-bold transition duration-200 ${activeWordLevelBtn1000} hover:bg-blue-700">
                            Geniş (1000+)
                        </button>
                    </div>
                    
                    <div class="flex items-center space-x-2 w-full md:w-auto">
                        <label for="letter-filter" class="text-gray-400 text-sm whitespace-nowrap">Harf Filtresi:</label>
                        <input type="text" id="letter-filter" value="${requiredLetters}" oninput="setLetterFilter(this.value)" 
                               class="w-full md:w-32 p-1 rounded bg-gray-900 border border-gray-700 text-white text-sm focus:ring-blue-500 focus:border-blue-500" 
                               placeholder="ö,t,k">
                    </div>
                </div>
            `;
            break;
        case 'sentences':
        case 'medical':
        case 'geography':
        case 'ai':
        case 'football':
             html = `<p class="text-sm text-gray-400">Bu kategori için ek ayar bulunmamaktadır.</p>`;
            break;
        case 'generated':
             html = `<p class="text-sm text-gray-400 text-emerald-300">Özel oluşturulmuş metin kullanılıyor. Metni değiştirmek için 'Özel Metin Oluştur' butonuna tıklayın.</p>`;
            break;
        default:
            html = `<p class="text-sm text-gray-400">Lütfen bir test kategorisi seçin.</p>`;
    }
    categoryOptionsContainerEl.innerHTML = html;
    
    // Kelime listesi modunda satır yüksekliğini ayarla
    if (category === 'words' || category === 'medical' || category === 'geography' || category === 'ai') {
        testTextEl.classList.add('mode-words-compact');
    } else {
        testTextEl.classList.remove('mode-words-compact');
    }
}

/**
 * Yeni bir kategori seçildiğinde çağrılır.
 * @param {string} category Seçilen kategori adı
 */
window.setCategory = (category) => {
    // Aktif butonu işaretle
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    document.getElementById(`cat-${category}`).classList.add('active');
    
    currentCategory = category;
    renderCategoryOptions(category);
    // Yeni metni yükle ve testi sıfırla
    restartTest(); 
};

/**
 * Kelime listesi zorluk seviyesini ayarlar.
 * @param {number} level Kelime sayısı (200 veya 1000)
 */
window.setWordListLevel = (level) => {
    wordListLevel = level;
    renderCategoryOptions(currentCategory); // Butonları güncellemek için yeniden render et
    restartTest();
};

/**
 * Harf filtresini ayarlar.
 * @param {string} letters İstenen harfler
 */
window.setLetterFilter = (letters) => {
    // Sadece Türkçe harfleri ve virgülleri kabul et
    requiredLetters = letters.replace(/[^a-zçğıİöşü\s,]/gi, '').toLowerCase();
    restartTest();
};


// =========================================================================
// TEST MANTIĞI
// =========================================================================

/**
 * Metni HTML span'lere ayırır, mevcut harfi vurgular.
 */
function renderTestText() {
    let textHTML = textToType.map((char, index) => {
        let classes = '';
        if (index < currentInputIndex) {
            // Girilen harflerin kontrolü
            if (char === currentTestText[index]) {
                classes = 'correct';
            } else {
                classes = 'incorrect';
            }
        } else if (index === currentInputIndex) {
            classes = 'current'; // Sıradaki harf
        }
        
        // Boşluklar için özel muamele, &nbsp; ile gösterilmelidir, aksi takdirde render edilmez.
        const content = char === ' ' ? '&nbsp;' : char;

        return `<span class="${classes}">${content}</span>`;
    }).join('');

    testTextEl.innerHTML = textHTML;

    // Metin kaydırmasını yönet
    scrollToCurrentCharacter();
}

/**
 * Hata sayısını ve K/D'yi günceller.
 */
function updateStats() {
    errorDisplayEl.textContent = errors;
    
    // K/D Hesaplaması: (Doğru karakter sayısı / 5) / (Geçen süre / 60)
    const timeElapsed = TEST_DURATION - timer;
    if (timeElapsed > 0) {
        const wpm = Math.floor((correctTypedCharacters / 5) / (timeElapsed / 60));
        wpmDisplayEl.textContent = wpm;
    } else {
        wpmDisplayEl.textContent = 0;
    }
}

/**
 * Test bittiğinde sonuç modalını gösterir.
 */
function finishTest() {
    if (!testActive) return; 

    testActive = false;
    clearInterval(timerInterval);
    textInputEl.disabled = true;
    textInputEl.value = '';
    textInputEl.classList.remove('input-active');

    // Sonuçları hesapla
    const finalWPM = wpmDisplayEl.textContent;
    const accuracy = totalTypedCharacters > 0 
        ? Math.max(0, Math.floor((correctTypedCharacters / totalTypedCharacters) * 100)) 
        : 0;

    // Sonuç modalını güncelle
    document.getElementById('final-wpm').textContent = finalWPM;
    document.getElementById('final-errors').textContent = errors;
    document.getElementById('final-accuracy').textContent = `${accuracy}%`;
    resultModalEl.classList.remove('hidden');
}

/**
 * Test metnini yeniler ve testi sıfırlar.
 */
window.restartTest = () => {
    // Önceki zamanlayıcıyı temizle
    clearInterval(timerInterval);
    testActive = false;
    
    // Yeni metni oluştur
    currentTestText = generateTestText();
    textToType = currentTestText.split('');
    
    // Değişkenleri sıfırla
    currentInputIndex = 0;
    errors = 0;
    timer = TEST_DURATION;
    totalTypedCharacters = 0;
    correctTypedCharacters = 0;

    // UI'ı sıfırla
    textInputEl.value = '';
    textInputEl.disabled = false;
    textInputEl.focus();
    timerEl.textContent = timer;
    wpmDisplayEl.textContent = 0;
    errorDisplayEl.textContent = 0;
    resultModalEl.classList.add('hidden');
    textInputEl.classList.remove('input-active');
    
    renderTestText();
    
    // Başlangıçta kategoriyi aktif olarak işaretle (İlk yüklemede tetiklenmesi için)
    document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
    if (currentCategory === 'generated') {
        document.getElementById('cat-generated').classList.add('active');
    } else {
        document.getElementById(`cat-${currentCategory}`).classList.add('active');
    }
    renderCategoryOptions(currentCategory); // Seçenekleri tekrar çiz
};

/**
 * Kullanıcının sıradaki harfe kaymasını sağlar.
 */
function scrollToCurrentCharacter() {
    const currentSpan = testTextEl.querySelector('.current');
    if (currentSpan) {
        const textContainerRect = testTextEl.getBoundingClientRect();
        const currentSpanRect = currentSpan.getBoundingClientRect();

        // Eğer mevcut harf, konteynerin görünür alanının altından çıkmışsa
        if (currentSpanRect.bottom > textContainerRect.bottom) {
            // Kaydırma miktarı: Harfin alt pozisyonu - Konteynerin alt pozisyonu + biraz boşluk (padding)
            testTextEl.scrollTop += currentSpanRect.bottom - textContainerRect.bottom + 10;
        } 
        // Eğer mevcut harf, konteynerin görünür alanının üstünden çıkmışsa
        else if (currentSpanRect.top < textContainerRect.top) {
             // Kaydırma miktarı: Harfin üst pozisyonu - Konteynerin üst pozisyonu - biraz boşluk (padding)
            testTextEl.scrollTop += currentSpanRect.top - textContainerRect.top - 10;
        }
    }
}


/**
 * Zamanlayıcıyı başlatır.
 */
function startTimer() {
    if (testActive) return;
    testActive = true;
    textInputEl.classList.add('input-active');

    timerInterval = setInterval(() => {
        timer--;
        timerEl.textContent = timer;
        updateStats();

        if (timer <= 0) {
            finishTest();
        }
    }, 1000);
}

// =========================================================================
// EVENT HANDLER
// =========================================================================

textInputEl.addEventListener('input', (event) => {
    if (!testActive) {
        startTimer();
    }

    const typedChar = event.data; // Yeni girilen tek karakter
    
    if (currentInputIndex >= textToType.length) {
        finishTest(); // Metin bittiğinde testi bitir
        return;
    }
    
    const expectedChar = currentTestText[currentInputIndex];
    
    // Karakter kontrolü
    if (typedChar === expectedChar) {
        correctTypedCharacters++;
    } else {
        errors++;
        // Hatalı girilen boşluk karakteri durumunda, boşluğu kabul et ve ilerle
        // Ancak bu input olayı her tuşa basışta değil, değer değiştiğinde tetiklenir.
        // Gelişmiş bir tuşlama testinde, boşluk hatası genellikle 'keydown' ile yönetilir.
        // Basit tutmak için, herhangi bir yanlış girişte ilerleyip hata sayıyoruz.
    }
    
    totalTypedCharacters++;
    currentInputIndex++;
    
    // Input kutusunu temizle ve sadece son karakteri kontrol etme mantığını basitleştir.
    // Geleneksel tuşlama testleri, tam metni input'a yazar ve her tuşa basışta kontrol eder.
    // Bu basit modelde, her girişten sonra sadece 1 karakter ilerlemiş oluyoruz.
    // Input'u temizlemek, sürekli olarak sadece sıradaki harfe odaklanılmasını sağlar.
    textInputEl.value = '';
    
    renderTestText();
    updateStats();

    // Metin bitti mi kontrolü
    if (currentInputIndex >= textToType.length) {
        finishTest();
    }
});

textInputEl.addEventListener('focus', () => {
    if (!testActive) {
        textInputEl.classList.add('input-active');
    }
});

textInputEl.addEventListener('blur', () => {
    if (!testActive) {
        textInputEl.classList.remove('input-active');
    }
});

// İlk yükleme
document.addEventListener('DOMContentLoaded', () => {
    window.setCategory('sentences'); // Varsayılan kategoriyi ayarla
});

// =========================================================================
// LLM (GEMINI) ENTEGRASYONU FONKSİYONLARI
// =========================================================================

/**
 * API çağrısı sırasında hata oluşursa üstel geri çekilme (exponential backoff) uygular.
 * @param {Function} fn Tekrar denenecek asenkron fonksiyon
 * @param {number} maxRetries Maksimum tekrar deneme sayısı
 * @returns {Promise<any>} Fonksiyonun sonucunu döndürür
 */
async function withExponentialBackoff(fn, maxRetries = 5) {
    for (let i = 0; i < maxRetries; i++) {
        try {
            return await fn();
        } catch (error) {
            if (i === maxRetries - 1) {
                throw error;
            }
            const delay = Math.pow(2, i) * 1000 + Math.random() * 1000;
            await new Promise(resolve => setTimeout(resolve, delay));
        }
    }
}

/**
 * Tanım/Bağlam Modalını açar ve ilk uygun kelime için tanım çeker.
 */
window.openDefinitionModal = () => {
    definitionModalEl.classList.remove('hidden');
    
    // UI'ı Temizle
    definitionTextEl.textContent = '';
    definitionSourcesEl.textContent = '';
    definitionImageEl.classList.add('hidden');
    definitionImageEl.src = '';
    imageErrorEl.style.display = 'none';
    imagePlaceholderEl.style.display = 'flex';
    document.getElementById('generate-image-button').disabled = false;
    
    const words = currentTestText.split(/\s+/).filter(w => w.length > 0 && w.length > 3);
    
    let targetWord = '';
    let promptBase = '';
    let context = '';

    if (words.length > 0) {
        // En uzun ilk kelimeyi hedef alıyoruz (daha çok tanımı olması için)
        targetWord = words.sort((a, b) => b.length - a.length)[0].replace(/[^a-zA-ZçÇğĞıİöÖşŞüÜ\s]/g, '');
        currentTargetWord = targetWord;
        
        switch(currentCategory) {
            case 'medical':
                context = 'tıbbi terimin';
                break;
            case 'geography':
                context = 'coğrafya adının';
                break;
            case 'ai':
                context = 'yapay zeka teriminin';
                break;
            case 'football':
                context = 'futbol teriminin/kavramının';
                break;
            default:
                context = 'kelimenin';
                break;
        }
        
        promptBase = `Bu ${context} ("${targetWord}") Türkçe kısa tanımını ve bağlamını bir paragrafta açıkla. Tanım ve bağlam dışında hiçbir ek metin (başlık, giriş, sonuç vb.) kullanma.`;
        definitionContextEl.textContent = `Açıklanan Kelime: "${targetWord}"`;
        fetchDefinition(promptBase);
    } else {
        definitionTextEl.textContent = 'Tanım için geçerli bir metin bulunamadı. Lütfen önce bir test başlatın.';
        currentTargetWord = '';
        definitionContextEl.textContent = `Açıklanan Kelime: Yok`;
        document.getElementById('generate-image-button').disabled = true;
        return;
    }
}

/**
 * Görsel üretimini tetikler.
 */
window.triggerImageGeneration = () => {
     if (currentTargetWord) {
        document.getElementById('generate-image-button').disabled = true;
        // Görselleştirme için iyileştirilmiş bir prompt oluştur
        let imagePrompt = `Yüksek çözünürlüklü, fotogerçekçi görsel: ${currentTargetWord} kelimesinin kavramsal veya fiziksel temsili. Karmaşık arkaplan olmadan sade bir görsel olsun.`;
        
        // Bazı kategoriler için ipucu ekleyelim
        if (currentCategory === 'medical') {
            imagePrompt = `Yüksek kaliteli tıbbi illüstrasyon stilinde, ${currentTargetWord} kavramını temsil eden görsel.`;
        } else if (currentCategory === 'geography') {
            imagePrompt = `Türkiye'den ${currentTargetWord} şehrini veya coğrafi özelliğini temsil eden nefes kesen manzara fotoğrafı.`;
        } else if (currentCategory === 'football') {
            imagePrompt = `Minimalist ve dinamik çizim stilinde, bir futbol sahasında ${currentTargetWord} teriminin aksiyon temsili.`;
        }
         
        fetchImageForDefinition(imagePrompt);
    } else {
        imageErrorEl.textContent = 'Görselleştirilecek kelime bulunamadı.';
        imageErrorEl.style.display = 'block';
    }
}

/**
 * Gemini API'yi kullanarak tanımlayıcı bir metin çeker (Google Search destekli).
 * @param {string} userQuery Gemini'ye gönderilecek sorgu
 */
async function fetchDefinition(userQuery) {
    definitionLoaderEl.style.display = 'block';
    definitionTextEl.textContent = 'Tanım yükleniyor...';
    definitionSourcesEl.textContent = '';

    try {
        const fetchFn = async () => {
            const response = await fetch(GEMINI_TEXT_API_URL + apiKey, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    contents: [{ role: 'user', parts: [{ text: userQuery }] }],
                    config: {
                        tools: [{ googleSearch: {} }], // Google Search'ü etkinleştir
                        systemInstruction: "Sen, yazım testindeki kelimeler için kısa, doğru ve Türkçe tanımlar sağlayan bir asistansın. Tanım ve bağlam dışında hiçbir ek metin, başlık veya giriş cümlesi kullanma. Yanıtını en fazla 3 cümle ile sınırla."
                    }
                })
            });

            if (!response.ok) {
                const errorBody = await response.json();
                throw new Error(`API Hatası: ${response.status} - ${errorBody.error.message}`);
            }

            return await response.json();
        };

        const data = await withExponentialBackoff(fetchFn);

        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Tanım bulunamadı.';
        const searchChunks = data.candidates?.[0]?.metadata?.safetyRatings?.find(r => r.category === 'HARM_CATEGORY_HARASSMENT')?._searchChunks || [];
        
        definitionTextEl.textContent = text.trim();
        
        // Kaynak gösterimi
        if (searchChunks.length > 0) {
            definitionSourcesEl.textContent = 'Kaynaklar: ' + searchChunks.map(c => new URL(c.source.uri).hostname).join(', ');
        } else {
            definitionSourcesEl.textContent = 'Kaynak bilgisi yok.';
        }

    } catch (error) {
        console.error("Tanım Çekme Hatası:", error);
        definitionTextEl.textContent = `Tanım yüklenirken bir hata oluştu: ${error.message}`;
        definitionSourcesEl.textContent = 'API çağrısı başarısız.';
    } finally {
        definitionLoaderEl.style.display = 'none';
    }
}

/**
 * Imagen API'yi kullanarak görselleri çeker ve modalda gösterir.
 * @param {string} prompt Görsel üretimi için prompt
 */
async function fetchImageForDefinition(prompt) {
    definitionImageEl.classList.add('hidden');
    imagePlaceholderEl.style.display = 'none';
    imageErrorEl.style.display = 'none';
    imageLoaderEl.style.display = 'block';

    try {
        const fetchFn = async () => {
            const response = await fetch(IMAGEN_API_URL + apiKey, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    config: {
                         // Gerekli yapılandırmayı (prompt, adet, çözünürlük vb.) buraya ekleyin
                         prompt: prompt,
                         numberOfImages: 1,
                         outputMimeType: "image/jpeg",
                         aspectRatio: "1:1"
                    }
                })
            });

            if (!response.ok) {
                const errorBody = await response.json();
                throw new Error(`API Hatası: ${response.status} - ${errorBody.error.message}`);
            }

            return await response.json();
        };
        
        // API yanıtı formatı değişebilir, örnek bir yapıya göre uyarlama gerekiyor.
        // Standart Imagen API yanıt yapısını varsayarak:
        const data = await withExponentialBackoff(fetchFn);
        
        const base64Image = data.generatedImages?.[0]?.image?.imageBytes;

        if (base64Image) {
            definitionImageEl.src = 'data:image/jpeg;base64,' + base64Image;
            definitionImageEl.classList.remove('hidden');
            imagePlaceholderEl.style.display = 'none';
        } else {
            throw new Error('Görsel yanıtı geçerli değil.');
        }

    } catch (error) {
        console.error("Görsel Çekme Hatası:", error);
        imageErrorEl.textContent = `Görsel yüklenirken bir hata oluştu: ${error.message}`;
        imageErrorEl.style.display = 'block';
        imagePlaceholderEl.style.display = 'flex';
        definitionImageEl.classList.add('hidden');
    } finally {
        imageLoaderEl.style.display = 'none';
        document.getElementById('generate-image-button').disabled = false;
    }
}

/**
 * Özel Metin Oluşturma modalını açar.
 */
window.openGeneratorModal = () => {
    generatorModalEl.classList.remove('hidden');
    generatedOutputEl.style.display = 'none';
    generatedTextContentEl.textContent = '';
    loadGeneratedButtonEl.disabled = true;
};

/**
 * Kullanıcıdan alınan prompt ile özel metin çeker.
 */
window.fetchCustomText = async () => {
    const prompt = generatorPromptEl.value.trim();
    if (!prompt) {
        alert('Lütfen bir konu veya talimat girin.');
        return;
    }

    generatedOutputEl.style.display = 'block';
    generatorLoaderEl.style.display = 'block';
    generatedTextContentEl.textContent = 'Metin oluşturuluyor...';
    loadGeneratedButtonEl.disabled = true;

    const fullPrompt = `Lütfen aşağıdaki talimata uygun bir metin oluştur. Metin sadece yazım testi için uygun, temiz, noktalama işaretleri düzgün, tek bir paragraf veya boşlukla ayrılmış kelimeler listesi şeklinde olmalıdır. Metin dışında hiçbir başlık, giriş, not veya açıklama ekleme: "${prompt}"`;

    try {
        const fetchFn = async () => {
            const response = await fetch(GEMINI_TEXT_API_URL + apiKey, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ role: 'user', parts: [{ text: fullPrompt }] }],
                    config: {
                        systemInstruction: "Sen, kullanıcının talebine uygun olarak yazım testi için temiz, tek paragraf halinde Türkçe metinler veya kelime listeleri üreten bir asistansın. Yanıtın sadece istenen metin veya liste olmalıdır."
                    }
                })
            });

            if (!response.ok) {
                const errorBody = await response.json();
                throw new Error(`API Hatası: ${response.status} - ${errorBody.error.message}`);
            }
            return await response.json();
        };

        const data = await withExponentialBackoff(fetchFn);
        const text = data.candidates?.[0]?.content?.parts?.[0]?.text || 'Metin oluşturulamadı.';
        
        generatedTextCache = text.trim();
        generatedTextContentEl.textContent = generatedTextCache;
        loadGeneratedButtonEl.disabled = false;

    } catch (error) {
        console.error("Özel Metin Çekme Hatası:", error);
        generatedTextContentEl.textContent = `Metin oluşturulurken bir hata oluştu: ${error.message}`;
    } finally {
        generatorLoaderEl.style.display = 'none';
    }
};

/**
 * Özel oluşturulmuş metni test metni olarak yükler ve testi başlatır.
 */
window.loadGeneratedText = () => {
    if (generatedTextCache) {
        // 'generated' kategorisine geçiş yap
        window.setCategory('generated');
        // Kategori butonlarını güncelle
        document.querySelectorAll('.category-btn').forEach(btn => btn.classList.remove('active'));
        document.getElementById('cat-generated').classList.add('active');
        // Modalı kapat
        generatorModalEl.classList.add('hidden');
        // Testi başlat (setCategory zaten restartTest'i çağırıyor, bu yüzden ek bir şey yapmaya gerek yok)
    }
};