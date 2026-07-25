import { FormEvent, useEffect, useMemo, useState } from 'react';
import { Layout } from './components/Layout';
import { studyConfig } from './data/studyConfig';
import { CompletePage } from './pages/CompletePage';
import { ConsentPage } from './pages/ConsentPage';
import { ExperimentPage } from './pages/ExperimentPage';
import { InstructionsPage } from './pages/InstructionsPage';
import { PostVideoQuestionnairePage } from './pages/PostVideoQuestionnairePage';
import { ReviewSubmitPage } from './pages/ReviewSubmitPage';
import { PostVideoResponse, StudyResponses, StudyRoute, TaskResponse } from './types/study';
import { buildCompletionCode } from './utils/completionCode';
import { getSubmitUrl, PREVIEW_ASSIGNMENT_ID, readMturkParams } from './utils/mturk';
import { saveResponse } from './utils/saveResponse';
import { clearStoredState, readStoredState, writeStoredState } from './utils/storage';

const defaultResponses: StudyResponses = {
  tasks: {},
  postVideo: {},
};

function createTaskResponse(): TaskResponse {
  return {
    initialConfidence: 50,
    initialConfidenceConfirmed: false,
    aiResponseOpened: false,
    explanationRatings: {},
    explanationsSubmitted: false,
    finalConfidence: 50,
  };
}

function createPostVideoResponse(): PostVideoResponse {
  return {
    justification: '',
    trust: '',
    detail: '',
    addedValue: '',
  };
}

type AppProps = {
  navigateTo: (route: StudyRoute) => void;
  route: StudyRoute;
};

export function App({ navigateTo, route }: AppProps) {
  const mturk = useMemo(readMturkParams, []);
  const storedState = useMemo(readStoredState, []);
  const [consent, setConsent] = useState(storedState?.consent ?? false);
  const [responses, setResponses] = useState<StudyResponses>(storedState?.responses ?? defaultResponses);
  const [startedAt] = useState(storedState?.startedAt ?? new Date().toISOString());
  const [completionCode] = useState(storedState?.completionCode ?? buildCompletionCode(mturk.workerId));

  const currentVideo = studyConfig.videos[route.videoIndex] ?? studyConfig.videos[0];
  const currentTask = currentVideo.tasks[route.taskIndex] ?? currentVideo.tasks[0];
  const currentTaskResponse = responses.tasks[currentTask.id] ?? createTaskResponse();
  const currentPostVideoResponse = responses.postVideo[currentVideo.id] ?? createPostVideoResponse();
  const isPreview = mturk.assignmentId === PREVIEW_ASSIGNMENT_ID;
  const submitUrl = getSubmitUrl(mturk.turkSubmitTo);
  const totalSteps = getTotalSteps();
  const currentStep = getCurrentStep(route);

  const payload = useMemo(
    () => ({
      studyId: studyConfig.studyId,
      assignmentId: mturk.assignmentId,
      hitId: mturk.hitId,
      workerId: mturk.workerId,
      startedAt,
      finishedAt: null as string | null,
      completionCode,
      responses,
      userAgent: navigator.userAgent,
    }),
    [completionCode, mturk.assignmentId, mturk.hitId, mturk.workerId, responses, startedAt],
  );

  useEffect(() => {
    writeStoredState({
      route,
      consent,
      responses,
      startedAt,
      completionCode,
    });
  }, [completionCode, consent, responses, route, startedAt]);

  const setRoute = (nextRoute: StudyRoute) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    navigateTo(nextRoute);
  };

  const updateTaskResponse = (taskId: string, response: TaskResponse) => {
    setResponses((current) => ({
      ...current,
      tasks: {
        ...current.tasks,
        [taskId]: response,
      },
    }));
  };

  const updatePostVideoResponse = (videoId: string, response: PostVideoResponse) => {
    setResponses((current) => ({
      ...current,
      postVideo: {
        ...current.postVideo,
        [videoId]: response,
      },
    }));
  };

  const goToPreviousExperimentStep = () => {
    if (route.taskIndex > 0) {
      setRoute({ ...route, taskIndex: route.taskIndex - 1 });
      return;
    }

    if (route.videoIndex > 0) {
      setRoute({ stage: 'postVideo', videoIndex: route.videoIndex - 1, taskIndex: 0 });
      return;
    }

    setRoute({ stage: 'instructions', videoIndex: 0, taskIndex: 0 });
  };

  const goToNextExperimentStep = () => {
    if (route.taskIndex < currentVideo.tasks.length - 1) {
      setRoute({ ...route, taskIndex: route.taskIndex + 1 });
      return;
    }

    setRoute({ stage: 'postVideo', videoIndex: route.videoIndex, taskIndex: 0 });
  };

  const goToNextPostVideoStep = () => {
    if (route.videoIndex < studyConfig.videos.length - 1) {
      setRoute({ stage: 'experiment', videoIndex: route.videoIndex + 1, taskIndex: 0 });
      return;
    }

    setRoute({ stage: 'review', videoIndex: route.videoIndex, taskIndex: 0 });
  };

  const downloadData = (data = payload) => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${completionCode}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const submittedPayload = { ...payload, finishedAt: new Date().toISOString() };

    await saveResponse(submittedPayload).catch(console.error);

    if (!submitUrl) {
      downloadData(submittedPayload);
      setRoute({ ...route, stage: 'complete' });
      return;
    }

    const form = document.createElement('form');
    form.method = 'post';
    form.action = submitUrl;

    Object.entries({
      assignmentId: mturk.assignmentId,
      workerId: mturk.workerId,
      hitId: mturk.hitId,
      completionCode,
      studyData: JSON.stringify(submittedPayload),
    }).forEach(([name, value]) => {
      const input = document.createElement('input');
      input.type = 'hidden';
      input.name = name;
      input.value = value;
      form.appendChild(input);
    });

    document.body.appendChild(form);
    clearStoredState();
    form.submit();
  };

  return (
    <Layout
      currentStep={currentStep}
      isPreview={isPreview}
      pageTitle={getPageTitle(route)}
      progressPercent={(currentStep / totalSteps) * 100}
      totalSteps={totalSteps}
    >
      {route.stage === 'consent' && (
        <ConsentPage
          consent={consent}
          isPreview={isPreview}
          onConsentChange={setConsent}
          onContinue={() => setRoute({ stage: 'instructions', videoIndex: 0, taskIndex: 0 })}
        />
      )}

      {route.stage === 'instructions' && (
        <InstructionsPage
          config={studyConfig}
          onBack={() => setRoute({ stage: 'consent', videoIndex: 0, taskIndex: 0 })}
          onContinue={() => {
            setResponses({ postVideo: {}, tasks: {} });
            setRoute({ stage: 'experiment', videoIndex: 0, taskIndex: 0 });
          }}
        />
      )}

      {route.stage === 'experiment' && (
        <ExperimentPage
          config={studyConfig}
          onBack={goToPreviousExperimentStep}
          onContinue={goToNextExperimentStep}
          onResponseChange={(response) => updateTaskResponse(currentTask.id, response)}
          response={currentTaskResponse}
          task={currentTask}
          taskIndex={route.taskIndex}
          video={currentVideo}
          videoIndex={route.videoIndex}
        />
      )}

      {route.stage === 'postVideo' && (
        <PostVideoQuestionnairePage
          onBack={() =>
            setRoute({
              stage: 'experiment',
              videoIndex: route.videoIndex,
              taskIndex: currentVideo.tasks.length - 1,
            })
          }
          onContinue={goToNextPostVideoStep}
          onResponseChange={(response) => updatePostVideoResponse(currentVideo.id, response)}
          response={currentPostVideoResponse}
          video={currentVideo}
          videoIndex={route.videoIndex}
        />
      )}

      {route.stage === 'review' && (
        <ReviewSubmitPage
          completionCode={completionCode}
          mturk={mturk}
          onBack={() =>
            setRoute({
              stage: 'postVideo',
              videoIndex: studyConfig.videos.length - 1,
              taskIndex: 0,
            })
          }
          onDownload={() => downloadData()}
          onSubmit={handleSubmit}
          submitUrl={submitUrl}
        />
      )}

      {route.stage === 'complete' && <CompletePage completionCode={completionCode} />}
    </Layout>
  );
}

export function routeToPath(route: StudyRoute) {
  if (route.stage === 'consent') {
    return '/consent';
  }

  if (route.stage === 'instructions') {
    return '/instructions';
  }

  if (route.stage === 'experiment') {
    return `/experiment/${route.videoIndex}/${route.taskIndex}`;
  }

  if (route.stage === 'postVideo') {
    return `/post-video/${route.videoIndex}`;
  }

  if (route.stage === 'review') {
    return '/review';
  }

  return '/complete';
}

function getTotalSteps() {
  const taskAndQuestionnaireSteps = studyConfig.videos.reduce((total, video) => total + video.tasks.length + 1, 0);

  return 2 + taskAndQuestionnaireSteps + 2;
}

function getCurrentStep(route: StudyRoute) {
  if (route.stage === 'consent') {
    return 1;
  }

  if (route.stage === 'instructions') {
    return 2;
  }

  if (route.stage === 'review') {
    return getTotalSteps() - 1;
  }

  if (route.stage === 'complete') {
    return getTotalSteps();
  }

  const completedPreviousVideos = studyConfig.videos
    .slice(0, route.videoIndex)
    .reduce((total, video) => total + video.tasks.length + 1, 0);

  if (route.stage === 'postVideo') {
    return 3 + completedPreviousVideos + currentVideoTaskCount(route.videoIndex);
  }

  return 3 + completedPreviousVideos + route.taskIndex;
}

function currentVideoTaskCount(videoIndex: number) {
  return studyConfig.videos[videoIndex]?.tasks.length ?? 0;
}

function getPageTitle(route: StudyRoute) {
  if (route.stage === 'experiment') {
    return `Experiment: Video ${route.videoIndex + 1} Task ${route.taskIndex + 1}`;
  }

  if (route.stage === 'postVideo') {
    return `Video ${route.videoIndex + 1} Explanation Check-In`;
  }

  const labels = {
    complete: 'Complete',
    consent: 'Consent',
    instructions: 'Instructions',
    review: 'Review and Submit',
  };

  return labels[route.stage];
}
