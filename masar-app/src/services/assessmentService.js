import { supabase } from "../lib/supabase";

const ANALYSIS_API_URL =
  import.meta.env.VITE_BACKEND_API_URL ||
  "https://themasar-masar.hf.space/recommend";
const BACKEND_API_URL = import.meta.env.VITE_BACKEND_URL;

export const submitAssessment = async (answers) => {
  const questionAnswersOnly = Object.fromEntries(
    Object.entries(answers).filter(([key]) => key !== "pre1" && key !== "pre2"),
  );

  const payload = {
    answers: questionAnswersOnly,
    pre1: answers.pre1,
    pre2: answers.pre2 || null,
  };

  // 1. Analyze the answers through the existing FastAPI service.
  const analysisResponse = await fetch(ANALYSIS_API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  if (!analysisResponse.ok) {
    throw new Error(`Assessment analysis failed: ${analysisResponse.status} ${await analysisResponse.text()}`);
  }

  const analysisResult = await analysisResponse.json();

  // 2. Get the authenticated Supabase access token.
  const { data, error } = await supabase.auth.getSession();

  if (error || !data.session?.access_token) {
    throw new Error("You must be logged in to save the assessment.");
  }

  if (!BACKEND_API_URL) {
    throw new Error("VITE_BACKEND_URL is not configured.");
  }

  // 3. Persist the answers and analysis result through the ASP.NET API.
  const saveResponse = await fetch(`${BACKEND_API_URL}/api/assessments/attempts`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${data.session.access_token}`,
    },
    body: JSON.stringify({
      assessmentType: 1,
      answers: payload,
      result: analysisResult,
    }),
  });

  if (!saveResponse.ok) {
    throw new Error(
      `Saving personality assessment failed: ${saveResponse.status} ${await saveResponse.text()}`,
    );
  }

  const attemptId = await saveResponse.json();

  return { ...analysisResult, attemptId };
};

export const submitFeedback = async (dbId, feedbackData) => {
  if (!dbId) return;
  const { error } = await supabase
    .from("user_assessments")
    .update(feedbackData)
    .eq("id", dbId);
  if (error) console.error("Feedback error:", error);
};

export const fetchAssessments = async () => {
  const { data, error } = await supabase
    .from("user_assessments")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data || [];
};
