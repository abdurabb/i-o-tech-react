import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { apiService } from "./axios";
import { useState } from "react";
import { toast } from "react-toastify";
import { useDispatch } from "react-redux";



export const useGetServices = () => {
    return useQuery({
      queryKey: ['getServices',],
  
      queryFn: async () => {
        return await apiService.get(`/services123`);
      },
      retry: 0,
    })
  }

  export const useGetServiceDetails = (id) => {
    return useQuery({
      queryKey: ['getServiceDetails',id],
  
      queryFn: async () => {
        return await apiService.get(`/services123?filters[id][$eq]=${id}`);
      },
      retry: 0,
    })
  }

  export const useGetMembers = () => {
    return useQuery({
      queryKey: ['getMembers',],
  
      queryFn: async () => {
        return await apiService.get(`/get-members?populate=image`);
      },
      retry: 0,
    })
  }