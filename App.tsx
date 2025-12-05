import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { withHeader } from './src/components/CustomHeader';
import SplashScreen from './src/components/SplashScreen.jsx';
import Home from './src/screen/Home';
import ConditionsHome from './src/screen/ConditionsHome';

import Conditions from './src/screen/Conditions';

import ScanScreen from './src/screen/ScanScreen';
import SummaryScreen from './src/screen/SummaryScreen';
import LoanAmount from './src/screen/LoanAmount';
import PaymentSuccess from './src/screen/PaymentSuccess';

import ViewLoan from './src/screen/ViewLoan';
import ActiveLoan from './src/screen/ActiveLoan';
import PayButton from './src/screen/PayButton';
import CloseLoan from './src/screen/CloseLoan';

const Stack = createNativeStackNavigator();


const App = () => {

  const [showSplashScreen] = useState(true);


  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {showSplashScreen && (
          <Stack.Screen name="SplashScreen" component={SplashScreen} />
        )}

        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="ConditionsHome" component={withHeader(ConditionsHome, 'Terms and Conditions')} />



        <Stack.Screen name="ScanScreen" component={ScanScreen} />
        <Stack.Screen name='LoanAmount' component={LoanAmount} />
        <Stack.Screen name="SummaryScreen" component={withHeader(SummaryScreen, 'Summary & Charges')} />
        <Stack.Screen name="Conditions" component={withHeader(Conditions, 'Terms and Conditions')} />
        <Stack.Screen name="PaymentSuccess" component={PaymentSuccess} />

        <Stack.Screen name="ViewLoan" component={withHeader(ViewLoan, 'View Loan')} />
        <Stack.Screen name="ActiveLoan" component={withHeader(ActiveLoan, 'Active Loan')} />
        <Stack.Screen name="CloseLoan" component={withHeader(CloseLoan, 'Close Loan')} />

        <Stack.Screen name='PayButton' component={withHeader(PayButton, 'Pay Button')} />



      </Stack.Navigator>
    </NavigationContainer>

  )
}

export default App