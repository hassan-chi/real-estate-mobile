import { useMutation } from '@tanstack/react-query';

import RequestError from '@/lib/shared/types/request-error';
import { LoginPayload, LoginResponse } from '@/lib/feature/User/types/auth';
import { UserService } from '@/lib/feature/User/api';

const useLogin = () => {
  return useMutation<LoginResponse, RequestError, LoginPayload, unknown>({
    mutationKey: ['login'],
    mutationFn: UserService.login,
  });
};
export default useLogin;
