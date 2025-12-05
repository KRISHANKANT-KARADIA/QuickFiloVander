import React, { useState } from 'react';
import {
    View,
    Text,
    TextInput,
    StyleSheet,
    SafeAreaView,
    TouchableOpacity,
    Modal,
} from 'react-native';

import LinearGradient from 'react-native-linear-gradient';
import Slider from '@react-native-community/slider';
import { Vibration } from 'react-native';
import { useNavigation } from '@react-navigation/native';



export default function LoanAmount() {
    const [loanAmount, setLoanAmount] = useState(35000);
    const [tenure, setTenure] = useState(9);
    const [modalVisible, setModalVisible] = useState(false);
    const [message, setMessage] = useState('');
    const navigation = useNavigation();
    const instalment = loanAmount ? Math.round(loanAmount / tenure) : 0;

    Vibration.vibrate(50);

    const showPopup = (msg) => {
        setMessage(msg);
        setModalVisible(true);
    };

    const handleSummaryPress = () => {
        showPopup("This is only UI preview.");
    };

    return (
        <SafeAreaView style={styles.container}>

            {/* Header */}
            <LinearGradient
                colors={['#07C0F6', '#CBF6A7', '#CBF6A7']}
                start={{ x: 0, y: 1 }}
                end={{ x: 1, y: 3 }}
            >
                <View style={styles.header}>
                    <Text style={styles.headerText}>Loan Amount</Text>

                    <View style={styles.amountContainer}>
                        <Text style={styles.rupeeSymbol}>₹</Text>
                        <TextInput
                            style={styles.amountInput}
                            keyboardType="numeric"
                            value={loanAmount.toString()}
                            maxLength={6}
                            onChangeText={(text) => {
                                const num = text.replace(/[^0-9]/g, '');
                                setLoanAmount(num);
                            }}
                        />
                    </View>

                    <Text style={styles.instalment}>
                        Instalment = ₹ {instalment} × {tenure} Months
                    </Text>
                </View>
            </LinearGradient>

            {/* Select Loan Amount (NEW SECTION) */}
            <View style={styles.bottompart}>
                <Text style={styles.selectLabel}>Select Loan Amount:</Text>

                <View style={{ width: '90%', alignSelf: 'center' }}>
                    <Slider
                        style={styles.slider}
                        minimumValue={35000}
                        maximumValue={50000}
                        step={500}
                        value={loanAmount}
                        minimumTrackTintColor="#03A9F4"
                        maximumTrackTintColor="#000000"
                        thumbTintColor="#00D26A"
                        onValueChange={(value) => setLoanAmount(Math.round(value))}
                    />

                    <View style={styles.rangeContainer}>
                        <Text style={styles.rangeText}>₹ 35,000</Text>
                        <Text style={styles.rangeText}>₹ 50,000</Text>
                    </View>
                </View>
            </View>

            <View style={styles.bottompartTwo}>
                {/* Select Tenure */}
                <Text style={styles.label}>Select Tenure:</Text>

                <View style={styles.tenureContainer}>
                    <TouchableOpacity
                        style={styles.tenureButton}
                        onPress={() => {
                            Vibration.vibrate(60);   // <-- VIBRATE
                            tenure > 1 && setTenure(tenure - 1);
                        }}
                    >
                        <Text style={styles.tenureButtonText}>−</Text>
                    </TouchableOpacity>

                    <View style={styles.tenureDisplay}>
                        <Text style={styles.tenureValue}>{tenure}</Text>
                        <Text style={styles.tenureText}>Months</Text>
                    </View>

                    <TouchableOpacity
                        style={styles.tenureButton}
                        onPress={() => {
                            Vibration.vibrate(60);   // <-- VIBRATE
                            tenure < 12 && setTenure(tenure + 1);
                        }}
                    >
                        <Text style={styles.tenureButtonText}>+</Text>
                    </TouchableOpacity>
                </View>
            </View>




            {/* Continue Button */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('SummaryScreen')}>
                <LinearGradient
                    colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>Continue</Text>
                </LinearGradient>
            </TouchableOpacity>



            {/* Continue Button */}
            {/* <TouchableOpacity style={styles.button} onPress={handleSummaryPress}>
                <LinearGradient
                    colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={styles.button}
                >
                    <Text style={styles.buttonText}>Continue</Text>
                </LinearGradient>
            </TouchableOpacity>


       
            <Modal
                animationType="slide"
                transparent={true}
                visible={modalVisible}
                onRequestClose={() => setModalVisible(false)}
            >
                <View style={styles.modalOverlay}>
                    <View style={styles.modalContent}>
                        <Text style={styles.modalTitle}>Message</Text>
                        <Text style={styles.modalMessage}>{message}</Text>
                        <TouchableOpacity
                            style={styles.closeButton}
                            onPress={() => setModalVisible(false)}
                        >
                            <Text style={styles.closeButtonText}>OK</Text>
                        </TouchableOpacity>
                    </View>
                </View>
            </Modal>  */}

        </SafeAreaView>
    );
}

/**************  STYLES  **************/
const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        justifyContent: 'space-between',
    },

    header: {
        // backgroundColor: '#e6a312c5',
        paddingVertical: 40,
        alignItems: 'center',
        paddingBottom: 100,
    },

    headerText: { color: '#fff', fontSize: 18, fontFamily: 'Inter-Regular', },

    amountContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        borderColor: '#ffffffff',
        borderWidth: 1,
        borderRadius: 30,
        marginTop: 20,
        marginBottom: 10,
        paddingHorizontal: 20,
        paddingVertical: 4,
        backgroundColor: '#3e464748'
    },

    rupeeSymbol: {
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
        fontFamily: 'Inter-Regular',
    },

    amountInput: {
        width: 150,
        color: '#fff',
        fontSize: 22,
        fontWeight: 'bold',
        textAlign: 'center',
        fontFamily: 'Inter-Regular',
    },

    instalment: { color: '#fff', fontSize: 14 },

    bottompart: {
        flex: 1,
        backgroundColor: '#fff',
        paddingVertical: 25,
        alignItems: 'center',
        borderTopLeftRadius: 40,
        borderTopRightRadius: 40,
        marginTop: -50,
        paddingTop: 50,
        fontFamily: 'Inter-Regular',
    },

    bottompartTwo: {
        flex: 1,
        alignItems: 'center',
        marginTop: -150,
        fontFamily: 'Inter-Regular',
    },

    label: { fontSize: 19, fontWeight: '700', color: '#000', marginBottom: 20, fontFamily: 'Inter-Regular', },

    tenureContainer: {
        flexDirection: 'row',
        borderRadius: 10,
        backgroundColor: '#03A9F4',
        alignItems: 'center',
        overflow: 'hidden',
        fontFamily: 'Inter-Regular',
    },

    tenureButton: {
        backgroundColor: '#03A9F4',
        width: 50,
        height: 50,
        borderRadius: 25,
        alignItems: 'center',
        justifyContent: 'center',
        marginHorizontal: 8,
        borderWidth: 2,
        borderColor: '#fff',
        fontFamily: 'Inter-Regular',
    },

    tenureButtonText: { color: '#fff', fontSize: 25, fontWeight: '600', fontFamily: 'Inter-Regular', },

    tenureDisplay: {
        backgroundColor: '#fff',
        paddingHorizontal: 45,
        paddingVertical: 12,
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 80,
        borderWidth: 2,
        borderColor: '#efefefff', fontFamily: 'Inter-Regular',
    },

    tenureValue: { fontSize: 18, fontWeight: 'bold', color: '#000', fontFamily: 'Inter-Regular', },
    tenureText: { fontSize: 12, color: '#666', fontFamily: 'Inter-Regular', },

    summaryButton: {
        backgroundColor: '#000',
        paddingVertical: 15,
        borderRadius: 10,
        alignItems: 'center',
        marginHorizontal: 20,
        marginBottom: 20, fontFamily: 'Inter-Regular',
    },

    summaryButtonText: { color: '#fff', fontSize: 16, fontWeight: '600', fontFamily: 'Inter-Regular', },

    /******** Modal ********/
    modalOverlay: {
        flex: 1,
        backgroundColor: 'rgba(0,0,0,0.4)',
        justifyContent: 'center',
        alignItems: 'center',
    },

    modalContent: {
        backgroundColor: '#fff',
        padding: 25,
        borderRadius: 15,
        width: '80%',
        alignItems: 'center',
    },

    modalTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 10, color: '#000', fontFamily: 'Inter-Regular', },
    modalMessage: { fontSize: 16, textAlign: 'center', marginBottom: 20, fontFamily: 'Inter-Regular', },

    closeButton: {
        backgroundColor: '#000',
        paddingVertical: 10,
        paddingHorizontal: 20,
        borderRadius: 10
    },

    closeButtonText: { color: '#fff', fontWeight: 'bold', fontFamily: 'Inter-Regular', },



    selectLabel: {
        fontSize: 19,
        fontWeight: '700',
        color: '#000',
        marginBottom: 5
    },

    slider: {
        width: '100%',
        height: 40,
        marginTop: 25,
    },

    sliderTrack: {
        height: 10,
        borderRadius: 10,
        marginTop: 20,
    },

    rangeContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: -10,
    },

    rangeText: {
        fontSize: 14,
        color: '#6F6F6F',
        fontFamily: 'Inter-Regular',
    },


    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: "auto",
        width: "95%",
        alignSelf: "center",
        marginBottom: 7
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: 'Inter-Regular',
    },
});
