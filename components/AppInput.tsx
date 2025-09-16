import FontAwesome from '@expo/vector-icons/FontAwesome'
import Ionicons from '@expo/vector-icons/Ionicons'
import React from 'react'
import {
  KeyboardAvoidingView,
  KeyboardTypeOptions,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from 'react-native'

import SelectDropdown from 'react-native-select-dropdown'

type Props = {
  value: string | undefined
  suffix?: string
  title?: string
  required?: boolean
  placeholder?: string
  error?: string | null
  maxLength?: number
  keyboardType?: KeyboardTypeOptions | undefined
  onChangeText?: ((text: string) => void) | undefined
}

export function AppInput({
  value,
  title,
  required,
  placeholder,
  error,
  suffix,
  maxLength,
  keyboardType = 'default',
  onChangeText,
}: Props) {
  return (
    <View className="flex-col gap-2">
      <View className="flex-row gap-1">
        <Text className="font-semibold">{title || ''}</Text>
        {required && <Text className="text-red-500">*</Text>}
      </View>

      <View className="flex-row gap-4 items-center">
        {suffix && <Text className="font-semibold">{suffix}</Text>}
        <TextInput
          value={value}
          autoCorrect={false}
          className="p-4 border border-gray-400 rounded-md h-14 flex-1"
          keyboardType={keyboardType}
          placeholder={placeholder}
          maxLength={maxLength}
          onChangeText={onChangeText}
        />
      </View>

      {error && <Text className="text-red-500 text-sm">{error}</Text>}
    </View>
  )
}

type GenderInputProps = {
  onGenderSelected: (gender: string) => void
}

export function GenderInput({ onGenderSelected }: GenderInputProps) {
  return (
    <View className="flex-col gap-2">
      <View className="flex-row gap-1">
        <Text className="font-semibold">Gender</Text>
        <Text className="text-red-500">*</Text>
      </View>
      <View className="flex-row gap-3">
        <TouchableOpacity
          className="border border-gray-400 rounded-lg p-3 w-20"
          onPress={() => onGenderSelected('Male')}
        >
          <View className="flex-col gap-2 items-center">
            <Ionicons name="male" size={24} />
            <Text>Male</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="border border-gray-400 rounded-lg p-3 w-20"
          onPress={() => onGenderSelected('Female')}
        >
          <View className="flex-col gap-2 items-center">
            <Ionicons name="female" size={24} />
            <Text className="text-sm">Female</Text>
          </View>
        </TouchableOpacity>

        <TouchableOpacity
          className="border border-gray-400 rounded-lg p-3 w-20"
          onPress={() => onGenderSelected('Other')}
        >
          <View className="flex-col gap-2 items-center">
            <FontAwesome name="transgender-alt" size={24} />
            <Text className="text-sm">Other</Text>
          </View>
        </TouchableOpacity>
      </View>
    </View>
  )
}

type DropDownProps = {
  // selectedValue: string
  data: string[]
  required?: boolean
  onValueChange: (value: string, index: number) => void
  title?: string
  error?: string
  placeholder?: string
}

export function DropDown({
  required,
  data,
  title = 'Year',
  error,
  placeholder,
  onValueChange,
}: DropDownProps) {
  return (
    <KeyboardAvoidingView behavior="padding" className="flex-col gap-2">
      <View className="flex-row gap-1">
        <Text className="font-semibold">{title}</Text>
        {required && <Text className="text-red-500">*</Text>}
      </View>
      <SelectDropdown
        data={data}
        onSelect={(selectedItem, index) => {}}
        renderButton={(selectedItem, isOpened) => {
          return (
            <TouchableOpacity className="flex-row p-4 border border-gray-400 rounded-md justify-between h-14">
              <Text className="text-gray-700">
                {(selectedItem && selectedItem) || placeholder}
              </Text>
              <Ionicons name={isOpened ? 'chevron-up' : 'chevron-down'} />
            </TouchableOpacity>
          )
        }}
        renderItem={(item, index, isSelected) => {
          return (
            <View
              className="p-4"
              style={{
                ...(isSelected && { backgroundColor: '#D2D9DF' }),
              }}
            >
              <Text>{item}</Text>
            </View>
          )
        }}
      />
      {error && <Text className="text-red-500 text-sm">{error}</Text>}
    </KeyboardAvoidingView>
  )
}
