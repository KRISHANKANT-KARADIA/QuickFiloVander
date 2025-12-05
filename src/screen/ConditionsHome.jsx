import React, { useState } from "react";
import {
    View,
    Text,
    StyleSheet,
    ScrollView,
    TextInput,
    TouchableOpacity,
    Dimensions,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import CheckBox from "@react-native-community/checkbox";
import { useNavigation } from "@react-navigation/native";


const { width } = Dimensions.get("window");
const ConditionsHome = () => {


    const [accept, setAccept] = useState(false);
    const [otp, setOtp] = useState("");
    const navigation = useNavigation();


    return (
        <ScrollView contentContainerStyle={styles.container}>


            <ScrollView style={styles.scrollBox}>

                <View style={{ alignItems: 'center' }}>
                    <Text style={styles.label_one}>
                        Step 1: Consent Letter
                    </Text>
                </View>

                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>

                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>
                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>

                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>

                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>

                <Text style={styles.lorem}>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Eget ornare quam vel facilisis feugiat amet sagittis arcu, tortor. Sapien, consequat ultrices morbi orci semper sit nulla. Leo auctor ut etiam est, amet aliquet ut vivamus. Odio vulputate est id tincidunt fames.
                </Text>




            </ScrollView>

            <View style={styles.checkboxRow}>
                <CheckBox value={accept} onValueChange={setAccept} tintColors={{ true: "#07C0F6" }} />
                <Text style={styles.checkboxText}>I accept all the condition</Text>
            </View>


            <View style={styles.card}>
                <Text style={styles.label}>OTP</Text>

                <TextInput
                    style={styles.otpInput}
                    keyboardType="number-pad"
                    value={otp}
                    onChangeText={setOtp}
                    placeholder="Enter OTP"
                    placeholderTextColor="#9ea1a5"
                />

                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ScanScreen')}>
                    <LinearGradient
                        colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>Accept & Continue</Text>
                    </LinearGradient>
                </TouchableOpacity>

                <View style={{ alignItems: 'center' }}>
                    <Text style={styles.label_two}>Check for your EMI Eligibility</Text>
                </View>
            </View>
        </ScrollView>
    );
}
export default ConditionsHome


const styles = StyleSheet.create({
    container: {
        flexGrow: 1,
        backgroundColor: "white",
        paddingHorizontal: 15,
        justifyContent: "space-between",
    },
    card: {
        backgroundColor: "#fff",
    },

    scrollBox: {
        height: 200,
        borderWidth: 0.5,
        borderColor: "#eaeaea",
        borderRadius: 8,
        padding: 10,
    },
    lorem: {
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        fontWeight: 400,
        color: "#9CA4AB",
        marginBottom: 10,
        lineHeight: 22,
    },
    checkboxRow: {
        flexDirection: "row",
        alignItems: "center",
        marginTop: 15,
    },
    checkboxText: {
        marginLeft: 10,
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        color: "#444",
    },
    label: {
        marginTop: 15,
        fontSize: 15,
        fontFamily: 'Inter-Regular',
        fontWeight: "500",
    },
    label_one: {
        marginBottom: 10,
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        fontWeight: "600",
        flexDirection: "row",
        justifyContent: 'center'
    },
    label_two: {
        marginBottom: 80,
        fontSize: 17,
        color: "#78828A",
        fontFamily: 'Inter-Regular',
        fontWeight: "500",
        flexDirection: "row",
        justifyContent: 'center'
    },
    otpInput: {
        marginTop: 5,
        borderWidth: 1,
        borderColor: "#e0e0e0",
        borderRadius: 8,
        padding: 12,
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        color: "#000",
    },


    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: "auto",
        width: width * 0.9,
        alignSelf: "center",
        marginBottom: 8
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        fontWeight: "600",
    },
});