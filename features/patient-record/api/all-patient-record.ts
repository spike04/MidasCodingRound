import { ApiError, PatientResponse } from '@/types'
import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import qs from 'qs'

export const getAllPatientRecord = async () => {
  const res = await axios.post<PatientResponse>(
    'https://api.mero.doctor/api/v3/user/showrelatives',
    qs.stringify({
      userid: '1000596100',
      orgid: '614',
    }),
    {
      headers: {
        Apiversion: 'v3',
        Appversion: '0.0.30-DEBUG',
        Appversioncode: '56',
        Orgid: '614',
        Apikey: 'de3f1c39f8c03a3401303fdeb9748668',
        'Content-Type': 'application/x-www-form-urlencoded',
        Cookie: '',
      },
    },
  )
  return res.data
}

export const GetAllPatientRecords = () => {
  return useQuery<PatientResponse, ApiError>({
    queryKey: ['all-patients'],
    queryFn: () => getAllPatientRecord(),
  })
}
