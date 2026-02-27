import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router";
import { Brain, LogOut, BookOpen, Target, TrendingUp, FileText, Sparkles, Calendar } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { AICoachBot } from "../components/AICoachBot";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar } from "recharts";

export function Dashboard() {
  const { user, logout, updateExam } = useAuth();
  const navigate = useNavigate();
  const [selectedExam, setSelectedExam] = useState(user?.exam || "JEE");

  useEffect(() => {
    if (!user) {
      navigate("/login");
    }
  }, [user, navigate]);

  if (!user) return null;

  const handleExamChange = (exam: string) => {
    setSelectedExam(exam);
    updateExam(exam);
  };

  const handleLogout = () => {
    logout();
    navigate("/");
  };

  // Mock data for charts
  const performanceData = [
    { subject: "Physics", score: 75 },
    { subject: "Chemistry", score: 68 },
    { subject: selectedExam === "NEET" ? "Biology" : "Mathematics", score: 82 },
  ];

  const topicMasteryData = [
    { topic: "Thermodynamics", mastery: 65 },
    { topic: "Optics", mastery: 80 },
    { topic: "Mechanics", mastery: 90 },
    { topic: "Electrostatics", mastery: 55 },
    { topic: "Modern Physics", mastery: 70 },
  ];

  const recentTests = [
    { id: "test_1", name: "Full Mock Test #1", date: "2026-02-25", score: 75, accuracy: 68 },
    { id: "test_2", name: "Physics Practice", date: "2026-02-23", score: 82, accuracy: 75 },
    { id: "test_3", name: "Full Mock Test #2", date: "2026-02-20", score: 71, accuracy: 65 },
  ];

  const examThemes: Record<string, { bg: string; accent: string }> = {
    JEE: { bg: "from-blue-50 to-purple-50", accent: "purple" },
    NEET: { bg: "from-green-50 to-blue-50", accent: "green" },
    GATE: { bg: "from-yellow-50 to-orange-50", accent: "yellow" },
    CAT: { bg: "from-purple-50 to-pink-50", accent: "pink" },
  };

  const theme = examThemes[selectedExam];

  return (
    <div className={`min-h-screen bg-gradient-to-br ${theme.bg}`}>
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100 sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <Brain className="w-8 h-8 text-purple-600" />
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  PREPQUIX
                </h1>
              </div>
              <div className="flex items-center gap-2 bg-purple-100 px-4 py-2 rounded-lg">
                <Sparkles className="w-5 h-5 text-purple-600" />
                <span className="font-semibold text-purple-700">{user.username}</span>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <Link
                to="/resources"
                className="flex items-center gap-2 px-4 py-2 hover:bg-purple-50 rounded-lg transition"
              >
                <BookOpen className="w-5 h-5" />
                <span>Resources</span>
              </Link>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <LogOut className="w-5 h-5" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Exam Selection */}
        <div className="mb-8">
          <h2 className="text-lg font-semibold mb-4">Select Your Exam</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {["JEE", "NEET", "GATE", "CAT"].map((exam) => (
              <button
                key={exam}
                onClick={() => handleExamChange(exam)}
                className={`p-4 rounded-xl border-2 transition transform hover:scale-105 ${
                  selectedExam === exam
                    ? "border-purple-600 bg-white shadow-lg"
                    : "border-gray-200 bg-white/50 hover:border-purple-300"
                }`}
              >
                <h3 className="text-2xl font-bold">{exam}</h3>
                {selectedExam === exam && (
                  <p className="text-sm text-purple-600 mt-1">Currently Selected</p>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/mock-test"
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition transform hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Start Mock Test</h3>
                <p className="text-sm text-gray-600">Begin a new practice test</p>
              </div>
            </div>
          </Link>

          <Link
            to="/revision-plan"
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition transform hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-pink-100 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-pink-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">7-Day Plan</h3>
                <p className="text-sm text-gray-600">View revision strategy</p>
              </div>
            </div>
          </Link>

          <Link
            to="/resources"
            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition transform hover:scale-105"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <BookOpen className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-lg">Study Resources</h3>
                <p className="text-sm text-gray-600">Access materials</p>
              </div>
            </div>
          </Link>
        </div>

        {/* Performance Overview */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-purple-600" />
              Subject-wise Performance
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="subject" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="score" fill="#9333ea" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-pink-600" />
              Topic Mastery Radar
            </h3>
            <ResponsiveContainer width="100%" height={250}>
              <RadarChart data={topicMasteryData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="topic" />
                <PolarRadiusAxis angle={90} domain={[0, 100]} />
                <Radar name="Mastery" dataKey="mastery" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} />
                <Tooltip />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Tests */}
        <div className="bg-white rounded-xl p-6 shadow-sm mb-8">
          <h3 className="text-lg font-semibold mb-4">Recent Mock Tests</h3>
          <div className="space-y-3">
            {recentTests.map((test) => (
              <div
                key={test.id}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
              >
                <div>
                  <h4 className="font-semibold">{test.name}</h4>
                  <p className="text-sm text-gray-600">{test.date}</p>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600">{test.score}%</p>
                    <p className="text-xs text-gray-600">Score</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-pink-600">{test.accuracy}%</p>
                    <p className="text-xs text-gray-600">Accuracy</p>
                  </div>
                  <Link
                    to={`/results/${test.id}`}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weak Topics Alert */}
        <div className="bg-gradient-to-r from-pink-50 to-purple-50 border-2 border-pink-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Target className="w-5 h-5 text-pink-600" />
            Focus Areas (Weak Topics)
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-red-600">Thermodynamics</h4>
              <p className="text-sm text-gray-600 mt-1">Accuracy: 55%</p>
              <p className="text-xs text-gray-500 mt-2">Practice 20 more questions</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-orange-600">Electrostatics</h4>
              <p className="text-sm text-gray-600 mt-1">Accuracy: 60%</p>
              <p className="text-xs text-gray-500 mt-2">Review concepts daily</p>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-yellow-600">Chemical Bonding</h4>
              <p className="text-sm text-gray-600 mt-1">Accuracy: 65%</p>
              <p className="text-xs text-gray-500 mt-2">Complete revision plan</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Coach Bot */}
      <AICoachBot />
    </div>
  );
}
