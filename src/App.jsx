import React, { useState, useMemo } from 'react';
import { Heart, MessageCircle, Clock, Gift, HardHat, User, Trash2, RotateCcw, ChevronRight, BarChart3 } from 'lucide-react';

const LANG_MAP = {
  WORDS: "인정의 말",
  TIME: "함께하는 시간",
  GIFTS: "선물",
  SERVICE: "봉사/도움 행동",
  TOUCH: "스킨십"
};

const MEANINGS = {
  [LANG_MAP.WORDS]: "이 유형은 말로 표현되는 사랑에 큰 의미를 둡니다. 칭찬, 격려, 감사 표현이 관계 만족도를 크게 높입니다.",
  [LANG_MAP.TIME]: "함께 보내는 집중된 시간이 핵심입니다. 방해 없는 대화와 공동 활동이 사랑을 느끼게 합니다.",
  [LANG_MAP.GIFTS]: "선물의 크기보다 '기억하고 준비한 마음'이 중요합니다. 상징적인 물건이 사랑의 증거가 됩니다.",
  [LANG_MAP.SERVICE]: "행동으로 돕는 것이 사랑입니다. 일을 대신 해주거나 부담을 덜어주는 행동이 깊은 애정을 의미합니다.",
  [LANG_MAP.TOUCH]: "신체적 접촉이 정서적 안정으로 연결됩니다. 포옹, 손잡기 같은 접촉이 관계 친밀도를 높입니다."
};

const ICONS = {
  [LANG_MAP.WORDS]: <MessageCircle className="w-5 h-5" />,
  [LANG_MAP.TIME]: <Clock className="w-5 h-5" />,
  [LANG_MAP.GIFTS]: <Gift className="w-5 h-5" />,
  [LANG_MAP.SERVICE]: <HardHat className="w-5 h-5" />,
  [LANG_MAP.TOUCH]: <User className="w-5 h-5" />
};

const QUESTIONS = [
  { text: "1) 어떤 것이 더 사랑받는 느낌이 드나요?", A: "'고마워', '사랑해' 같은 말을 들으면 힘이 난다.", B: "바빠도 나를 위해 시간을 내주는 것이 감동이다.", map: { A: LANG_MAP.WORDS, B: LANG_MAP.TIME } },
  { text: "2) 무엇이 더 중요하게 느껴지나요?", A: "예상치 못한 작은 선물이 오래 기분 좋게 한다.", B: "힘들 때 조용히 곁에 있어주는 것이 더 중요하다.", map: { A: LANG_MAP.GIFTS, B: LANG_MAP.TIME } },
  { text: "3) 어떤 것이 더 의미 있나요?", A: "칭찬 문자나 말 한마디가 하루를 바꾼다.", B: "함께 걷거나 식사하는 시간이 더 의미 있다.", map: { A: LANG_MAP.WORDS, B: LANG_MAP.TIME } },
  { text: "4) 어떤 것이 더 사랑처럼 느껴지나요?", A: "포옹이나 손잡기 같은 스킨십이 중요하다.", B: "실질적인 일을 도와주는 행동이 사랑처럼 느껴진다.", map: { A: LANG_MAP.TOUCH, B: LANG_MAP.SERVICE } },
  { text: "5) 무엇이 더 크게 와닿나요?", A: "'네가 자랑스러워'라는 말이 오래 남는다.", B: "힘들 때 내 일을 도와주는 것이 깊이 감사하게 느껴진다.", map: { A: LANG_MAP.WORDS, B: LANG_MAP.SERVICE } },
  { text: "6) 특별한 날에는 무엇이 더 좋나요?", A: "선물을 준비해주는 것이 가장 감동이다.", B: "하루를 함께 보내기 위해 시간을 비워주는 것이 최고다.", map: { A: LANG_MAP.GIFTS, B: LANG_MAP.TIME } },
  { text: "7) 대화 중 무엇이 더 중요한가요?", A: "휴대폰을 치우고 나에게 집중해준다.", B: "따뜻한 포옹이 더 큰 위로가 된다.", map: { A: LANG_MAP.TIME, B: LANG_MAP.TOUCH } },
  { text: "8) 어떤 행동이 더 사랑처럼 느껴지나요?", A: "무언가를 대신 처리해주거나 고쳐준다.", B: "편지나 메시지로 마음을 표현해준다.", map: { A: LANG_MAP.SERVICE, B: LANG_MAP.WORDS } },
  { text: "9) 무엇이 더 가치 있나요?", A: "데이트나 여행 같은 함께한 경험.", B: "그 순간을 기억하게 해주는 작은 기념품.", map: { A: LANG_MAP.TIME, B: LANG_MAP.GIFTS } },
  { text: "10) 무엇을 더 선호하나요?", A: "'너 때문에 행복해'라는 말을 자주 듣고 싶다.", B: "말보다 행동이 더 중요하다.", map: { A: LANG_MAP.WORDS, B: LANG_MAP.SERVICE } }
];

export default function App() {
  const [answers, setAnswers] = useState(Array(QUESTIONS.length).fill(null));
  const [isFinished, setIsFinished] = useState(false);
  const [savedPeople, setSavedPeople] = useState([]);
  const [userName, setUserName] = useState("");

  // Calculate Scores
  const results = useMemo(() => {
    const scores = Object.values(LANG_MAP).reduce((acc, curr) => ({ ...acc, [curr]: 0 }), {});
    answers.forEach((ans, idx) => {
      if (ans) scores[QUESTIONS[idx].map[ans]]++;
    });
    const maxScore = Math.max(...Object.values(scores));
    const topTypes = Object.entries(scores).filter(([_, s]) => s === maxScore).map(([k]) => k);
    return { scores, maxScore, topTypes };
  }, [answers]);

  const progress = (answers.filter(a => a !== null).length / QUESTIONS.length) * 100;

  const handleAnswer = (index, value) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSaveResult = () => {
    if (!userName.trim()) return;
    const newPerson = {
      id: Date.now(),
      name: userName,
      topTypes: results.topTypes,
      scores: results.scores
    };
    setSavedPeople([newPerson, ...savedPeople]);
    setUserName("");
    resetTest();
  };

  const resetTest = () => {
    setAnswers(Array(QUESTIONS.length).fill(null));
    setIsFinished(false);
  };

  const deleteSaved = (id) => {
    setSavedPeople(savedPeople.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-50 py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">

        {/* Header */}
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-pink-100 rounded-full mb-4">
            <Heart className="w-8 h-8 text-pink-500 fill-pink-500" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">5가지 사랑의 언어 테스트</h1>
          <p className="mt-2 text-slate-600">나와 소중한 사람의 사랑의 언어를 확인해보세요.</p>
        </header>

        {!isFinished ? (
          <div className="space-y-6">
            {/* Progress Bar */}
            <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-slate-500">테스트 진행도</span>
                <span className="text-sm font-bold text-pink-600">{Math.round(progress)}%</span>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2.5">
                <div
                  className="bg-pink-500 h-2.5 rounded-full transition-all duration-300"
                  style={{ width: `${progress}%` }}
                ></div>
              </div>
            </div>

            {/* Questions List */}
            <div className="space-y-4">
              {QUESTIONS.map((q, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 transition-colors">
                  <h3 className="text-lg font-semibold text-slate-800 mb-4">{q.text}</h3>
                  <div className="grid gap-3">
                    <button
                      onClick={() => handleAnswer(idx, 'A')}
                      className={`flex items-start text-left p-4 rounded-xl border-2 transition-all duration-200 ${answers[idx] === 'A'
                          ? 'border-pink-500 bg-pink-50 text-pink-900 shadow-sm'
                          : 'border-slate-100 bg-slate-50 text-slate-700 hover:border-pink-400 hover:bg-white hover:shadow-md'
                        }`}
                    >
                      <span className={`font-bold mr-3 ${answers[idx] === 'A' ? 'text-pink-600' : 'text-slate-400'}`}>A.</span>
                      <span>{q.A}</span>
                    </button>
                    <button
                      onClick={() => handleAnswer(idx, 'B')}
                      className={`flex items-start text-left p-4 rounded-xl border-2 transition-all duration-200 ${answers[idx] === 'B'
                          ? 'border-pink-500 bg-pink-50 text-pink-900 shadow-sm'
                          : 'border-slate-100 bg-slate-50 text-slate-700 hover:border-pink-400 hover:bg-white hover:shadow-md'
                        }`}
                    >
                      <span className={`font-bold mr-3 ${answers[idx] === 'B' ? 'text-pink-600' : 'text-slate-400'}`}>B.</span>
                      <span>{q.B}</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Submit */}
            <div className="pt-4 pb-12">
              <button
                disabled={answers.includes(null)}
                onClick={() => setIsFinished(true)}
                className={`w-full py-4 rounded-2xl font-bold text-lg shadow-lg transition-all flex items-center justify-center gap-2 ${answers.includes(null)
                    ? 'bg-slate-300 text-slate-500 cursor-not-allowed'
                    : 'bg-pink-500 text-white hover:bg-pink-600 active:scale-95'
                  }`}
              >
                결과 확인하기 <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            {/* Result Card */}
            <div className="bg-white p-8 rounded-3xl shadow-xl border border-pink-100">
              <h2 className="text-2xl font-bold text-center text-slate-900 mb-6 flex items-center justify-center gap-2">
                <BarChart3 className="text-pink-500" /> 당신의 테스트 결과
              </h2>

              <div className="flex flex-wrap justify-center gap-2 mb-8">
                {results.topTypes.map(type => (
                  <span key={type} className="px-4 py-2 bg-pink-500 text-white rounded-full font-bold shadow-md flex items-center gap-2">
                    {ICONS[type]} {type}
                  </span>
                ))}
              </div>

              {/* Score Chart */}
              <div className="space-y-4 mb-8">
                {Object.entries(results.scores).sort((a, b) => b[1] - a[1]).map(([type, score]) => (
                  <div key={type}>
                    <div className="flex justify-between text-sm font-medium mb-1 px-1">
                      <span className="flex items-center gap-2 text-slate-700">{ICONS[type]} {type}</span>
                      <span className="text-slate-900 font-bold">{score}점</span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full transition-all duration-1000 ${results.topTypes.includes(type) ? 'bg-pink-500' : 'bg-slate-300'
                          }`}
                        style={{ width: `${(score / 10) * 100}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Explanations */}
              <div className="space-y-4 border-t pt-6 border-slate-100">
                {results.topTypes.map(type => (
                  <div key={type} className="bg-slate-50 p-4 rounded-2xl">
                    <h4 className="font-bold text-pink-700 mb-1 flex items-center gap-2">
                      {ICONS[type]} {type}란?
                    </h4>
                    <p className="text-slate-600 text-sm leading-relaxed">{MEANINGS[type]}</p>
                  </div>
                ))}
              </div>

              {/* Save Option */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                <label className="block text-sm font-medium text-slate-700 mb-2">이름을 입력하여 결과를 저장하세요</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="예: 홍길동"
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-pink-500"
                  />
                  <button
                    onClick={handleSaveResult}
                    className="bg-slate-900 text-white px-6 py-3 rounded-xl font-bold hover:bg-slate-800 transition-colors"
                  >
                    저장
                  </button>
                </div>
              </div>

              <button
                onClick={resetTest}
                className="w-full mt-6 py-3 border-2 border-slate-200 text-slate-500 rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-slate-50"
              >
                <RotateCcw className="w-4 h-4" /> 다시 테스트하기
              </button>
            </div>
          </div>
        )}

        {/* Saved List */}
        {savedPeople.length > 0 && (
          <div className="mt-12 mb-12">
            <h3 className="text-xl font-bold text-slate-800 mb-4 px-2">저장된 결과 목록</h3>
            <div className="grid gap-4">
              {savedPeople.map(person => (
                <div key={person.id} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex items-center justify-between group hover:shadow-md transition-shadow">
                  <div>
                    <div className="text-sm text-slate-400 font-medium">NAME</div>
                    <div className="text-lg font-bold text-slate-900">{person.name}</div>
                    <div className="flex gap-1 mt-1">
                      {person.topTypes.map(t => (
                        <span key={t} className="text-xs bg-pink-50 text-pink-600 px-2 py-0.5 rounded-full font-bold">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <button
                    onClick={() => deleteSaved(person.id)}
                    className="p-2 text-slate-300 hover:text-red-500 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
