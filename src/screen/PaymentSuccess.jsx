import { useNavigation } from '@react-navigation/native';
import React, { useRef, useState, useEffect } from 'react';
import { View, Text, StyleSheet, StatusBar, Animated, TouchableOpacity } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import Icon from 'react-native-vector-icons/Feather';
import LottieView from 'lottie-react-native';
import Sound from 'react-native-sound'; // ⭐ Sound import

const PaymentSuccessScreen = () => {
    const animationRef = useRef(null);
    const [showConfetti, setShowConfetti] = useState(true); // Automatically show on mount
    const slideAnim = useRef(new Animated.Value(200)).current;
    const navigation = useNavigation();

    // ⭐ Play payment sound
    const playPaymentSound = () => {
        const sound = new Sound('payment', Sound.MAIN_BUNDLE, (error) => {
            if (error) {
                console.log('Failed to load the sound', error);
                return;
            }
            sound.play((success) => {
                if (!success) console.log('Sound playback failed');
                sound.release(); // Clean memory
            });
        });
    };

    useEffect(() => {
        if (animationRef.current) {
            animationRef.current.play();
            playPaymentSound(); // Play sound when animation starts
        }
    }, []);

    const onConfettiFinish = () => {
        // ⭐ Optionally play sound here too if you want at end
        // playPaymentSound();

        setShowConfetti(false);

        // Slide-up animation for main content
        Animated.timing(slideAnim, {
            toValue: 0,
            duration: 600,
            useNativeDriver: true,
        }).start();
    };

    return (
        <View style={styles.container}>
            <StatusBar barStyle="dark-content" backgroundColor="#fff" />

            {/* Confetti Animation */}
            {showConfetti && (
                <LottieView
                    ref={animationRef}
                    source={require('../assets/confetti.json')}
                    autoPlay
                    loop={false}
                    onAnimationFinish={onConfettiFinish}
                    style={styles.lottie}
                />
            )}

            {/* Main Content */}
            {!showConfetti && (
                <Animated.View style={[styles.content, { transform: [{ translateY: slideAnim }] }]}>
                    <View style={styles.iconContainer}>
                        <View style={styles.iconContainerpart}>
                            <Icon name="check" size={40} color="#fff" />
                        </View>
                    </View>

                    <Text style={styles.title}>Payment Successful</Text>
                    <Text style={styles.transaction}>Transaction ID: 125839963362792</Text>

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate('ViewLoan')}>
                        <LinearGradient
                            colors={['#07C0F6', '#07C0F6', '#CBF6A7']}
                            start={{ x: 0, y: 0 }}
                            end={{ x: 1, y: 1 }}
                            style={styles.button}
                        >
                            <Text style={styles.buttonText}>View Loan</Text>
                        </LinearGradient>
                    </TouchableOpacity>
                </Animated.View>
            )}
        </View>
    );
};

export default PaymentSuccessScreen;

const styles = StyleSheet.create({
    container: { flex: 1, backgroundColor: '#fff' },
    content: { flex: 1, justifyContent: 'center', alignItems: 'center', position: 'absolute', width: '100%', height: '100%' },
    iconContainer: { width: 70, height: 70, backgroundColor: '#28C76F', borderRadius: 50, justifyContent: 'center', alignItems: 'center', marginBottom: 20 },
    iconContainerpart: { width: 90, height: 90, backgroundColor: '#4ad789a0', borderRadius: 50, justifyContent: 'center', alignItems: 'center' },
    title: { fontSize: 20, fontFamily: 'Inter-Regular', fontWeight: '600', color: '#000', marginBottom: 6 },
    transaction: { fontSize: 14, fontFamily: 'Inter-Regular', color: '#444', marginBottom: 20 },
    button: { paddingVertical: 14, borderRadius: 8, alignItems: 'center', width: '90%' },
    buttonText: { color: '#fff', fontSize: 16, fontFamily: 'Inter-Regular', fontWeight: '600' },
    lottie: { position: 'absolute', width: 400, height: 400, top: -50, alignSelf: 'center' },
});
