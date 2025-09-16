export type ApiError = {
  statusCode: number
  error: {
    message: string
    [key: string]: unknown
  }
}

export type PatientResponse = {
  type: string
  message: string
  response: Response
}

type Response = {
  list: PatientInfo[]
  my: PatientInfo
}

type PatientInfo = {
  userid: string
  mobilenumber: string
  emailaddress: string
  fname: string
  lname: string
  dobad: string
  dobbs: string
  gender: string
  distritid: string
  vdcid: string
  wardno: string
  address: string
  password: null
  createddate: string
  createdtime: string
  createdmachinetype: string
  createdmachineno: string
  createdmobileno?: string
  createdipaddress: string
  status: string
  countrycode: string
  defaultpassword: null
  datapostdatetime: string
  mobileconfirmed: string
  defaultpassupdateddate?: string
  otp?: string
  user_type: string
  userrelationid: string
  relationid: string
  devicetype?: string
  deviceid?: string
  appversion?: string
  relationmobile: string
  usercode: string
  appname: string
  image: string
  isaddrelative: string
  phone?: string
  logintype: string
  locationid?: string
  bloodgroup?: string
  mname?: string
  adminorgid?: string
  reset_password: string
  apikey: string
  isrealdob: string
  is_active: string
  isnijamatistaff: string
  nijamatimemberno?: string
  remarks?: string
  districtname: string
  fieldaction?: string
  isactive: string
  isoldpatient_flow: string
  hospitalno: string
  relativemidasuserid: string
  mobileno: string
  relationname: string
  midasid?: string
  orgid?: string
  vdcname?: string
}
