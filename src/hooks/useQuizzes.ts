import { quizApi } from "@/services/quizService"
import { useQuery } from "@tanstack/react-query"

export function useQuizzes(lessonId: string) {
  return useQuery({
    queryKey: ["quizzes", lessonId],
    queryFn: () => quizApi.getQuizzes(lessonId),
  })
}
