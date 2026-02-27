import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router";
import { Calendar, CheckCircle, Circle, Brain, Target, Clock, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface DayPlan {
  day: number;
  date: string;
  topics: string[];
  practiceQuestions: number;
  timeAllocation: string;
  concepts: string[];
  completed: boolean;
}

export function RevisionPlan() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [revisionPlan, setRevisionPlan] = useState<DayPlan[]>([]);
  const [selectedDay, setSelectedDay] = useState(0);

  useEffect(() => {
    if (!user) {
      navigate("/login");
      return;
    }

    // Generate personalized 7-day plan based on weak topics
    const generatePlan = (): DayPlan[] => {
      const today = new Date();
      const weakTopics = [
        "Thermodynamics",
        "Electrostatics",
        "Chemical Bonding",
        "Organic Chemistry",
        "Calculus",
        "Mechanics",
        "Optics"
      ];

      return Array.from({ length: 7 }, (_, i) => {
        const date = new Date(today);
        date.setDate(today.getDate() + i);
        
        return {
          day: i + 1,
          date: date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
          topics: [weakTopics[i % weakTopics.length], weakTopics[(i + 1) % weakTopics.length]],
          practiceQuestions: 20 + (i * 5),
          timeAllocation: i < 3 ? "3 hours" : i < 5 ? "4 hours" : "5 hours",
          concepts: [
            "Review theory and formulas",
            "Solve example problems",
            "Practice previous year questions",
            "Take topic-wise mini test"
          ],
          completed: false
        };
      });
    };

    const plan = generatePlan();
    setRevisionPlan(plan);
  }, [user, navigate]);

  const toggleDayComplete = (dayIndex: number) => {
    setRevisionPlan((prev) =>
      prev.map((day, index) =>
        index === dayIndex ? { ...day, completed: !day.completed } : day
      )
    );
  };

  if (!user) return null;

  const completedDays = revisionPlan.filter((d) => d.completed).length;
  const progressPercentage = (completedDays / 7) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <Calendar className="w-7 h-7 text-purple-600" />
              7-Day Personalized Revision Plan
            </h1>
            <p className="text-sm text-gray-600 mt-1">Based on your weak topics and performance analysis</p>
          </div>
          <Link
            to="/dashboard"
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
          >
            Back to Dashboard
          </Link>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Progress Overview */}
        <div className="bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-xl p-6 mb-8">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="text-2xl font-bold">Overall Progress</h2>
              <p className="opacity-90">
                {completedDays} of 7 days completed
              </p>
            </div>
            <div className="text-right">
              <div className="text-4xl font-bold">{Math.round(progressPercentage)}%</div>
              <p className="text-sm opacity-90">Completion</p>
            </div>
          </div>
          <div className="w-full bg-white/30 rounded-full h-4">
            <div
              className="bg-white h-4 rounded-full transition-all"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Days Timeline */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="font-semibold mb-4">Timeline</h3>
              <div className="space-y-3">
                {revisionPlan.map((day, index) => (
                  <button
                    key={day.day}
                    onClick={() => setSelectedDay(index)}
                    className={`w-full text-left p-4 rounded-lg border-2 transition ${
                      selectedDay === index
                        ? "border-purple-600 bg-purple-50"
                        : day.completed
                        ? "border-green-200 bg-green-50"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        {day.completed ? (
                          <CheckCircle className="w-6 h-6 text-green-600" />
                        ) : (
                          <Circle className="w-6 h-6 text-gray-400" />
                        )}
                        <div>
                          <h4 className="font-semibold">Day {day.day}</h4>
                          <p className="text-xs text-gray-600">{day.date}</p>
                        </div>
                      </div>
                      {selectedDay === index && (
                        <div className="w-2 h-2 bg-purple-600 rounded-full" />
                      )}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Day Details */}
          <div className="lg:col-span-2">
            {revisionPlan[selectedDay] && (
              <div className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h2 className="text-2xl font-bold mb-2">
                      Day {revisionPlan[selectedDay].day} - {revisionPlan[selectedDay].date}
                    </h2>
                    <div className="flex items-center gap-4 text-sm text-gray-600">
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {revisionPlan[selectedDay].timeAllocation}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-4 h-4" />
                        {revisionPlan[selectedDay].practiceQuestions} questions
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => toggleDayComplete(selectedDay)}
                    className={`px-6 py-3 rounded-lg font-semibold transition ${
                      revisionPlan[selectedDay].completed
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-purple-600 text-white hover:bg-purple-700"
                    }`}
                  >
                    {revisionPlan[selectedDay].completed ? "Completed ✓" : "Mark as Complete"}
                  </button>
                </div>

                {/* Topics to Cover */}
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Brain className="w-5 h-5 text-purple-600" />
                    Topics to Cover
                  </h3>
                  <div className="grid md:grid-cols-2 gap-3">
                    {revisionPlan[selectedDay].topics.map((topic, index) => (
                      <div
                        key={index}
                        className="p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200"
                      >
                        <h4 className="font-semibold text-purple-700">{topic}</h4>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Concept Strengthening Activities */}
                <div className="mb-6">
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <BookOpen className="w-5 h-5 text-blue-600" />
                    Concept Strengthening Activities
                  </h3>
                  <div className="space-y-3">
                    {revisionPlan[selectedDay].concepts.map((concept, index) => (
                      <div
                        key={index}
                        className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg"
                      >
                        <div className="w-6 h-6 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center flex-shrink-0 text-sm font-semibold">
                          {index + 1}
                        </div>
                        <p className="text-gray-700">{concept}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practice Goals */}
                <div className="bg-gradient-to-r from-orange-50 to-yellow-50 border-2 border-orange-200 rounded-lg p-6">
                  <h3 className="font-semibold text-lg mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5 text-orange-600" />
                    Daily Practice Goals
                  </h3>
                  <ul className="space-y-2 text-gray-700">
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                      Complete {revisionPlan[selectedDay].practiceQuestions} practice questions
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                      Achieve minimum 70% accuracy
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                      Review all incorrect answers with solutions
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle className="w-5 h-5 text-orange-600" />
                      Create formula flashcards for quick revision
                    </li>
                  </ul>
                </div>

                {/* Action Buttons */}
                <div className="mt-6 flex gap-4">
                  <Link
                    to="/mock-test"
                    className="flex-1 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition text-center font-semibold"
                  >
                    Start Practice Test
                  </Link>
                  <Link
                    to="/resources"
                    className="flex-1 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition text-center font-semibold"
                  >
                    Access Study Materials
                  </Link>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* AI Recommendations */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="font-semibold text-lg mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-600" />
            AI Coach Recommendations
          </h3>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="p-4 bg-purple-50 rounded-lg">
              <h4 className="font-semibold text-purple-700 mb-2">Study Strategy</h4>
              <p className="text-sm text-gray-700">
                Use spaced repetition: Review Day 1 topics again on Day 3 and Day 7 for better retention.
              </p>
            </div>
            <div className="p-4 bg-pink-50 rounded-lg">
              <h4 className="font-semibold text-pink-700 mb-2">Time Management</h4>
              <p className="text-sm text-gray-700">
                Break study sessions into 45-minute blocks with 10-minute breaks for optimal focus.
              </p>
            </div>
            <div className="p-4 bg-blue-50 rounded-lg">
              <h4 className="font-semibold text-blue-700 mb-2">Practice Focus</h4>
              <p className="text-sm text-gray-700">
                Spend 60% time on weak topics and 40% on revision of strong topics to maintain balance.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
