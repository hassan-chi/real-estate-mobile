import { useQuery } from '@tanstack/react-query';
import RequestError from '@/lib/shared/types/request-error';
import { UserService } from '@/lib/feature/User/api';
import { User } from '@/lib/feature/User/types/auth';

const useUser = (isAuthenticated: boolean) => {
  return useQuery<User, RequestError>({
    queryKey: ['user'],
    queryFn: UserService.me,
    enabled: isAuthenticated,
  });
};
export default useUser;
