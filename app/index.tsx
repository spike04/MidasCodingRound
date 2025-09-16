import { GetAllPatientRecords } from '@/features/patient-record/api/all-patient-record'
import { Stack, useRouter } from 'expo-router'
import { Eye, Plus, Trash } from 'lucide-react-native'
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export default function Index() {
  const { data, isLoading, error } = GetAllPatientRecords()
  const router = useRouter()

  console.log(JSON.stringify(data, null, 2))
  console.log('isLoading', isLoading)
  console.log('error', error)

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center">
        <ActivityIndicator />
      </View>
    )
  }

  if (error) {
    return (
      <View className="flex-1 items-center justify-center">
        <Text>Error occured while fetching patient information</Text>
      </View>
    )
  }

  return (
    <SafeAreaView edges={['bottom']} className="flex-1">
      <Stack.Screen options={{ headerTitle: 'Patient List' }} />
      <View className="flex-1">
        <View className="p-4">
          <Text className="text-orange-600 font-semibold mb-4">
            Please select a patient for whom you want to take appointment for
          </Text>

          <FlatList
            data={data?.response.list}
            renderItem={({ item }) => (
              <View className="p-4 bg-white rounded-md border border-gray-200">
                <View className="flex-col gap-2">
                  <View className="flex-row justify-between items-center">
                    <Text className="font-semibold">
                      {item.fname} {item.lname} ({item.relationname})
                    </Text>
                    <View className="flex-row gap-2">
                      <TouchableOpacity onPress={() => alert('Delete???')}>
                        <Trash size={20} />
                      </TouchableOpacity>
                      <TouchableOpacity onPress={() => alert('View Details')}>
                        <Eye size={20} />
                      </TouchableOpacity>
                    </View>
                  </View>
                  <View className="flex-row">
                    <View className="px-4 py-1 bg-emerald-700 inline-block rounded-lg">
                      <Text className="text-sm font-semibold text-white">
                        {item.relationname}
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            )}
          />
        </View>
        <View className="absolute bottom-4 right-4 flex-row items-center gap-2">
          <View className="bg-emerald-700 px-4 py-2 rounded-lg">
            <Text className="text-white">Add Patient</Text>
          </View>
          <TouchableOpacity
            onPress={() => router.push('/add-family-member')}
            className="bg-emerald-700 rounded-full size-16 flex items-center justify-center"
          >
            <Plus color="white" />
          </TouchableOpacity>
        </View>
      </View>
    </SafeAreaView>
  )
}
