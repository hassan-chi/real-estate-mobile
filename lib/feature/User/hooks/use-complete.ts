import { useMutation, useQueryClient } from '@tanstack/react-query';

import RequestError from '@/lib/shared/types/request-error';
import { CompleteProfilePayload } from '@/lib/feature/User/types/auth';
import { UserService } from '@/lib/feature/User/api';
import AlertMessage from '@/lib/shared/types/alert-message';

const useComplete = () => {
  const queryClient = useQueryClient();
  return useMutation<AlertMessage, RequestError, CompleteProfilePayload, unknown>({
    mutationKey: ['complete-profile'],
    mutationFn: UserService.completeProfile,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
  });
};
export default useComplete;
