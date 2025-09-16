import { createSlice } from '@reduxjs/toolkit'

type FormState = {
  fname: string
  lname: string
  gender: string // Male
  age: string
  ageType: string // Years
  countrycode: string //977
  year: string
  email: string
  mobileno: string
  relationId: number // 9 map to relation
  address: string
  districtId: number // map to district
  vdcid: number // 1147 map to vdcid
  wardno: number
  addtorelation: string // 'Y'
}

const initialState: FormState = {
  fname: '',
  lname: '',
  gender: '',
  age: '',
  ageType: 'Years',
  countrycode: '977',
  year: '1960',
  email: '',
  mobileno: '9800687876',
  relationId: 9,
  address: '',
  districtId: 45,
  vdcid: 1147,
  wardno: 0,
  addtorelation: 'Y',
}

export const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    setFname: (state, action) => {
      state.fname = action.payload
    },
    setLname: (state, action) => {
      state.lname = action.payload
    },
    setGender: (state, action) => {
      state.gender = action.payload
    },
    setAge: (state, action) => {
      state.age = action.payload
    },
    setAgeType: (state, action) => {
      state.ageType = action.payload
    },
    setCountrycode: (state, action) => {
      state.countrycode = action.payload
    },
    setYear: (state, action) => {
      state.year = action.payload
    },
    setEmail: (state, action) => {
      state.email = action.payload
    },
    setMobileno: (state, action) => {
      state.mobileno = action.payload
    },
    setRelationId: (state, action) => {
      state.relationId = 9
    },
    setAddress: (state, action) => {
      // Here we need to format
      state.address = action.payload
    },
    setDistrictId: (state, action) => {
      state.districtId = 1147
    },
    setVdcid: (state, action) => {
      state.vdcid = 12 // Addin default value
    },
    setWardno: (state, action) => {
      state.wardno = action.payload
    },
  },
})

export const {
  setFname,
  setLname,
  setGender,
  setAge,
  setYear,
  setEmail,
  setMobileno,
  setRelationId,
  setDistrictId,
  setVdcid,
  setWardno,
  setAddress,
} = formSlice.actions

export default formSlice.reducer
