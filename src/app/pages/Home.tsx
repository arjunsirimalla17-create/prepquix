import { Link } from "react-router";
import { Brain, Target, TrendingUp, BookOpen } from "lucide-react";
import { useAuth } from "../context/AuthContext";

export function Home() {
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-purple-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Brain className="w-8 h-8 text-purple-600" />
            <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              PREPQUIX
            </h1>
          </div>
          <div className="flex gap-4">
            {user ? (
              <Link
                to="/dashboard"
                className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
              >
                Dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/login"
                  className="px-6 py-2 text-purple-600 hover:text-purple-700 transition"
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  className="px-6 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition"
                >
                  Sign Up
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">
            AI Personalized Entrance Exam Coach
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Master JEE, NEET, GATE, or CAT with adaptive AI coaching. Get personalized study plans,
            weak topic analysis, and 7-day revision strategies tailored just for you.
          </p>
          <Link
            to="/signup"
            className="inline-block px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-lg rounded-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <FeatureCard
            icon={<Brain className="w-12 h-12 text-purple-600" />}
            title="AI-Powered Analysis"
            description="Advanced algorithms analyze your performance and identify weak topics with precision"
          />
          <FeatureCard
            icon={<Target className="w-12 h-12 text-pink-600" />}
            title="Personalized Plans"
            description="Get custom 7-day revision strategies based on your unique learning patterns"
          />
          <FeatureCard
            icon={<TrendingUp className="w-12 h-12 text-blue-600" />}
            title="Progress Tracking"
            description="Visual dashboards showing your improvement across topics and subjects"
          />
          <FeatureCard
            icon={<BookOpen className="w-12 h-12 text-green-600" />}
            title="Smart Resources"
            description="Curated study materials, formula sheets, and practice questions for each topic"
          />
        </div>
      </section>

      {/* Supported Exams */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h3 className="text-3xl font-bold text-center mb-12">Supported Entrance Exams</h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <ExamCard name="JEE" fullName="Joint Entrance Examination" color="bg-blue-100" />
          <ExamCard name="NEET" fullName="National Eligibility Entrance Test" color="bg-green-100" />
          <ExamCard name="GATE" fullName="Graduate Aptitude Test in Engineering" color="bg-yellow-100" />
          <ExamCard name="CAT" fullName="Common Admission Test" color="bg-purple-100" />
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white/80 backdrop-blur-sm border-t border-purple-100 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600">
          <p>© 2026 PrepQuix - AI Personalized Entrance Exam Coach</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <div className="mb-4">{icon}</div>
      <h4 className="text-xl font-semibold mb-2">{title}</h4>
      <p className="text-gray-600">{description}</p>
    </div>
  );
}

function ExamCard({ name, fullName, color }: { name: string; fullName: string; color: string }) {
  return (
    <div className={`${color} rounded-xl p-6 text-center hover:scale-105 transition`}>
      <h4 className="text-3xl font-bold mb-2">{name}</h4>
      <p className="text-sm text-gray-700">{fullName}</p>
    </div>
  );
}
