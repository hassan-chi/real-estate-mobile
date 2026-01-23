import { useMutation } from '@tanstack/react-query';

import RequestError from '@/lib/shared/types/request-error';
import { VerifyPayload, VerifyResponse } from '@/lib/feature/User/types/auth';
import { UserService } from '@/lib/feature/User/api';

const useVerify = () => {
  return useMutation<VerifyResponse, RequestError, VerifyPayload, unknown>({
    mutationKey: ['verify'],
    mutationFn: UserService.verify,
  });
};
export default useVerify;
