import React, { useState } from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    TextInput,
    ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const PayButton = () => {
    const [selected, setSelected] = useState('emi');
    const navigation = useNavigation();

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>


                {/* Pay EMI Card */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => setSelected('emi')}
                >
                    <View style={styles.cardRow}>
                        {selected === 'emi' ? (
                            <View style={styles.radioActive}>
                                <Icon name="check" size={12} color="#FFF" />
                            </View>
                        ) : (
                            <View style={styles.radio} />
                        )}

                        <View style={{ marginLeft: 10 }}>
                            <Text style={styles.cardTitle}>Pay EMI Amount</Text>
                            <Text style={styles.cardSub}>₹ 6200</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Foreclose Loan */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => setSelected('foreclose')}
                >
                    <View style={styles.cardRow}>
                        {selected === 'foreclose' ? (
                            <View style={styles.radioActive}>
                                <Icon name="check" size={12} color="#FFF" />
                            </View>
                        ) : (
                            <View style={styles.radio} />
                        )}

                        <View style={{ marginLeft: 10 }}>
                            <Text style={styles.cardTitle}>Foreclose Loan</Text>
                            <Text style={styles.cardSub}>₹ 55,000</Text>
                        </View>
                    </View>
                </TouchableOpacity>

                {/* Other Amount */}
                <TouchableOpacity
                    style={styles.card}
                    onPress={() => setSelected('other')}
                >
                    <View style={styles.cardRow}>
                        {selected === 'other' ? (
                            <View style={styles.radioActive}>
                                <Icon name="check" size={12} color="#FFF" />
                            </View>
                        ) : (
                            <View style={styles.radio} />
                        )}

                        <Text style={[styles.cardTitle, { marginLeft: 10 }]}>
                            Enter Other Amount
                        </Text>

                        <TextInput
                            placeholder="₹"
                            placeholderTextColor="#C7C7C7"
                            keyboardType="numeric"
                            style={styles.otherInput}
                            editable={selected === 'other'}
                        />
                    </View>
                </TouchableOpacity>

            </ScrollView>





            {/* Bottom Bar */}
            <View style={styles.bottomBar}>
                <View style={styles.amountRow}>
                    <Text style={styles.amountLabel}>Amount</Text>
                    <Text style={styles.amountValue}>
                        {selected === 'emi'
                            ? '₹ 6200'
                            : selected === 'foreclose'
                                ? '₹ 55000'
                                : '₹ --'}
                    </Text>
                </View>

                {/* Continue Button */}
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PaymentSuccess')}>
                    <LinearGradient
                        colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.button}
                    >
                        <Text style={styles.buttonText}>Pay</Text>
                    </LinearGradient>
                </TouchableOpacity>

            </View>


        </View >
    );
};

export default PayButton;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
        paddingHorizontal: 15,
    },



    card: {
        backgroundColor: '#FFFFFF',
        borderRadius: 12,
        padding: 18,
        borderWidth: 1,
        borderColor: '#EEE',
        marginBottom: 12,
    },

    cardRow: {
        flexDirection: 'row',
        alignItems: 'center',
    },

    radio: {
        width: 20,
        height: 20,
        borderRadius: 10,
        borderWidth: 2,
        borderColor: '#D8D8D8',
    },

    radioActive: {
        width: 20,
        height: 20,
        borderRadius: 10,
        backgroundColor: '#28C76F',
        justifyContent: 'center',
        alignItems: 'center',
    },

    cardTitle: {
        fontSize: 16,
        fontFamily: 'Inter-Regular',
        fontWeight: 700,
        color: '#000',
    },

    cardSub: {
        fontSize: 13,
        color: '#888',
        fontFamily: 'Inter-Regular',
        marginTop: 3,
    },

    otherInput: {
        marginLeft: 'auto',
        borderWidth: 1,
        borderColor: '#EFEFEF',
        borderRadius: 8,
        width: 70,
        height: 35,
        paddingLeft: 12,
        fontSize: 15,
        color: '#000',
    },

    bottomBar: {
        // position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 10,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderColor: '#EEE',
    },

    amountRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    amountLabel: {
        fontSize: 16,
        color: '#777',
        fontFamily: 'Inter-Regular',
    },

    amountValue: {
        fontSize: 16,
        fontWeight: 600,
        color: '#000',
        fontFamily: 'Inter-Regular',
    },



    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: "auto",
        width: "100%",
        alignSelf: "center",
        marginBottom: 7
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: 600,
        fontFamily: 'Inter-Regular',
    },
});
