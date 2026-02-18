import { StatusBar } from 'expo-status-bar';
import { Text, View, TouchableOpacity, ScrollView } from 'react-native';
import { useState, useEffect, useRef } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';

export default function App() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [laps, setLaps] = useState([]);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime(prevTime => prevTime + 10);
      }, 10);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isRunning]);

  const handleStartStop = () => {
    setIsRunning(!isRunning);
  };

  const handleLapReset = () => {
    if (isRunning) {
      // Lap
      setLaps([time, ...laps]);
    } else {
      // Reset
      setTime(0);
      setLaps([]);
    }
  };

  const formatTime = (milliseconds) => {
    const totalSeconds = Math.floor(milliseconds / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const ms = Math.floor((milliseconds % 1000) / 10);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(ms).padStart(2, '0')}`;
  };

  const getLapTime = (index) => {
    if (index === 0) {
      return laps[0];
    }
    return laps[index] - laps[index - 1];
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView className="flex-1 bg-black">
        <StatusBar style="light" />

        <View className="flex-1 pt-10">
          {/* Timer Display */}
          <View className="items-center py-16">
            <Text className="text-[84px] font-extralight text-white tracking-tight" style={{ fontVariant: ['tabular-nums'] }}>
              {formatTime(time)}
            </Text>
          </View>

          {/* Lap Times List */}
          <ScrollView className="flex-1 mx-5 mb-5" contentContainerStyle={{ paddingTop: 10 }}>
            {laps.map((lap, index) => (
              <View
                key={index}
                className="flex-row justify-between py-3 px-5 border-b border-gray-800"
                style={{ borderBottomWidth: 0.5 }}
              >
                <Text className="text-lg text-white font-normal">
                  Lap {laps.length - index}
                </Text>
                <Text className="text-lg text-white font-normal" style={{ fontVariant: ['tabular-nums'] }}>
                  {formatTime(getLapTime(laps.length - 1 - index))}
                </Text>
              </View>
            ))}
          </ScrollView>

          {/* Buttons */}
          <View className="flex-row justify-between px-8 pb-12">
            {/* Lap/Reset Button */}
            <TouchableOpacity
              className={`w-[85px] h-[85px] rounded-full justify-center items-center border-2 ${!isRunning && time === 0
                ? 'bg-[#1C1C1E] border-[#2C2C2E] '
                : 'bg-[#1C1C1E] border-[#2C2C2E]'
                }`}
              onPress={handleLapReset}
              disabled={!isRunning && time === 0}
            >
              <Text className={`text-lg font-normal ${!isRunning && time === 0 ? 'text-gray-800' : 'text-white'
                }`}>
                {isRunning ? 'Lap' : 'Reset'}
              </Text>
            </TouchableOpacity>

            {/* Start/Stop Button */}
            <TouchableOpacity
              className={`w-[85px] h-[85px] rounded-full justify-center items-center border-2 ${isRunning
                ? 'bg-[#340B0B] border-[#5C1A1A]'
                : 'bg-[#0A3A27] border-[#0F5132]'
                }`}
              onPress={handleStartStop}
            >
              <Text className={`text-lg font-normal ${isRunning ? 'text-[#FF453A]' : 'text-[#30D158]'
                }`}>
                {isRunning ? 'Stop' : 'Start'}
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}
