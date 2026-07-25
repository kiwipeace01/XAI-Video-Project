import { doc, setDoc } from 'firebase/firestore';
import { db } from '../firebase';

export type StudyPayload = {
  studyId: string;
  assignmentId: string;
  hitId: string;
  workerId: string;
  startedAt: string;
  finishedAt: string | null;
  completionCode: string;
  responses: unknown;
  userAgent: string;
};

export async function saveResponse(payload: StudyPayload): Promise<void> {
  const ref = doc(db, 'responses', payload.completionCode);
  await setDoc(ref, payload);
}
