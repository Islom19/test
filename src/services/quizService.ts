import apiRoot from "./api";

export const quizApi = {
  getAllQuizzes: () => apiRoot.get("/quiz").then(res => res.data),
  getQuizzes: (lessonId: string) =>
    apiRoot.get(`/quiz/lesson/${lessonId}`).then(res => res.data),

  getQuizById: (id: string) =>
    apiRoot.get(`/quiz/${id}`).then(res => res.data),
}
