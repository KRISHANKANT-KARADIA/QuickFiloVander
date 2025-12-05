import { useNavigation } from "@react-navigation/native";
import React from "react";
import { View, Text, StyleSheet, TouchableOpacity, ScrollView, Dimensions } from "react-native";
import LinearGradient from 'react-native-linear-gradient';

const { width } = Dimensions.get("window");


export default function SummaryScreen() {
  const navigation = useNavigation();


  return (
    <ScrollView contentContainerStyle={styles.container}>


      {/* Card */}
      <View style={styles.card}>
        <Row label="Loan Amount" value="₹ 50,000" />
        <Row label="Rate of Interest" value="12%" />
        <Row label="Loan Tenure" value="9 Months" />

        <View style={styles.divider} />

        <Row label="Total Interest" value="₹ 6,000" />
        <Row label="Principal amount" value="₹ 50,000" />
        <Row label="Total amount" value="₹ 56,000" bold />
      </View>

      {/* Continue Button */}
      <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('Conditions')}>
        <LinearGradient
          colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.button}
        >
          <Text style={styles.buttonText}>Continue</Text>
        </LinearGradient>
      </TouchableOpacity>


    </ScrollView>
  );
}

function Row({ label, value, bold }) {
  return (
    <View style={styles.row}>
      <Text style={[styles.label, bold && styles.bold]}>{label}</Text>
      <Text style={[styles.value, bold && styles.bold]}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: "white",
    padding: 16,
    justifyContent: "space-between",
  },
  card: {
    backgroundColor: "#F6FFFF",
    borderRadius: 12,
    padding: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 6,
    elevation: 4,
  },
  row: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginVertical: 8,
  },
  label: {
    fontSize: 15,
    fontFamily: 'Inter-Regular',
    color: "#333",
  },
  value: {
    fontSize: 15,
    fontFamily: 'Inter-Regular',
    fontWeight: "600",
    color: "#4F3D56",
  },
  bold: {
    fontWeight: "700",
    fontSize: 16,
    fontFamily: 'Inter-Regular',
  },
  divider: {
    height: 1,
    backgroundColor: "#eee",
    marginVertical: 10,
  },


  button: {
    // backgroundColor: "#4F3D56",
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: "center",
    marginTop: "auto",
    width: width * 0.9,
    alignSelf: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontFamily: 'Inter-Regular',
    fontWeight: "600",
  },
});
