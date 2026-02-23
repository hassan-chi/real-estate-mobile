import { useQuery } from '@tanstack/react-query';
import RequestError from '@/lib/shared/types/request-error';
import { UserService } from '@/lib/feature/User/api';
import { User } from '@/lib/feature/User/types/auth';
import useAuth from '@/lib/feature/User/store/useAuth';
import { useEffect } from 'react';

const useUser = (isAuthenticated: boolean) => {
  const query = useQuery<User, RequestError>({
    queryKey: ['user'],
    queryFn: UserService.me,
    enabled: isAuthenticated,
  });

  const setUser = useAuth((state) => state.setUser);

  useEffect(() => {
    if (query.data) {
      setUser(query.data);
    }
  }, [query.data, setUser]);

  return query;
};
export default useUser;
