import React from 'react';
import {
    View,
    Text,
    StyleSheet,
    TouchableOpacity,
    ScrollView,
} from 'react-native';
import Icon from 'react-native-vector-icons/Feather';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';

const ActiveLoan = () => {
    const navigation = useNavigation();
    const ScheduleCard = ({ amount, date, status }) => (

        <View style={styles.scheduleCard}>
            <View style={{ justifyContent: "space-between", flexDirection: 'row', alignItems: 'center' }}>
                <View>
                    <Text style={styles.amountText}>Loan Amount : ₹ {amount}</Text>
                    <Text style={styles.dateText}>Date : {date}</Text>
                </View>

                <View>
                    <View style={{ justifyContent: 'center' }}>
                        {status === 'Paid' ? (
                            <Text style={styles.paidText}>Paid</Text>
                        ) : (
                            <View style={styles.payNowTag}>
                                <Text style={styles.payNowText}>Pay Now</Text>
                            </View>
                        )}
                    </View>
                </View>
            </View>
        </View>
    );

    return (
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false}>

                {/* Loan Info Card */}
                <View style={styles.infoCard}>
                    <View style={styles.row}>
                        <View>
                            <Text style={styles.infoValue}>Loan Amount</Text>
                            <Text style={styles.infoLabel}>₹ 50,000</Text>
                        </View>

                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.infoValue}>EMI Amount</Text>
                            <Text style={styles.infoLabel}>₹ 6,222</Text>
                        </View>
                    </View>

                    <View style={[styles.row, { marginTop: 14 }]}>
                        <View>
                            <Text style={styles.infoValue}>Loan ID</Text>
                            <Text style={styles.infoLabel}>238900657</Text>
                        </View>

                        <View style={{ alignItems: 'flex-end' }}>
                            <Text style={styles.infoValue}>Loan Date</Text>
                            <Text style={styles.infoLabel}>12-04-2025</Text>
                        </View>
                    </View>

                    <View style={{ marginTop: 18 }}>
                        <Text style={styles.infoValue}>Status</Text>
                        <View style={styles.statusRow}>
                            <Text style={styles.statusText}>Total Dues Paid</Text>
                            <Icon name="check-circle" size={16} color="#30CC6C" />
                        </View>
                    </View>
                </View>

                {/* Repayment Schedule */}
                <Text style={styles.sectionTitle}>Repayment Schedule</Text>

                <View style={styles.timelineBoxOuter}>
                    <View style={styles.verticalLine} />

                    {/* Dot + Card */}
                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 May 2025" status="Paid" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 June 2025" status="Paid" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 July 2025" status="Pending" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 May 2025" status="Paid" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 June 2025" status="Paid" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 May 2025" status="Paid" />
                    </View>

                    <View style={styles.timelineRow}>
                        <View style={styles.dotIcon}>
                            <Icon name="check" size={14} color="#FFF" />
                        </View>
                        <ScheduleCard amount="6200" date="20 June 2025" status="Paid" />
                    </View>
                </View>

                {/* Documents */}
                <Text style={styles.sectionTitle}>Documents</Text>

                <View style={styles.docsRow}>
                    <View style={styles.docCard}>
                        <Icon name="file-text" size={26} color="#00A8FF" />
                        <Text style={styles.docLabel}>Sanction Letter</Text>
                    </View>

                    <View style={styles.docCard}>
                        <Icon name="folder" size={26} color="#00A8FF" />
                        <Text style={styles.docLabel}>Foreclosure</Text>
                    </View>
                </View>

            </ScrollView>

            {/* Continue Button */}
            <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('PayButton')}>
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

export default ActiveLoan;

const styles = StyleSheet.create({
    container: {
        flex: 1, backgroundColor: '#FFF',
        paddingHorizontal: 15,
    },

    infoCard: {
        backgroundColor: '#F4FDFF',
        padding: 18,
        borderRadius: 12,
        borderColor: '#D8F6FF',
        borderWidth: 1,
    },

    row: {
        flexDirection: 'row',
        justifyContent: 'space-between',
    },

    infoLabel: {
        fontSize: 13,
        fontFamily: 'Inter-Regular',
        color: '#888',
    },

    infoValue: {
        marginTop: 3,
        fontSize: 15,
        fontFamily: 'Inter-Regular',
        fontWeight: 700,
        color: '#000',
    },

    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 6,
        marginTop: 4,
    },

    statusText: {
        color: '#07C0F6',
        fontSize: 14,
        fontFamily: 'Inter-Regular',
        fontWeight: 600,
    },

    sectionTitle: {
        fontSize: 18,
        marginTop: 25,
        marginBottom: 10,
        // marginLeft: 20,
        fontWeight: 700,
        fontFamily: 'Inter-Regular',
        color: '#000',
    },

    timelineBoxOuter: {
        marginLeft: 20,
        marginTop: 10,
    },

    verticalLine: {
        position: 'absolute',
        width: 2,
        backgroundColor: '#30CC6C',
        height: '100%',
        left: -11,
        top: 8,
    },

    timelineRow: {
        flexDirection: 'row',
        alignItems: 'flex-start',
        marginBottom: 25,
        width: "98%",

    },


    dotIcon: {
        width: 20,
        height: 20,
        borderRadius: 100,
        backgroundColor: '#30CC6C',
        justifyContent: 'center',
        alignItems: 'center',
        left: -20,
    },

    scheduleCard: {
        flex: 1,
        backgroundColor: '#FFFFFF',
        padding: 15,
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#EEE',
        elevation: 1,
        shadowColor: '#000',
        shadowOpacity: 0.08,
        shadowOffset: { width: 0, height: 2 },
        shadowRadius: 4,
    },

    amountText: {
        fontSize: 15,
        fontFamily: 'Inter-Regular',
        fontWeight: 500,
        color: '#000',
    },

    dateText: {
        marginTop: 3,
        fontSize: 10,
        fontFamily: 'Inter-Regular',
        fontWeight: 400,
        color: '#777',
    },

    paidText: {
        fontSize: 13,
        fontWeight: 600,
        fontFamily: 'Inter-Regular',
        color: '#30CC6C',
    },

    payNowTag: {
        backgroundColor: '#E6FFF1',
        paddingHorizontal: 12,
        paddingVertical: 4,
        borderRadius: 6,
    },

    payNowText: {
        color: '#30CC6C',
        fontSize: 13,
        fontWeight: 600,
        fontFamily: 'Inter-Regular',
    },

    docsRow: {
        flexDirection: 'row',
        gap: 15,
        marginTop: 10,
    },

    docCard: {
        flex: 1,
        height: 85,
        backgroundColor: '#F4FDFF',
        borderRadius: 12,
        borderWidth: 1,
        borderColor: '#D8F6FF',
        justifyContent: 'center',
        alignItems: 'center',
    },

    docLabel: {
        marginTop: 6,
        fontSize: 12.5,
        color: '#000',
    },

    bottomBar: {
        position: 'absolute',
        bottom: 0,
        width: '100%',
        padding: 18,
        backgroundColor: '#FFF',
        borderTopWidth: 1,
        borderColor: '#EEE',
    },

    payButton: {
        paddingVertical: 14,
        borderRadius: 10,
    },

    payText: {
        textAlign: 'center',
        color: '#FFF',
        fontSize: 17,
        fontWeight: '600',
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
