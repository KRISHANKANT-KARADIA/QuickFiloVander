import { useNavigation } from "@react-navigation/native";
import React from "react";
import {
    View,
    Text,
    StyleSheet,
    Image,
    TouchableOpacity,
    ScrollView,
} from "react-native";
import LinearGradient from "react-native-linear-gradient";
import Icon from "react-native-vector-icons/Feather";

export default function Home() {
    const navigation = useNavigation();
    return (
        < View style={styles.container} >


            {/* Profile Section */}
            <View style={styles.profileRow}>
                <Image
                    source={require("../assets/quick/face.jpg")}
                    style={styles.userImg}
                />

                <View style={{ flex: 1 }}>
                    <Text style={styles.welcome}>Welcome back</Text>
                    <Text style={styles.userName}>Sophia Calzoni</Text>
                </View>

                <View style={styles.bellIcon}>
                    <Icon name="bell" size={20} color="#07C0F6" />
                </View>
            </View>

            <ScrollView showsVerticalScrollIndicator={false}>
                {/* Steps Card */}
                <View style={styles.card}>

                    {/* Left Circle (0%) */}
                    <View style={styles.progressCircle}>
                        <Text style={styles.progressText}>0%</Text>
                    </View>

                    {/* Steps */}
                    <View style={styles.stepsContainer}>

                        {/* Step 1 - Active */}
                        <View style={styles.stepItem}>
                            <View style={[styles.stepCircle, styles.activeStep]}>
                                <View style={styles.dot} />
                            </View>
                            <Text style={styles.stepLabel}>Check{"\n"}Eligibility</Text>
                        </View>

                        {/* Line */}
                        <View style={styles.line} />

                        {/* Step 2 */}
                        <View style={styles.stepItem}>
                            <View style={[styles.stepCircle, styles.inactiveStep]}>
                                <View style={styles.dot} />
                            </View>
                            <Text style={styles.stepLabel}>KYC</Text>
                        </View>

                        {/* Line */}
                        <View style={styles.line} />

                        {/* Step 3 */}
                        <View style={styles.stepItem}>
                            <View style={[styles.stepCircle, styles.inactiveStep]}>
                                <View style={styles.dot} />
                            </View>
                            <Text style={styles.stepLabel}>Profile</Text>
                        </View>

                    </View>
                </View>

                {/* Loan Items */}
                {renderLoanCard(
                    "Consumer Loan",
                    "₹50,000",
                    "12 months",
                    ["#99FFFF", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Personal Loan",
                    "₹2,00,000",
                    "24 months",
                    ["#E4ECC3", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Consumer Loan",
                    "₹50,000",
                    "12 months",
                    ["#99FFFF", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Personal Loan",
                    "₹2,00,000",
                    "24 months",
                    ["#E4ECC3", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Personal Loan",
                    "₹2,00,000",
                    "24 months",
                    ["#E4ECC3", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Consumer Loan",
                    "₹50,000",
                    "12 months",
                    ["#99FFFF", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Personal Loan",
                    "₹2,00,000",
                    "24 months",
                    ["#E4ECC3", "#FFFFFF"]
                )}
                {renderLoanCard(
                    "Consumer Loan",
                    "₹50,000",
                    "12 months",
                    ["#99FFFF", "#FFFFFF"]
                )}


            </ScrollView>


            {/* Bottom Button */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ConditionsHome')}>
                <LinearGradient
                    colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>Check Eligibility</Text>
                </LinearGradient>
            </TouchableOpacity>


        </View>
    );
}

/* Loan Card Component */
const renderLoanCard = (title, amount, duration, headerColor) => (
    <View style={styles.loanCard}>

        <LinearGradient
            colors={headerColor}
            start={{ x: 0, y: 1 }}
            end={{ x: 1, y: 3 }}
            style={styles.loanHeader}
        >
            <Text style={styles.loanTitle}>{title}</Text>
            <Text style={styles.instTxt}>Instant transfer</Text>
        </LinearGradient>

        <View style={styles.loanBody}>
            <View style={styles.lockBox}>
                <Icon name="lock" size={22} color="#07C0F6" />
            </View>

            <View>
                <Text style={styles.smallText}>UP TO</Text>
                <Text style={styles.bigAmount}>{amount}</Text>
                <Text style={styles.duration}>{duration}</Text>
            </View>

            <TouchableOpacity style={styles.moreBtn}>
                <Text style={styles.moreText}>Know more ➜</Text>
            </TouchableOpacity>
        </View>
    </View>
);

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: "white",
        paddingHorizontal: 15,
    },

    /* Header */
    headerRow: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginBottom: 10,
        fontFamily: 'Inter-Regular'
    },
    time: { color: "#000", fontSize: 16, fontFamily: 'Inter-Regular' },
    statusIcons: { flexDirection: "row", fontFamily: 'Inter-Regular' },

    /* Profile */
    profileRow: {
        flexDirection: "row",
        alignItems: "center",
        paddingVertical: 10,
        marginTop: 10,
        fontFamily: 'Inter-Regular'
    },
    userImg: {
        width: 50,
        height: 50,
        borderRadius: 30,
        marginRight: 12
    },
    welcome: {
        fontSize: 13,
        color: "#9D9D9D",
        fontFamily: 'Inter-Regular'
    },
    userName: {
        fontSize: 17,
        fontWeight: "600",
        color: "#000",
        fontFamily: 'Inter-Regular'
    },
    bellIcon: {
        backgroundColor: "#E8F9FF",
        padding: 10,
        borderRadius: 25,
        fontFamily: 'Inter-Regular'
    },

    /* Loan Card */
    loanCard: {
        backgroundColor: "#fff",
        borderRadius: 14,
        marginTop: 16,
        borderWidth: 1,
        borderColor: "#ddddddff",
        fontFamily: 'Inter-Regular'
    },
    loanHeader: {
        padding: 5,
        borderTopLeftRadius: 14,
        borderTopRightRadius: 14,
        flexDirection: "row",
        justifyContent: "space-between",
        paddingInline: 16,
        fontFamily: 'Inter-Regular'
    },
    loanTitle: {
        fontSize: 14,
        fontWeight: "600",
        color: "#000",
        fontFamily: 'Inter-Regular'
    },
    instTxt: {
        color: "#000",
        fontSize: 12,
        fontFamily: 'Inter-Regular'
    },

    loanBody: {
        flexDirection: "row",
        padding: 16,
        alignItems: "center",
        fontFamily: 'Inter-Regular'
    },
    lockBox: {
        width: 60,
        height: 60,
        borderRadius: 14,
        backgroundColor: "#E8F9FF",
        alignItems: "center",
        justifyContent: "center",
        marginRight: 16,
        fontFamily: 'Inter-Regular'
    },
    smallText: {
        fontSize: 10,
        fontWeight: "500",
        color: "#07C0F6",
        fontFamily: 'Inter-Regular'
    },
    bigAmount: {
        fontSize: 18,
        fontWeight: "500",
        color: "#2E5B70",
        fontFamily: 'Inter-Regular'
    },
    duration: {
        color: "#888",
        fontSize: 12,
        fontWeight: "500",
        fontFamily: 'Inter-Regular'
    },

    moreBtn: { marginLeft: "auto", fontFamily: 'Inter-Regular' },
    moreText: {
        color: "#07C0F6",
        fontWeight: "600",
        fontFamily: 'Inter-Regular'
    },

    /* Bottom Button */
    bottomButton: {
        paddingVertical: 14,
        borderRadius: 12,
        alignItems: "center",
        marginVertical: 25,
        fontFamily: 'Inter-Regular'
    },
    btnText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: 'Inter-Regular'
    },

    card: {
        backgroundColor: "#F3FEFF",
        padding: 18,
        flexDirection: "row",
        borderRadius: 14,
        paddingVertical: 25,
        marginTop: 12,
        elevation: 2,
        borderWidth: 1,
        borderColor: "#07C0F6",
        fontFamily: 'Inter-Regular'
    },

    /* Large Progress Circle */
    progressCircle: {
        padding: 20,
        backgroundColor: "#A6F9FF",
        borderRadius: 100,
        borderWidth: 1,
        borderColor: "#07C0F6",
        alignItems: "center",
        justifyContent: "center",
        alignSelf: "center",
        fontFamily: 'Inter-Regular'
    },
    progressText: {
        color: "#0286A0",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: 'Inter-Regular'
    },

    /* Steps container */
    stepsContainer: {
        flexDirection: "row",
        flex: 1,
        justifyContent: "space-around",
        marginLeft: 10,
        fontFamily: 'Inter-Regular'
    },

    /* Single Step */
    stepItem: {
        alignItems: "center",
        fontFamily: 'Inter-Regular'
    },

    /* Circle styles */
    stepCircle: {
        width: 30,
        height: 30,
        borderRadius: 20,
        justifyContent: "center",
        alignItems: "center",
        fontFamily: 'Inter-Regular'
    },
    activeStep: {
        backgroundColor: "#00B9FF",
        fontFamily: 'Inter-Regular'
    },
    inactiveStep: {
        backgroundColor: "#D4EDFF",
        fontFamily: 'Inter-Regular'
    },

    /* Inside dot */
    dot: {
        width: 6,
        height: 6,
        borderRadius: 5,
        backgroundColor: "#ffffff",
        fontFamily: 'Inter-Regular'
    },

    /* Step Label */
    stepLabel: {
        textAlign: "center",
        marginTop: 6,
        fontSize: 12,
        color: "#3C3C3C",
        fontWeight: "500",
        fontFamily: 'Inter-Regular'
    },

    /* Connector Line */
    line: {
        width: 40,
        height: 1.2,
        backgroundColor: "#D2EEFF",
        alignSelf: "baseline",
        marginTop: 15,
        fontFamily: 'Inter-Regular'
    },

    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: "auto",
        width: "100%",
        alignSelf: "center",
        marginBottom: 7,
        fontFamily: 'Inter-Regular'
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: 600,
        fontFamily: 'Inter-Regular',
    },
});

