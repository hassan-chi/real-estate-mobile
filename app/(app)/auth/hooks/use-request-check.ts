import axiosInstance from '@/lib/core/api/client';
import useAuth from '@/lib/features/auth/store/useAuth';
import RequestError from '@/lib/shared/types/request-error';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  UseMutationResult,
  useQueryClient,
  UseQueryResult,
} from '@tanstack/react-query';
import { router } from 'expo-router';
import { useEffect } from 'react';
import Toast from 'react-native-toast-message';

interface RequestCheckProps<T, K> {
  service:
  | UseMutationResult<T, RequestError, K, unknown>
  | UseQueryResult<T, RequestError>;
  successMsg?: string;
  queryKey?: string | string[];
  refreshingControl?: (v: boolean) => void;
  extraCallableOnSuccess?: () => void;
  extraCallableOnError?: () => void;
}

export const useRequestCheck = <T, K>(props: RequestCheckProps<T, K>) => {
  const {
    service,
    successMsg,
    queryKey,
    refreshingControl,
    extraCallableOnSuccess,
    extraCallableOnError,
  } = props;

  let _queryKey: string[] = [];
  if (queryKey) {
    _queryKey = typeof queryKey === 'string' ? [queryKey] : queryKey;
  }
  const queryClient = useQueryClient();
  const { setUser, setToken, setIsAuthenticated } = useAuth();

  useEffect(() => {
    if (service.isSuccess) {
      if (successMsg) {
        Toast.show({
          type: 'success',
          text1: successMsg,
        });
      }

      if (_queryKey.length > 0) {
        _queryKey.map((key) => {
          // Check if key contains an ID (e.g., 'invoice-payments-123')
          const idMatch = key.match(/^(.+)-(\d+)$/);

          if (idMatch) {
            // Parse keys like 'invoice-payments-123' into ['invoice-payments', 123]
            const [, prefix, id] = idMatch;
            queryClient.invalidateQueries({
              predicate: (query) => {
                const queryKey = query.queryKey;
                return queryKey[0] === prefix && queryKey[1] === Number(id);
              },
            });
          } else {
            // For simple keys, invalidate all queries that start with this key
            queryClient.invalidateQueries({
              predicate: (query) => {
                const queryKey = query.queryKey;
                return queryKey[0] === key;
              },
            });
          }
        });
      }

      if ('reset' in service && typeof service.reset === 'function') {
        service.reset();
      }

      if (refreshingControl) {
        refreshingControl(false);
      }

      if (extraCallableOnSuccess) {
        extraCallableOnSuccess();
      }
    }

    // @ts-ignore
    if (service.isError && service.error?.status === 401) {
      AsyncStorage.removeItem('@userToken');
      setUser(null);
      setIsAuthenticated(false);
      setToken(null);
      axiosInstance.defaults.headers.common['Authorization'] = ``;
      router.replace('/auth/login');
    }

    // @ts-ignore
    // if (service.isError && service.error?.status === 426) {
    //   router.replace('/update-now');
    // }

    if (service.isError) {
      console.log(service.error.data, 'error');
      Toast.show({
        type: 'error',
        text1: service.error.data.message,
      });

      if ('reset' in service && typeof service.reset === 'function') {
        service.reset();
      }

      if (refreshingControl) {
        refreshingControl(false);
      }

      if (extraCallableOnError) {
        extraCallableOnError();
      }
    }
  }, [service.data, service.isError, service.isSuccess]);

  return true;
};
