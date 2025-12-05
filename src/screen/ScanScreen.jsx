import React, { useEffect, useState } from "react";
import {
    View,
    Text,
    TouchableOpacity,
    StyleSheet,
    Dimensions,
    Vibration,
    Animated,
} from "react-native";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import { Camera, useCameraDevice, useCodeScanner } from "react-native-vision-camera";
import LinearGradient from "react-native-linear-gradient";
import Sound from "react-native-sound";   // ⭐ ADD THIS

const { width, height } = Dimensions.get("window");
const frameSize = width * 0.75;

export default function QRScannerScreen() {
    const navigation = useNavigation();

    const [hasPermission, setHasPermission] = useState(false);
    const [isScanned, setIsScanned] = useState(false);

    const device = useCameraDevice("back");

    // ⭐ Load beep sound
    const playBeep = () => {
        const beep = new Sound("beep.mp3", Sound.MAIN_BUNDLE, (error) => {
            if (!error) beep.play();
        });
    };



    // ⭐ Scan Line Animation
    const scanAnim = useState(new Animated.Value(0))[0];

    useEffect(() => {
        Animated.loop(
            Animated.sequence([
                Animated.timing(scanAnim, {
                    toValue: frameSize,
                    duration: 1500,
                    useNativeDriver: true,
                }),
                Animated.timing(scanAnim, {
                    toValue: 0,
                    duration: 1500,
                    useNativeDriver: true,
                }),
            ])
        ).start();
    }, []);

    useFocusEffect(
        React.useCallback(() => {
            setIsScanned(false);
        }, [])
    );

    // ⭐ QR Scanner Setup
    const codeScanner = useCodeScanner({
        codeTypes: ["qr"],
        onCodeScanned: (codes) => {
            if (isScanned) return;

            const value = codes[0]?.value || "";

            setIsScanned(true);

            Vibration.vibrate(200);

            playBeep();   // ⭐ BEEP SOUND HERE

            navigation.navigate("LoanAmount", { qrData: value });
        },
    });

    useEffect(() => {
        async function requestPermission() {
            const status = await Camera.requestCameraPermission();
            setHasPermission(status === "granted");
        }
        requestPermission();
    }, []);

    return (
        <View style={styles.container}>

            {/* CAMERA */}
            {device && hasPermission && (
                <Camera
                    style={StyleSheet.absoluteFill}
                    device={device}
                    isActive={!isScanned}
                    codeScanner={codeScanner}
                />
            )}

            {/* DARK OVERLAY */}
            <View style={styles.darkOverlay} />

            {/* FRAME */}
            <View style={styles.scanFrame} />
            <View style={styles.cornerTL} />
            <View style={styles.cornerTR} />
            <View style={styles.cornerBL} />
            <View style={styles.cornerBR} />

            {/* ⭐ MOVING SCAN LINE */}
            <Animated.View
                style={[
                    styles.scanLine,
                    {
                        transform: [{ translateY: scanAnim }],
                    }
                ]}
            />

            {/* TOP TEXT */}
            <View style={styles.topTextBox}>
                <Text style={styles.title}>Scan QR</Text>
                <Text style={styles.subText}>Scan the QR Code to process your payment</Text>
            </View>

            {/* ⭐ SHOW INFO ONLY AFTER SCAN */}
            {isScanned && (
                <View style={[styles.infoBox, { position: "absolute", top: height * 0.45 }]}>
                    <Text style={styles.infoText}>
                        The QR Code will be automatically detected when you{"\n"}
                        position it between the guide lines
                    </Text>
                </View>
            )}

            {/* BOTTOM BUTTON */}
            <View style={styles.bottomContent}>
                <TouchableOpacity style={styles.btnWrap_san}>
                    <LinearGradient
                        colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                        start={{ x: 0, y: 0 }}
                        end={{ x: 1, y: 1 }}
                        style={styles.scanBtn}
                    >
                        <Text style={styles.btnText}>Scanner</Text>
                    </LinearGradient>
                </TouchableOpacity>
            </View>

        </View>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: "#000" },

    darkOverlay: {
        ...StyleSheet.absoluteFillObject,
        backgroundColor: "rgba(0,0,0,0.6)",
    },

    scanFrame: {
        position: "absolute",
        top: height * 0.22,
        alignSelf: "center",
        width: frameSize,
        height: frameSize,
        borderRadius: 15,
    },

    cornerTL: {
        position: "absolute",
        top: height * 0.15,
        left: (width - frameSize) / 2,
        width: 40,
        height: 40,
        borderTopWidth: 4,
        borderLeftWidth: 4,
        borderColor: "#00E0FF",
    },
    cornerTR: {
        position: "absolute",
        top: height * 0.15,
        right: (width - frameSize) / 2,
        width: 40,
        height: 40,
        borderTopWidth: 4,
        borderRightWidth: 4,
        borderColor: "#00E0FF",
    },
    cornerBL: {
        position: "absolute",
        bottom: height * 0.35,
        left: (width - frameSize) / 2,
        width: 40,
        height: 40,
        borderBottomWidth: 4,
        borderLeftWidth: 4,
        borderColor: "#00E0FF",
    },
    cornerBR: {
        position: "absolute",
        bottom: height * 0.35,
        right: (width - frameSize) / 2,
        width: 40,
        height: 40,
        borderBottomWidth: 4,
        borderRightWidth: 4,
        borderColor: "#00E0FF",
    },

    scanLine: {
        position: "absolute",
        top: height * 0.22,
        alignSelf: "center",
        width: frameSize,
        height: 3,
        backgroundColor: "#00E0FF",
        borderRadius: 5,
    },

    topTextBox: {
        position: "absolute",
        top: 40,
        width: "100%",
        alignItems: "center",
    },

    title: {
        fontSize: 24,
        fontWeight: "700",
        color: "#fff",
    },
    subText: {
        fontSize: 14,
        marginTop: 5,
        color: "#ddd",
    },

    infoBox: {
        marginTop: 25,
        backgroundColor: "#D2F7FF",
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderRadius: 12,
        alignSelf: "center",
    },

    infoText: {
        textAlign: "center",
        color: "#3B3B3B",
        fontSize: 13,
    },

    bottomContent: {
        position: "absolute",
        bottom: 50,
        width: "100%",
        alignItems: "center",
    },
    btnWrap_san: { width: "20%" },

    scanBtn: {
        paddingVertical: 15,
        borderRadius: 12,
        alignItems: "center",
    },

    btnText: {
        color: "#fff",
        fontSize: 18,
        fontWeight: "700",
    },
});
