// Updated ImageSelector.tsx
import { useState } from 'react';
import { Button, Image, View, StyleSheet, Dimensions } from 'react-native';
import * as ImagePicker from 'expo-image-picker';

const { width: screenWidth } = Dimensions.get('window');

export default function ImageSelector() {
    const [image, setImage] = useState<string | null>(null);

    const pickImage = async () => {
        let result = await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ['images', 'videos'],
            quality: 1,
        });

        console.log(result);

        if (!result.canceled) {
            setImage(result.assets[0].uri);
        }
    };

    return (
        <View style={styles.container}>
            {image && (
                <Image 
                    source={{ uri: image }} 
                    style={styles.image}
                    resizeMode="contain"
                />
            )}
            <Button title="Pick an image from camera roll" onPress={pickImage} />
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        marginBottom: 20,
        width: '100%',
    },
    image: {
        width: screenWidth - 40, // Account for padding
        height: 400,
        marginBottom: 10,
        borderRadius: 8,
    },
});