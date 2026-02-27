import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { Brain } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { toast } from "sonner";

export function Signup() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [exam, setExam] = useState<"JEE" | "NEET" | "GATE" | "CAT">("JEE");
  const { signup } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (signup(username, password, exam)) {
      toast.success("Account created successfully!");
      navigate("/dashboard");
    } else {
      toast.error("Username already exists");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl p-8 w-full max-w-md">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Brain className="w-10 h-10 text-purple-600" />
          <h1 className="text-3xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            PREPQUIX
          </h1>
        </div>

        <h2 className="text-2xl font-semibold text-center mb-6">Create Account</h2>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Select Your Entrance Exam
            </label>
            <div className="grid grid-cols-2 gap-3">
              {(["JEE", "NEET", "GATE", "CAT"] as const).map((examOption) => (
                <button
                  key={examOption}
                  type="button"
                  onClick={() => setExam(examOption)}
                  className={`py-3 px-4 rounded-lg border-2 transition ${
                    exam === examOption
                      ? "border-purple-600 bg-purple-50 text-purple-700 font-semibold"
                      : "border-gray-200 hover:border-purple-300"
                  }`}
                >
                  {examOption}
                </button>
              ))}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:shadow-lg transition transform hover:scale-105"
          >
            Sign Up
          </button>
        </form>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 hover:text-purple-700 font-semibold">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
