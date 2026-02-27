import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { BookOpen, FileText, Video, Download, ExternalLink, Brain, Layers } from "lucide-react";
import { useAuth } from "../context/AuthContext";

interface Resource {
  id: string;
  title: string;
  type: "notes" | "formula" | "video" | "pdf" | "practice";
  subject: string;
  topic: string;
  description: string;
  url: string;
}

export function Resources() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [selectedSubject, setSelectedSubject] = useState("All");
  const [selectedType, setSelectedType] = useState("All");

  if (!user) {
    navigate("/login");
    return null;
  }

  const subjects = user.exam === "JEE" || user.exam === "NEET"
    ? ["All", "Physics", "Chemistry", user.exam === "JEE" ? "Mathematics" : "Biology"]
    : user.exam === "CAT"
    ? ["All", "VARC", "DILR", "Quant"]
    : ["All", "Engineering Mathematics", "Core Subject"];

  const resources: Resource[] = [
    // Physics Resources
    {
      id: "res_1",
      title: "Thermodynamics Complete Notes",
      type: "notes",
      subject: "Physics",
      topic: "Thermodynamics",
      description: "Comprehensive notes covering all laws, processes, and important derivations",
      url: "#"
    },
    {
      id: "res_2",
      title: "Physics Formula Sheet",
      type: "formula",
      subject: "Physics",
      topic: "All Topics",
      description: "All important formulas for quick revision before exam",
      url: "#"
    },
    {
      id: "res_3",
      title: "Mechanics Video Lectures",
      type: "video",
      subject: "Physics",
      topic: "Mechanics",
      description: "MIT OpenCourseWare - Classical Mechanics lectures",
      url: "https://www.youtube.com/results?search_query=mit+classical+mechanics"
    },
    {
      id: "res_4",
      title: "Optics Previous Year Questions",
      type: "practice",
      subject: "Physics",
      topic: "Optics",
      description: "Curated collection of previous year questions with solutions",
      url: "#"
    },
    // Chemistry Resources
    {
      id: "res_5",
      title: "Organic Chemistry Reactions",
      type: "notes",
      subject: "Chemistry",
      topic: "Organic Chemistry",
      description: "Complete reaction mechanisms with illustrations",
      url: "#"
    },
    {
      id: "res_6",
      title: "Chemical Bonding Flowcharts",
      type: "formula",
      subject: "Chemistry",
      topic: "Chemical Bonding",
      description: "Visual flowcharts for VSEPR theory and hybridization",
      url: "#"
    },
    {
      id: "res_7",
      title: "Inorganic Chemistry Video Series",
      type: "video",
      subject: "Chemistry",
      topic: "Inorganic Chemistry",
      description: "Khan Academy - Complete inorganic chemistry course",
      url: "https://www.youtube.com/results?search_query=khan+academy+inorganic+chemistry"
    },
    // Mathematics Resources
    {
      id: "res_8",
      title: "Calculus Complete Guide",
      type: "pdf",
      subject: "Mathematics",
      topic: "Calculus",
      description: "Differentiation, integration, and applications with examples",
      url: "#"
    },
    {
      id: "res_9",
      title: "Calculus Practice Problems",
      type: "practice",
      subject: "Mathematics",
      topic: "Calculus",
      description: "500+ problems ranging from basic to advanced level",
      url: "#"
    },
    {
      id: "res_10",
      title: "3Blue1Brown Calculus",
      type: "video",
      subject: "Mathematics",
      topic: "Calculus",
      description: "Essence of Calculus - Intuitive visual explanations",
      url: "https://www.youtube.com/results?search_query=3blue1brown+calculus"
    },
    // Biology Resources
    {
      id: "res_11",
      title: "Cell Biology Notes",
      type: "notes",
      subject: "Biology",
      topic: "Cell Biology",
      description: "Detailed notes on cell structure, organelles, and functions",
      url: "#"
    },
    {
      id: "res_12",
      title: "Biology Diagrams Collection",
      type: "pdf",
      subject: "Biology",
      topic: "All Topics",
      description: "High-quality labeled diagrams for all chapters",
      url: "#"
    },
  ];

  const filteredResources = resources.filter((resource) => {
    const subjectMatch = selectedSubject === "All" || resource.subject === selectedSubject;
    const typeMatch = selectedType === "All" || resource.type === selectedType;
    return subjectMatch && typeMatch;
  });

  const typeIcons = {
    notes: <BookOpen className="w-5 h-5" />,
    formula: <Layers className="w-5 h-5" />,
    video: <Video className="w-5 h-5" />,
    pdf: <FileText className="w-5 h-5" />,
    practice: <Brain className="w-5 h-5" />,
  };

  const typeColors = {
    notes: "bg-blue-100 text-blue-700",
    formula: "bg-purple-100 text-purple-700",
    video: "bg-red-100 text-red-700",
    pdf: "bg-green-100 text-green-700",
    practice: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold flex items-center gap-2">
              <BookOpen className="w-7 h-7 text-purple-600" />
              Study Resources
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Curated materials for {user.exam} preparation
            </p>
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
        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h3 className="font-semibold mb-4">Filter Resources</h3>
          <div className="grid md:grid-cols-2 gap-6">
            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Subject</label>
              <div className="flex flex-wrap gap-2">
                {subjects.map((subject) => (
                  <button
                    key={subject}
                    onClick={() => setSelectedSubject(subject)}
                    className={`px-4 py-2 rounded-lg border-2 transition ${
                      selectedSubject === subject
                        ? "border-purple-600 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                  >
                    {subject}
                  </button>
                ))}
              </div>
            </div>

            {/* Type Filter */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Resource Type</label>
              <div className="flex flex-wrap gap-2">
                {["All", "notes", "formula", "video", "pdf", "practice"].map((type) => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-4 py-2 rounded-lg border-2 transition capitalize ${
                      selectedType === type
                        ? "border-purple-600 bg-purple-50 text-purple-700"
                        : "border-gray-200 hover:border-purple-300"
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Resource Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <div
              key={resource.id}
              className="bg-white rounded-xl shadow-sm hover:shadow-md transition p-6"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-lg ${typeColors[resource.type]}`}>
                  {typeIcons[resource.type]}
                </div>
                <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">
                  {resource.subject}
                </span>
              </div>

              <h3 className="font-semibold text-lg mb-2">{resource.title}</h3>
              <p className="text-sm text-gray-600 mb-1">{resource.topic}</p>
              <p className="text-sm text-gray-500 mb-4">{resource.description}</p>

              <div className="flex gap-2">
                <a
                  href={resource.url}
                  target={resource.type === "video" ? "_blank" : "_self"}
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition text-sm"
                >
                  {resource.type === "video" ? (
                    <>
                      <ExternalLink className="w-4 h-4" />
                      Watch
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      Access
                    </>
                  )}
                </a>
              </div>
            </div>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <div className="text-center py-12">
            <BookOpen className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">No resources found for the selected filters.</p>
          </div>
        )}

        {/* Flashcards Section */}
        <div className="mt-8 bg-gradient-to-r from-purple-50 to-pink-50 border-2 border-purple-200 rounded-xl p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Layers className="w-5 h-5 text-purple-600" />
            Auto-Generated Flashcards & Flowcharts
          </h3>
          <p className="text-gray-700 mb-4">
            Based on your weak topics, we've created personalized study aids for quick revision:
          </p>
          <div className="grid md:grid-cols-3 gap-4">
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-purple-600 mb-2">Thermodynamics Formulas</h4>
              <p className="text-sm text-gray-600">15 flashcards</p>
              <button className="mt-2 text-sm text-purple-600 hover:text-purple-700 font-semibold">
                Review Now →
              </button>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-pink-600 mb-2">Chemical Reactions Map</h4>
              <p className="text-sm text-gray-600">Interactive flowchart</p>
              <button className="mt-2 text-sm text-pink-600 hover:text-pink-700 font-semibold">
                View Map →
              </button>
            </div>
            <div className="bg-white p-4 rounded-lg">
              <h4 className="font-semibold text-blue-600 mb-2">Integration Techniques</h4>
              <p className="text-sm text-gray-600">20 practice cards</p>
              <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 font-semibold">
                Practice →
              </button>
            </div>
          </div>
        </div>

        {/* Recommended Video Lectures */}
        <div className="mt-8 bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
            <Video className="w-5 h-5 text-red-600" />
            Recommended Video Lectures
          </h3>
          <div className="space-y-3">
            <a
              href="https://www.youtube.com/results?search_query=khan+academy+physics"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div>
                <h4 className="font-semibold">Khan Academy - Physics</h4>
                <p className="text-sm text-gray-600">Complete physics course with practice</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-600" />
            </a>
            <a
              href="https://www.youtube.com/results?search_query=organic+chemistry+tutor"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div>
                <h4 className="font-semibold">The Organic Chemistry Tutor</h4>
                <p className="text-sm text-gray-600">Problem-solving focused tutorials</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-600" />
            </a>
            <a
              href="https://www.youtube.com/results?search_query=3blue1brown"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
            >
              <div>
                <h4 className="font-semibold">3Blue1Brown</h4>
                <p className="text-sm text-gray-600">Visual and intuitive math explanations</p>
              </div>
              <ExternalLink className="w-5 h-5 text-gray-600" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
