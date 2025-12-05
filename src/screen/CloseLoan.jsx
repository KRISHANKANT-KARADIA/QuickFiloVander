import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, StatusBar, ScrollView } from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const CloseLoan = () => {
    const navigation = useNavigation();


    const LoanCard = ({ title, amount }) => (
        <View style={styles.card}>
            <View>
                <Text style={styles.cardTitle}>{title}</Text>
                <Text style={styles.cardSubtitle}>Total loan ₹ {amount}</Text>
            </View>

            <View style={{ flexDirection: "row", alignItems: "center" }}>

                <Text style={styles.viewMore}>View More</Text>
                <Icon name="chevron-right" size={20} color="#000" />

            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <ScrollView>

                {/* Loan Cards */}
                <View style={{ paddingHorizontal: 15 }}>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                    <TouchableOpacity onPress={() => navigation.navigate('CloseLoan')}>
                        <LoanCard title="Close Loan" amount="45,000" />
                    </TouchableOpacity>
                </View>
            </ScrollView>


            {/* Continue Button */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ActiveLoan')}>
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

    );
};

export default CloseLoan;

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: 'white',
    },


    card: {
        backgroundColor: '#fff',
        width: '100%',
        padding: 18,
        borderRadius: 12,
        marginBottom: 20,
        elevation: 1,
        flexDirection: 'row',
        justifyContent: 'space-between',
        borderColor: '#eee',
        borderWidth: 1,
    },

    cardTitle: {
        fontSize: 14,
        fontWeight: '700',
        fontFamily: 'Inter-Regular',
        color: '#000'
    },

    cardSubtitle: {
        marginTop: 3,
        fontSize: 13,
        color: '#777',
        fontFamily: 'Inter-Regular',
    },

    viewMore: {
        fontSize: 13,
        color: '#000',
        fontFamily: 'Inter-Regular',
    },

    bottomContainer: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 20,
        backgroundColor: '#fff',
        borderTopWidth: 1,
        borderColor: '#eee',
        fontFamily: 'Inter-Regular',
    },



    button: {
        paddingVertical: 14,
        borderRadius: 8,
        alignItems: "center",
        marginTop: "auto",
        width: "95%",
        alignSelf: "center",
        marginBottom: 7,
        fontFamily: 'Inter-Regular',
    },
    buttonText: {
        color: "#fff",
        fontSize: 16,
        fontWeight: "600",
        fontFamily: 'Inter-Regular',
    },
});
