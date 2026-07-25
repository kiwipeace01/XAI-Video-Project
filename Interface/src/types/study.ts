export type StudyStage = 'consent' | 'instructions' | 'experiment' | 'postVideo' | 'review' | 'complete';

export type StudyRoute = {
  stage: StudyStage;
  videoIndex: number;
  taskIndex: number;
};

export type MturkParams = {
  assignmentId: string;
  hitId: string;
  workerId: string;
  turkSubmitTo: string;
};

export type LikertQuestion = {
  id: string;
  prompt: string;
  lowLabel: string;
  highLabel: string;
};

export type ExplanationType = {
  id: string;
  title: string;
  description: string;
  videoSrc: string;
};

export type StudyTask = {
  id: string;
  title: string;
  question: string;
  aiResponse: string;
  explanations: ExplanationType[];
};

export type StudyVideo = {
  id: string;
  title: string;
  videoSrc: string;
  posterSrc: string;
  tasks: StudyTask[];
};

export type StudyConfig = {
  studyId: string;
  title: string;
  estimatedDuration: string;
  videos: StudyVideo[];
  likertQuestions: LikertQuestion[];
};

export type TaskResponse = {
  initialConfidence: number;
  initialConfidenceConfirmed: boolean;
  aiResponseOpened: boolean;
  explanationRatings: Record<string, Record<string, number>>;
  explanationsSubmitted: boolean;
  finalConfidence: number;
};

export type PostVideoResponse = {
  justification: string;
  trust: string;
  detail: string;
  addedValue: string;
};

export type StudyResponses = {
  tasks: Record<string, TaskResponse>;
  postVideo: Record<string, PostVideoResponse>;
};

export type StoredStudyState = {
  route?: StudyRoute;
  consent?: boolean;
  responses?: StudyResponses;
  startedAt?: string;
  completionCode?: string;
};
