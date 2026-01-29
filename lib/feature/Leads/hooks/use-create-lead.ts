import { useMutation } from '@tanstack/react-query';
import { LeadService } from '@/lib/feature/Leads/api';
import { Platform, ToastAndroid, Alert } from 'react-native';
import { CreateLeadRequest } from '@/lib/feature/Leads/types/lead';
import { LeadResponse } from '@/lib/feature/Leads/types/lead';
import RequestError from '@/lib/shared/types/request-error';

export const useCreateLead = () => {
     return useMutation<LeadResponse, RequestError, CreateLeadRequest, unknown>({
    mutationKey: ['create-lead'],
    mutationFn: LeadService.createLead,
  });
};
