import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  Clock,
  ChevronLeft,
  ChevronRight,
  Flag,
  CheckCircle,
} from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

/* ================= QUESTION TYPE ================= */
type Question = {
  id: number;
  question: string;
  options: string[];
  answer: string;
  subject?: string;
  topic?: string;
  difficulty?: string;
};

export function MockTest() {
  const { user } = useAuth();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Set<number>>(new Set());
  const [timeLeft, setTimeLeft] = useState(3600);
  const [started, setStarted] = useState(false);

  /* ================= FETCH QUESTIONS FROM FLASK ================= */
  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

   fetch("http://localhost:5000/questions")
      .then((res) => res.json())
      .then((data) => {
        setQuestions(data.questions);
      })
      .catch(() => {
        toast.error("Failed to load questions");
      });
  }, [user, navigate]);

  /* ================= TIMER ================= */
  useEffect(() => {
    if (!started || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [started, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleAnswer = (qIndex: number, ansIndex: number) => {
    setAnswers({ ...answers, [qIndex]: ansIndex });
  };

  const toggleFlag = (index: number) => {
    const newFlagged = new Set(flagged);
    newFlagged.has(index)
      ? newFlagged.delete(index)
      : newFlagged.add(index);
    setFlagged(newFlagged);
  };

  /* ================= SUBMIT ================= */
  const handleSubmit = () => {
    let correct = 0;

    questions.forEach((q, index) => {
      if (q.options[answers[index]] === q.answer) {
        correct++;
      }
    });

    const score = Math.round((correct / questions.length) * 100);

    toast.success(`Test Submitted! Score: ${score}%`);
    navigate("/dashboard");
  };

  /* ================= START SCREEN ================= */
  if (!started) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white p-8 rounded-xl shadow-lg">
          <h2 className="text-2xl font-bold mb-4">
            Mock Test Instructions
          </h2>

          <p>Total Questions: {questions.length}</p>
          <p>Time Limit: {formatTime(timeLeft)}</p>

          <button
            onClick={() => setStarted(true)}
            className="mt-6 px-6 py-3 bg-purple-600 text-white rounded-lg"
          >
            Start Test
          </button>
        </div>
      </div>
    );
  }

  if (questions.length === 0)
    return <p className="text-center mt-10">Loading Questions...</p>;

  const question = questions[currentQuestion];

  /* ================= MAIN TEST UI ================= */
  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex justify-between mb-6">
        <h1 className="font-bold text-xl">
          Question {currentQuestion + 1} / {questions.length}
        </h1>

        <div className="flex items-center gap-2">
          <Clock />
          {formatTime(timeLeft)}
        </div>
      </div>

      {/* Question */}
      <h2 className="text-lg font-semibold mb-4">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3">
        {question.options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleAnswer(currentQuestion, i)}
            className={`block w-full text-left p-4 border rounded-lg ${
              answers[currentQuestion] === i
                ? "bg-purple-100 border-purple-600"
                : ""
            }`}
          >
            {opt}
          </button>
        ))}
      </div>

      {/* Navigation */}
      <div className="flex justify-between mt-8">
        <button
          onClick={() =>
            setCurrentQuestion((p) => Math.max(0, p - 1))
          }
          disabled={currentQuestion === 0}
        >
          <ChevronLeft />
        </button>

        <button onClick={handleSubmit}>
          Submit Test
        </button>

        <button
          onClick={() =>
            setCurrentQuestion((p) =>
              Math.min(questions.length - 1, p + 1)
            )
          }
          disabled={currentQuestion === questions.length - 1}
        >
          <ChevronRight />
        </button>
      </div>
    </div>
  );
}