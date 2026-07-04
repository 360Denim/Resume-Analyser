"use client";

import { useState } from "react";
import { analyzeResume } from "@/src/services/api";

export default function HomePage() {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleAnalyze() {
    if (!file || !jobDescription) return;

    try {
      setLoading(true);

      const data = await analyzeResume(
        file,
        jobDescription
      );

      setResult(data.analysis);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black p-8">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-white">
            AI Resume Analyzer
          </h1>

          <p className="mt-4 text-slate-300 text-lg">
            Upload your resume and instantly
            compare it against any job description.
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">

          <div className="mb-8">
            <label className="block text-white text-lg font-semibold mb-4">
              Resume PDF
            </label>

            <div className="border-2 border-dashed border-slate-500 rounded-2xl p-8 text-center">

              <input
                type="file"
                accept=".pdf"
                onChange={(e) =>
                  setFile(
                    e.target.files?.[0] || null
                  )
                }
                className="text-white"
              />

              <p className="mt-3 text-slate-400">
                {file
                  ? file.name
                  : "Choose your resume PDF"}
              </p>

            </div>
          </div>

          <div>
            <label className="block text-white text-lg font-semibold mb-4">
              Job Description
            </label>

            <textarea
              rows={12}
              value={jobDescription}
              onChange={(e) =>
                setJobDescription(e.target.value)
              }
              placeholder="Paste the job description here..."
              className="
                w-full
                rounded-2xl
                bg-slate-900
                border
                border-slate-700
                text-white
                p-5
                outline-none
                focus:border-blue-500
              "
            />
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !file || !jobDescription}
            className="
              mt-8
              w-full
              py-4
              rounded-2xl
              font-semibold
              text-lg
              bg-white
              text-black
              hover:scale-[1.02]
              transition-all
            "
          >
            {loading
              ? "Analyzing..."
              : "Analyze Resume"}
          </button>

        </div>

        {result && (
          <div className="mt-10 bg-white rounded-3xl p-8 shadow-2xl">

            <h2 className="text-3xl font-bold mb-6 text-slate-900">
              Analysis Result
            </h2>

            <div className="whitespace-pre-wrap leading-8 text-black">
              {result}
            </div>

          </div>
        )}

      </div>

    </main>
  );
}