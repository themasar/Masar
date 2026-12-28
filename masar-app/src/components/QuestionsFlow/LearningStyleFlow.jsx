import { useState } from "react";
import { useNavigate } from "react-router-dom";
import QuestionHeader from "./QuestionHeader";
import QuestionCard from "./QuestionCard";
import LoadingSequence from "./LoadingSequence";
import questions from "../../data/LearningQuestions.json";

const API_URL = import.meta.env.VITE_LEARNING_API_URL;

const LearningStyleFlow = () => {
    const navigate = useNavigate();
    const [index, setIndex] = useState(0);
    const [answers, setAnswers] = useState({});
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [result, setResult] = useState(null);

    const q = questions[index];
    const key = `q${index + 1}`;
    const isLast = index === questions.length - 1;

    const submit = async () => {
        setLoading(true);
        setError("");
        try {
            const res = await fetch(API_URL, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ answers }),
            });
            if (!res.ok) throw new Error(`API error: ${res.status}`);
            setResult(await res.json());
        } catch (err) {
            console.error(err);
            setError("تعذر تحليل الإجابات، حاول مرة أخرى");
        } finally {
            setLoading(false);
        }
    };

    const prev = () => (index === 0 ? navigate("/") : setIndex(index - 1));
    const next = () => (isLast ? submit() : setIndex(index + 1));

    if (loading) return <LoadingSequence />;

    return (
        <section dir="rtl" className="min-h-[100dvh] bg-[#061224] flex flex-col justify-center px-4 py-6 text-white">
            <div className="w-full max-w-[650px] mx-auto">
                {result ? (
                    <div className="rounded-3xl bg-[#15243D] border border-[#1E293B] p-8 text-center">
                        <p className="text-[#94A3B8]">أسلوب تعلمك الأساسي</p>
                        <h1 dir="ltr" className="text-3xl font-bold text-[#3B82F6] mt-2">{result.primary_style}</h1>
                        <p dir="ltr" className="mt-1 text-[#94A3B8]">+ {result.secondary_style}</p>
                        <p dir="ltr" className="mt-6 leading-relaxed text-left">{result.description}</p>
                        <div dir="ltr" className="flex flex-wrap justify-center gap-2 mt-6">
                            {result.preferences.preferred_formats.map((f) => (
                                <span key={f} className="rounded-full bg-[#1E293B] px-4 py-1 text-sm">
                                    {f.replaceAll("_", " ")}
                                </span>
                            ))}
                        </div>
                        <button onClick={() => navigate("/roadmap")} className="mt-8 bg-[#3B82F6] px-8 py-3 rounded-xl font-bold">
                            عرض خريطة الطريق
                        </button>
                    </div>
                ) : (
                    <>
                        <QuestionHeader
                            currentStep={index + 1}
                            totalSteps={questions.length}
                            onBack={prev}
                            titleOverride="اكتشاف أسلوب التعلم"
                            subtitleOverride="يساعدنا نعرف بتتعلم أحسن إزاي"
                            stepLabel="أسلوب التعلم"
                        />
                        {error && <p className="text-red-400 text-center mb-3">{error}</p>}
                        <QuestionCard
                            question={q.text}
                            options={q.options}
                            selectedOption={answers[key]?.toUpperCase()}
                            onSelectOption={(val) => setAnswers({ ...answers, [key]: val.toLowerCase() })}
                            onNext={next}
                            onPrev={prev}
                            isLastQuestion={isLast}
                        />
                    </>
                )}
            </div>
        </section>
    );
};

export default LearningStyleFlow;