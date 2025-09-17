// Updated MemoryTextArea.tsx
import React from 'react';
import {TextInput, StyleSheet, View} from 'react-native';

const MemoryTextArea = () => {
    const [value, onChangeText] = React.useState('Describe the photo here...');

    return (
        <View style={styles.container}>
            <TextInput
                multiline
                numberOfLines={5}
                maxLength={500}
                onChangeText={text => onChangeText(text)}
                value={value}
                style={styles.textInput}
            />
        </View>
    );
};

const styles = StyleSheet.create({
    container: {
        width: '100%', // Take full width of parent
    },
    textInput: {
        padding: 10,
        borderColor: '#000',
        borderWidth: 1,
        borderRadius: 8,
        minHeight: 120,
        maxHeight: 200,
        textAlignVertical: 'top',
        fontSize: 16,
        width: '100%',
    },
});

export default MemoryTextArea;