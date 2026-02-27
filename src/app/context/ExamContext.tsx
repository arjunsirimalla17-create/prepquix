import { createContext, useContext, useState, ReactNode } from "react";

export type ExamType = "JEE" | "NEET" | "GATE" | "CAT";

interface ExamConfig {
  name: string;
  subjects: string[];
  totalQuestions: number;
  duration: number; // in minutes
  theme: {
    primary: string;
    secondary: string;
    accent: string;
  };
}

const examConfigs: Record<ExamType, ExamConfig> = {
  JEE: {
    name: "JEE",
    subjects: ["Physics", "Chemistry", "Mathematics"],
    totalQuestions: 90,
    duration: 180,
    theme: { primary: "#93c5fd", secondary: "#ddd6fe", accent: "#a5f3fc" }
  },
  NEET: {
    name: "NEET",
    subjects: ["Physics", "Chemistry", "Biology"],
    totalQuestions: 180,
    duration: 180,
    theme: { primary: "#a7f3d0", secondary: "#fecaca", accent: "#fbcfe8" }
  },
  GATE: {
    name: "GATE",
    subjects: ["Engineering Mathematics", "Core Subject"],
    totalQuestions: 65,
    duration: 180,
    theme: { primary: "#fde68a", secondary: "#c7d2fe", accent: "#fed7aa" }
  },
  CAT: {
    name: "CAT",
    subjects: ["VARC", "DILR", "Quant"],
    totalQuestions: 66,
    duration: 120,
    theme: { primary: "#ddd6fe", secondary: "#fbbf24", accent: "#c4b5fd" }
  }
};

interface ExamContextType {
  currentExam: ExamType;
  setCurrentExam: (exam: ExamType) => void;
  getExamConfig: (exam: ExamType) => ExamConfig;
}

const ExamContext = createContext<ExamContextType | undefined>(undefined);

export function ExamProvider({ children }: { children: ReactNode }) {
  const [currentExam, setCurrentExam] = useState<ExamType>("JEE");

  const getExamConfig = (exam: ExamType): ExamConfig => {
    return examConfigs[exam];
  };

  return (
    <ExamContext.Provider value={{ currentExam, setCurrentExam, getExamConfig }}>
      {children}
    </ExamContext.Provider>
  );
}

export function useExam() {
  const context = useContext(ExamContext);
  if (context === undefined) {
    throw new Error("useExam must be used within an ExamProvider");
  }
  return context;
}
