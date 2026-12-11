import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View, TouchableOpacity, Image } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import CheckBox from '@react-native-community/checkbox';

const Stack = createNativeStackNavigator();

function AboutUs({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>About Us</Text>

      <Text style={styles.screenText}>WELCOME TO EMPOWERING THE NATION</Text>
      <Image
        source={require('./images/ETNLogo.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>
        For "Empowering the Nation," a small-to-midsize firm (SME) founded by Precious Radebe in 2018, this study offers
        thorough advice for creating a website and mobile application. In order to improve their employability and provide them
        the chance to launch their own enterprises, the SME offers vocational training to gardeners and domestic workers in Johannesburg.
        Advertising, information inquiries, service quotes, and course registration would all be made easier by the suggested digital channels.
      </Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.customButton}
          onPress={() => navigation.navigate('OurSixMonthCourses')}
        >
          <Text style={styles.customButtonText}>Go to Six Month Courses</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.customButton}
          onPress={() => navigation.navigate('OurSixWeekCourses')}
        >
          <Text style={styles.customButtonText}>Go to Six Week Courses</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function ContactUs({ navigation }) {
  const [NameandSurname, setNameandSurname] = useState('');
  const [Email, setEmail] = useState('');
  const [PhoneNumber, setPhoneNumber] = useState('');
  const [Enquiry, setEnquiry] = useState('');

  const handleSubmit = () => {
    if (NameandSurname && Email && PhoneNumber && Enquiry) {
      navigation.navigate('AboutUs', {
        NameandSurnameSend: NameandSurname,
        EmailSend: Email,
        PhoneNumberSend: PhoneNumber,
        EnquirySend: Enquiry,
      });
    } else {
      alert('Please ensure you have entered everything above.');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Contact Us</Text>
      <Image
        source={require('./images/ContactUs.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.subheadingText}>
        {'\n'}Phone numbers:
        {'\n'}•072 223 4567
        {'\n'}•012 592 4421

        {'\n'}•Email address:
       {'\n'}•EmpowerTN@outlook.co.za

       {'\n'}Physical addresses:
       {'\n'}•23 Samson Street, Sandton, Johannesburg, 0172
       {'\n'}•12 Damina Street, Midrand, Johannesburg, 0165
       {'\n'}•2341 Alina Street, Roodepoort, Johannesburg, 0178







</Text>
      <Text style={styles.subheadingText}>Name and Surname:</Text>
      <TextInput
        style={styles.inputBox}
        placeholder="Enter Name and Surname"
        value={NameandSurname}
        onChangeText={(text) => setNameandSurname(text)}
      />

      <Text style={styles.subheadingText}>Email:</Text>
      <TextInput
        style={styles.inputBox}
        placeholder="Enter Email"
        value={Email}
        onChangeText={(text) => setEmail(text)}
      />

      <Text style={styles.subheadingText}>Phone Number:</Text>
      <TextInput
        style={styles.inputBox}
        placeholder="Enter Phone Number"
        value={PhoneNumber}
        onChangeText={(text) => setPhoneNumber(text)}
      />

      <Text style={styles.subheadingText}>Enquiry:</Text>
      <TextInput
        style={styles.inputBox}
        placeholder="Enter Enquiry"
        value={Enquiry}
        onChangeText={(text) => setEnquiry(text)}
      />
      
      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={handleSubmit}>
          <Text style={styles.customButtonText}>Submit</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Home({ route }) {
  const { NameandSurnameSend, EmailSend, PhoneNumberSend, EnquirySend } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.headingText}>Name and Surname: {NameandSurnameSend}</Text>
      <Text style={styles.headingText}>Email: {EmailSend}</Text>
      <Text style={styles.headingText}>Phone Number: {PhoneNumberSend}</Text>
      <Text style={styles.headingText}>Enquiry: {EnquirySend}</Text>
    </View>
  );
}

function OurSixMonthCourses({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Six Month Courses</Text>
      <Image
        source={require('./images/SixMonthCourse.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Click on the buttons below to display the details for each.</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('FirstAid')}>
          <Text style={styles.customButtonText}>First Aid</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('Sewing')}>
          <Text style={styles.customButtonText}>Sewing</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('Landscaping')}>
          <Text style={styles.customButtonText}>Landscaping</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('LifeSkills')}>
          <Text style={styles.customButtonText}>Life Skills</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function FirstAid({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>First Aid Course</Text>
      <Image
        source={require('./images/FirstAid.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R1500</Text>
      <Text style={styles.headingText}>
        Purpose: To provide first aid awareness and basic life support.
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Wounds and bleeding 
        {'\n'}• Burns and fractures
        {'\n'}• Emergency scene management
        {'\n'}• Cardio-Pulmonary Resuscitation (CPR)
        {'\n'}• Respiratory distress (e.g., Choking, blocked airway)
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Sewing({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Sewing Course</Text>
      <Image
        source={require('./images/SewingCourse.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R1500</Text>
      <Text style={styles.headingText}>
        Purpose: To provide alterations and new garment tailoring services.
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Types of stitches
        {'\n'}• Threading a sewing machine
        {'\n'}• Sewing buttons, zips, hems, and seams
        {'\n'}• Alterations
        {'\n'}• Designing and sewing new garments
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Landscaping({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Landscaping Course</Text>
      <Image
        source={require('./images/LandscapingCourse.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R1500</Text>
      <Text style={styles.headingText}>
        Purpose: To provide knowledge and skills in garden maintenance and design.
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Types of soil and how to improve soil fertility
        {'\n'}• Garden design
        {'\n'}• Tree pruning and lawn care
        {'\n'}• Planting, watering, and pest control
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function LifeSkills({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Life Skills Course</Text>
      <Image
        source={require('./images/LifeSkills.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R1500</Text>
      <Text style={styles.headingText}>
        Purpose: To enhance personal and professional development.
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Time management 
        {'\n'}• Communication and teamwork
        {'\n'}• Financial literacy
        {'\n'}• Problem-solving
        {'\n'}• Goal-setting and self-motivation
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function OurSixWeekCourses({ navigation }) {
  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Six Week Courses</Text>
      <Image
        source={require('./images/SixMonthCourse.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Click on the buttons below to display the details for each.</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('ChildMinding')}>
          <Text style={styles.customButtonText}>Child Minding</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('Cooking')}>
          <Text style={styles.customButtonText}>Cooking</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('GardenMaintenance')}>
          <Text style={styles.customButtonText}>Garden Maintenance</Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}

function ChildMinding({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Child Minding Course</Text>
      <Image
        source={require('./images/ChildMinding.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R750</Text>
      <Text style={styles.headingText}>
      Purpose: To provide basic child and baby care
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Birth to six-month-old baby needs
        {'\n'}• Seven-month to one-year-old needs
        {'\n'}• Toddler needs
        {'\n'}• Educational toys
        
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function Cooking({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Cooking Course</Text>
      <Image
        source={require('./images/CookingCourse.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R750</Text>
      <Text style={styles.headingText}>
      Purpose: To prepare and cook nutritious family meals
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Nutritional requirements for a healthy body
        {'\n'}•Types of protein, carbohydrates, and vegetables
        {'\n'}• Planning meals
        {'\n'}• Preparation and cooking of meals
        
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function GardenMaintenance({ navigation }) {
  const [isSelected, setSelection] = useState(false);

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Garden Maintenance Course</Text>
      <Image
        source={require('./images/GardenMaintenance.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Fees: R750</Text>
      <Text style={styles.headingText}>
      Purpose: To provide basic knowledge of watering, pruning, and planting in a domestic garden.
      </Text>
      <Text style={styles.headingText}>
        Content:
        {'\n'}• Water restrictions and the watering requirements of indigenous and exotic plants
        {'\n'}• Pruning and propagation of plants 
        {'\n'}• Planting techniques for different plant types

        
      </Text>

      <View style={styles.checkboxContainer}>
        <CheckBox
          value={isSelected}
          onValueChange={setSelection}
          style={styles.checkbox}
          tintColors={{ true: 'white', false: 'gray' }}
        />
        <Text style={styles.label}>Do you like This Course?</Text>
      </View>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('CalculationFees')}>
          <Text style={styles.customButtonText}>Go To Calculation Fees</Text>
        </TouchableOpacity>
      </View>
    </View>

  );
}


function CalculationFees({ navigation }) {
  const [selectedCourses, setSelectedCourses] = useState({
    firstAid: false,
    sewing: false,
    landscaping: false,
    lifeSkills: false,
    childMinding: false,
    cooking: false,
    gardenMaintenance: false,
  });

  const coursePrices = {
    firstAid: 1500,
    sewing: 1500,
    landscaping: 1500,
    lifeSkills: 1500,
    childMinding: 750,
    cooking: 750,
    gardenMaintenance: 750,
  };

  const handleCheckboxChange = (course) => {
    setSelectedCourses((prev) => ({
      ...prev,
      [course]: !prev[course],
    }));
  };

  const calculateTotal = () => {
    let total = 0;
    let selectedCount = 0;

    for (const course in selectedCourses) {
      if (selectedCourses[course]) {
        total += coursePrices[course];
        selectedCount++;
      }
    }

    
    if (selectedCount === 2) {
      total *= 0.95; 
    } else if (selectedCount === 3) {
      total *= 0.90; 
    } else if (selectedCount > 3) {
      total *= 0.85; 
    }

    return total.toFixed(2); 
  };

  return (
    <View style={styles.container}>
      <Text style={styles.screenText}>Calculation of Fees</Text>
      <Image
        source={require('./images/CalculationFees.jpg')}
        style={styles.imageSize}
      />
      <Text style={styles.headingText}>Select your desired courses:</Text>

      {Object.keys(coursePrices).map((course) => (
        <View key={course} style={styles.checkboxContainer}>
          <CheckBox
            value={selectedCourses[course]}
            onValueChange={() => handleCheckboxChange(course)}
            tintColors={{ true: 'white', false: 'gray' }}
          />
          <Text style={styles.label}>
            {course.charAt(0).toUpperCase() + course.slice(1).replace(/([A-Z])/g, ' $1')} (R{coursePrices[course]})
          </Text>
        </View>
      ))}

      <Text style={styles.headingText}>Total: R{calculateTotal()}</Text>
      <Text style={styles.subheadingText}>Discounts applied based on the number of courses selected. Take note that VAT (15%) is included.</Text>

      <View style={styles.buttonContainer}>
        <TouchableOpacity style={styles.customButton} onPress={() => navigation.navigate('ContactUs')}>
          <Text style={styles.customButtonText}>Go To Contact Us</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}



export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator>
        <Stack.Screen name="AboutUs" component={AboutUs} />
        <Stack.Screen name="ContactUs" component={ContactUs} />
        <Stack.Screen name="Home" component={Home} />
        <Stack.Screen name="OurSixMonthCourses" component={OurSixMonthCourses} />
        <Stack.Screen name="FirstAid" component={FirstAid} />
        <Stack.Screen name="Sewing" component={Sewing} />
        <Stack.Screen name="Landscaping" component={Landscaping} />
        <Stack.Screen name="LifeSkills" component={LifeSkills} />
        <Stack.Screen name="ChildMinding" component={ChildMinding} />
        <Stack.Screen name="Cooking" component={Cooking} />
        <Stack.Screen name="GardenMaintenance" component={GardenMaintenance} />
        <Stack.Screen name="OurSixWeekCourses" component={OurSixWeekCourses} />
        <Stack.Screen name="CalculationFees" component={CalculationFees} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'black',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 10,
  },
  imageSize: {
    width: 250,
    height: 250,
  },
  welcomeText: {
    fontSize: 30,
    textAlign: 'center',
    margin: 10,
    color: 'white',
    fontWeight: 'bold',
  },
  headingText: {
    fontSize: 22,
    textAlign: 'center',
    marginVertical: 10,
    color: 'white',
  },
  subheadingText: {
    fontSize: 16,
    textAlign: 'center',
    marginVertical: 5,
    color: 'white',
  },
  inputBox: {
    height: 40,
    borderColor: 'gray',
    borderWidth: 1,
    marginVertical: 5,
    paddingHorizontal: 10,
    width: 250,
    color: 'white',
  },
  buttonContainer: {
    marginVertical: 10,
  },
  customButton: {
    backgroundColor: 'gray',
    padding: 10,
    borderRadius: 5,
    margin: 5,
  },
  customButtonText: {
    color: 'white',
    textAlign: 'center',
    fontSize: 20,
  },
  screenText: {
    color: 'white',
    fontSize: 40,
    paddingBottom: 70,
  },
  checkboxContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 5,
  },
  checkbox: {
    alignSelf: 'center',
    color: 'white',
  },
  label: {
    margin: 8,
    color: 'white',
  },
});  