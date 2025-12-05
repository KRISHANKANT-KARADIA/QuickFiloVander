import React from 'react';
import { View, Text, TouchableOpacity, Image, StyleSheet, SafeAreaViewBase } from 'react-native';
import { useNavigation } from '@react-navigation/native';
// import ColorPath from '../constant/ColorPath';
import Entypo from "react-native-vector-icons/Entypo";
import Icon from 'react-native-vector-icons/Feather';
import { SafeAreaView } from 'react-native-safe-area-context';


const CustomHeader = ({ title, showBack = false }) => {
    const navigation = useNavigation();

    return (
        <SafeAreaView style={styles.header}>
            {showBack && (
                <TouchableOpacity
                    onPress={() => navigation.goBack()}
                    style={styles.backBtn}
                >

                    {/* <Entypo name="chevron-thin-left" size={20} color="#67677A" /> */}
                    <Icon name="chevron-left" size={26} color="#000" />
                </TouchableOpacity>
            )}

            <TouchableOpacity onPress={() => navigation.goBack()}>
                <Text style={styles.headerText}>{title}</Text>
            </TouchableOpacity>
        </SafeAreaView>
    );
};

export default CustomHeader;

export const withHeader = (Component, title) => {
    return function Wrapper(props) {
        return (
            <View style={{ flex: 1 }}>
                <CustomHeader title={title} showBack={true} />
                <Component {...props} />
            </View>
        );
    };
};

const styles = StyleSheet.create({
    header: {
        backgroundColor: 'white',
        width: '100%',
        paddingTop: 15,
        paddingBottom: 15,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'center',
        paddingHorizontal: 10,
    },
    backBtn: {
        position: 'absolute',
        left: 10,
        flexDirection: "row",
        alignItems: "center",
        width: 48,
        height: 48,
        borderRadius: 100,
        borderWidth: 1,
        borderColor: '#E5E5E5',
        justifyContent: 'center',
    },

    headerText: {
        color: '#1F2C37',
        fontSize: 18,
        fontWeight: '700',
        textAlign: 'center',
        fontFamily: 'Inter-Regular',
        // fontFamily: 'Inter-Bold'
        letterSpacing: 0.5

    },
    left: {
        width: 25,
        height: 28,
        marginRight: 5,
        tintColor: '#1F2C37',
    },
});
