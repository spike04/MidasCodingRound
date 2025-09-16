import { AppInput, DropDown, GenderInput } from '@/components/AppInput'
import { allDistricts, generateYears, vdcMunicipality } from '@/data'
import {
  setAddress,
  setAge,
  setEmail,
  setFname,
  setGender,
  setLname,
  setMobileno,
  setYear,
} from '@/redux/formSlice'
import { RootState } from '@/redux/store'
import { Stack } from 'expo-router'
import * as React from 'react'
import { ScrollView, Text, TouchableOpacity, View } from 'react-native'
import { useDispatch, useSelector } from 'react-redux'

export default function AddFamilyMember() {
  const { fname, lname, gender, age, year, email, mobileno, wardno, address } =
    useSelector((state: RootState) => state.formAdd)
  const dispatch = useDispatch()

  return (
    <ScrollView className="p-4">
      <Stack.Screen options={{ headerTitle: 'Add Family Member' }} />
      <View className="flex-col gap-4 pb-48">
        <View className="flex-row gap-4">
          <View className="flex-1">
            <AppInput
              value={fname}
              title="First Name"
              required
              placeholder="Enter your first name..."
              error={'Required'}
              onChangeText={(v) => dispatch(setFname(v))}
            />
          </View>
          <View className="flex-1">
            <AppInput
              value={lname}
              title="Last Name"
              required
              placeholder="Enter your last name..."
              error={'Required'}
              onChangeText={(v) => dispatch(setLname(v))}
            />
          </View>
        </View>
        <GenderInput onGenderSelected={(v) => dispatch(setGender(v))} />
        <View className="w-full bg-gray-300 h-1" />
        <View className="flex-row gap-4">
          <View className="flex-1">
            <AppInput
              value={age}
              title="Age"
              required
              placeholder="Age"
              keyboardType="numeric"
              onChangeText={(v) => dispatch(setAge(v))}
            />
          </View>
          <View className="flex-1">
            <DropDown
              data={generateYears()}
              onValueChange={(v, i) => dispatch(setYear(v))}
            />
          </View>
        </View>
        {/* DOB */}
        <AppInput
          value={email}
          onChangeText={(v) => dispatch(setEmail(v))}
          title="Email Address"
          placeholder="Enter email Address"
        />
        <AppInput
          value={mobileno}
          onChangeText={(v) => dispatch(setMobileno(v))}
          title="Phone Number"
          suffix="+977"
          required
          placeholder="Phone Number"
          keyboardType="numeric"
          error={'Phone Number'}
        />
        {/* Relationship dropdown */}
        <DropDown
          title="Relationship"
          required
          placeholder="Relationship"
          onValueChange={(v, i) => {
            console.log(v)
            // Dispatch to set Relationship
          }}
          data={[
            'Relative',
            'My Brother',
            'Mother',
            'Father',
            'Sister',
            'Other',
          ]}
          // error={'Required'}
        />

        <View className="flex-row gap-4">
          <View className="flex-1">
            <DropDown
              title="Select District"
              data={allDistricts}
              required
              placeholder="District"
              onValueChange={(v, i) => {
                // Dispatch to set District
              }}
              // error={'Required'}
            />
          </View>
          <View className="flex-1">
            <DropDown
              title="Select VDC/Municipality"
              required
              placeholder="VDC/Municipality"
              data={vdcMunicipality}
              onValueChange={() => {}}
              // error={'Required'}
            />
          </View>
        </View>

        <View className="flex-row gap-4">
          <View className="flex-1">
            <AppInput
              value={wardno.toString()}
              title="Ward No"
              placeholder="Ward Number"
              required
            />
          </View>
          <View className="flex-1">
            <AppInput
              value={address}
              onChangeText={(v) => setAddress(v)}
              title="Tole"
              placeholder="Tole"
              required
            />
          </View>
        </View>
        <TouchableOpacity
          className="items-center justify-center bg-emerald-700 px-4 py-3 rounded-lg mt-4"
          onPress={() => alert('save')}
        >
          <Text className="text-white font-semibold text-lg">Save</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  )
}
