export interface User {
  id: number
  name: string
  email: string
  role: 'student' | 'admin'
}

export interface CourseSummary {
  id: number
  title: string
  description: string
  coverUrl: string | null
  moduleCount: number
  lessonCount: number
}

export type LessonStatus = 'locked' | 'unlocked' | 'completed'

export interface CourseLessonSummary {
  id: number
  title: string
  orderIndex: number
  status: LessonStatus
}

export interface CourseModuleSummary {
  id: number
  title: string
  orderIndex: number
  lessons: CourseLessonSummary[]
}

export interface CourseDetail {
  id: number
  title: string
  description: string
  coverUrl: string | null
  objectives: string[]
  progressPercent: number
  modules: CourseModuleSummary[]
}

export type TheoryBlock =
  | { type: 'text'; content: string }
  | { type: 'card'; title: string; content: string }
  | { type: 'steps'; title?: string; steps: string[] }

export interface LessonQuestion {
  id: number
  promptText: string
  options: string[]
}

export interface LessonDetail {
  id: number
  title: string
  textContent: string
  videoUrl: string | null
  imageUrl: string | null
  completed: boolean
  prevLessonId: number | null
  nextLessonId: number | null
  questions: LessonQuestion[]
}

export interface AnswerResult {
  questionId: number
  correct: boolean
}

export interface CompleteLessonResponse {
  completed: boolean
  results: AnswerResult[]
}

export interface AdminModule {
  id: number
  courseId: number
  title: string
  orderIndex: number
}

export interface AdminQuestion {
  id: number
  lessonId: number
  promptText: string
  optionsJson: string
  correctOption: number
}

export interface AdminLesson {
  id: number
  moduleId: number
  title: string
  textContent: string
  videoUrl: string | null
  imageUrl: string | null
  orderIndex: number
  questions: AdminQuestion[]
}

export interface AdminModuleWithLessons extends AdminModule {
  lessons: AdminLesson[]
}

export interface AdminCourse {
  id: number
  title: string
  description: string
  coverUrl: string | null
  objectives: string | null
}
