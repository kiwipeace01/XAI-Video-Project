import type { StudyResponses, StudySession } from '../types/study'
import type {
  PersistedStudySession,
  SavePageSubmissionInput,
} from '../types/persistence'
import { supabaseRestRequest } from './supabaseClient'

async function upsertStudySession(input: SavePageSubmissionInput['ids']) {
  const payload = {
    prolific_pid: input.prolificPid,
    session_id: input.sessionId,
    study_id: input.studyId,
    status: 'in_progress',
  }

  const rows = await supabaseRestRequest<PersistedStudySession[]>(
    'study_sessions?on_conflict=prolific_pid,session_id,study_id&select=id,prolific_pid,session_id,study_id,status',
    {
      method: 'POST',
      headers: {
        Prefer: 'resolution=merge-duplicates,return=representation',
      },
      body: JSON.stringify(payload),
    },
  )

  return rows[0]
}

export async function startStudySession(
  ids: SavePageSubmissionInput['ids'],
): Promise<StudySession> {
  const session = await upsertStudySession(ids)

  return {
    ids,
    consented: null,
    startedAt: null,
    submittedAt: null,
    status:
      session?.status === 'completed'
        ? 'submitted'
        : session?.status === 'in_progress'
          ? 'in_progress'
          : 'started',
  }
}

export async function saveStudyResponses(
  _responses: StudyResponses,
): Promise<void> {
  return Promise.resolve()
}

export async function saveStudyPageSubmission({
  ids,
  page,
  elapsedSeconds,
  responsePayload,
}: SavePageSubmissionInput): Promise<void> {
  const session = await upsertStudySession(ids)

  if (!session?.id) {
    throw new Error('Unable to create or fetch Supabase study session.')
  }

  const payload = {
    study_session_id: session.id,
    page_id: page.id,
    page_kind: page.kind,
    video_number: page.videoNumber ?? null,
    task_number: page.taskNumber ?? null,
    questionnaire_number: page.questionnaireNumber ?? null,
    elapsed_seconds: elapsedSeconds,
    response_payload: responsePayload,
    submitted_at: new Date().toISOString(),
  }

  await supabaseRestRequest(
    'study_page_submissions?on_conflict=study_session_id,page_id',
    {
      method: 'POST',
      headers: {
        Prefer: 'resolution=merge-duplicates,return=minimal',
      },
      body: JSON.stringify(payload),
    },
  )
}

export async function submitStudySession(
  ids: SavePageSubmissionInput['ids'],
  completionCode: string,
  additionalComments: string,
): Promise<void> {
  await supabaseRestRequest(
    `study_sessions?prolific_pid=eq.${encodeURIComponent(ids.prolificPid ?? '')}&session_id=eq.${encodeURIComponent(ids.sessionId ?? '')}&study_id=eq.${encodeURIComponent(ids.studyId ?? '')}`,
    {
      method: 'PATCH',
      headers: {
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({
        status: 'completed',
        completion_code: completionCode,
        additional_comments: additionalComments,
        completed_at: new Date().toISOString(),
      }),
    },
  )
}
