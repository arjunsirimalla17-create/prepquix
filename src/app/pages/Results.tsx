import { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router";
import { TrendingUp, AlertCircle, CheckCircle, XCircle, Download, Brain } from "lucide-react";
import { Question } from "../data/questions";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";

interface TestResult {
  id: string;
  exam: string;
  date: string;
  questions: Question[];
  answers: Record<number, number>;
  correct: number;
  total: number;
  score: number;
  accuracy: number;
}

export function Results() {
  const { testId } = useParams();
  const navigate = useNavigate();
  const [result, setResult] = useState<TestResult | null>(null);
  const [showSolutions, setShowSolutions] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(0);

  useEffect(() => {
    const results = JSON.parse(localStorage.getItem("prepquix_results") || "[]");
    const found = results.find((r: TestResult) => r.id === testId);
    if (found) {
      setResult(found);
    } else {
      navigate("/dashboard");
    }
  }, [testId, navigate]);

  if (!result) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  // Analyze performance
  const subjectPerformance: Record<string, { correct: number; total: number }> = {};
  const topicPerformance: Record<string, { correct: number; total: number }> = {};
  const weakTopics: { topic: string; accuracy: number }[] = [];

  result.questions.forEach((q, index) => {
    const isCorrect = result.answers[index] === q.correctAnswer;
    
    // Subject-wise
    if (!subjectPerformance[q.subject]) {
      subjectPerformance[q.subject] = { correct: 0, total: 0 };
    }
    subjectPerformance[q.subject].total++;
    if (isCorrect) subjectPerformance[q.subject].correct++;

    // Topic-wise
    if (!topicPerformance[q.topic]) {
      topicPerformance[q.topic] = { correct: 0, total: 0 };
    }
    topicPerformance[q.topic].total++;
    if (isCorrect) topicPerformance[q.topic].correct++;
  });

  // Identify weak topics (accuracy < 70%)
  Object.entries(topicPerformance).forEach(([topic, perf]) => {
    const accuracy = (perf.correct / perf.total) * 100;
    if (accuracy < 70) {
      weakTopics.push({ topic, accuracy });
    }
  });
  weakTopics.sort((a, b) => a.accuracy - b.accuracy);

  const pieData = [
    { name: "Correct", value: result.correct, color: "#10b981" },
    { name: "Incorrect", value: result.total - result.correct - (result.total - Object.keys(result.answers).length), color: "#ef4444" },
    { name: "Unattempted", value: result.total - Object.keys(result.answers).length, color: "#6b7280" },
  ];

  const handleDownloadReport = () => {
    const reportData = {
      ...result,
      subjectPerformance,
      topicPerformance,
      weakTopics,
    };
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `PrepQuix_Report_${result.id}.json`;
    a.click();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold">Test Results</h1>
            <p className="text-sm text-gray-600">{result.date}</p>
          </div>
          <div className="flex gap-4">
            <button
              onClick={handleDownloadReport}
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
            >
              <Download className="w-5 h-5" />
              Download Report
            </button>
            <Link
              to="/dashboard"
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Score Overview */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 text-white rounded-xl p-6">
            <h3 className="text-sm opacity-90 mb-2">Overall Score</h3>
            <p className="text-4xl font-bold">{result.score}%</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm text-gray-600 mb-2">Correct Answers</h3>
            <p className="text-4xl font-bold text-green-600">{result.correct}/{result.total}</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm text-gray-600 mb-2">Accuracy</h3>
            <p className="text-4xl font-bold text-blue-600">{result.accuracy}%</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-sm text-gray-600 mb-2">Attempted</h3>
            <p className="text-4xl font-bold text-purple-600">
              {Object.keys(result.answers).length}/{result.total}
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 mb-8">
          {/* Performance Distribution */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Performance Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Subject Performance */}
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4">Subject-wise Performance</h3>
            <div className="space-y-4">
              {Object.entries(subjectPerformance).map(([subject, perf]) => {
                const percentage = Math.round((perf.correct / perf.total) * 100);
                return (
                  <div key={subject}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium">{subject}</span>
                      <span className="text-sm text-gray-600">
                        {perf.correct}/{perf.total} ({percentage}%)
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-purple-600 to-pink-600 h-2 rounded-full transition-all"
                        style={{ width: `${percentage}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Weak Topics Alert */}
        {weakTopics.length > 0 && (
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border-2 border-red-200 rounded-xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <h3 className="text-lg font-semibold">Weak Topics Detected</h3>
            </div>
            <p className="text-sm text-gray-700 mb-4">
              These topics need more attention. We've included them in your 7-day revision plan.
            </p>
            <div className="grid md:grid-cols-3 gap-4">
              {weakTopics.slice(0, 3).map((weak) => (
                <div key={weak.topic} className="bg-white p-4 rounded-lg">
                  <h4 className="font-semibold text-red-600">{weak.topic}</h4>
                  <p className="text-sm text-gray-600 mt-1">
                    Accuracy: {Math.round(weak.accuracy)}%
                  </p>
                </div>
              ))}
            </div>
            <Link
              to="/revision-plan"
              className="inline-flex items-center gap-2 mt-4 px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition"
            >
              <Brain className="w-5 h-5" />
              View Personalized Revision Plan
            </Link>
          </div>
        )}

        {/* AI Performance Analysis */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            AI Performance Analysis
          </h3>
          <div className="space-y-3 text-gray-700">
            <p>
              <strong>Overall Assessment:</strong> You scored {result.score}% with {result.accuracy}% accuracy on attempted questions.
              {result.score >= 80 ? " Excellent performance! " : result.score >= 60 ? " Good effort, but there's room for improvement. " : " You need to focus more on weak areas. "}
            </p>
            <p>
              <strong>Strength:</strong> {Object.entries(subjectPerformance).sort((a, b) => 
                (b[1].correct / b[1].total) - (a[1].correct / a[1].total)
              )[0][0]} appears to be your strongest subject.
            </p>
            <p>
              <strong>Recommendation:</strong> Focus your next 7 days on {weakTopics[0]?.topic || "revision"} with targeted practice.
              Aim to solve at least 20 questions daily on weak topics.
            </p>
          </div>
        </div>

        {/* Question-wise Solutions */}
        <div className="bg-white rounded-xl p-6 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold">Question-wise Analysis</h3>
            <button
              onClick={() => setShowSolutions(!showSolutions)}
              className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
            >
              {showSolutions ? "Hide Solutions" : "Show Solutions"}
            </button>
          </div>

          {showSolutions && (
            <div className="space-y-6">
              {result.questions.map((q, index) => {
                const userAnswer = result.answers[index];
                const isCorrect = userAnswer === q.correctAnswer;
                const isAttempted = userAnswer !== undefined;

                return (
                  <div
                    key={index}
                    className={`p-6 rounded-lg border-2 ${
                      isCorrect
                        ? "border-green-200 bg-green-50"
                        : isAttempted
                        ? "border-red-200 bg-red-50"
                        : "border-gray-200 bg-gray-50"
                    }`}
                  >
                    <div className="flex items-start gap-4 mb-4">
                      {isCorrect ? (
                        <CheckCircle className="w-6 h-6 text-green-600 mt-1" />
                      ) : isAttempted ? (
                        <XCircle className="w-6 h-6 text-red-600 mt-1" />
                      ) : (
                        <AlertCircle className="w-6 h-6 text-gray-600 mt-1" />
                      )}
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold">Question {index + 1}</span>
                          <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs">
                            {q.subject}
                          </span>
                          <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded text-xs">
                            {q.topic}
                          </span>
                        </div>
                        <p className="font-medium mb-3">{q.question}</p>
                        <div className="space-y-2 mb-4">
                          {q.options.map((option, optIndex) => (
                            <div
                              key={optIndex}
                              className={`p-3 rounded ${
                                optIndex === q.correctAnswer
                                  ? "bg-green-100 border-2 border-green-600"
                                  : optIndex === userAnswer
                                  ? "bg-red-100 border-2 border-red-600"
                                  : "bg-white"
                              }`}
                            >
                              {option}
                              {optIndex === q.correctAnswer && (
                                <span className="ml-2 text-green-600 font-semibold">✓ Correct</span>
                              )}
                              {optIndex === userAnswer && optIndex !== q.correctAnswer && (
                                <span className="ml-2 text-red-600 font-semibold">✗ Your answer</span>
                              )}
                            </div>
                          ))}
                        </div>

                        {/* Solution */}
                        <div className="bg-white p-4 rounded-lg space-y-3 text-sm">
                          <div>
                            <h4 className="font-semibold text-purple-600 mb-1">Solution:</h4>
                            <p className="text-gray-700">{q.solution}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-blue-600 mb-1">Approach:</h4>
                            <p className="text-gray-700 whitespace-pre-line">{q.approach}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-green-600 mb-1">Concept:</h4>
                            <p className="text-gray-700">{q.concept}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-orange-600 mb-1">Shortcut:</h4>
                            <p className="text-gray-700">{q.shortcut}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-red-600 mb-1">Common Mistake:</h4>
                            <p className="text-gray-700">{q.commonMistake}</p>
                          </div>
                          <div>
                            <h4 className="font-semibold text-purple-600 mb-1">Exam Tip:</h4>
                            <p className="text-gray-700">{q.examTip}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
