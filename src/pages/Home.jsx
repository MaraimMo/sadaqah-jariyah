
import { useRef, useState } from "react";

function Home() {
  const [isOpen, setIsOpen] = useState(false);
  const [showContent, setShowContent] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioError, setAudioError] = useState(false);

  const audioRef = useRef(null);

  // Open Intro Screen
  const openDoor = () => {
    setIsOpen(true);

    setTimeout(() => {
      setShowContent(true);
    }, 1800);

    if (audioRef.current) {
      audioRef.current.play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch((error) => {
          console.log("Audio Error:", error);
          setAudioError(true);
        });
    }
  };

  // Play and Pause Audio
  const toggleAudio = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play()
        .then(() => {
          setAudioError(false);
        })
        .catch((error) => {
          console.log("Audio Error:", error);
          setAudioError(true);
        });
    }
  };

  // Mute Audio
  const toggleMute = () => {
    if (!audioRef.current) return;

    audioRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="website">

      {/* Quran Audio */}

      <audio
        ref={audioRef}
        src="/audio/albaqarah.mp3"
        preload="auto"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={(e) => {
          console.log("Audio Error:", e.currentTarget.error);
          console.log("Audio Source:", e.currentTarget.currentSrc);
          setAudioError(true);
          setIsPlaying(false);
        }}
      />

      {/* Intro Screen */}

      {!showContent && (

        <section className={`intro ${isOpen ? "opened" : ""}`}>

          <div className="intro-left">

            <div className="intro-content">

              <h2>لا حول ولا قوة إلا بالله</h2>

              <p>
                اللهم اكفنا شر فجائع الأقدار ومر القضاء،
                اللهم أجرنا من موت الفجأة في ساعة الغفلة،
                ولا تأخذنا من الدنيا إلا وأنت راضٍ عنا يا الله.
              </p>

              <p>
                اللهم اغفر للموتى وارحمهم
                واربط على قلوب أهليهم بالصبر يا رب.
              </p>

              <h3>إنا لله وإنا إليه راجعون</h3>

            </div>

          </div>

          <div className="intro-right">

            <div className="intro-content">

              <h2>صدقة جارية</h2>

              <h1>
                على أرواح شهداء حادث الوراق
              </h1>

              <p className="click-text">
                اضغط للمتابعة
              </p>

              <button onClick={openDoor}>
                فتح
              </button>

            </div>

          </div>

        </section>

      )}

      {/* Main Content */}

      {showContent && (

        <main className="content">

          {/* Header */}

          <header className="header">

            <p>بسم الله الرحمن الرحيم</p>

            <h1>أثر طيب لا ينقطع</h1>

            <span>
              صدقة جارية على أرواح شهداء حادث الوراق
            </span>

          </header>

          {/* Quran Section */}

          <section className="quran-section">

            <h2>آيات من القرآن الكريم</h2>

            <div className="ayah">

              <p>
                ﴿ يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا
                بِالصَّبْرِ وَالصَّلَاةِ إِنَّ اللَّهَ مَعَ
                الصَّابِرِينَ ۝ وَلَا تَقُولُوا لِمَنْ يُقْتَلُ
                فِي سَبِيلِ اللَّهِ أَمْوَاتٌ بَلْ أَحْيَاءٌ
                وَلَكِنْ لَا تَشْعُرُونَ ۝ وَلَنَبْلُوَنَّكُمْ
                بِشَيْءٍ مِنَ الْخَوْفِ وَالْجُوعِ وَنَقْصٍ
                مِنَ الْأَمْوَالِ وَالْأَنْفُسِ وَالثَّمَرَاتِ
                وَبَشِّرِ الصَّابِرِينَ ۝ الَّذِينَ إِذَا
                أَصَابَتْهُمْ مُصِيبَةٌ قَالُوا إِنَّا لِلَّهِ
                وَإِنَّا إِلَيْهِ رَاجِعُونَ ۝ أُولَئِكَ عَلَيْهِمْ
                صَلَوَاتٌ مِنْ رَبِّهِمْ وَرَحْمَةٌ وَأُولَئِكَ
                هُمُ الْمُهْتَدُونَ ﴾
              </p>

              <span>سورة البقرة: 153-157</span>

            </div>

            <div className="ayah">

              <p>
                ﴿ قُلْ يَا عِبَادِ الَّذِينَ آمَنُوا اتَّقُوا
                رَبَّكُمْ ۚ لِلَّذِينَ أَحْسَنُوا فِي هَذِهِ
                الدُّنْيَا حَسَنَةٌ ۗ وَأَرْضُ اللَّهِ وَاسِعَةٌ
                ۗ إِنَّمَا يُوَفَّى الصَّابِرُونَ أَجْرَهُم
                بِغَيْرِ حِسَابٍ ﴾
              </p>

              <span>سورة الزمر: 10</span>

            </div>

            <div className="ayah">

              <p>
                ﴿ مَا أَصَابَ مِنْ مُصِيبَةٍ إِلَّا بِإِذْنِ
                اللَّهِ ۗ وَمَنْ يُؤْمِنْ بِاللَّهِ يَهْدِ
                قَلْبَهُ ۚ وَاللَّهُ بِكُلِّ شَيْءٍ عَلِيمٌ ﴾
              </p>

              <span>سورة التغابن: 11</span>

            </div>

            <div className="ayah">

              <p>
                ﴿ مَا أَصَابَ مِنْ مُصِيبَةٍ فِي الْأَرْضِ
                وَلَا فِي أَنْفُسِكُمْ إِلَّا فِي كِتَابٍ مِنْ
                قَبْلِ أَنْ نَبْرَأَهَا ۚ إِنَّ ذَلِكَ عَلَى
                اللَّهِ يَسِيرٌ ۝ لِكَيْلَا تَأْسَوْا عَلَىٰ
                مَا فَاتَكُمْ وَلَا تَفْرَحُوا بِمَا آتَاكُمْ
                ۗ وَاللَّهُ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ ﴾
              </p>

              <span>سورة الحديد: 22-23</span>

            </div>

            <div className="ayah">

              <p>
                ﴿ وَلَا تَحْسَبَنَّ الَّذِينَ قُتِلُوا فِي
                سَبِيلِ اللَّهِ أَمْوَاتًا ۚ بَلْ أَحْيَاءٌ
                عِنْدَ رَبِّهِمْ يُرْزَقُونَ ۝ فَرِحِينَ بِمَا
                آتَاهُمُ اللَّهُ مِنْ فَضْلِهِ وَيَسْتَبْشِرُونَ
                بِالَّذِينَ لَمْ يَلْحَقُوا بِهِمْ مِنْ خَلْفِهِمْ
                أَلَّا خَوْفٌ عَلَيْهِمْ وَلَا هُمْ يَحْزَنُونَ
                ۝ يَسْتَبْشِرُونَ بِنِعْمَةٍ مِنَ اللَّهِ
                وَفَضْلٍ وَأَنَّ اللَّهَ لَا يُضِيعُ أَجْرَ
                الْمُؤْمِنِينَ ﴾
              </p>

              <span>سورة آل عمران: 169-171</span>

            </div>

          </section>

          {/* Hadith Section */}

          <section className="hadith-section">

            <h2>من أحاديث رسول الله ﷺ</h2>

            <div className="hadith-card">
              <p>
                «ما يصيب المسلم من نصب، ولا وصب، ولا هم،
                ولا حزن، ولا أذى، ولا غم، حتى الشوكة يشاكها،
                إلا كفر الله بها من خطاياه»
              </p>
            </div>

            <div className="hadith-card">
              <p>
                «عجبًا لأمر المؤمن، إن أمره كله خير، وليس
                ذاك لأحد إلا للمؤمن؛ إن أصابته سراء شكر
                فكان خيرًا له، وإن أصابته ضراء صبر
                فكان خيرًا له»
              </p>
            </div>

            <div className="hadith-card">
              <p>
                «إن عِظَم الجزاء من عِظَم البلاء، وإن الله
                إذا أحب قومًا ابتلاهم، فمن رضي فله الرضا،
                ومن سخط فله السخط»
              </p>
            </div>

            <div className="hadith-card">
              <p>
                «لا يتمنين أحدكم الموت لضر أصابه، فإن كان
                لا بد فاعلًا فليقل: اللهم أحيني ما كانت
                الحياة خيرًا لي، وتوفني إذا كانت الوفاة
                خيرًا لي»
              </p>
            </div>

          </section>

          {/* Audio Section */}

          <section className="audio-section">

            <h2>سورة البقرة</h2>

            <p>استمع إلى القرآن الكريم</p>

            <div className="audio-controls">

              <button onClick={toggleAudio}>
                {isPlaying ? "إيقاف مؤقت" : "تشغيل"}
              </button>

              <button onClick={toggleMute}>
                {isMuted ? "إلغاء الكتم" : "كتم الصوت"}
              </button>

            </div>

            {audioError && (
              <p className="audio-error">
                تعذر تشغيل سورة البقرة، تأكدي من ملف الصوت.
              </p>
            )}

          </section>

          {/* Footer */}

          <footer>

            <p>إنا لله وإنا إليه راجعون</p>

            <span>
              نسألكم الدعاء لهم بالرحمة والمغفرة
            </span>

          </footer>

        </main>

      )}

    </div>
  );
}

export default Home;
