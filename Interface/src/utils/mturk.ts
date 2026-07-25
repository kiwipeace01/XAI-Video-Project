import { MturkParams } from '../types/study';

export const PREVIEW_ASSIGNMENT_ID = 'ASSIGNMENT_ID_NOT_AVAILABLE';

export function readMturkParams(): MturkParams {
  const params = new URLSearchParams(window.location.search);

  return {
    assignmentId: params.get('assignmentId') ?? '',
    hitId: params.get('hitId') ?? '',
    workerId: params.get('workerId') ?? '',
    turkSubmitTo: params.get('turkSubmitTo') ?? '',
  };
}

export function getSubmitUrl(turkSubmitTo: string) {
  if (!turkSubmitTo) {
    return '';
  }

  const base = turkSubmitTo.endsWith('/') ? turkSubmitTo.slice(0, -1) : turkSubmitTo;
  return `${base}/mturk/externalSubmit`;
}
